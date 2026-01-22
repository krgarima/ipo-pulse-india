#!/usr/bin/env node

/**
 * Fetch IPO Detail Pages and save to separate JSON
 *
 * Uses the detail URLs from scrapedIPOs.json to fetch
 * full detail data for each IPO.
 */

import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Firecrawl } from 'firecrawl';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env.local') });

const firecrawl = new Firecrawl({ apiKey: process.env.FIRECRAWL_API_KEY });

// How many IPOs to fetch details for (API limits)
const MAX_DETAILS = parseInt(process.env.MAX_DETAILS || '5', 10);

async function fetchIPODetails() {
  console.log('\n═══════════════════════════════════════════════');
  console.log('🔍 FETCHING IPO DETAIL PAGES');
  console.log('═══════════════════════════════════════════════\n');

  // Load IPO list
  const listPath = path.join(__dirname, '../scrapedIPOs.json');
  const ipoList = JSON.parse(fs.readFileSync(listPath, 'utf-8'));

  console.log(`📋 Loaded ${ipoList.length} IPOs from list`);
  console.log(`📄 Will fetch details for first ${MAX_DETAILS} IPOs\n`);

  const details = [];

  for (let i = 0; i < Math.min(MAX_DETAILS, ipoList.length); i++) {
    const ipo = ipoList[i];
    if (!ipo.detailUrl) {
      console.log(`   ${i+1}. ${ipo.companyName} - ⚠️ No URL`);
      continue;
    }

    try {
      process.stdout.write(`   ${i+1}. ${ipo.companyName}...`);

      const result = await firecrawl.v1.scrapeUrl(ipo.detailUrl, {
        formats: ['html'],
        actions: [
          { type: 'wait', milliseconds: 2000 },
          { type: 'scroll', direction: 'down' },
        ],
      });

      const detail = parseDetailPage(result.html || '', ipo);
      details.push(detail);

      console.log(' ✓');
    } catch (error) {
      console.log(` ✗ ${error.message}`);
    }

    // Small delay between requests
    await new Promise(r => setTimeout(r, 1000));
  }

  console.log('\n───────────────────────────────────────────────');
  console.log(`📊 Fetched details for ${details.length} IPOs`);
  console.log('───────────────────────────────────────────────\n');

  // Save to separate file
  const outputPath = path.join(__dirname, '../ipoDetails.json');
  fs.writeFileSync(outputPath, JSON.stringify(details, null, 2));
  console.log(`💾 Saved to: ${outputPath}`);

  // Show sample
  if (details.length > 0) {
    console.log('\n📋 Sample detail data:');
    const sample = details[0];
    console.log(`   Company: ${sample.companyName}`);
    console.log(`   Exchange: ${sample.exchange}`);
    console.log(`   Face Value: ${sample.faceValue}`);
    console.log(`   Issue Type: ${sample.issueType}`);
    console.log(`   Total Issue: ${sample.totalIssueShares} shares`);
    console.log(`   Registrar: ${sample.registrar}`);
    console.log(`   Lead Manager: ${sample.leadManager}`);
    if (sample.financials) {
      console.log(`   Revenue: ₹${sample.financials.totalIncome} Cr`);
      console.log(`   PAT: ₹${sample.financials.profitAfterTax} Cr`);
    }
    if (sample.kpis) {
      console.log(`   ROE: ${sample.kpis.roe}`);
      console.log(`   ROCE: ${sample.kpis.roce}`);
    }
  }

  return details;
}

/**
 * Parse detail page HTML and extract structured data
 */
function parseDetailPage(html, listData) {
  const detail = {
    // From list data
    companyName: listData.companyName,
    listStatus: listData.status,
    listFilingDate: listData.filingDate,
    listIssueSize: listData.issueSize,
    detailUrl: listData.detailUrl,

    // Basic info
    exchange: extractTableValue(html, 'Listing At'),
    faceValue: extractTableValue(html, 'Face Value'),
    priceBand: extractTableValue(html, 'Price Band'),
    lotSize: extractTableValue(html, 'Lot Size'),
    saleType: extractTableValue(html, 'Sale Type'),
    issueType: extractTableValue(html, 'Issue Type'),

    // Issue size
    totalIssueShares: extractTableValue(html, 'Total Issue Size'),
    preIssueShares: extractTableValue(html, 'Share Holding Pre Issue'),
    postIssueShares: extractTableValue(html, 'Share Holding Post Issue'),

    // Dates
    ipoDate: extractTableValue(html, 'IPO Date'),
    listingDate: extractTableValue(html, 'Listing Date'),
    filedDate: extractTableValue(html, 'Filed with SEBI'),
    approvalDate: extractTableValue(html, 'approval received'),

    // Reservation
    qibShares: extractTableValue(html, 'QIB Shares'),
    retailShares: extractTableValue(html, 'Retail Shares'),
    niiShares: extractTableValue(html, 'NII Shares'),

    // Contacts
    registrar: extractRegistrar(html),
    leadManager: extractLeadManager(html),
    companyAddress: extractAddress(html),

    // Financials
    financials: extractFinancials(html),

    // KPIs
    kpis: extractKPIs(html),

    // Promoters
    promoterHolding: extractTableValue(html, 'Promoter Holding'),

    // Description
    description: extractDescription(html),

    // Objects of issue
    objects: extractObjects(html),
  };

  return detail;
}

