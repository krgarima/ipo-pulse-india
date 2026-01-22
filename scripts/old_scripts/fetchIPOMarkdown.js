#!/usr/bin/env node

/**
 * Fetch IPO Detail Page as Markdown
 *
 * Usage:
 *   node scripts/fetchIPOMarkdown.js [url]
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

// Default: Gabion Technologies IPO
const DEFAULT_URL = 'https://www.chittorgarh.com/ipo/gabion-technologies-india-ipo/2277/';
const url = process.argv[2] || DEFAULT_URL;

async function fetchMarkdown() {
  console.log('\n📄 Fetching IPO Detail Page as Markdown...\n');
  console.log(`   URL: ${url}\n`);

  const result = await firecrawl.v1.scrapeUrl(url, {
    formats: ['markdown'],
    actions: [
      { type: 'wait', milliseconds: 3000 },
      { type: 'scroll', direction: 'down' },
      { type: 'wait', milliseconds: 1000 },
    ],
  });

  const markdown = result.markdown || '';

  // Extract company name from URL for filename
  const slugMatch = url.match(/\/ipo\/([^/]+)\//);
  const slug = slugMatch ? slugMatch[1] : 'ipo-detail';
  const filename = `${slug}.md`;

  // Save to data folder
  const outputDir = path.join(__dirname, '../data/markdown');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, filename);
  fs.writeFileSync(outputPath, markdown);

  console.log(`   ✓ Saved to: ${outputPath}`);
  console.log(`   ✓ Size: ${(markdown.length / 1024).toFixed(2)} KB\n`);

  // Show preview
  console.log('   Preview (first 1000 chars):\n');
  console.log('   ' + '─'.repeat(50));
  console.log(markdown.substring(0, 1000).split('\n').map(l => '   ' + l).join('\n'));
  console.log('   ' + '─'.repeat(50) + '\n');

  return markdown;
}

fetchMarkdown().catch(console.error);
