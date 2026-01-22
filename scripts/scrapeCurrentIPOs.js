#!/usr/bin/env node

/**
 * CURRENT IPOs SCRAPER
 * ====================
 * Scrapes Current IPOs from chittorgarh.com with full detail page data
 * Follows IPO_DATA_FIELDS.md specification for database-ready JSON output
 *
 * Usage:
 *   node scripts/scrapeCurrentIPOs.js
 *   MAX_DETAILS=10 node scripts/scrapeCurrentIPOs.js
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

// Configuration
const LIST_URL = 'https://www.chittorgarh.com/report/ipo-in-india-list-main-board-sme/82/all/?year=2026';
const MAX_DETAILS = parseInt(process.env.MAX_DETAILS || '5', 10);
const OUTPUT_DIR = path.join(__dirname, '../data');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

/**
 * Retry wrapper for API calls
 */
async function withRetry(fn, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === retries - 1) throw error;
      console.log(`     Retry ${i + 1}/${retries}...`);
      await new Promise(r => setTimeout(r, 2000));
    }
  }
}

/**
 * STEP 1: Scrape IPO List Page
 */
async function scrapeIPOList() {
  console.log('\n📋 STEP 1: Scraping IPO List...\n');
  console.log(`   URL: ${LIST_URL}\n`);

  const result = await withRetry(async () => {
    return await firecrawl.v1.scrapeUrl(LIST_URL, {
      formats: ['html'],
      actions: [
        { type: 'wait', milliseconds: 3000 },
        { type: 'scroll', direction: 'down' },
        { type: 'wait', milliseconds: 2000 },
      ],
    });
  });

  const ipos = parseIPOList(result.html || '');
  console.log(`   ✓ Found ${ipos.length} IPOs\n`);

  return ipos;
}

/**
 * Parse IPO list from HTML
 */
function parseIPOList(html) {
  const ipos = [];
  const rows = html.match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) || [];

  rows.forEach((row, i) => {
    if (i === 0) return; // Skip header

    const cells = row.match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || [];
    if (cells.length < 3) return;

    const firstCell = cells[0] || '';

    // Extract detail URL
    const urlMatch = firstCell.match(/href="(https:\/\/www\.chittorgarh\.com\/ipo\/[^"]+)"/i);
    const detailUrl = urlMatch ? urlMatch[1] : null;

    // Extract IPO type from badge class
    let ipoType = 'Mainboard';
    if (firstCell.includes('badge-info') || firstCell.toLowerCase().includes('sme')) {
      ipoType = 'SME';
    }

    const getText = (c) => c.replace(/<[^>]*>/g, '').replace(/&[^;]+;/g, ' ').trim();
    let name = getText(firstCell);

    // Clean up status badges from name
    name = name.replace(/\s*(SME|Mainboard|O|CT|P|T)\s*$/gi, '').trim();
    name = name.replace(/IPO\s+(O|CT|P|T)$/i, 'IPO').trim();

    if (name.length > 2 && detailUrl) {
      ipos.push({
        companyName: name,
        ipoType: ipoType,
        openDate: getText(cells[1] || ''),
        closeDate: getText(cells[2] || ''),
        issuePrice: getText(cells[3] || ''),
        issueSize: getText(cells[4] || ''),
        status: getText(cells[5] || ''),
        detailUrl: detailUrl,
      });
    }
  });

  return ipos;
}

/**
 * STEP 2: Fetch Detail Page for an IPO
 */
async function fetchDetailPage(ipo) {
  const result = await withRetry(async () => {
    return await firecrawl.v1.scrapeUrl(ipo.detailUrl, {
      formats: ['html'],
      actions: [
        { type: 'wait', milliseconds: 3000 },
        { type: 'scroll', direction: 'down' },
        { type: 'wait', milliseconds: 1000 },
      ],
    });
  });

  return parseDetailPage(result.html || '', ipo);
}

/**
 * Parse detail page - following IPO_DATA_FIELDS.md specification
 */
