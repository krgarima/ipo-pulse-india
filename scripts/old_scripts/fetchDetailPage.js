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

// First IPO detail page URL (found from list page)
const DETAIL_URL = 'https://www.chittorgarh.com/ipo/fractal-industries-ipo/2780/';

async function fetchDetailPage() {
  console.log('\n═══════════════════════════════════════════════');
  console.log('🔍 FETCHING IPO DETAIL PAGE');
  console.log('═══════════════════════════════════════════════\n');
  console.log(`📍 URL: ${DETAIL_URL}\n`);

  const result = await firecrawl.v1.scrapeUrl(DETAIL_URL, {
    formats: ['markdown', 'html'],
    actions: [
      { type: 'wait', milliseconds: 3000 },
      { type: 'scroll', direction: 'down' },
      { type: 'wait', milliseconds: 1000 },
    ],
  });

  console.log('✅ Page fetched successfully!\n');

  // Save raw HTML for analysis
  fs.writeFileSync(path.join(__dirname, '../detailPage.html'), result.html || '');
  console.log('💾 Saved raw HTML to detailPage.html');

  // Save markdown for readability
  fs.writeFileSync(path.join(__dirname, '../detailPage.md'), result.markdown || '');
  console.log('💾 Saved markdown to detailPage.md\n');

  // Parse and extract key data
  const data = parseDetailPage(result.html || '');

  console.log('───────────────────────────────────────────────');
  console.log('📊 EXTRACTED DATA:');
  console.log('───────────────────────────────────────────────\n');

  console.log('📌 Basic Info:');
  Object.entries(data.basicInfo).forEach(([key, value]) => {
    if (value) console.log(`   ${key}: ${value}`);
  });

  console.log('\n📌 Dates:');
  Object.entries(data.dates).forEach(([key, value]) => {
    if (value) console.log(`   ${key}: ${value}`);
  });

  console.log('\n📌 Price/Size:');
  Object.entries(data.priceSize).forEach(([key, value]) => {
    if (value) console.log(`   ${key}: ${value}`);
  });

  console.log('\n📌 Other Fields Found:');
  data.otherFields.forEach(field => console.log(`   - ${field}`));

  // Save extracted data
  fs.writeFileSync(
    path.join(__dirname, '../detailPageData.json'),
    JSON.stringify(data, null, 2)
  );
  console.log('\n💾 Saved extracted data to detailPageData.json');

  return data;
}

function parseDetailPage(html) {
  const data = {
    basicInfo: {},
    dates: {},
    priceSize: {},
    otherFields: [],
  };

  // Helper to extract text between tags
  const extractValue = (label) => {
    // Try multiple patterns
    const patterns = [
      new RegExp(`${label}[:\\s]*</[^>]+>\\s*<[^>]+>([^<]+)`, 'i'),
      new RegExp(`${label}[:\\s]*([^<]+)<`, 'i'),
      new RegExp(`>${label}<[^>]*>[^<]*<[^>]*>([^<]+)`, 'i'),
    ];
    for (const regex of patterns) {
      const match = html.match(regex);
      if (match && match[1]) {
        return match[1].trim();
      }
    }
    return null;
  };

  // Extract basic info
  data.basicInfo.companyName = extractValue('Company Name') || extractValue('IPO Name');
  data.basicInfo.exchange = extractValue('Exchange');
  data.basicInfo.issueType = extractValue('Issue Type');
  data.basicInfo.sector = extractValue('Sector');
  data.basicInfo.registrar = extractValue('Registrar');
  data.basicInfo.leadManager = extractValue('Lead Manager');

  // Extract dates
  data.dates.openDate = extractValue('Open Date') || extractValue('IPO Open');
  data.dates.closeDate = extractValue('Close Date') || extractValue('IPO Close');
  data.dates.allotmentDate = extractValue('Allotment Date');
  data.dates.listingDate = extractValue('Listing Date');
  data.dates.creditDate = extractValue('Credit.*Demat');

  // Extract price/size info
  data.priceSize.priceRange = extractValue('Price Band') || extractValue('Price Range');
  data.priceSize.issueSize = extractValue('Issue Size');
  data.priceSize.lotSize = extractValue('Lot Size') || extractValue('Market Lot');
  data.priceSize.faceValue = extractValue('Face Value');
  data.priceSize.freshIssue = extractValue('Fresh Issue');
  data.priceSize.offerForSale = extractValue('Offer For Sale');

  // Find all table rows to see what fields exist
  const tableRows = html.match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) || [];
  const labels = new Set();

  tableRows.forEach(row => {
    const thMatch = row.match(/<th[^>]*>([\s\S]*?)<\/th>/i);
    const tdMatch = row.match(/<td[^>]*>([\s\S]*?)<\/td>/gi);

    if (thMatch) {
      const label = thMatch[1].replace(/<[^>]*>/g, '').trim();
      if (label.length > 2 && label.length < 50) {
        labels.add(label);
      }
    }
    if (tdMatch && tdMatch[0]) {
      const label = tdMatch[0].replace(/<[^>]*>/g, '').trim();
      if (label.length > 2 && label.length < 50 && !label.match(/^\d/)) {
        labels.add(label);
      }
    }
  });

  data.otherFields = [...labels].slice(0, 30);

  return data;
}

fetchDetailPage().catch(console.error);
