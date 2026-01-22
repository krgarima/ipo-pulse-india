#!/usr/bin/env node

/**
 * IPO Scraper with Detail Page Links
 *
 * This scraper extracts IPO list data AND detail page URLs,
 * creating a join between the list and detail pages.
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
    return parseIPOsWithLinks(result.html || '');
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
    return parseIPOsWithLinks(result.html || '');
  });
}

/**
 * Main scraping function
 */
async function scrapeAllPages() {
  console.log('\n═══════════════════════════════════════════════');
  console.log('🔍 IPO SCRAPER WITH DETAIL PAGE LINKS');
  console.log('═══════════════════════════════════════════════\n');
  console.log(`📍 URL: ${URL}\n`);

  const allIPOs = [];
  const seen = new Set();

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
    return newCount;
  };

  try {
    console.log('📄 Scraping Page 1...');
    const page1 = await scrapePage1();
    addIPOs(page1, 'Page 1');

    console.log('📄 Scraping Page 2...');
    const page2 = await scrapePage2();
    addIPOs(page2, 'Page 2');

  } catch (error) {
    console.log(`\n   ✗ Error: ${error.message}`);
  }

  console.log('\n───────────────────────────────────────────────');
  console.log(`📊 Total unique IPOs scraped: ${allIPOs.length}`);

  // Count IPOs with detail URLs
  const withUrls = allIPOs.filter(ipo => ipo.detailUrl).length;
  console.log(`🔗 IPOs with detail URLs: ${withUrls}`);
  console.log('───────────────────────────────────────────────\n');

  // Save to file
  const outputPath = path.join(__dirname, '../scrapedIPOs.json');
  fs.writeFileSync(outputPath, JSON.stringify(allIPOs, null, 2));
  console.log(`💾 Saved to: ${outputPath}`);

  // Show sample
  console.log('\n📋 Sample IPOs with URLs:');
  allIPOs.slice(0, 5).forEach((ipo, i) => {
    console.log(`   ${i+1}. ${ipo.companyName}`);
    console.log(`      URL: ${ipo.detailUrl || 'N/A'}`);
  });

  return allIPOs;
}

/**
 * Parse IPO table from HTML - extracts both data AND detail page URLs
 */
function parseIPOsWithLinks(html) {
  const ipos = [];
  const rows = html.match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) || [];

  rows.forEach((row, i) => {
    if (i === 0) return; // Skip header
    const cells = row.match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || [];
    if (cells.length < 2) return;

    const firstCell = cells[0] || '';

    // Extract detail URL from the first cell's anchor tag
    const urlMatch = firstCell.match(/href="(https:\/\/www\.chittorgarh\.com\/ipo\/[^"]+)"/i);
    const detailUrl = urlMatch ? urlMatch[1] : null;

    const getText = (c) => c.replace(/<[^>]*>/g, '').replace(/&[^;]+;/g, ' ').trim();
    const name = getText(firstCell);

    if (name.length > 2) {
      ipos.push({
        companyName: name,
        status: getText(cells[1] || ''),
        filingDate: getText(cells[2] || ''),
        issueSize: getText(cells[3] || ''),
        detailUrl: detailUrl,
      });
    }
  });

  return ipos;
}

// Run the scraper
scrapeAllPages().catch(console.error);