function parseDetailPage(html, listData) {
  const data = {
    // ═══════════════════════════════════════════════════════════════
    // 1. COMPANY INFORMATION
    // ═══════════════════════════════════════════════════════════════
    companyInfo: {
      companyName: listData.companyName,
      stockSymbol: extractSymbol(listData.companyName),
      exchange: extractValue(html, 'Listing At') || 'BSE',
      ipoType: listData.ipoType,
      saleType: extractValue(html, 'Sale Type') || extractValue(html, 'Issue Type'),
      sector: extractValue(html, 'Sector'),
      incorporationYear: null,
    },

    // ═══════════════════════════════════════════════════════════════
    // 2. PRICING & VALUATION
    // ═══════════════════════════════════════════════════════════════
    pricing: {
      priceBandLow: extractNumber(extractValue(html, 'Price Band')?.split('-')[0]),
      priceBandHigh: extractNumber(extractValue(html, 'Price Band')?.split('-')[1]),
      faceValue: extractNumber(extractValue(html, 'Face Value')),
      issuePrice: extractNumber(listData.issuePrice),
      listingPrice: extractNumber(extractValue(html, 'Listing Price')),
      currentPrice: null,
      gmp: extractNumber(extractValue(html, 'GMP')),
      priceChange: null,
      priceChangePercent: null,
      firstDayHigh: null,
      firstDayLow: null,
    },

    // ═══════════════════════════════════════════════════════════════
    // 3. ISSUE STRUCTURE
    // ═══════════════════════════════════════════════════════════════
    issueStructure: {
      issueSize: listData.issueSize || extractValue(html, 'Total Issue Size'),
      issueSizeShares: extractNumber(extractValue(html, 'Total Issue Size')?.match(/[\d,]+/)?.[0]),
      lotSize: extractNumber(extractValue(html, 'Lot Size') || extractValue(html, 'Market Lot')),
      minInvestment: null,
      employeeDiscount: null,
      freshIssueAmount: extractValue(html, 'Fresh Issue'),
      freshIssueShares: null,
      ofsAmount: extractValue(html, 'Offer For Sale'),
      ofsShares: null,
    },

    // ═══════════════════════════════════════════════════════════════
    // 4. FINANCIAL HISTORY
    // ═══════════════════════════════════════════════════════════════
    financialHistory: extractFinancialHistory(html),

    // ═══════════════════════════════════════════════════════════════
    // 5. FINANCIAL RATIOS & MULTIPLES
    // ═══════════════════════════════════════════════════════════════
    financialRatios: {
      peRatioPreIPO: extractNumber(extractValue(html, 'P/E')),
      peRatioPostIPO: null,
      roe: extractNumber(extractValue(html, 'ROE')),
      debtToEquity: extractNumber(extractValue(html, 'Debt/Equity') || extractValue(html, 'Debt to Equity')),
      roce: extractNumber(extractValue(html, 'ROCE')),
      patMargin: extractNumber(extractValue(html, 'PAT Margin')),
      priceToBook: null,
      ronw: extractNumber(extractValue(html, 'RoNW')),
      ebitdaMargin: extractNumber(extractValue(html, 'EBITDA Margin')),
      eps: extractNumber(extractValue(html, 'EPS')),
    },

    // ═══════════════════════════════════════════════════════════════
    // 6. SUBSCRIPTION DATA
    // ═══════════════════════════════════════════════════════════════
    subscription: extractSubscriptionData(html),

    // ═══════════════════════════════════════════════════════════════
    // 7. RESERVATION CATEGORIES
    // ═══════════════════════════════════════════════════════════════
    reservation: extractReservation(html),

    // ═══════════════════════════════════════════════════════════════
    // 8. MARKET LOT DETAILS
    // ═══════════════════════════════════════════════════════════════
    marketLots: extractMarketLots(html),

    // ═══════════════════════════════════════════════════════════════
    // 9. ANCHOR INVESTOR DETAILS
    // ═══════════════════════════════════════════════════════════════
    anchorInvestors: {
      anchorBidDate: extractValue(html, 'Anchor Bid'),
      anchorSharesOffered: null,
      anchorTotalAmount: null,
      anchorLockIn50: null,
      anchorLockInRemaining: null,
    },

    // ═══════════════════════════════════════════════════════════════
    // 10. PROMOTER HOLDINGS
    // ═══════════════════════════════════════════════════════════════
    promoterHoldings: {
      promoterNames: extractPromoterNames(html),
      preIssueHolding: extractNumber(extractValue(html, 'Promoter Holding')?.match(/[\d.]+/)?.[0]),
      postIssueHolding: null,
    },

    // ═══════════════════════════════════════════════════════════════
    // 11. IPO OBJECTIVES & USE OF FUNDS
    // ═══════════════════════════════════════════════════════════════
    objectives: extractObjectives(html),

    // ═══════════════════════════════════════════════════════════════
    // 12. IPO EXPENSES
    // ═══════════════════════════════════════════════════════════════
    expenses: null,

    // ═══════════════════════════════════════════════════════════════
    // 13. KEY DATES
    // ═══════════════════════════════════════════════════════════════
    keyDates: {
      biddingOpenDate: listData.openDate || extractValue(html, 'IPO Date')?.split(' to ')[0],
      biddingCloseDate: listData.closeDate || extractValue(html, 'IPO Date')?.split(' to ')[1],
      allotmentDate: extractValue(html, 'Allotment Date') || extractValue(html, 'Basis of Allot'),
      listingDate: extractValue(html, 'Listing Date'),
      refundDate: extractValue(html, 'Refund'),
      creditDate: extractValue(html, 'Credit'),
    },

    // ═══════════════════════════════════════════════════════════════
    // 14. TREND DATA
    // ═══════════════════════════════════════════════════════════════
    trendData: {
      gmpTrend: [],
      listingTrend: [],
    },

    // ═══════════════════════════════════════════════════════════════
    // 15. INVESTMENT ANALYSIS
    // ═══════════════════════════════════════════════════════════════
    investmentAnalysis: {
      strengths: extractStrengths(html),
      risks: extractRisks(html),
      verdict: null,
    },

    // ═══════════════════════════════════════════════════════════════
    // 16. PEER COMPARISON
    // ═══════════════════════════════════════════════════════════════
    peerComparison: extractPeerComparison(html),

    // ═══════════════════════════════════════════════════════════════
    // 17. CONTACT INFORMATION
    // ═══════════════════════════════════════════════════════════════
    contact: {
      company: {
        name: listData.companyName,
        address: extractCompanyAddress(html),
        phone: extractValue(html, 'Phone'),
        email: extractValue(html, 'Email'),
        website: extractValue(html, 'Website'),
      },
      registrar: extractRegistrarInfo(html),
      leadManagers: extractLeadManagers(html),
    },

    // ═══════════════════════════════════════════════════════════════
    // 18. ALLOTMENT CHECKING GUIDE
    // ═══════════════════════════════════════════════════════════════
    allotmentGuide: null,

    // ═══════════════════════════════════════════════════════════════
    // 19. DOCUMENTS
    // ═══════════════════════════════════════════════════════════════
    documents: extractDocuments(html),

    // ═══════════════════════════════════════════════════════════════
    // 20. ADDITIONAL INFORMATION
    // ═══════════════════════════════════════════════════════════════
    additionalInfo: {
      companyBackground: extractDescription(html),
      description: extractValue(html, 'About'),
      issueDetailText: null,
      reservationNote: null,
      faq: [],
    },

    // ═══════════════════════════════════════════════════════════════
    // METADATA
    // ═══════════════════════════════════════════════════════════════
    _metadata: {
      sourceUrl: listData.detailUrl,
      scrapedAt: new Date().toISOString(),
      status: listData.status,
    },
  };

  // Calculate minimum investment
  if (data.issueStructure.lotSize && data.pricing.priceBandHigh) {
    data.issueStructure.minInvestment = data.issueStructure.lotSize * data.pricing.priceBandHigh;
  }

  return data;
}

