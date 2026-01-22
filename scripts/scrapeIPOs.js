#!/usr/bin/env node

import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Firecrawl } from 'firecrawl';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env.local') });

const firecrawl = new Firecrawl({ apiKey: process.env.FIRECRAWL_API_KEY });
const URL = 'https://www.chittorgarh.com/report/upcoming-ipos-drhp-filed/158/all/';
const NEXT_BUTTON_SELECTOR = 'li.page-item:last-child button.page-link';

/**
 * Retry wrapper for API calls
 */
async function withRetry(fn, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === retries - 1) throw error;
      console.log(`     Retry ${i + 1}/${retries - 1}...`);
      await new Promise(r => setTimeout(r, 2000));
    }
  }
}

/**
 * Scrape page 1 (no clicks needed)
 */
async function scrapePage1() {
  return withRetry(async () => {
    const result = await firecrawl.v1.scrapeUrl(URL, {
      formats: ['html'],
      actions: [
        { type: 'wait', milliseconds: 3000 },
        { type: 'scroll', direction: 'down' },
        { type: 'wait', milliseconds: 1000 },
      ],
    });
    return { ipos: parseIPOs(result.html || ''), html: result.html };
  });
}

/**
 * Scrape page 2 (1 click on Next)
 */
async function scrapePage2() {
  return withRetry(async () => {
    const result = await firecrawl.v1.scrapeUrl(URL, {
      formats: ['html'],
      actions: [
        { type: 'wait', milliseconds: 3000 },
        { type: 'scroll', direction: 'down' },
        { type: 'wait', milliseconds: 1000 },
        { type: 'click', selector: NEXT_BUTTON_SELECTOR },
        { type: 'wait', milliseconds: 3000 },
      ],
    });
    return { ipos: parseIPOs(result.html || ''), html: result.html };
  });
}

/**
 * Scrape page 3 (2 clicks on Next)
 */
async function scrapePage3() {
  return withRetry(async () => {
    const result = await firecrawl.v1.scrapeUrl(URL, {
      formats: ['html'],
      actions: [
        { type: 'wait', milliseconds: 3000 },
        { type: 'scroll', direction: 'down' },
        { type: 'wait', milliseconds: 1000 },
        { type: 'click', selector: NEXT_BUTTON_SELECTOR },
        { type: 'wait', milliseconds: 2000 },
        { type: 'click', selector: NEXT_BUTTON_SELECTOR },
        { type: 'wait', milliseconds: 3000 },
      ],
    });
    return { ipos: parseIPOs(result.html || ''), html: result.html };
  });
}

/**
 * Main scraping function - scrapes pages 1, 2, and 3 separately
 */
async function scrapeAllPages() {
  console.log('\n═══════════════════════════════════════════════');
  console.log('🔍 IPO PULSE INDIA - PAGINATION SCRAPER');
  console.log('═══════════════════════════════════════════════\n');
  console.log(`📍 URL: ${URL}\n`);

  const allIPOs = [];
  const seen = new Set();

  // Helper to add IPOs and track unique ones
  const addIPOs = (ipos, pageName) => {
    let newCount = 0;
    for (const ipo of ipos) {
      const key = ipo.companyName.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        allIPOs.push(ipo);
        newCount++;
      }
    }
    console.log(`   ✓ ${pageName}: ${ipos.length} IPOs found (${newCount} new unique)`);
    if (ipos.length > 0) {
      console.log(`     First: ${ipos[0].companyName}`);
      console.log(`     Last: ${ipos[ipos.length-1].companyName}\n`);
    }
    return newCount;
  };

  try {
    // Page 1
    console.log('📄 Scraping Page 1...');
    const page1 = await scrapePage1();
    addIPOs(page1.ipos, 'Page 1');

    // Page 2
    console.log('📄 Scraping Page 2...');
    const page2 = await scrapePage2();
    const page2New = addIPOs(page2.ipos, 'Page 2');

    // Page 3 (only if page 2 had new IPOs)
    if (page2New > 0) {
      console.log('📄 Scraping Page 3...');
      const page3 = await scrapePage3();
      addIPOs(page3.ipos, 'Page 3');
    }

  } catch (error) {
    console.log(`\n   ✗ Error: ${error.message}`);
  }

  console.log('───────────────────────────────────────────────');
  console.log(`📊 Total unique IPOs scraped: ${allIPOs.length}`);
  console.log('───────────────────────────────────────────────\n');

  // Save to file
  const outputPath = path.join(__dirname, '../scrapedIPOs.json');
  fs.writeFileSync(outputPath, JSON.stringify(allIPOs, null, 2));
  console.log(`💾 Saved to: ${outputPath}`);

  // Show sample of data
  console.log('\n📋 First 5 IPOs:');
  allIPOs.slice(0, 5).forEach((ipo, i) => {
    console.log(`   ${i+1}. ${ipo.companyName}`);
  });
  console.log('\n📋 Last 5 IPOs:');
  allIPOs.slice(-5).forEach((ipo, i) => {
    console.log(`   ${allIPOs.length - 4 + i}. ${ipo.companyName}`);
  });

  return allIPOs;
}

/**
 * Parse IPO table from HTML
 */
function parseIPOs(html) {
  const ipos = [];
  const rows = html.match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) || [];

  rows.forEach((row, i) => {
    if (i === 0) return; // Skip header
    const cells = row.match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || [];
    if (cells.length < 2) return;

    const getText = (c) => c.replace(/<[^>]*>/g, '').replace(/&[^;]+;/g, ' ').trim();
    const name = getText(cells[0] || '');

    if (name.length > 2) {
      ipos.push({
        companyName: name,
        status: getText(cells[1] || ''),
        filingDate: getText(cells[2] || ''),
        issueSize: getText(cells[3] || ''),
      });
    }
  });

  return ipos;
}

// Run the scraper
scrapeAllPages().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
