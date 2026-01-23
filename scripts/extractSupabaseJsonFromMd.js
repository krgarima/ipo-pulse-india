#!/usr/bin/env node

/**
 * Extract a Supabase-shaped IPO JSON payload from a Chittorgarh Firecrawl markdown file.
 *
 * Usage:
 *   node scripts/extractSupabaseJsonFromMd.js <input.md> <output.json>
 *
 * Notes:
 * - Amount fields in Crores are stored as numeric Crores (matches seed data in supabase migrations).
 * - `ipo_id`/`id` fields are left null; insert `ipos` first then backfill foreign keys.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputPath = process.argv[2];
const outputPath = process.argv[3];

if (!inputPath || !outputPath) {
  console.error('Usage: node scripts/extractSupabaseJsonFromMd.js <input.md> <output.json>');
  process.exit(1);
}

function readText(p) {
  return fs.readFileSync(p, 'utf-8');
}

function writeJson(p, obj) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(obj, null, 2));
}

function stripMd(s) {
  if (s == null) return s;
  let out = String(s);
  // images: ![alt](url) -> alt
  out = out.replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1');
  // links: [text](url "title") -> text
  // Firecrawl often includes a quoted title containing parentheses, e.g.
  // [Retail (Min)](https://... "retail (min)")
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)(?:\s+\"[^\"]*\")?\)/g, '$1');
  // html tags
  out = out.replace(/<br\s*\/?>/gi, '\n');
  out = out.replace(/<[^>]*>/g, ' ');
  // collapse whitespace (but keep newlines we intentionally inserted)
  out = out
    .split('\n')
    .map(l => l.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join('\n');
  return out.trim();
}

function parseNumberMaybe(s) {
  if (s == null) return null;
  const t = String(s).trim();
  if (!t) return null;
  const cleaned = t
    .replace(/₹/g, '')
    .replace(/Rs\.?/gi, '')
    .replace(/,/g, '')
    .replace(/%/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  // allow leading minus, decimals
  const m = cleaned.match(/-?\d+(?:\.\d+)?/);
  if (!m) return null;
  const n = Number(m[0]);
  return Number.isFinite(n) ? n : null;
}

function parseBigIntFromIndianNumber(s) {
  if (s == null) return null;
  const cleaned = String(s).replace(/,/g, '').match(/-?\d+/);
  if (!cleaned) return null;
  const n = Number(cleaned[0]);
  return Number.isFinite(n) ? n : null;
}

function parseCroresAmount(s) {
  if (s == null) return null;
  const t = String(s);
  // Prefer explicit "crore"/"Cr" amounts; otherwise fall back to plain number.
  // Examples: "₹1,907Cr", "₹1,907.27 crores", "856.02"
  const hasCr = /(\bcr\b|crore)/i.test(t);
  const n = parseNumberMaybe(t);
  if (n == null) return null;
  return hasCr ? n : n;
}

const MONTHS = {
  jan: 1,
  january: 1,
  feb: 2,
  february: 2,
  mar: 3,
  march: 3,
  apr: 4,
  april: 4,
  may: 5,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  dec: 12,
  december: 12,
};

function toIsoDate(y, m, d) {
  const yy = String(y).padStart(4, '0');
  const mm = String(m).padStart(2, '0');
  const dd = String(d).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function parseDateToISO(s) {
  if (!s) return null;
  let t = stripMd(s);
  if (!t) return null;
  // remove weekday prefix if present: "Tue, Jan 20, 2026" -> "Jan 20, 2026"
  t = t.replace(/^(mon|tue|wed|thu|thur|fri|sat|sun)\w*,\s*/i, '');

  // formats:
  // - "Jan 20, 2026"
  // - "January 19, 2026"
  // - "30 Sep 2025"
  // - "Sep 30, 2025"
  const m1 = t.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (m1) {
    const mon = MONTHS[m1[1].toLowerCase()];
    if (!mon) return null;
    return toIsoDate(Number(m1[3]), mon, Number(m1[2]));
  }
  const m2 = t.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (m2) {
    const mon = MONTHS[m2[2].toLowerCase()];
    if (!mon) return null;
    return toIsoDate(Number(m2[3]), mon, Number(m2[1]));
  }
  return null;
}

function parseTimestampIST(s) {
  // Source times are from Indian IPO pages; treat as IST unless an offset is present.
  const t = stripMd(s);
  if (!t) return null;
  // "January 22, 2026 11:29:53 AM"
  const m = t.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})\s+(\d{1,2}):(\d{2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return null;
  const mon = MONTHS[m[1].toLowerCase()];
  if (!mon) return null;
  let hh = Number(m[4]);
  const mm = Number(m[5]);
  const ss = Number(m[6]);
  const ap = m[7].toUpperCase();
  if (ap === 'PM' && hh !== 12) hh += 12;
  if (ap === 'AM' && hh === 12) hh = 0;
  const date = toIsoDate(Number(m[3]), mon, Number(m[2]));
  const hh2 = String(hh).padStart(2, '0');
  const mm2 = String(mm).padStart(2, '0');
  const ss2 = String(ss).padStart(2, '0');
  return `${date}T${hh2}:${mm2}:${ss2}+05:30`;
}

function extractTables(lines) {
  const tables = [];
  let i = 0;
  while (i < lines.length) {
    if (lines[i].trim().startsWith('|')) {
      const startLine = i + 1;
      const block = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        block.push(lines[i].trimEnd());
        i++;
      }
      const parsed = parseTableBlock(block);
      if (parsed) tables.push({ ...parsed, startLine });
    } else {
      i++;
    }
  }
  return tables;
}

function splitTableRow(row) {
  // | a | b | -> ["a","b"]
  const parts = row.split('|');
  // Keep an explicit trailing empty cell if the row ends with "|", but never
  // force column counts to match across rows (some tables are ragged).
  return parts.slice(1, -1).map(c => stripMd(c.trim()));
}

function isSeparatorRow(cells) {
  return cells.every(c => /^:?-{3,}:?$/.test((c || '').replace(/\s+/g, '')));
}