// ═══════════════════════════════════════════════════════════════════
// EXTRACTION HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════════════

function extractValue(html, label) {
  // Clean label for regex
  const escapedLabel = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const patterns = [
    // Table cell pattern: <td>Label</td><td>Value</td>
    new RegExp(`<td[^>]*>[^<]*${escapedLabel}[^<]*</td>\\s*<td[^>]*>([^<]+)`, 'i'),
    // Anchor pattern: >Label</a></td><td>Value
    new RegExp(`>${escapedLabel}</a></td>\\s*<td[^>]*>([^<]+)`, 'i'),
    // Simple pattern after label
    new RegExp(`${escapedLabel}[^<]*</[^>]+>\\s*</td>\\s*<td[^>]*>([^<]+)`, 'i'),
    // Pipe-separated (markdown tables)
    new RegExp(`\\|[^|]*${escapedLabel}[^|]*\\|\\s*([^|\\n]+)`, 'i'),
  ];

  for (const regex of patterns) {
    const match = html.match(regex);
    if (match && match[1]) {
      let value = match[1]
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&[^;]+;/g, ' ')
        .replace(/<[^>]*>/g, '')
        .trim();

      // Skip placeholder values
      if (value && value !== '[.]' && value.length > 0 && !value.startsWith('http')) {
        return value;
      }
    }
  }
  return null;
}

