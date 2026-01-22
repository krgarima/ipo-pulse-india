# IPO DATA - SOURCE COMPARISON
## IPO Alerts API vs Required Fields

**Last Updated:** 2026-01-15
**Purpose:** Identify which fields can be sourced from API vs manual collection

---

## AVAILABLE FROM IPO ALERTS API ✅

### Basic Information
- ✅ `id` - Company ID
- ✅ `name` - Company Name
- ✅ `symbol` - Stock Symbol
- ✅ `slug` - URL slug
- ✅ `type` - IPO Type (Mainboard/SME)
- ✅ `logo` - Company Logo URL
- ✅ `status` - IPO Status

### Timeline
- ✅ `startDate` - Bidding Open Date
- ✅ `endDate` - Bidding Close Date
- ✅ `listingDate` - Listing Date
- ✅ `schedule` - Full schedule object

### Pricing
- ✅ `priceRange` - Price Band (low/high)
- ✅ `minQty` - Lot Size (minimum quantity)
- ✅ `minAmount` - Minimum Investment
- ✅ `issueSize` - Total Issue Size

### Performance Metrics
- ✅ `listingGain` - Price gain at listing (%)
- ✅ `gmp` - Grey Market Premium (Premium addon, Pro plan)
  - Min, Max, Mean, Median, Mode of GMP
  - Sources of GMP data

### Content
- ✅ `about` - Company Description
- ✅ `strengths` - Investment Strengths (list)
- ✅ `risks` - Investment Risks (list)
- ✅ `mediaCoverageLinks` - News/Media Links

### External Documents
- ✅ `prospectusUrl` - Prospectus Link
- ✅ `nseInfoUrl` - NSE Information URL
- ✅ `infoUrl` - General Info URL

---

## NOT AVAILABLE FROM API ❌

### Company Details
- ❌ Exchange (BSE/NSE/BSE SME/NSE SME)
- ❌ Sale Type (Book Built/Fixed Price, etc.)
- ❌ Sector Classification
- ❌ Incorporation Year
- ❌ Company Logo (avatar/initials)

### Detailed Pricing
- ❌ Issue Price (final settled price)
- ❌ Listing Price (exact opening price)
- ❌ Current Share Price
- ❌ Price Change (absolute ₹)
- ❌ Price Change Percentage
- ❌ First Day High
- ❌ First Day Low
- ❌ Face Value

### Issue Structure Details
- ❌ Issue Size in Shares (numeric)
- ❌ Employee Discount
- ❌ Fresh Issue Amount (₹ Crore)
- ❌ Fresh Issue Shares
- ❌ Offer for Sale (OFS) Amount
- ❌ Offer for Sale (OFS) Shares

### Financial Data
- ❌ Revenue (historical and current)
- ❌ Total Assets
- ❌ Net Worth
- ❌ Profit After Tax (PAT)
- ❌ Reserves & Surplus
- ❌ Total Borrowing
- ❌ EBITDA
- ❌ All Financial History (year-wise data)

### Financial Ratios
- ❌ P/E Ratio (Pre-IPO)
- ❌ P/E Ratio (Post-IPO)
- ❌ ROE (Return on Equity)
- ❌ Debt-to-Equity Ratio
- ❌ ROCE
- ❌ PAT Margin (%)
- ❌ Price to Book Ratio
- ❌ RONW
- ❌ EBITDA Margin (%)
- ❌ EPS

### Subscription Data
- ❌ QIB Subscription Multiple
- ❌ NII Subscription Multiple
- ❌ Retail Subscription Multiple
- ❌ Total Subscription Multiple
- ❌ Total Applications Received
- ❌ Retail/BHNI/SHNI Application %
- ❌ Subscription History (daily trend)
- ❌ Last Updated timestamp

### Reservation Categories
- ❌ Category Names (QIB, NII, Retail, etc.)
- ❌ Allocation Percentage
- ❌ Shares Offered per category
- ❌ Max Allottees
- ❌ Market Maker designation

### Market Lot Details
- ❌ Lot Categories breakdown
- ❌ Number of Lots per category
- ❌ Investment Amount per category

