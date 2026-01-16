#!/usr/bin/env node

/**
 * IPO Pulse India - Multi-Click Pagination Scraper
 * 
 * Clicks through multiple pages in ONE session and extracts
 * accumulated data at the end.
 */

import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Firecrawl } from 'firecrawl';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env.local') });

const FIRECRAWL_API_KEY = process.env.FIRECRAWL_API_KEY;
const PAGES_TO_CLICK = parseInt(process.env.PAGES_TO_CLICK || '10');

if (!FIRECRAWL_API_KEY) {
  console.error('❌ FIRECRAWL_API_KEY not found');
  process.exit(1);
}

const firecrawl = new Firecrawl({ apiKey: FIRECRAWL_API_KEY });
const URL = 'https://www.chittorgarh.com/report/upcoming-ipos-drhp-filed/158/all/';

/**
 * Click through multiple pages and get final state
 */
async function scrapeWithMultipleClicks(clickCount) {
  console.log(`\n📄 Clicking through ${clickCount} pages in one session...\n`);

  // Build action chain: wait → (click → wait) × N
  const actions = [
    { type: 'wait', milliseconds: 3000 },
    { type: 'scroll', direction: 'down' },
    { type: 'wait', milliseconds: 1500 },
  ];

  // Click Next button multiple times
  for (let i = 0; i < clickCount; i++) {
    actions.push({ 
      type: 'click', 
      selector: 'button.page-link'
    });
    actions.push({ type: 'wait', milliseconds: 1500 });
  }

  console.log(`   Total actions: ${actions.length}`);
  console.log(`   Clicks: ${clickCount}`);

  try {
    const result = await firecrawl.v1.scrapeUrl(URL, {
      formats: ['html'],
      actions: actions,
      onlyMainContent: false,
    });

    if (!result.success) {
      throw new Error(result.error || 'Scrape failed');
    }

    console.log(`   ✅ Scrape completed\n`);
    return result;

  } catch (error) {
    console.error(`   ❌ Error: ${error.message}\n`);
    throw error;
  }
}

async function scrapeAllIPOs() {
  console.log('\n═════════════════════════════════════════════');
  console.log('🔍 IPO PULSE INDIA - MULTI-CLICK SCRAPER');
  console.log('═════════════════════════════════════════════');
  console.log(`URL: ${URL}`);
  console.log(`Pages to navigate: ${PAGES_TO_CLICK}`);
  console.log('═════════════════════════════════════════════\n');

  try {
    const result = await scrapeWithMultipleClicks(PAGES_TO_CLICK);

    console.log('📊 Parsing scraped data...');
    const ipos = parseIPOTable(result.html || '');
    console.log(`   Found ${ipos.length} IPO records\n`);

    // Transform
    const transformedIPOs = ipos.map((ipo, idx) => ({
      id: `ipo-${idx}-${Date.now()}`,
      companyName: ipo.companyName,
      symbol: ipo.companyName.split(' ').map(w => w[0]).join('').substring(0, 4).toUpperCase() || 'XXXX',
      type: 'Mainboard',
      status: mapStatus(ipo.status),
      exchange: 'BSE',
      saleType: 'Book Built Issue',
      priceBand: ipo.priceBand || 'TBD',
      priceLow: 0,
      priceHigh: 0,
      issueSize: ipo.issueSize || 'TBD',
      issueSizeShares: 0,
      lotSize: 1,
      faceValue: 10,
      dates: { openDate: 'TBD', closeDate: 'TBD', allotmentDate: 'TBD', listingDate: 'TBD' },
      gmp: 0,
      gmpUpdated: new Date().toISOString(),
      gmpTrend: [],
      marketLots: [],
      reservation: [],
      financialHistory: [],
      kpis: [],
      promoters: { names: [], holdings: { preIssue: 'TBD', postIssue: 'TBD' } },
      objectives: [],
      subscription: { current: [], history: [], total: 0 },
      contact: {
        company: { name: ipo.companyName, address: 'TBD', phone: 'TBD', email: 'TBD', website: 'TBD' },
        registrar: { name: 'TBD', address: 'TBD', phone: 'TBD', email: 'TBD', website: 'TBD' },
      },
      sector: 'TBD',
      description: `${ipo.companyName}. Status: ${ipo.status}.`,
      strengths: [],
      risks: [],
      verdict: 'Neutral',
      financials: { revenue: 'TBD', profitAfterTax: 'TBD', netWorth: 'TBD', eps: 'TBD', peRatioPre: 'TBD', peRatioPost: 'TBD', roe: 'TBD' },
      leadManager: 'TBD',
      registrar: 'TBD',
    }));

    // Deduplicate
    const uniqueIPOs = [];
    const seen = new Set();
    for (const ipo of transformedIPOs) {
      const key = ipo.companyName.toLowerCase().trim();
      if (!seen.has(key)) {
        seen.add(key);
        uniqueIPOs.push(ipo);
      }
    }

    console.log(`   ✅ Unique companies: ${uniqueIPOs.length}\n`);

    // Save
    fs.writeFileSync(path.join(__dirname, '../scrapedIPOs.json'), JSON.stringify(uniqueIPOs, null, 2));

    console.log('═════════════════════════════════════════════');
    console.log('💾 SAVED: scrapedIPOs.json');
    console.log(`📊 Total: ${uniqueIPOs.length} IPOs`);
    console.log('═════════════════════════════════════════════\n');

    if (uniqueIPOs.length > 0) {
      console.log('📌 Sample:\n');
      uniqueIPOs.slice(0, 15).forEach((ipo, i) => {
        console.log(`  ${i + 1}. ${ipo.companyName}`);
      });
      if (uniqueIPOs.length > 15) console.log(`\n  ... and ${uniqueIPOs.length - 15} more\n`);
    }

    console.log('✨ Done!\n');

  } catch (error) {
    console.error('❌ Fatal:', error.message);
    process.exit(1);
  }
}

function parseIPOTable(html) {
  const ipos = [];
  const rows = html.match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) || [];

  rows.forEach((row, i) => {
    if (i === 0) return;
    const cells = row.match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || [];
    if (cells.length < 2) return;

    const getText = (cell) => cell.replace(/<[^>]*>/g, '').replace(/&[^;]+;/g, ' ').trim().substring(0, 300);

    const ipo = {
      companyName: getText(cells[0] || ''),
      status: getText(cells[1] || ''),
      filingDate: getText(cells[2] || ''),
      issueSize: getText(cells[3] || ''),
      priceBand: cells[4] ? getText(cells[4]) : null,
    };

    if (ipo.companyName && ipo.companyName.length > 2) {
      ipos.push(ipo);
    }
  });

  return ipos;
}

function mapStatus(s) {
  s = s.toLowerCase();
  if (s.includes('filed') || s.includes('drhp') || s.includes('sebi')) return 'Upcoming';
  if (s.includes('open')) return 'Open';
  if (s.includes('closed')) return 'Closed';
  if (s.includes('listed')) return 'Listed';
  return 'Upcoming';
}

scrapeAllIPOs().catch(err => {
  console.error('Fatal:', err);
  process.exit(1);
});