function extractNumber(str) {
  if (!str) return null;
  const cleaned = str.toString().replace(/[₹,%\s]/g, '').replace(/,/g, '');
  const num = parseFloat(cleaned);
  return isNaN(num) ? null : num;
}

function extractSymbol(companyName) {
  // Generate stock symbol from company name
  const words = companyName.replace(/Ltd\.?|IPO|Limited|Pvt\.?|Private/gi, '').trim().split(/\s+/);
  if (words.length === 1) {
    return words[0].substring(0, 4).toUpperCase();
  }
  return words.map(w => w[0]).join('').substring(0, 4).toUpperCase();
}

function extractFinancialHistory(html) {
  const history = [];

  // Look for financial tables
  const periodMatches = html.matchAll(/Period Ended[\s\S]*?(\d{1,2}\s+\w+\s+\d{4}|\d{4})/gi);
  const periods = [...periodMatches].map(m => m[1]);

  // Extract key metrics
  const assets = html.match(/Assets[\s\S]*?([\d.]+)/gi);
  const revenue = html.match(/Total Income[\s\S]*?([\d.]+)/gi);
  const pat = html.match(/Profit After Tax[\s\S]*?([\d.]+)/gi);
  const netWorth = html.match(/NET Worth[\s\S]*?([\d.]+)/gi);

  if (periods.length > 0) {
    periods.slice(0, 3).forEach((period, i) => {
      history.push({
        period: period,
        revenue: assets?.[i] ? extractNumber(assets[i]) : null,
        totalAssets: null,
        netWorth: netWorth?.[i] ? extractNumber(netWorth[i]) : null,
        profitAfterTax: pat?.[i] ? extractNumber(pat[i]) : null,
        reservesAndSurplus: null,
        totalBorrowing: null,
        ebitda: null,
      });
    });
  }

  return history.length > 0 ? history : null;
}

function extractSubscriptionData(html) {
  return {
    qibSubscription: extractNumber(extractValue(html, 'QIB')?.match(/[\d.]+x?/)?.[0]),
    niiSubscription: extractNumber(extractValue(html, 'NII')?.match(/[\d.]+x?/)?.[0]),
    retailSubscription: extractNumber(extractValue(html, 'Retail')?.match(/[\d.]+x?/)?.[0]),
    totalSubscription: extractNumber(extractValue(html, 'Total')?.match(/[\d.]+x?/)?.[0]),
    totalApplications: null,
    retailApplicationsPercent: null,
    bhniApplicationsPercent: null,
    shniApplicationsPercent: null,
    lastUpdated: null,
    history: [],
  };
}

function extractReservation(html) {
  const reservation = [];
  const categories = [
    { name: 'QIB', label: 'QIB Shares' },
    { name: 'NII', label: 'NII Shares' },
    { name: 'Retail', label: 'Retail Shares' },
    { name: 'Employee', label: 'Employee' },
    { name: 'Shareholder', label: 'Shareholder' },
  ];

  categories.forEach(cat => {
    const value = extractValue(html, cat.label);
    if (value) {
      reservation.push({
        categoryName: cat.name,
        allocationPercentage: extractNumber(value.match(/[\d.]+%?/)?.[0]),
        sharesOffered: null,
        maxAllottees: null,
        isMarketMaker: false,
      });
    }
  });

  return reservation.length > 0 ? reservation : null;
}

function extractMarketLots(html) {
  const lots = [];
  const lotSize = extractNumber(extractValue(html, 'Lot Size'));
  const priceHigh = extractNumber(extractValue(html, 'Price Band')?.split('-')[1]);

  if (lotSize && priceHigh) {
    for (let i = 1; i <= 5; i++) {
      lots.push({
        lotCategory: `${i} Lot${i > 1 ? 's' : ''}`,
        numberOfLots: i,
        sharesPerLot: lotSize * i,
        investmentAmount: lotSize * i * priceHigh,
      });
    }
  }

  return lots.length > 0 ? lots : null;
}

function extractPromoterNames(html) {
  const match = html.match(/promoter[s]?[\s\S]*?(Mr\.|Mrs\.|Ms\.)[^<]+(and[^<]+)?/i);
  if (match) {
    return match[0].split(/and|,/).map(n => n.trim()).filter(n => n.length > 2);
  }
  return [];
}