function extractTableValue(html, label) {
  // Try to find value in table rows
  const patterns = [
    new RegExp(`>${label}[^<]*<[^>]*>[^<]*<[^>]*>([^<]+)`, 'i'),
    new RegExp(`${label}[^|]*\\|[^|]*([^|\\n]+)`, 'i'),
    new RegExp(`<td[^>]*>[^<]*${label}[^<]*</td>\\s*<td[^>]*>([^<]+)`, 'i'),
  ];

  for (const regex of patterns) {
    const match = html.match(regex);
    if (match && match[1]) {
      return match[1].replace(/&[^;]+;/g, ' ').trim();
    }
  }
  return null;
}

function extractRegistrar(html) {
  const match = html.match(/IPO Registrar[\s\S]*?<a[^>]*>([^<]+)<\/a>/i);
  return match ? match[1].trim() : null;
}

function extractLeadManager(html) {
  const match = html.match(/Lead Manager[\s\S]*?<a[^>]*>([^<]+)<\/a>/i);
  return match ? match[1].trim() : null;
}

function extractAddress(html) {
  const match = html.match(/Address[\s\S]*?<\/strong>([\s\S]*?)<\/div>/i);
  if (match) {
    return match[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 200);
  }
  return null;
}

function extractFinancials(html) {
  const financials = {};

  // Look for financial table
  const patterns = {
    assets: /Assets[^<]*<[^>]*>[^<]*<[^>]*>([0-9.]+)/i,
    totalIncome: /Total Income[^<]*<[^>]*>[^<]*<[^>]*>([0-9.]+)/i,
    profitAfterTax: /Profit After Tax[^<]*<[^>]*>[^<]*<[^>]*>([0-9.]+)/i,
    ebitda: /EBITDA[^<]*<[^>]*>[^<]*<[^>]*>([0-9.]+)/i,
    netWorth: /NET Worth[^<]*<[^>]*>[^<]*<[^>]*>([0-9.]+)/i,
    totalBorrowing: /Total Borrowing[^<]*<[^>]*>[^<]*<[^>]*>([0-9.]+)/i,
  };

  for (const [key, regex] of Object.entries(patterns)) {
    const match = html.match(regex);
    if (match) {
      financials[key] = match[1];
    }
  }

  return Object.keys(financials).length > 0 ? financials : null;
}

function extractKPIs(html) {
  const kpis = {};

  const patterns = {
    roe: /ROE[^<]*<[^>]*>[^<]*<[^>]*>([0-9.%]+)/i,
    roce: /ROCE[^<]*<[^>]*>[^<]*<[^>]*>([0-9.%]+)/i,
    debtEquity: /Debt\/Equity[^<]*<[^>]*>[^<]*<[^>]*>([0-9.]+)/i,
    ronw: /RoNW[^<]*<[^>]*>[^<]*<[^>]*>([0-9.%]+)/i,
    patMargin: /PAT Margin[^<]*<[^>]*>[^<]*<[^>]*>([0-9.%]+)/i,
    ebitdaMargin: /EBITDA Margin[^<]*<[^>]*>[^<]*<[^>]*>([0-9.%]+)/i,
  };

  for (const [key, regex] of Object.entries(patterns)) {
    const match = html.match(regex);
    if (match) {
      kpis[key] = match[1];
    }
  }

  return Object.keys(kpis).length > 0 ? kpis : null;
}

function extractDescription(html) {
  const match = html.match(/About [^<]+<\/h2>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/i);
  if (match) {
    return match[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 500);
  }
  return null;
}

function extractObjects(html) {
  const objects = [];
  const matches = html.matchAll(/Issue Objects[\s\S]*?<tr[^>]*>[\s\S]*?<td[^>]*>[^<]*<\/td>[\s\S]*?<td[^>]*>([^<]+)<\/td>/gi);
  for (const match of matches) {
    if (match[1]) {
      objects.push(match[1].trim());
    }
  }
  return objects.length > 0 ? objects : null;
}

// Run
fetchIPODetails().catch(console.error);