function parseTableBlock(blockLines) {
  if (blockLines.length < 2) return null;
  const rawRows = blockLines.map(splitTableRow);
  if (rawRows.length < 2) return null;
  const header = rawRows[0];
  const sep = rawRows[1];
  if (!isSeparatorRow(sep)) {
    // Not a markdown table; still attempt to treat first row as header.
  }
  const rows = rawRows.slice(2).filter(r => r.some(c => c && c.trim() !== ''));
  return { header, rows };
}

function findFirstTable(tables, predicate) {
  for (const t of tables) {
    if (predicate(t)) return t;
  }
  return null;
}

function parseSchemaTables(schemaSql) {
  const tables = {};
  const re = /CREATE TABLE\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(([\s\S]*?)\);\s*/g;
  let m;
  while ((m = re.exec(schemaSql))) {
    const name = m[1];
    const body = m[2];
    const cols = [];
    for (const rawLine of body.split('\n')) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith('--')) continue;
      if (/^(CONSTRAINT|PRIMARY|UNIQUE|FOREIGN)\b/i.test(line)) continue;
      const cm = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s+/);
      if (!cm) continue;
      const col = cm[1];
      // skip obvious non-columns if any slipped through
      if (/^(CONSTRAINT|PRIMARY|UNIQUE|FOREIGN)$/i.test(col)) continue;
      cols.push(col);
    }
    tables[name] = cols;
  }
  return tables;
}

function genUuid() {
  // Node 22+ supports this; keep a tiny fallback anyway.
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return '00000000-0000-4000-8000-000000000000';
}

function containsChittorgarh(s) {
  return typeof s === 'string' && /chittorgarh/i.test(s);
}

function collectChittorgarhPaths(value, path = []) {
  const hits = [];
  if (value == null) return hits;

  if (typeof value === 'string') {
    if (containsChittorgarh(value)) hits.push(path);
    return hits;
  }

  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      hits.push(...collectChittorgarhPaths(value[i], path.concat([i])));
    }
    return hits;
  }

  if (typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (containsChittorgarh(k)) hits.push(path.concat([k])); // key name contains it
      hits.push(...collectChittorgarhPaths(v, path.concat([k])));
    }
    return hits;
  }

  return hits;
}

function isAllowedChittorgarhPath(pathArr) {
  // User requirement: allow Chittorgarh only where needed to refetch later.
  // Currently we only allow it in ipos.source_url.
  return pathArr.length === 2 && pathArr[0] === 'ipos' && pathArr[1] === 'source_url';
}

function deepSanitizeNoChittorgarh(value, path = []) {
  if (value == null) return value;

  if (typeof value === 'string') {
    if (containsChittorgarh(value) && !isAllowedChittorgarhPath(path)) return null;
    return value;
  }

  if (Array.isArray(value)) {
    return value
      .map((v, i) => deepSanitizeNoChittorgarh(v, path.concat([i])))
      .filter(v => v !== null && v !== undefined);
  }

  if (typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      // Requirement: do not include "chittorgarh" in key names.
      if (containsChittorgarh(k)) continue;
      const sv = deepSanitizeNoChittorgarh(v, path.concat([k]));
      out[k] = sv === undefined ? null : sv;
    }
    return out;
  }

  return value;
}

function makeRecordTemplate(columns) {
  const o = {};
  for (const c of columns) o[c] = null;
  return o;
}

function setIfPresent(obj, key, value) {
  if (value === undefined) return;
  if (value === null) return;
  if (typeof value === 'string' && value.trim() === '') return;
  obj[key] = value;
}

function extractFirstUrl(md, re) {
  const m = md.match(re);
  return m ? m[1] : null;
}

function extractKeyValueFrom2ColTable(table) {
  const out = {};
  for (const row of table.rows) {
    if (row.length < 2) continue;
    const k = stripMd(row[0] || '').replace(/\s+/g, ' ').trim();
    const v = stripMd(row[1] || '').trim();
    if (!k) continue;
    out[k] = v;
  }
  return out;
}

function parseIssueSizeCell(cell) {
  // "15,38,12,096shares \n(agg. up to ₹1,907Cr)" -> { shares, amount_cr }
  const txt = stripMd(cell);
  const shares = parseBigIntFromIndianNumber(txt);
  // capture "₹1,907Cr" or "₹1,907.27 Cr" etc
  const amountMatch = txt.match(/₹\s*([0-9,]+(?:\.[0-9]+)?)\s*(?:Cr|Crore|Crores)\b/i);
  const amount = amountMatch ? Number(amountMatch[1].replace(/,/g, '')) : null;
  return { shares, amount };
}

function computeStatus(openDateISO, closeDateISO, allotmentDateISO, listingDateISO) {
  // Date-only comparisons in UTC to avoid local TZ surprises.
  const today = new Date().toISOString().slice(0, 10);
  if (openDateISO && today < openDateISO) return 'UPCOMING';
  if (openDateISO && closeDateISO && today >= openDateISO && today <= closeDateISO) return 'OPEN';
  if (closeDateISO && allotmentDateISO && today > closeDateISO && today < allotmentDateISO) return 'CLOSED';
  if (allotmentDateISO && listingDateISO && today >= allotmentDateISO && today < listingDateISO) return 'ALLOTMENT';
  if (listingDateISO && today >= listingDateISO) return 'LISTED';
  if (closeDateISO && today > closeDateISO) return 'CLOSED';
  return 'UPCOMING';
}