function extractObjectives(html) {
  const objectives = [];
  const objectiveSection = html.match(/Objects of the Issue[\s\S]*?<table[\s\S]*?<\/table>/i);

  if (objectiveSection) {
    const rows = objectiveSection[0].match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) || [];
    rows.forEach(row => {
      const cells = row.match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || [];
      if (cells.length >= 2) {
        const getText = (c) => c.replace(/<[^>]*>/g, '').trim();
        const desc = getText(cells[1] || cells[0]);
        const amt = getText(cells[2] || cells[1]);
        if (desc && desc.length > 3) {
          objectives.push({
            objectiveDescription: desc,
            amountAllocated: extractNumber(amt),
          });
        }
      }
    });
  }

  return objectives.length > 0 ? objectives : null;
}

function extractStrengths(html) {
  const strengths = [];
  const match = html.match(/Competitive Strengths[\s\S]*?(<ul[\s\S]*?<\/ul>|<li[\s\S]*?(?=<h|<div class))/i);
  if (match) {
    const items = match[0].match(/<li[^>]*>([\s\S]*?)<\/li>/gi) || [];
    items.forEach(item => {
      const text = item.replace(/<[^>]*>/g, '').trim();
      if (text.length > 5) strengths.push(text);
    });
  }
  return strengths.length > 0 ? strengths : null;
}

function extractRisks(html) {
  const risks = [];
  const match = html.match(/Risk[s]?[\s\S]*?(<ul[\s\S]*?<\/ul>|<li[\s\S]*?(?=<h|<div class))/i);
  if (match) {
    const items = match[0].match(/<li[^>]*>([\s\S]*?)<\/li>/gi) || [];
    items.forEach(item => {
      const text = item.replace(/<[^>]*>/g, '').trim();
      if (text.length > 5) risks.push(text);
    });
  }
  return risks.length > 0 ? risks : null;
}

function extractPeerComparison(html) {
  const peers = [];
  const peerSection = html.match(/Peer Comparison[\s\S]*?<table[\s\S]*?<\/table>/i);

  if (peerSection) {
    const rows = peerSection[0].match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) || [];
    rows.slice(1).forEach(row => { // Skip header
      const cells = row.match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || [];
      if (cells.length >= 2) {
        const getText = (c) => c.replace(/<[^>]*>/g, '').trim();
        peers.push({
          peerCompanyName: getText(cells[0]),
          peerPERatio: extractNumber(getText(cells[1])),
          peerPBRatio: null,
          peerROE: null,
          peerRevenue: null,
        });
      }
    });
  }

  return peers.length > 0 ? peers : null;
}

function extractCompanyAddress(html) {
  const match = html.match(/Address[\s\S]*?<\/strong>([\s\S]*?)(?:<\/div>|<br|<p)/i);
  if (match) {
    return match[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 300);
  }
  return null;
}

function extractRegistrarInfo(html) {
  const registrarSection = html.match(/IPO Registrar[\s\S]*?(?=<h|<div class="card")/i);
  if (registrarSection) {
    const nameMatch = registrarSection[0].match(/<a[^>]*>([^<]+)<\/a>/i);
    const phoneMatch = registrarSection[0].match(/(\d{10,}|\d{3,5}[-\s]?\d{6,8})/);
    const emailMatch = registrarSection[0].match(/[\w.-]+@[\w.-]+\.\w+/i);

    return {
      name: nameMatch ? nameMatch[1].trim() : null,
      address: null,
      phone: phoneMatch ? phoneMatch[0] : null,
      email: emailMatch ? emailMatch[0] : null,
      website: null,
    };
  }
  return null;
}

function extractLeadManagers(html) {
  const managers = [];
  const section = html.match(/Lead Manager[\s\S]*?(?=<h2|<div class="card-header")/i);
  if (section) {
    const links = section[0].match(/<a[^>]*>([^<]+)<\/a>/gi) || [];
    links.forEach(link => {
      const name = link.replace(/<[^>]*>/g, '').trim();
      if (name.length > 3 && !name.includes('Performance') && !name.includes('Report')) {
        managers.push(name);
      }
    });
  }
  return managers.length > 0 ? managers : null;
}