### Anchor Investor Data
- ❌ Anchor Bid Date
- ❌ Anchor Shares Offered
- ❌ Anchor Total Amount
- ❌ Anchor Lock-in Periods

### Promoter Information
- ❌ Promoter Names
- ❌ Pre-Issue Holding %
- ❌ Post-Issue Holding %

### IPO Objectives
- ❌ Objective Descriptions
- ❌ Amount Allocated per objective

### IPO Expenses
- ❌ Expense Categories
- ❌ Expense Amounts
- ❌ Expense Percentages

### Trend Data
- ❌ GMP Trend Points (historical)
- ❌ Listing Trend Points (actual vs projected)

### Peer Comparison
- ❌ Peer Company Names
- ❌ Peer P/E Ratios
- ❌ Peer P/B Ratios
- ❌ Peer ROE
- ❌ Peer Revenue

### Contact Information
- ❌ Company Address
- ❌ Company Phone
- ❌ Company Email
- ❌ Company Website
- ❌ Registrar Name, Address, Phone, Email, Website
- ❌ Lead Manager Names

### Allotment Checking Guide
- ❌ BSE Steps & URL
- ❌ NSE Steps & URL
- ❌ Registrar Steps & URL
- ❌ IPOji Steps & URL

### Documents
- ❌ DRHP URL
- ❌ RHP URL
- ❌ Anchor Details URL

### Additional Information
- ❌ Company Background
- ❌ Issue Detail Text
- ❌ Reservation Note
- ❌ FAQ (Questions & Answers)
- ❌ Investment Verdict (Apply/Avoid/Neutral)
- ❌ Company Statistics (employee count, etc.)
- ❌ Company Details (mines operational, coal reserves, etc.)

---

## SUMMARY

| Category | Available | Total | Percentage |
|----------|-----------|-------|-----------|
| From API (✅) | 19 | 120 | **16%** |
| Manual Collection (❌) | 101 | 120 | **84%** |

---

## RECOMMENDATION

### Use API For:
1. **Basic IPO Information** - name, symbol, type, status
2. **Key Dates** - bidding period, listing date
3. **Price Range** - bid range and minimum investment
4. **Basic Analysis** - strengths, risks, media coverage
5. **GMP Data** - (if Pro plan with addon is used)

### Collect Manually From:
1. **Financial Data** - Need from company prospectus/DRHP
2. **Subscription Metrics** - Need from NSE/BSE websites
3. **Detailed Pricing** - Need from stock market data providers
4. **Contact Information** - Need from prospectus
5. **Detailed Analysis** - Need manual research

---

## SUGGESTED DATA SOURCING STRATEGY

### Tier 1: API (Auto-populated, ~19 fields)
- Covers basic IPO identification and timeline

### Tier 2: Market Data APIs (Additional cost)
- Real-time pricing data (listing price, current price)
- Subscription data from exchange APIs
- Financial metrics from financial data providers

### Tier 3: Manual Collection (Research team, ~60+ fields)
- Company financial statements from DRHP
- Financial ratios calculations
- Detailed objectives and expenses
- Contact information from prospectus
- Peer comparison data

### Tier 4: Optional Premium (AI/Research, ~20 fields)
- Investment verdict analysis
- Detailed company background research
- FAQ compilation
- Comprehensive risk/strength analysis

---

## NOTES

1. **IPO Alerts API is useful for:**
   - Maintaining up-to-date IPO listings
   - Syncing basic information
   - Getting initial structure

2. **API limitations:**
   - Does NOT provide financial data
   - Does NOT provide subscription metrics
   - Does NOT provide detailed pricing history
   - GMP requires paid addon

3. **You'll need additional sources for:**
   - NSE/BSE historical data
   - Company DRHP/prospectus documents
   - Real-time stock price feeds
   - Financial data providers (BSE, NSE data)

4. **Recommended integration approach:**
   - Use API as primary for basic fields
   - Use NSE/BSE data sources for market data
   - Manual DRHP parsing for financial & detailed info
   - Your team's research for analysis fields