function extractFaqs(lines) {
  const faqs = [];
  const startIdx = lines.findIndex(l => l.trim() === '## IPO FAQs');
  if (startIdx === -1) return faqs;
  let i = startIdx + 1;
  let current = null;
  while (i < lines.length) {
    const line = lines[i].trimEnd();
    if (line.startsWith('## ') && i !== startIdx + 1) break;
    const q = line.match(/^######\s+(.*)$/);
    if (q) {
      if (current) {
        current.answer = stripMd(current.answerLines.join('\n'));
        delete current.answerLines;
        if (current.question && current.answer) faqs.push(current);
      }
      current = { question: stripMd(q[1]), answerLines: [] };
      i++;
      continue;
    }
    if (current) current.answerLines.push(line);
    i++;
  }
  if (current) {
    current.answer = stripMd(current.answerLines.join('\n'));
    delete current.answerLines;
    if (current.question && current.answer) faqs.push(current);
  }
  return faqs;
}

function extractNumberedListNames(lines, heading) {
  const names = [];
  const startIdx = lines.findIndex(l => l.trim() === heading);
  if (startIdx === -1) return names;
  for (let i = startIdx + 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('## ') && i > startIdx + 1) break;
    const m = line.match(/^\d+\.\s+(.+?)\s*(?:\(|$)/);
    if (m) {
      let name = stripMd(m[1]).replace(/\s+/g, ' ').trim();
      // Handle cases where the capture grabs "[Name]" from a markdown link.
      name = name.replace(/^\[|\]$/g, '').trim();
      if (name) names.push(name);
    }
  }
  return names;
}

function extractContactDetails(lines) {
  const startIdx = lines.findIndex(l => l.trim() === '## Contact Details');
  if (startIdx === -1) return null;
  // Address lines are after "**X Address**" and before list bullets or next heading.
  const addressLines = [];
  let email = null;
  let website = null;
  let i = startIdx + 1;
  while (i < lines.length) {
    const line = lines[i].trimEnd();
    if (line.startsWith('## ') && i > startIdx + 1) break;
    const mail = line.match(/-\s*([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i);
    if (mail) email = mail[1];
    const web = line.match(/\[Visit Website\]\((https?:\/\/[^)\s]+)(?:\s+\"[^\"]*\")?\)/i);
    if (web) website = web[1];
    if (!line.startsWith('-') && !line.startsWith('[') && !line.startsWith('**') && line.trim()) {
      addressLines.push(line.trim());
    }
    i++;
  }
  const address = stripMd(addressLines.join(', ')).replace(/\s*,\s*/g, ', ').trim();
  const addressClean = address
    .replace(/,\s*,+/g, ', ')
    .replace(/,\s*$/, '')
    .trim();
  return { address: addressClean || null, email, website };
}

function extractRegistrar(lines) {
  const startIdx = lines.findIndex(l => l.trim() === '## IPO Registrar');
  if (startIdx === -1) return null;
  let name = null;
  let phones = [];
  let email = null;
  let website = null;
  for (let i = startIdx + 1; i < lines.length; i++) {
    const line = lines[i].trimEnd();
    if (line.startsWith('## ') && i > startIdx + 1) break;
    if (!name) {
      // First non-empty non-bullet line is usually the registrar name link line.
      const candidate = stripMd(line).trim();
      if (candidate && !candidate.startsWith('-')) name = candidate;
    }
    const phoneLine = line.match(/-\s*([0-9, ]{8,})$/);
    if (phoneLine) {
      phones = phoneLine[1]
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);
    }
    const mail = line.match(/-\s*([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/i);
    if (mail) email = mail[1];
    const web = line.match(/\[Visit Website\]\((https?:\/\/[^)\s]+)(?:\s+\"[^\"]*\")?\)/i);
    if (web) website = web[1];
  }
  return { name, phones, email, website };
}

function extractCompetitiveStrengths(lines) {
  const idx = lines.findIndex(l => l.trim() === '**Competitive Strength:**');
  if (idx === -1) return [];
  const strengths = [];
  for (let i = idx + 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('## ')) break;
    const m = line.match(/^- (.+)$/);
    if (m) {
      const s = stripMd(m[1]).replace(/\.$/, '').trim();
      if (s) strengths.push(s);
    }
  }
  return strengths;
}

function extractAboutDescription(lines) {
  const ipoTitleIdx = lines.findIndex(l => /^#\s+.+\s+IPO Details\s*$/.test(l.trim()));
  const aboutIdx = lines.findIndex((l, i) => i > ipoTitleIdx && l.trim().startsWith('## About '));
  if (aboutIdx === -1) return null;
  const parts = [];
  for (let i = aboutIdx + 1; i < lines.length; i++) {
    const line = lines[i].trimEnd();
    if (line.startsWith('## ') && i > aboutIdx + 1) break;
    if (line.trim() === '**Competitive Strength:**') break;
    if (line.startsWith('- ')) continue;
    const cleaned = stripMd(line);
    if (cleaned) parts.push(cleaned);
  }
  const joined = parts.join(' ').replace(/\s+/g, ' ').trim();
  return joined || null;
}

function main() {
  const md = readText(inputPath);
  const lines = md.split('\n');
  const nowIso = new Date().toISOString();

  const schemaSqlPath = path.join(__dirname, '../supabase/schema.sql');
  const schemaSql = readText(schemaSqlPath);
  const schemaTables = parseSchemaTables(schemaSql);

  const out = {};
  // Create empty containers for all DB tables in schema.sql
  for (const tableName of Object.keys(schemaTables)) {
    if (tableName === 'ipos') out[tableName] = makeRecordTemplate(schemaTables[tableName]);
    else out[tableName] = [];
  }

  const ipos = out.ipos;
  // Make the JSON import-friendly: fill ids + timestamps so insert payloads don't
  // override DB defaults with explicit nulls.
  ipos.id = genUuid();
  ipos.created_at = nowIso;
  ipos.updated_at = nowIso;
  // User requirement: do not store Chittorgarh content anywhere.
  ipos.raw_markdown = null;
  ipos.last_crawled_at = nowIso;

  // Basic identifiers from URL
  const sourceUrl =
    extractFirstUrl(md, /(https:\/\/www\.chittorgarh\.com\/ipo\/[^/]+\/\d+\/)/) ||
    extractFirstUrl(md, /(https:\/\/www\.chittorgarh\.com\/ipo\/[^/]+\/\d+\/)/);
  // Parse slug/id from sourceUrl, but do not persist the URL itself.
  setIfPresent(ipos, 'source_url', sourceUrl);
  const slugMatch = sourceUrl ? sourceUrl.match(/\/ipo\/([^/]+)\/(\d+)\//) : null;
  if (slugMatch) {
    setIfPresent(ipos, 'slug', slugMatch[1]);
    setIfPresent(ipos, 'chittorgarh_id', Number(slugMatch[2]));
  } else {
    // Fallback: try to parse from input filename.
    const bn = path.basename(inputPath);
    const fm = bn.match(/ipo_([^_]+)_([0-9]+)_/i);
    if (fm) {
      setIfPresent(ipos, 'slug', fm[1]);
      setIfPresent(ipos, 'chittorgarh_id', Number(fm[2]));
    }
  }

  // Company name
  const h1 = md.match(/^#\s+(.+?)\s+IPO Details\s*$/m);
  if (h1) setIfPresent(ipos, 'company_name', stripMd(h1[1]).trim());
  // Prefer the "About ..." heading when it includes the legal suffix.
  const ipoTitlePos = md.search(/^#\s+.+\s+IPO Details\s*$/m);
  const mdAfterTitle = ipoTitlePos >= 0 ? md.slice(ipoTitlePos) : md;
  const aboutH = mdAfterTitle.match(/^##\s+About\s+(.+?)\s*$/m);
  if (aboutH) {
    const aboutName = stripMd(aboutH[1]).trim();
    if (/\b(ltd\.?|limited)\b/i.test(aboutName)) setIfPresent(ipos, 'company_name', aboutName);
  }

  // Type detection (avoid matching navbar "SME IPO" links by restricting to content after the IPO title).
  // Order of precedence:
  // 1) Exchange contains "SME"
  // 2) IPO FAQ sentence contains "main-boardIPO"/"SME IPO"
  // 3) Fallback MAINBOARD
  let inferredType = null;
  const mdAfterTitlePlain = stripMd(mdAfterTitle);
  const faqType = mdAfterTitlePlain.match(/\bIPO\s+is\s+(?:a|an)\s+(main-?board|sme)\s*IPO\b/i);
  if (faqType) inferredType = faqType[1].toLowerCase().startsWith('s') ? 'SME' : 'MAINBOARD';
  setIfPresent(ipos, 'type', inferredType || 'MAINBOARD');

  // Logo
  const logoUrl = extractFirstUrl(md, /!\[[^\]]*\bIPO Logo\b[^\]]*\]\((https?:\/\/[^)]+)\)/i);
  setIfPresent(ipos, 'logo_url', logoUrl);

  // Docs
  setIfPresent(ipos, 'rhp_url', extractFirstUrl(md, /- \[RHP\]\((https?:\/\/[^)]+)\)/i));
  setIfPresent(ipos, 'drhp_url', extractFirstUrl(md, /- \[DRHP\]\((https?:\/\/[^)]+)\)/i));
  const anchorPdf =
    extractFirstUrl(md, /\[📝\s*Anchor Investors Letter \(PDF\)\]\((https?:\/\/[^)\s]+)[^)]*\)/i) ||
    extractFirstUrl(md, /- \[Anchor Investor Link\]\((https?:\/\/[^)\s]+)[^)]*\)/i);
  // Do not persist Chittorgarh-hosted URLs.
  setIfPresent(ipos, 'anchor_investors_pdf', null);
  setIfPresent(ipos, 'anchor_details_url', null);
  setIfPresent(ipos, 'basis_of_allotment_url', null);

  // Issue headline: "BookbuildingIPO | ₹1,907 Cr | Listing atBSE, NSE"
  const headline = md.match(/^\s*([A-Za-z][A-Za-z ]*IPO)\s*\|\s*₹\s*([0-9,]+(?:\.[0-9]+)?)\s*Cr\s*\|\s*Listing at\s*([A-Z ,]+)\s*$/m);
  if (headline) {
    setIfPresent(ipos, 'issue_type', stripMd(headline[1]).trim());
    setIfPresent(ipos, 'total_issue_amount', Number(headline[2].replace(/,/g, '')));
    setIfPresent(ipos, 'exchange', stripMd(headline[3]).replace(/\s+/g, ' ').trim());
  }

  // Main narrative issue structure (backup)
  const mdPlainAfterTitle = stripMd(mdAfterTitle);
  const totalAmtNarr = mdPlainAfterTitle.match(/issue\s+of\s+₹\s*([0-9,]+(?:\.[0-9]+)?)\s*crores?/i);
  if (totalAmtNarr) {
    const n = Number(totalAmtNarr[1].replace(/,/g, ''));
    // Prefer the more precise narrative amount (often includes decimals).
    if (Number.isFinite(n)) setIfPresent(ipos, 'total_issue_amount', n);
  }
  const issueStruct = md.match(/issue is a combination of.*?fresh issue.*?of\s+([0-9.]+)\s+crore\s+shares.*?₹\s*([0-9,]+(?:\.[0-9]+)?)\s*crores.*?offer for sale.*?of\s+([0-9.]+)\s+crore\s+shares.*?₹\s*([0-9,]+(?:\.[0-9]+)?)\s*crores/si);
  if (issueStruct) {
    // shares are given in crore shares; prefer precise share counts from tables if present.
    setIfPresent(ipos, 'fresh_issue_amount', Number(issueStruct[2].replace(/,/g, '')));
    setIfPresent(ipos, 'ofs_amount', Number(issueStruct[4].replace(/,/g, '')));
  }

  // Parse all markdown tables once.
  const tables = extractTables(lines);

  // IPO Details: 2-col key/value table
  const detailsKvTable = findFirstTable(tables, t => t.header.length === 2 && t.rows.some(r => stripMd(r[0] || '') === 'IPO Date'));
  const detailsKv = detailsKvTable ? extractKeyValueFrom2ColTable(detailsKvTable) : {};

  // Map IPO details KV
  setIfPresent(ipos, 'issue_type', detailsKv['Issue Type'] || ipos.issue_type);
  setIfPresent(ipos, 'sale_type', detailsKv['Sale Type'] || ipos.sale_type);
  setIfPresent(ipos, 'exchange', detailsKv['Listing At'] || ipos.exchange);
  if (ipos.exchange && /\bsme\b/i.test(ipos.exchange)) {
    setIfPresent(ipos, 'type', 'SME');
  }

  // IPO date range in one field: "20 to 22 Jan, 2026"
  if (detailsKv['IPO Date']) {
    const m = detailsKv['IPO Date'].match(/(\d{1,2})\s*to\s*(\d{1,2})\s*([A-Za-z]+),\s*(\d{4})/i);
    if (m) {
      const mon = MONTHS[m[3].toLowerCase()];
      if (mon) {
        setIfPresent(ipos, 'open_date', toIsoDate(Number(m[4]), mon, Number(m[1])));
        setIfPresent(ipos, 'close_date', toIsoDate(Number(m[4]), mon, Number(m[2])));
      }
    }
  }
  if (detailsKv['Listing Date']) {
    // sometimes ends with stray 'T' in scraped markdown
    const iso = parseDateToISO(detailsKv['Listing Date'].replace(/T$/, '').trim());
    setIfPresent(ipos, 'listing_date', iso);
  }
  setIfPresent(ipos, 'face_value', parseNumberMaybe(detailsKv['Face Value']));

  // Price band: "₹118 to ₹124"
  if (detailsKv['Price Band']) {
    const m = stripMd(detailsKv['Price Band']).match(/₹?\s*([0-9,]+(?:\.[0-9]+)?)\s*to\s*₹?\s*([0-9,]+(?:\.[0-9]+)?)/i);
    if (m) {
      setIfPresent(ipos, 'price_band_low', Number(m[1].replace(/,/g, '')));
      setIfPresent(ipos, 'price_band_high', Number(m[2].replace(/,/g, '')));
    }
  }
  setIfPresent(ipos, 'lot_size', parseBigIntFromIndianNumber(detailsKv['Lot Size']));

  // Market cap (pre-IPO) often appears in the details table
  if (detailsKv['Market Cap (Pre-IPO)']) {
    setIfPresent(ipos, 'market_cap_at_issue', parseCroresAmount(detailsKv['Market Cap (Pre-IPO)']));
  }
  if (!ipos.market_cap_at_issue) {
    const mc = md.match(/Market Cap\s*\(Pre-IPO\)[\s\S]*?₹\s*([0-9,]+(?:\.[0-9]+)?)\s*Cr/i);
    if (mc) setIfPresent(ipos, 'market_cap_at_issue', Number(mc[1].replace(/,/g, '')));
  }

  // Total/Fresh/OFS + shareholdings table (also 2-col)
  const issueSizeTable = findFirstTable(
    tables,
    t => t.header.length === 2 && t.rows.some(r => stripMd(r[0] || '') === 'Total Issue Size')
  );
  const issueKv = issueSizeTable ? extractKeyValueFrom2ColTable(issueSizeTable) : {};
  if (issueKv['Total Issue Size']) {
    const parsed = parseIssueSizeCell(issueKv['Total Issue Size']);
    setIfPresent(ipos, 'total_issue_shares', parsed.shares);
    // Prefer the more precise narrative amount (often includes decimals) when available.
    if (parsed.amount != null) {
      const existing = ipos.total_issue_amount;
      const existingHasDecimals = typeof existing === 'number' && !Number.isInteger(existing);
      if (!existingHasDecimals || !Number.isInteger(parsed.amount)) {
        setIfPresent(ipos, 'total_issue_amount', parsed.amount);
      }
    }
  }
  if (issueKv['Fresh Issue']) {
    const parsed = parseIssueSizeCell(issueKv['Fresh Issue']);
    setIfPresent(ipos, 'fresh_issue_shares', parsed.shares);
    setIfPresent(ipos, 'fresh_issue_amount', parsed.amount);
  }
  if (issueKv['Offer for Sale']) {
    const parsed = parseIssueSizeCell(issueKv['Offer for Sale']);
    setIfPresent(ipos, 'ofs_shares', parsed.shares);
    setIfPresent(ipos, 'ofs_amount', parsed.amount);
  }
  setIfPresent(ipos, 'shares_pre_issue', parseBigIntFromIndianNumber(issueKv['Share Holding Pre Issue']));
  setIfPresent(ipos, 'shares_post_issue', parseBigIntFromIndianNumber(issueKv['Share Holding Post Issue']));
  if (issueKv['BSE Script Code / NSE Symbol']) {
    const v = stripMd(issueKv['BSE Script Code / NSE Symbol']).replace(/\s+/g, ' ').trim();
    const parts = v.split('/').map(s => s.trim()).filter(Boolean);
    if (parts.length >= 1) setIfPresent(ipos, 'bse_code', parts[0]);
    if (parts.length >= 2) setIfPresent(ipos, 'nse_symbol', parts[1]);
  }

  // IPO Timetable list (sometimes "## IPO Timetable", sometimes "(Tentative)")
  const timetableIdx = lines.findIndex(l => {
    const t = l.trim();
    return t === '## IPO Timetable' || t === '## IPO Timetable (Tentative)';
  });
  if (timetableIdx !== -1) {
    for (let i = timetableIdx + 1; i < Math.min(lines.length, timetableIdx + 30); i++) {
      const line = lines[i].trim();
      if (line.startsWith('## ') && i > timetableIdx + 1) break;
      const cleaned = stripMd(line).replace(/\s+/g, ' ').trim();
      const m = cleaned.match(/^-?\s*(IPO Open|IPO Close|Allotment|Refund|Credit of Shares|Listing)\s*(.+)$/i);
      if (!m) continue;
      const label = m[1].toLowerCase();
      const dateIso = parseDateToISO(m[2]);
      if (!dateIso) continue;
      if (label.includes('ipo open')) setIfPresent(ipos, 'open_date', dateIso);
      else if (label.includes('ipo close')) setIfPresent(ipos, 'close_date', dateIso);
      else if (label === 'allotment') setIfPresent(ipos, 'allotment_date', dateIso);
      else if (label === 'refund') setIfPresent(ipos, 'refund_date', dateIso);
      else if (label.includes('credit')) setIfPresent(ipos, 'credit_date', dateIso);
      else if (label === 'listing') setIfPresent(ipos, 'listing_date', dateIso);
    }
  }

  // Anchor summary table
  const anchorTable = findFirstTable(tables, t => t.header.length === 2 && t.rows.some(r => stripMd(r[0] || '') === 'Bid Date'));
  const anchorKv = anchorTable ? extractKeyValueFrom2ColTable(anchorTable) : {};
  setIfPresent(ipos, 'anchor_bid_date', parseDateToISO(anchorKv['Bid Date']));
  setIfPresent(ipos, 'anchor_shares', parseBigIntFromIndianNumber(anchorKv['Shares Offered']));
  setIfPresent(ipos, 'anchor_amount', parseCroresAmount(anchorKv['Anchor Portion (₹ Cr.)']));
  // Firecrawl can remove spaces around inline links, so match by keywords instead of exact labels.
  const anchorEntries = Object.entries(anchorKv).map(([k, v]) => [String(k).toLowerCase(), v]);
  const lock30 = anchorEntries.find(([k]) => /30\s*days?/.test(k));
  const lock90 = anchorEntries.find(([k]) => /90\s*days?/.test(k));
  if (lock30) setIfPresent(ipos, 'anchor_lock_in_30_days_date', parseDateToISO(lock30[1]));
  if (lock90) setIfPresent(ipos, 'anchor_lock_in_90_days_date', parseDateToISO(lock90[1]));

  // Lot size category table
  const lotTable = findFirstTable(tables, t => t.header.join('|') === 'Application|Lots|Shares|Amount');
  if (lotTable) {
    for (const row of lotTable.rows) {
      if (row.length < 4) continue;
      const rec = makeRecordTemplate(schemaTables.ipo_lot_categories || []);
      rec.id = genUuid();
      rec.ipo_id = ipos.id;
      setIfPresent(rec, 'category', row[0]);
      setIfPresent(rec, 'lots', parseNumberMaybe(row[1]));
      setIfPresent(rec, 'shares', parseNumberMaybe(row[2]));
      setIfPresent(rec, 'amount', parseNumberMaybe(row[3]));
      out.ipo_lot_categories.push(rec);
    }
  }

  // Reservation table (shares offered by investor category)
  const reservationTable = findFirstTable(
    tables,
    t => t.header.join('|') === 'Investor Category|Shares Offered|Max Allottees'
  );
  if (reservationTable) {
    for (const row of reservationTable.rows) {
      if (row.length < 3) continue;
      const categoryRaw = row[0];
      if (/^Total Shares Offered$/i.test(categoryRaw)) continue;
      const rec = makeRecordTemplate(schemaTables.ipo_reservation_categories || []);
      rec.id = genUuid();
      rec.ipo_id = ipos.id;
      // Normalize to stable category names (matches schema comment / unique constraint).
      const categoryClean = stripMd(categoryRaw).replace(/\s+/g, ' ').trim();
      const categoryNoDash = categoryClean.replace(/^[−–—-]\s*/, '').trim();
      let category = categoryNoDash;
      if (/qib\s*\(ex/i.test(categoryNoDash)) category = 'QIB (Ex Anchor)';
      else if (/anchor/i.test(categoryNoDash)) category = 'Anchor';
      else if (/^qib\b/i.test(categoryNoDash) || /\bqib\b/i.test(categoryNoDash)) category = 'QIB';
      else if (/^nii\b/i.test(categoryNoDash) || /\bnii\b/i.test(categoryNoDash)) category = 'NII';
      else if (/bnii/i.test(categoryNoDash)) category = 'bNII';
      else if (/snii/i.test(categoryNoDash)) category = 'sNII';
      else if (/retail/i.test(categoryNoDash)) category = 'Retail';
      else if (/employee/i.test(categoryNoDash)) category = 'Employee';
      setIfPresent(rec, 'category', category);
      const sharesOffered = parseBigIntFromIndianNumber(row[1]);
      setIfPresent(rec, 'shares_offered', sharesOffered);
      const pctMatch = stripMd(row[1]).match(/\(\s*([0-9.]+)\s*%\s*\)/);
      if (pctMatch) setIfPresent(rec, 'percentage', Number(pctMatch[1]));
      const maxAllottees = /NA/i.test(row[2]) ? null : parseNumberMaybe(row[2]);
      setIfPresent(rec, 'max_allottees', maxAllottees);
      out.ipo_reservation_categories.push(rec);
    }
  }

  // Financials table
  const financialsTable = findFirstTable(tables, t => t.header.length >= 3 && t.header[0] === 'Period Ended');
  if (financialsTable) {
    const periodHeaders = financialsTable.header.slice(1); // date strings
    const metrics = new Map(); // metricName -> array values aligned to periods
    for (const row of financialsTable.rows) {
      if (!row.length) continue;
      const metric = stripMd(row[0]).replace(/\s+/g, ' ').trim();
      if (!metric) continue;
      metrics.set(metric, row.slice(1));
    }
    for (let idx = 0; idx < periodHeaders.length; idx++) {
      const periodText = periodHeaders[idx];
      const periodEndDate = parseDateToISO(periodText);
      const rec = makeRecordTemplate(schemaTables.ipo_financials || []);
      rec.id = genUuid();
      rec.ipo_id = ipos.id;
      setIfPresent(rec, 'period', periodText);
      setIfPresent(rec, 'period_end_date', periodEndDate);
      setIfPresent(rec, 'is_restated', true);
      setIfPresent(rec, 'is_consolidated', true);
      setIfPresent(rec, 'assets', parseNumberMaybe(metrics.get('Assets')?.[idx]));
      setIfPresent(rec, 'revenue', parseNumberMaybe(metrics.get('Total Income')?.[idx]));
      setIfPresent(rec, 'profit_after_tax', parseNumberMaybe(metrics.get('Profit After Tax')?.[idx]));
      setIfPresent(rec, 'ebitda', parseNumberMaybe(metrics.get('EBITDA')?.[idx]));
      setIfPresent(rec, 'net_worth', parseNumberMaybe(metrics.get('NET Worth')?.[idx]));
      setIfPresent(rec, 'reserves_surplus', parseNumberMaybe(metrics.get('Reserves and Surplus')?.[idx]));
      setIfPresent(rec, 'total_borrowing', parseNumberMaybe(metrics.get('Total Borrowing')?.[idx]));
      if ('created_at' in rec) rec.created_at = nowIso;
      out.ipo_financials.push(rec);
    }
  }

  // Objects of the issue table
  const objectivesTable = findFirstTable(
    tables,
    t => t.header.join('|') === '#|Issue Objects|Est Amt (₹ Cr.)'
  );
  if (objectivesTable) {
    for (const row of objectivesTable.rows) {
      if (row.length < 3) continue;
      const rec = makeRecordTemplate(schemaTables.ipo_objectives || []);
      if ('id' in rec) rec.id = genUuid();
      rec.ipo_id = ipos.id;
      setIfPresent(rec, 'objective', row[1]);
      setIfPresent(rec, 'amount', parseCroresAmount(row[2]));
      setIfPresent(rec, 'sort_order', parseNumberMaybe(row[0]) ?? 0);
      out.ipo_objectives.push(rec);
    }
  }

  // KPI table (period KPIs)
  const kpiTable = findFirstTable(
    tables,
    t => t.header.length === 3 && t.header[0] === 'KPI' && /Sep/i.test(t.header[1])
  );
  if (kpiTable) {
    const kpiPeriods = kpiTable.header.slice(1).map(parseDateToISO); // [latest, prior]
    for (const row of kpiTable.rows) {
      if (row.length < 3) continue;
      const name = stripMd(row[0]).toLowerCase();
      const vLatest = parseNumberMaybe(row[1]);
      const vPrior = parseNumberMaybe(row[2]);
      if (name.includes('debt/equity')) {
        setIfPresent(ipos, 'debt_to_equity', vLatest);
      } else if (name.includes('ronw')) {
        setIfPresent(ipos, 'ronw', vLatest);
      } else if (name.includes('ebitda margin')) {
        setIfPresent(ipos, 'ebitda_margin', vLatest);
      } else if (name.includes('price to book')) {
        // Some issuers only publish PB for the last FY column; keep whichever is present.
        setIfPresent(ipos, 'price_to_book', vLatest ?? vPrior ?? null);
      }

      // Also backfill into matching financial records when possible.
      for (const fin of out.ipo_financials) {
        if (!fin.period_end_date) continue;
        if (kpiPeriods[0] && fin.period_end_date === kpiPeriods[0]) {
          if (name.includes('debt/equity')) fin.debt_to_equity = vLatest;
          if (name.includes('ronw')) fin.ronw = vLatest;
          if (name.includes('ebitda margin')) fin.ebitda_margin = vLatest;
          if (name.includes('price to book')) fin.price_to_book = vLatest ?? null;
        }
        if (kpiPeriods[1] && fin.period_end_date === kpiPeriods[1]) {
          if (name.includes('debt/equity')) fin.debt_to_equity = vPrior;
          if (name.includes('ronw')) fin.ronw = vPrior;
          if (name.includes('ebitda margin')) fin.ebitda_margin = vPrior;
          if (name.includes('price to book')) fin.price_to_book = vPrior ?? null;
        }
      }
    }
  }

  // KPI pre/post table
  const prePostKpiTable = findFirstTable(tables, t => t.header.length === 3 && t.header[1] === 'Pre IPO' && t.header[2] === 'Post IPO');
  if (prePostKpiTable) {
    for (const row of prePostKpiTable.rows) {
      // Some rows (e.g., Market Cap) only provide a "Pre IPO" value.
      if (row.length < 2) continue;
      const label = stripMd(row[0]).replace(/\s+/g, ' ').trim();
      const norm = label.toLowerCase().replace(/[^a-z0-9]/g, '');
      const pre = row[1];
      const post = row[2] ?? null;
      if (norm.includes('eps')) {
        setIfPresent(ipos, 'eps_pre', parseNumberMaybe(pre));
        setIfPresent(ipos, 'eps', parseNumberMaybe(post));
      } else if (norm.includes('pex')) {
        setIfPresent(ipos, 'pe_ratio_pre', parseNumberMaybe(pre));
        setIfPresent(ipos, 'pe_ratio_post', parseNumberMaybe(post));
      } else if (norm.includes('promoterholding')) {
        setIfPresent(ipos, 'promoter_holding_pre', parseNumberMaybe(pre));
        setIfPresent(ipos, 'promoter_holding_post', parseNumberMaybe(post));
      } else if (norm.includes('marketcap')) {
        setIfPresent(ipos, 'market_cap_at_issue', parseCroresAmount(pre) ?? ipos.market_cap_at_issue);
      }
    }
  }

  // Promoters line
  const promoterLine = md.match(/The promoters of the Company are\s+(.+?)\./i);
  if (promoterLine) {
    const names = promoterLine[1]
      .split(/,|and/i)
      .map(s => s.trim())
      .filter(Boolean);
    if (names.length) setIfPresent(ipos, 'promoter_names', names);
  }

  // Subscription status sentence + table snapshot
  const subSentence = md.match(/is subscribed\s+([0-9.]+)\s+times\s+on\s+([A-Za-z]+\s+\d{1,2},\s+\d{4}\s+\d{1,2}:\d{2}:\d{2}\s+(?:AM|PM))\s*\(Day\s+(\d+)\)/i);
  let subRecordedAt = null;
  let subDay = null;
  if (subSentence) {
    setIfPresent(ipos, 'subscription_total', Number(subSentence[1]));
    subRecordedAt = parseTimestampIST(subSentence[2]);
    subDay = Number(subSentence[3]);
    setIfPresent(ipos, 'subscription_updated_at', subRecordedAt);
  }
  const subTable = findFirstTable(
    tables,
    t => t.header.join('|').startsWith('Category|Subscription (x)|Shares Offered|Shares bid for')
  );
  if (subTable) {
    const hist = makeRecordTemplate(schemaTables.ipo_subscription_history || []);
    hist.id = genUuid();
    hist.ipo_id = ipos.id;
    setIfPresent(hist, 'day_number', subDay);
    setIfPresent(hist, 'recorded_at', subRecordedAt || new Date().toISOString());
    for (const row of subTable.rows) {
      if (row.length < 4) continue;
      const cat = stripMd(row[0]).trim().toLowerCase();
      const subx = parseNumberMaybe(row[1]);
      const offered = parseBigIntFromIndianNumber(row[2]);
      const bid = parseBigIntFromIndianNumber(row[3]);
      if (cat.includes('qib')) {
        setIfPresent(ipos, 'subscription_qib', subx);
        hist.qib_subscription = subx;
        hist.qib_shares_offered = offered;
        hist.qib_shares_bid = bid;
      } else if (cat === 'nii') {
        setIfPresent(ipos, 'subscription_nii', subx);
        hist.nii_subscription = subx;
        hist.nii_shares_offered = offered;
        hist.nii_shares_bid = bid;
      } else if (cat.includes('bnii')) {
        setIfPresent(ipos, 'subscription_bnii', subx);
        hist.bnii_subscription = subx;
        hist.bnii_shares_offered = offered;
        hist.bnii_shares_bid = bid;
      } else if (cat.includes('snii')) {
        setIfPresent(ipos, 'subscription_snii', subx);
        hist.snii_subscription = subx;
        hist.snii_shares_offered = offered;
        hist.snii_shares_bid = bid;
      } else if (cat.includes('retail')) {
        setIfPresent(ipos, 'subscription_retail', subx);
        hist.retail_subscription = subx;
        hist.retail_shares_offered = offered;
        hist.retail_shares_bid = bid;
      } else if (cat.includes('employee')) {
        setIfPresent(ipos, 'subscription_employee', subx);
        hist.employee_subscription = subx;
        hist.employee_shares_offered = offered;
        hist.employee_shares_bid = bid;
      } else if (cat === 'total') {
        hist.total_subscription = subx;
        hist.total_shares_offered = offered;
        hist.total_shares_bid = bid;
      }
    }
    // Total applications appears as a separate line
    const appsLine = md.match(/Total Applications:\s*([0-9,]+)/i);
    if (appsLine) {
      setIfPresent(ipos, 'total_applications', Number(appsLine[1].replace(/,/g, '')));
      hist.applications_count = Number(appsLine[1].replace(/,/g, ''));
    }
    setIfPresent(ipos, 'subscription_updated_at', ipos.subscription_updated_at || hist.recorded_at);
    out.ipo_subscription_history.push(hist);
  }

  // IPO expenses table
  const expensesTable = findFirstTable(
    tables,
    t => t.header.join('|') === '#|Issue Expenses|Est Amt (₹ Cr.)'
  );
  if (expensesTable) {
    for (const row of expensesTable.rows) {
      if (row.length < 3) continue;
      const rec = makeRecordTemplate(schemaTables.ipo_expenses || []);
      rec.id = genUuid();
      rec.ipo_id = ipos.id;
      setIfPresent(rec, 'sort_order', parseNumberMaybe(row[0]) ?? 0);
      setIfPresent(rec, 'description', row[1]);
      setIfPresent(rec, 'amount', parseCroresAmount(row[2]));
      // basic type mapping (free text in schema anyway)
      setIfPresent(rec, 'expense_type', `EXPENSE_${String(rec.sort_order).padStart(2, '0')}`);
      if ('created_at' in rec) rec.created_at = nowIso;
      out.ipo_expenses.push(rec);
    }
  }

  // Registrar + lead managers + contact
  const registrar = extractRegistrar(lines);
  if (registrar) {
    setIfPresent(ipos, 'registrar_name', registrar.name);
    setIfPresent(ipos, 'registrar_email', registrar.email);
    setIfPresent(ipos, 'registrar_website', registrar.website);
    setIfPresent(ipos, 'registrar_phone', registrar.phones.length ? registrar.phones.join(', ') : null);
  }
  const leadManagers = extractNumberedListNames(lines, '## IPO Lead Manager(s)');
  if (leadManagers.length) setIfPresent(ipos, 'lead_managers', leadManagers);
  const contact = extractContactDetails(lines);
  if (contact) {
    setIfPresent(ipos, 'company_address', contact.address);
    setIfPresent(ipos, 'company_email', contact.email);
    setIfPresent(ipos, 'company_website', contact.website);
  }

  // About section
  setIfPresent(ipos, 'company_description', extractAboutDescription(lines));
  const strengths = extractCompetitiveStrengths(lines);
  if (strengths.length) setIfPresent(ipos, 'strengths', strengths);

  // Min retail investment from lot table (preferred) or from FAQ text
  if (!ipos.min_investment_retail) {
    const lotMin = out.ipo_lot_categories.find(r => (r.category || '').toLowerCase().includes('retail') && (r.category || '').toLowerCase().includes('min'));
    if (lotMin?.amount != null) setIfPresent(ipos, 'min_investment_retail', lotMin.amount);
  }

  // Incorporation year
  const inc = md.match(/Incorporated in .*?(\d{4})/i);
  if (inc) setIfPresent(ipos, 'incorporation_year', Number(inc[1]));

  // Status computed last (requires dates)
  setIfPresent(ipos, 'status', computeStatus(ipos.open_date, ipos.close_date, ipos.allotment_date, ipos.listing_date));

  // FAQs
  const faqs = extractFaqs(lines);
  for (let i = 0; i < faqs.length; i++) {
    const rec = makeRecordTemplate(schemaTables.ipo_faqs || []);
    rec.id = genUuid();
    rec.ipo_id = ipos.id;
    setIfPresent(rec, 'question', faqs[i].question);
    setIfPresent(rec, 'answer', faqs[i].answer);
    setIfPresent(rec, 'sort_order', i + 1);
    out.ipo_faqs.push(rec);
  }

  // Coverage metadata
  const coverage = {};
  for (const [tableName, cols] of Object.entries(schemaTables)) {
    if (tableName === 'ipos') {
      const filled = cols.filter(c => ipos[c] !== null && ipos[c] !== undefined);
      coverage[tableName] = { filled: filled.length, total: cols.length };
    } else {
      coverage[tableName] = { rows: out[tableName].length, columns: cols.length };
    }
  }

  out._meta = {
    extracted_at: new Date().toISOString(),
    // Don't leak a filename that contains "chittorgarh" either.
    source_file: 'input.md',
    amounts_unit: 'Crores (INR) for issue/financial/objective/expense amounts; Rupees (INR) for price band + retail investment',
    coverage,
    notes: [
      'All ids are generated UUIDs; all child rows reference ipos.id via ipo_id.',
      'subscription_updated_at parsed as IST (+05:30) when present.',
    ],
  };

  const sanitized = deepSanitizeNoChittorgarh(out);
  const hits = collectChittorgarhPaths(sanitized);
  const disallowed = hits.filter(p => !isAllowedChittorgarhPath(p));
  if (disallowed.length) {
    throw new Error(`Sanitization failed: disallowed "chittorgarh" found at paths: ${disallowed.map(p => p.join('.')).join(', ')}`);
  }
  writeJson(outputPath, sanitized);
  console.log(`✓ Extracted Supabase JSON written to: ${outputPath}`);
}

main();
