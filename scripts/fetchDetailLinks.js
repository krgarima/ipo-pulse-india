#!/usr/bin/env node

import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { Firecrawl } from 'firecrawl';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env.local') });

const firecrawl = new Firecrawl({ apiKey: process.env.FIRECRAWL_API_KEY });
const URL = 'https://www.chittorgarh.com/report/upcoming-ipos-drhp-filed/158/all/';

async function findDetailLinks() {
  console.log('\n🔍 Fetching IPO list page to find detail links...\n');

  const result = await firecrawl.v1.scrapeUrl(URL, {
    formats: ['html'],
    actions: [
      { type: 'wait', milliseconds: 3000 },
      { type: 'scroll', direction: 'down' },
    ],
  });

  const html = result.html || '';

  // Find all anchor tags with hrefs in the table
  const linkRegex = /<a[^>]+href="([^"]*ipo[^"]*)"[^>]*>([^<]*)<\/a>/gi;
  const links = [];
  let match;

  while ((match = linkRegex.exec(html)) !== null) {
    links.push({
      url: match[1],
      text: match[2].trim()
    });
  }

  console.log(`📋 Found ${links.length} IPO links:\n`);

  // Show unique URL patterns
  const uniqueUrls = [...new Set(links.map(l => l.url))];
  uniqueUrls.slice(0, 10).forEach((url, i) => {
    const link = links.find(l => l.url === url);
    console.log(`${i+1}. ${link.text}`);
    console.log(`   URL: ${url}\n`);
  });

  return links;
}

findDetailLinks().catch(console.error);