function extractDocuments(html) {
  const documents = {
    drhpUrl: null,
    rhpUrl: null,
    anchorDetailsUrl: null,
    otherDocuments: [],
  };

  // DRHP
  const drhpMatch = html.match(/href="([^"]*DRHP[^"]*\.pdf)"/i) ||
                    html.match(/href="([^"]*drhp[^"]*\.pdf)"/i) ||
                    html.match(/DRHP[\s\S]*?href="([^"]+\.pdf)"/i);
  if (drhpMatch) documents.drhpUrl = drhpMatch[1];

  // RHP
  const rhpMatch = html.match(/href="([^"]*RHP[^"]*\.pdf)"/i) ||
                   html.match(/href="([^"]*rhp[^"]*\.pdf)"/i) ||
                   html.match(/RHP[\s\S]*?href="([^"]+\.pdf)"/i);
  if (rhpMatch) documents.rhpUrl = rhpMatch[1];

  // Anchor Details
  const anchorMatch = html.match(/href="([^"]*anchor[^"]*\.pdf)"/i);
  if (anchorMatch) documents.anchorDetailsUrl = anchorMatch[1];

  // Other PDFs
  const pdfMatches = html.matchAll(/href="([^"]+\.pdf)"/gi);
  for (const match of pdfMatches) {
    const url = match[1];
    if (!documents.drhpUrl?.includes(url) &&
        !documents.rhpUrl?.includes(url) &&
        !documents.anchorDetailsUrl?.includes(url)) {
      documents.otherDocuments.push(url);
    }
  }

  return documents;
}

function extractDescription(html) {
  const match = html.match(/About [^<]+<\/h2>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/i);
  if (match) {
    return match[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 1000);
  }
  return null;
}

// ═══════════════════════════════════════════════════════════════════
// MAIN EXECUTION
// ═══════════════════════════════════════════════════════════════════

async function main() {
  console.log('\n══════════════════════════════════════════════════════════════');
  console.log('   CURRENT IPOs SCRAPER - Database Ready JSON Output');
  console.log('══════════════════════════════════════════════════════════════\n');

  try {
    // Step 1: Get IPO list
    const ipoList = await scrapeIPOList();

    // Save list to file
    const listPath = path.join(OUTPUT_DIR, 'ipoList.json');
    fs.writeFileSync(listPath, JSON.stringify(ipoList, null, 2));
    console.log(`   💾 IPO List saved to: ${listPath}\n`);

    // Step 2: Fetch details for each IPO
    console.log('📄 STEP 2: Fetching Detail Pages...\n');
    console.log(`   Will fetch details for ${Math.min(MAX_DETAILS, ipoList.length)} IPOs\n`);

    const ipoDetails = [];

    for (let i = 0; i < Math.min(MAX_DETAILS, ipoList.length); i++) {
      const ipo = ipoList[i];
      process.stdout.write(`   ${i + 1}. ${ipo.companyName.substring(0, 40)}...`);

      try {
        const detail = await fetchDetailPage(ipo);
        ipoDetails.push(detail);
        console.log(' ✓');
      } catch (error) {
        console.log(` ✗ ${error.message.substring(0, 50)}`);
      }

      // Delay between requests
      await new Promise(r => setTimeout(r, 1500));
    }

    // Save details to file
    const detailsPath = path.join(OUTPUT_DIR, 'ipoDetails.json');
    fs.writeFileSync(detailsPath, JSON.stringify(ipoDetails, null, 2));

    console.log('\n══════════════════════════════════════════════════════════════');
    console.log('   SCRAPING COMPLETE');
    console.log('══════════════════════════════════════════════════════════════\n');

    console.log(`   📋 IPOs in list:     ${ipoList.length}`);
    console.log(`   📄 Details fetched:  ${ipoDetails.length}`);
    console.log(`   📁 Output directory: ${OUTPUT_DIR}\n`);

    console.log('   Files created:');
    console.log(`   • ipoList.json    - Basic list of all IPOs`);
    console.log(`   • ipoDetails.json - Full details (DB ready format)\n`);

    // Show sample
    if (ipoDetails.length > 0) {
      const sample = ipoDetails[0];
      console.log('   Sample IPO Data:');
      console.log(`   ├─ Company: ${sample.companyInfo.companyName}`);
      console.log(`   ├─ Type: ${sample.companyInfo.ipoType}`);
      console.log(`   ├─ Exchange: ${sample.companyInfo.exchange}`);
      console.log(`   ├─ Price Band: ₹${sample.pricing.priceBandLow}-${sample.pricing.priceBandHigh}`);
      console.log(`   ├─ Lot Size: ${sample.issueStructure.lotSize}`);
      console.log(`   ├─ Documents: DRHP=${sample.documents.drhpUrl ? '✓' : '✗'}, RHP=${sample.documents.rhpUrl ? '✓' : '✗'}`);
      console.log(`   └─ Registrar: ${sample.contact.registrar?.name || 'N/A'}\n`);
    }

  } catch (error) {
    console.error('\n   ❌ Error:', error.message);
    process.exit(1);
  }
}

main();
