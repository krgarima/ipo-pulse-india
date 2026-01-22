# Vendor Data Field Comparison: Accord Fintech vs IPO Pulse India

**Vendor:** Accord Fintech Pvt. Ltd.
**Document Version:** 1.1
**Last Updated:** 2026-01-20

---

## Executive Summary

| Category | Count |
|----------|-------|
| **Total Fields We Need** | ~200 fields |
| **Original Fields** | ~135 fields |
| **Newly Added Fields (Jan 2026)** 🆕 | ~64 fields |
| **Matched Fields** (vendor provides, we need) | ~70 fields |
| **Missing Fields - Original** (we need, vendor doesn't provide) | ~45 fields |
| **Missing Fields - New** 🆕 (need external source) | ~44 fields |
| **Calculated Fields** 🧮 (derived internally) | ~20 fields |
| **Total Needing External Source** | ~89 fields |
| **Extra Fields** (vendor provides, we don't need) | ~30 fields |
| **Coverage Percentage** | ~44% (70 matched / 160 needing source) |

> **Note:** With master tables (Company Master, Registrar Master, Stock Exchange Master), coverage of original fields improves from ~33% to ~52%.
>
> **Update (Jan 2026):** ~64 new fields added based on Chittorgarh IPO data analysis. Of these, ~20 are **calculated fields** 🧮 (derived from other data) and ~44 require external data sources. See Section 2A for details.

---

## Vendor API Endpoints Overview

### IPO Data Tables

| # | Table Name | Endpoint File | Fields | Description |
|---|------------|---------------|--------|-------------|
| 1 | IPO Details | `Ipodetails_2` | 51 | Main IPO data |
| 2 | IPO Registrar | `Ipo_Registrar` | 5 | Registrar information |
| 3 | IPO Lead Manager | `Ipo_leadmgr` | 5 | Lead managers |
| 4 | IPO Listing | `Ipo_listings` | 4 | Stock exchange listings |
| 5 | IPO Promoters | `Ipo_promoters` | 5 | Promoter names |
| 6 | IPO Projects | `Ipo_projects` | 5 | Use of funds/objectives |
| 7 | IPO Promoter Holdings | `Ipo_promoterholdings` | 7 | Pre/Post IPO holdings |
| 8 | IPO Subscription | `Ipo_subscriptions` | 48 | Detailed subscription data |
| 9 | Draft Prospectus | PDF | 1 | DRHP document |

### Master Data Tables (Lookup Tables)

| # | Table Name | Endpoint File | Fields | Description |
|---|------------|---------------|--------|-------------|
| 10 | Company Master | `Company_master` | 21 | Company details (link via FINCODE) |
| 11 | Stock Exchange Master | `Stockexchangemaster` | 3 | Exchange names (link via STK_ID) |
| 12 | Registrar Master | `Registrarmaster` | 11 | Registrar details (link via RegistrarNo) |

**Total Vendor Fields:** ~166 fields (IPO + Master tables)

---

## 1. MATCHED FIELDS (Vendor Provides, We Need)

### 1.1 Basic IPO Information

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| Symbol | `NSE_Symbol` | Ipodetails_2 | NSE trading symbol |
| IPO Type | `IPOTYPE` | Ipodetails_2 | SME, IPO, FPO |
| Status | `STATUS` | Ipodetails_2 | IPO status |
| Sale Type | `ISSUETYPE` | Ipodetails_2 | Issue type |

### 1.2 Pricing Information

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| Price Band Low | `ISSUEPRICE1` | Ipodetails_2 | Minimum issue price |
| Price Band High | `ISSUEPRICE2` | Ipodetails_2 | Maximum issue price |
| Face Value | `FACEVALUE` | Ipodetails_2 | Par value per share |
| Issue Price (Final) | `ISSUEPRICE` | Ipodetails_2 | Final decided price |
| Listing Price (BSE) | `LISTPRICE` | Ipodetails_2 | BSE listing price |
| Listing Price (NSE) | `Nselist` | Ipodetails_2 | NSE listing price |
| Employee Discount | `Emp_Discount_RS` | Ipodetails_2 | Discount for employees |

### 1.3 Issue Structure

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| Issue Size (Shares) | `TOTAL_EQUITY` | Ipodetails_2 | Total equity shares |
| Lot Size | `MKTLOT` | Ipodetails_2 | Market lot size |
| Minimum Application | `MINAPLN` | Ipodetails_2 | Minimum application shares |
| Max Retail Subscription | `MAXRSUB` | Ipodetails_2 | Max retail subscription |
| Retail Discount | `RETDISCOUNT` | Ipodetails_2 | Discount for retail |

### 1.4 Key Dates

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| Open Date | `OPENDATE` | Ipodetails_2 | Bidding start date |
| Close Date | `CLOSEDATE` | Ipodetails_2 | Bidding end date |
| Listing Date | `LISTDATE` | Ipodetails_2 | Trading start date |
| SEBI Approval Date | `DPCLEARDATE` | Ipodetails_2 | Draft prospectus approval |

### 1.5 Contact Information

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| Contact Person Name | `CONTACTPNAME` | Ipodetails_2 | Company contact |
| Contact Phone | `CONTACTPTEL` | Ipodetails_2 | Telephone |
| Contact Fax | `CONTACTPFAX` | Ipodetails_2 | Fax number |
| Contact Email | `CONTACTPEMAIL` | Ipodetails_2 | Email address |

### 1.6 Related Entities

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| Registrar | `RegistrarNo` | Ipo_Registrar | Links to master table |
| Lead Manager | `LEADMANAGER` | Ipo_leadmgr | Lead manager name |
| Exchange | `STK_ID` | Ipo_listings | Stock exchange code |
| BSE Scrip ID | `BSE_Scripid` | Ipodetails_2 | BSE identifier |

### 1.7 Company Information (via Company Master)

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| **Company Name** | `COMPNAME` | Company_master | Full company name ✅ |
| **Sector/Industry** | `Industry` | Company_master | Industry classification ✅ |
| Incorporation Year | `INC_YEAR` | Company_master | Year incorporated |
| Incorporation Month | `INC_MONTH` | Company_master | Month incorporated |
| Company Phone | `Phone` | Company_master | Contact number |
| ISIN | `ISIN` | Company_master | ISIN code |
| Managing Director | `MDIR` | Company_master | MD name |
| Company Secretary | `CDESG` | Company_master | CS name |
| Company Short Name | `F_NAME` | Company_master | Short name |
| BSE Scrip Name | `SCRIP_NAME` | Company_master | BSE name |
| BSE Scrip Code | `SCRIPCODE` | Company_master | BSE code |
| NSE Symbol | `SYMBOL` | Company_master | NSE symbol |
| Company Status | `Status` | Company_master | Active/Inactive |

### 1.8 Registrar Details (via Registrar Master)

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| **Registrar Name** | `Registrar` | Registrarmaster | Full registrar name ✅ |
| Registrar Address | `Address`, `Address1` | Registrarmaster | Full address |
| Registrar Phone | `Registrar_Phone` | Registrarmaster | Contact number |
| Registrar Email | `Email` | Registrarmaster | Email address |
| Registrar Website | `Website` | Registrarmaster | Website URL |
| Registrar City | `City` | Registrarmaster | City |
| Registrar Pincode | `Pincode` | Registrarmaster | Postal code |

### 1.9 Stock Exchange Details (via Stock Exchange Master)

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| **Exchange Name** | `STK_NAME` | Stockexchangemaster | BSE/NSE ✅ |

### 1.10 Promoter Information

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| Promoter Names | `PROMNAME` | Ipo_promoters | Multiple records |
| Pre-Issue Holding | `PRE_PROMOTERHOLDER` | Ipo_promoterholdings | Pre-IPO % |
| Post-Issue Holding | `POST_PROMOTERHOLD` | Ipo_promoterholdings | Post-IPO % |
| Pre Share Capital | `PRE_SHARE_CAP` | Ipo_promoterholdings | Capital before |
| Post Share Capital | `POST_SHARECAP` | Ipo_promoterholdings | Capital after |
| Offer to Public | `OFFER_TO_PUBLIC` | Ipo_promoterholdings | Public offer % |

### 1.11 IPO Objectives/Projects

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| Objective Text | `Objective` | Ipodetails_2 | Objectives description |
| Project Name | `PROJECT_NAME` | Ipo_projects | Individual project |
| Project Cost | `PROJECT_COST` | Ipo_projects | Amount allocated |

### 1.12 Description & Content

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| Description | `Business_Descrip` | Ipodetails_2 | Business description |
| Instrument Type | `instrument_Type` | Ipodetails_2 | Equity, etc. |

### 1.13 Subscription Data (Detailed)

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| **QIB Category** | | | |
| QIB Shares Offered | `QIB_Nos` | Ipo_subscriptions | Shares reserved |
| QIB Shares Bid | `QIB_NosBidFor` | Ipo_subscriptions | Shares bid for |
| QIB Total | `QIB_Tot` | Ipo_subscriptions | Total QIB subscription |
| QIB FII Shares | `QIB_Fiis_Nos` | Ipo_subscriptions | FII portion |
| QIB FII Bid | `QIB_Fiis_NosBidFor` | Ipo_subscriptions | FII bids |
| QIB MF Shares | `QIB_Mf_Nos` | Ipo_subscriptions | Mutual fund portion |
| QIB MF Bid | `QIB_Mf_NosBidFor` | Ipo_subscriptions | MF bids |
| **NII Category** | | | |
| NII Shares Offered | `NII_Nos` | Ipo_subscriptions | Shares reserved |
| NII Shares Bid | `NII_NosBidFor` | Ipo_subscriptions | Shares bid for |
| NII Total | `NII_Tot` | Ipo_subscriptions | Total NII subscription |
| NII Corporate | `NII_Corp_Nos/Tot` | Ipo_subscriptions | Corporate portion |
| NII Individual | `NII_Indiv_Nos/Tot` | Ipo_subscriptions | Individual portion |
| **Retail Category** | | | |
| Retail Shares Offered | `RII_Nos` | Ipo_subscriptions | Shares reserved |
| Retail Shares Bid | `RII_NosBidFor` | Ipo_subscriptions | Shares bid for |
| Retail Total | `RII_Tot` | Ipo_subscriptions | Total retail subscription |
| Retail Cutoff | `RII_CutOff_*` | Ipo_subscriptions | Cutoff price bids |
| Retail Price Bids | `RII_PriceBids_*` | Ipo_subscriptions | Price-specific bids |
| **Employee Category** | | | |
| Employee Shares | `EMP_Nos` | Ipo_subscriptions | Shares reserved |
| Employee Bid | `EMP_NosBidFor` | Ipo_subscriptions | Shares bid for |
| Employee Total | `EMP_Tot` | Ipo_subscriptions | Total employee subscription |
| **Overall** | | | |
| Total Shares Offered | `Total_Nos` | Ipo_subscriptions | All categories |
| Total Shares Bid | `Total_NosBidFor` | Ipo_subscriptions | All bids |
| Grand Total | `GrandTotal` | Ipo_subscriptions | Overall total |
| Total Equity | `TotalEquity` | Ipo_subscriptions | Total equity |

### 1.14 Documents

| Our Field | Vendor Field | Vendor Table | Notes |
|-----------|--------------|--------------|-------|
| DRHP Available | `DP` | Ipodetails_2 | Flag (Y/N) |
| Draft Prospectus PDF | `Dp<ipocode>.pdf` | Draft Prospectus | PDF document |

---

## 2. MISSING FIELDS (We Need, Vendor Doesn't Provide)

### 2.1 Critical Missing - Market Data

| Our Field | Description | Priority |
|-----------|-------------|----------|
| **GMP (Grey Market Premium)** | Current GMP in rupees | 🔴 Critical |
| **GMP Updated Timestamp** | When GMP was last updated | 🔴 Critical |
| **GMP Trend Data** | Historical GMP data points | 🔴 Critical |
| Current Share Price | Latest trading price | 🟡 Important |
| Price Change | Price change amount | 🟡 Important |
| Price Change Percent | Price change % | 🟡 Important |
| First Day High | Highest price on listing day | 🟡 Important |
| First Day Low | Lowest price on listing day | 🟡 Important |
| Listing Trend Data | Post-listing performance | 🟡 Important |
| Closing Price | Closing price on listing day | 🟢 Nice to have |

### 2.2 Critical Missing - Key Dates

| Our Field | Description | Priority |
|-----------|-------------|----------|
| **Allotment Date** | When shares are allotted | 🔴 Critical |
| Refund Date | When refunds processed | 🟡 Important |
| Credit Date | When shares credited | 🟡 Important |

### 2.3 ~~Critical Missing - Company Information~~ ✅ RESOLVED via Master Tables

| Our Field | Description | Status |
|-----------|-------------|--------|
| ~~Company Name~~ | Full legal name | ✅ Via Company_master (`COMPNAME`) |
| ~~Sector~~ | Industry classification | ✅ Via Company_master (`Industry`) |
| Company Address | Full address | 🟡 Still missing |
| Company Website | Website URL | 🟡 Still missing |
| ~~Incorporation Year~~ | Year incorporated | ✅ Via Company_master (`INC_YEAR`) |

> **Update:** Company name, sector, and incorporation year are available via Company Master table (linked by FINCODE)

### 2.4 Critical Missing - Financial Data

| Our Field | Description | Priority |
|-----------|-------------|----------|
| **Revenue** | Total revenue | 🔴 Critical |
| **Profit After Tax** | Net profit | 🔴 Critical |
| **Net Worth** | Shareholder equity | 🔴 Critical |
| **EPS** | Earnings per share | 🔴 Critical |
| **P/E Ratio (Pre-IPO)** | Price-to-Earnings | 🔴 Critical |
| P/E Ratio (Post-IPO) | Post-IPO P/E | 🟡 Important |
| ROE | Return on Equity | 🟡 Important |
| ROCE | Return on Capital Employed | 🟡 Important |
| Debt-to-Equity Ratio | Leverage ratio | 🟡 Important |
| Total Assets | Total assets | 🟡 Important |
| Reserves & Surplus | Accumulated reserves | 🟢 Nice to have |
| Total Borrowing | Total debt | 🟢 Nice to have |
| EBITDA | Operating earnings | 🟢 Nice to have |
| RONW | Return on Net Worth | 🟢 Nice to have |
| PAT Margin | Profit margin % | 🟢 Nice to have |
| Price to Book | P/B ratio | 🟢 Nice to have |
| EBITDA Margin | Operating margin % | 🟢 Nice to have |

### 2.5 Missing - Financial History (Year-wise)

| Our Field | Description | Priority |
|-----------|-------------|----------|
| Period | Fiscal year label | 🟡 Important |
| Yearly Revenue | Historical revenue | 🟡 Important |
| Yearly PAT | Historical profit | 🟡 Important |
| Yearly Assets | Historical assets | 🟢 Nice to have |
| Yearly Net Worth | Historical equity | 🟢 Nice to have |

### 2.6 Missing - Issue Structure Details

| Our Field | Description | Priority |
|-----------|-------------|----------|
| Issue Size (Text) | Formatted issue size | 🟡 Important |
| Fresh Issue Amount | Fresh issue component | 🟡 Important |
| Fresh Issue Shares | Fresh issue shares | 🟡 Important |
| OFS Amount | Offer for sale amount | 🟡 Important |
| OFS Shares | OFS share count | 🟡 Important |

### 2.7 Missing - Analysis & Research

| Our Field | Description | Priority |
|-----------|-------------|----------|
| **Strengths** | Investment strengths | 🔴 Critical |
| **Risks** | Investment risks | 🔴 Critical |
| **Verdict** | Apply/Avoid/Neutral | 🔴 Critical |
| FAQs | Q&A about IPO | 🟡 Important |

### 2.8 Missing - Peer Comparison

| Our Field | Description | Priority |
|-----------|-------------|----------|
| Peer Company Names | Comparable companies | 🟡 Important |
| Peer P/E Ratios | Competitor valuations | 🟡 Important |
| Peer ROE | Competitor returns | 🟢 Nice to have |
| Peer Revenue | Competitor size | 🟢 Nice to have |

### 2.9 Missing - Anchor Investor Details

| Our Field | Description | Priority |
|-----------|-------------|----------|
| Anchor Bid Date | Anchor book date | 🟡 Important |
| Anchor Shares Offered | Anchor portion | 🟡 Important |
| Anchor Amount | Total anchor investment | 🟡 Important |
| Anchor Lock-in 50% | 90-day lock-in | 🟢 Nice to have |
| Anchor Lock-in Remaining | 30-day lock-in | 🟢 Nice to have |

### 2.10 Missing - Reservation Categories

| Our Field | Description | Priority |
|-----------|-------------|----------|
| Category Name | QIB, NII, Retail, etc. | 🟡 Important |
| Allocation Percentage | % reserved | 🟡 Important |
| Shares Offered | Shares in category | 🟡 Important |
| Max Allottees | Maximum allottees | 🟢 Nice to have |
| Market Maker Flag | Is market maker | 🟢 Nice to have |

### 2.11 Missing - Market Lot Details

| Our Field | Description | Priority |
|-----------|-------------|----------|
| Lot Category | "1 Lot", "2 Lots", etc. | 🟡 Important |
| Number of Lots | Lot count | 🟡 Important |
| Shares per Lot | Total shares | 🟡 Important |
| Investment Amount | Amount required | 🟡 Important |

### 2.12 Missing - Expenses

| Our Field | Description | Priority |
|-----------|-------------|----------|
| Expense Category | Type of expense | 🟢 Nice to have |
| Expense Amount | Cost | 🟢 Nice to have |
| Expense Percentage | % of issue | 🟢 Nice to have |

### 2.13 Missing - Allotment Checking Guide

| Our Field | Description | Priority |
|-----------|-------------|----------|
| BSE Steps | Instructions for BSE | 🟢 Nice to have |
| NSE Steps | Instructions for NSE | 🟢 Nice to have |
| Registrar Steps | Registrar instructions | 🟢 Nice to have |
| BSE/NSE/Registrar URLs | Website links | 🟢 Nice to have |

### 2.14 Missing - Additional Documents

| Our Field | Description | Priority |
|-----------|-------------|----------|
| RHP URL | Red Herring Prospectus | 🟡 Important |
| Anchor Details URL | Anchor book document | 🟢 Nice to have |

### 2.15 Missing - Subscription Metadata

| Our Field | Description | Priority |
|-----------|-------------|----------|
| Total Applications | Number of applications | 🟡 Important |
| Last Updated Timestamp | Subscription update time | 🟡 Important |
| Subscription History | Daily breakdown | 🟡 Important |

### 2.16 Missing - Company Statistics (Domain-Specific)

| Our Field | Description | Priority |
|-----------|-------------|----------|
| Employee Count | Total employees | 🟢 Nice to have |
| Projects Completed | Completed projects | 🟢 Nice to have |
| Product Categories | Product range | 🟢 Nice to have |
| Establishment Year | Business start year | 🟢 Nice to have |

---

## 2A. NEWLY ADDED FIELDS (Jan 2026 Update) 🆕

> **Note:** The following fields were added to our data requirements based on Chittorgarh IPO data analysis.
> These are additional fields beyond the original ~135 fields documented in Section 2.
> Total new fields: ~64

---

### 2A.1 Stock Trading Data (Post-Listing) 🆕

| Our Field | Description | Priority | Calculated? |
|-----------|-------------|----------|-------------|
| Total Traded Shares | Volume of shares traded | 🟡 Important | No |
| Total Number of Trades | Number of transactions | 🟢 Nice to have | No |
| Net Turnover | Turnover in Rs. Crore | 🟡 Important | No |
| 52 Week High Date | Date of 52-week high | 🟢 Nice to have | No |
| 52 Week Low Date | Date of 52-week low | 🟢 Nice to have | No |

### 2A.2 Day-wise Subscription History 🆕

| Our Field | Description | Priority | Calculated? |
|-----------|-------------|----------|-------------|
| Day Number | Day 1, 2, 3 | 🟡 Important | No |
| Day Date | Date of subscription day | 🟡 Important | No |
| Day Timestamp | Data update timestamp | 🟢 Nice to have | No |
| Day QIB Subscription | QIB subscription that day | 🟡 Important | No |
| Day bNII Subscription | Big NII subscription | 🟡 Important | No |
| Day sNII Subscription | Small NII subscription | 🟡 Important | No |
| Day Retail Subscription | Retail subscription | 🟡 Important | No |
| Day Total Subscription | Overall subscription | 🟡 Important | **Yes** |

### 2A.3 Basis of Allotment (BOA) Data 🆕

| Our Field | Description | Priority | Calculated? |
|-----------|-------------|----------|-------------|
| BOA Category | Category name | 🟡 Important | No |
| BOA Shares Offered | Shares allocated | 🟡 Important | No |
| BOA Allotment Price | Price per share | 🟡 Important | No |
| BOA Applications Received | Number of applications | 🟡 Important | No |
| BOA Shares Applied | Total shares bid for | 🟡 Important | No |
| BOA Amount Collected | Amount collected | 🟢 Nice to have | **Yes** |
| BOA Times Subscribed | Subscription multiple | 🟡 Important | **Yes** |
| BOA Shares Allotted | Shares allotted | 🟡 Important | No |
| BOA Amount Allotted | Amount allotted | 🟢 Nice to have | **Yes** |
| BOA Number of Allottees | Successful applicants | 🟡 Important | No |
| BOA Allotment Ratio | 1:X ratio | 🟡 Important | **Yes** |

### 2A.4 HNI Funding Calculator 🆕

| Our Field | Description | Priority | Calculated? |
|-----------|-------------|----------|-------------|
| NII IPO Quota | Total NII quota | 🟢 Nice to have | **Yes** |
| Funding Period Days | Typical funding period | 🟢 Nice to have | No |
| Interest Rate Range | Rate range | 🟢 Nice to have | No |
| HNI Funding Cost Formula | Cost formula | 🟢 Nice to have | **Yes** |
| Cost per Share | Calculated cost | 🟢 Nice to have | **Yes** |
| Break-even GMP | Minimum GMP needed | 🟢 Nice to have | **Yes** |

### 2A.5 Additional Pricing & Market Data 🆕

| Our Field | Description | Priority | Calculated? |
|-----------|-------------|----------|-------------|
| Day Open Price | Current day opening price | 🟡 Important | No |
| Day High | Current day high | 🟡 Important | No |
| Day Low | Current day low | 🟡 Important | No |
| Previous Day Close | Previous day close | 🟡 Important | No |
| 52 Week High | 52-week high price | 🟡 Important | No |
| 52 Week Low | 52-week low price | 🟡 Important | No |
| Expected Listing Price | Issue Price + GMP | 🟡 Important | **Yes** |
| Listing Gain/Loss | Listing - Issue Price | 🟡 Important | **Yes** |
| Listing Gain/Loss % | Percentage gain/loss | 🟡 Important | **Yes** |

### 2A.6 NII Split & Market Lot Details 🆕

| Our Field | Description | Priority | Calculated? |
|-----------|-------------|----------|-------------|
| bNII Subscription Multiple | Big NII (>₹10L) subscription | 🟡 Important | No |
| sNII Subscription Multiple | Small NII (<₹10L) subscription | 🟡 Important | No |
| bNII Min Investment | ₹10L minimum (SEBI fixed) | 🟢 Nice to have | No |
| sNII Min Investment | ₹2L-₹10L range (SEBI fixed) | 🟢 Nice to have | No |
| Retail Max Lots | Max lots for retail | 🟢 Nice to have | **Yes** |
| sHNI Min/Max Lots | sHNI lot range | 🟢 Nice to have | **Yes** |
| bHNI Min Lots | bHNI minimum lots | 🟢 Nice to have | **Yes** |
| Market Maker Subscription | Market maker sub (SME) | 🟢 Nice to have | No |
| Market Maker Shares | Market maker allocation | 🟢 Nice to have | No |

### 2A.7 Anchor Investor List Details 🆕

| Our Field | Description | Priority | Calculated? |
|-----------|-------------|----------|-------------|
| Anchor Investors as % of QIBs | Anchor portion of QIB | 🟡 Important | **Yes** |
| Anchor Shares 30-Day Lock-in | Shares in 30-day lock-in | 🟢 Nice to have | **Yes** |
| Anchor Shares 90-Day Lock-in | Shares in 90-day lock-in | 🟢 Nice to have | **Yes** |
| Anchor Investor Name | Individual investor name | 🟡 Important | No |
| Anchor Group Entity | Parent group | 🟢 Nice to have | No |
| Anchor Shares Allotted | Shares per investor | 🟡 Important | No |
| Anchor Amount | Investment amount | 🟡 Important | **Yes** |
| Anchor % of Total | % of anchor allocation | 🟢 Nice to have | **Yes** |
| Anchor % of Issue | % of total issue | 🟢 Nice to have | **Yes** |

### 2A.8 Additional Document URLs 🆕

| Our Field | Description | Priority | Calculated? |
|-----------|-------------|----------|-------------|
| Final Prospectus URL | Final prospectus link | 🟡 Important | No |
| Anchor Investor Details URL | Anchor details link | 🟢 Nice to have | No |
| BOA URL | Basis of Allotment link | 🟡 Important | No |
| GID URL | General Info Document link | 🟢 Nice to have | No |

### 2A.9 Additional Financial Ratios 🆕

| Our Field | Description | Priority | Calculated? |
|-----------|-------------|----------|-------------|
| Book Value per Share | Net Worth / Shares | 🟡 Important | **Yes** |
| Market Cap (at Issue) | Issue price × shares | 🟡 Important | **Yes** |
| Market Cap (Current) | Current price × shares | 🟡 Important | **Yes** |

### Summary of New Fields (Section 2A) 🆕

| Sub-Section | Fields | Need Source | Calculated 🧮 | Data Source Needed |
|-------------|--------|-------------|---------------|-------------------|
| 2A.1 Stock Trading Data | 5 | 5 | 0 | BSE/NSE Live Data API |
| 2A.2 Day-wise Subscription | 8 | 7 | 1 | Historical Subscription API |
| 2A.3 BOA Data | 11 | 7 | 4 | Post-allotment Source / BOA Document |
| 2A.4 HNI Funding Calculator | 6 | 2 | 4 | 🧮 Mostly calculated |
| 2A.5 Additional Pricing | 9 | 6 | 3 | BSE/NSE Live Data API |
| 2A.6 NII Split & Lots | 9 | 6 | 3 | Subscription Breakdown / Calculated |
| 2A.7 Anchor Investor List | 9 | 4 | 5 | Anchor Book PDF Parsing |
| 2A.8 Document URLs | 4 | 4 | 0 | Manual / Web Scraping |
| 2A.9 Financial Ratios | 3 | 0 | 3 | 🧮 All calculated |
| **TOTAL NEW FIELDS** | **64** | **~44** | **~20** | |

#### Legend
- **Need Source**: Fields requiring external data (vendor, API, scraping)
- **Calculated 🧮**: Fields derived from other data (no external source needed)

---

## 3. EXTRA FIELDS (Vendor Provides, We Don't Need)

### 3.1 Internal Identifiers

| Vendor Field | Vendor Table | Description | Recommendation |
|--------------|--------------|-------------|----------------|
| `IPOCODE` | Multiple | AFPL's IPO code | Use for mapping |
| `FINCODE` | Multiple | AFPL's Company code | Use for mapping |
| `SRNO` | Multiple | Serial numbers | Internal use |
| `FLAG` | All tables | Update flag | Sync tracking |

### 3.2 Ignored Rating Fields

| Vendor Field | Vendor Table | Description | Recommendation |
|--------------|--------------|-------------|----------------|
| `RATING1` | Ipodetails_2 | Rating 1 | Vendor says ignore |
| `RATING2` | Ipodetails_2 | Rating 2 | Vendor says ignore |
| `RATING3` | Ipodetails_2 | Rating 3 | Vendor says ignore |
| `RATINGAGENCY1` | Ipodetails_2 | Rating agency 1 | Vendor says ignore |
| `RATINGAGENCY2` | Ipodetails_2 | Rating agency 2 | Vendor says ignore |
| `RATINGAGENCY3` | Ipodetails_2 | Rating agency 3 | Vendor says ignore |

### 3.3 Payment/Application Fields

| Vendor Field | Vendor Table | Description | Recommendation |
|--------------|--------------|-------------|----------------|
| `APLN_MONEY` | Ipodetails_2 | Application money % | Could use |
| `ALOT_MONEY` | Ipodetails_2 | Allotment money % | Could use |
| `CALL` | Ipodetails_2 | Call money % | Could use |
| `APLN_MONEY_RS` | Ipodetails_2 | Application money Rs | Could use |
| `ALOT_MONEY_RS` | Ipodetails_2 | Allotment money Rs | Could use |

### 3.4 Technical/Operational Fields

| Vendor Field | Vendor Table | Description | Recommendation |
|--------------|--------------|-------------|----------------|
| `TICKSIZE` | Ipodetails_2 | Tick size | Not needed |
| `NOCBCENTERS` | Ipodetails_2 | Collection bank centers | Not needed |
| `FIXEDPERC` | Ipodetails_2 | Fixed percentage | Not needed |
| `BBPERC` | Ipodetails_2 | Book building % | Not needed |
| `BA` | Ipodetails_2 | Basis of allotment flag | Not needed |
| `NIM` | Ipodetails_2 | New issue monitor flag | Not needed |
| `Od` | Ipodetails_2 | Unknown (OD) | Clarify with vendor |
| `Rd` | Ipodetails_2 | Unknown (RD) | Clarify with vendor |

### 3.5 Detailed Subscription Sub-categories

| Category | Fields | Recommendation |
|----------|--------|----------------|
| QIB Others | `QIB_Other_Nos`, `QIB_Others_NosBidFor`, `QIB_Others_Tot` | Could aggregate |
| NII Others | `NII_Other_Nos`, `NII_Others_NosBidFor`, `NII_Others_Tot` | Could aggregate |
| Cutoff Bids | `RII_CutOff_*`, `EMP_CutOff_*` | Could use for analysis |
| Price Bids | `RII_PriceBids_*`, `EMP_PriceBids_*` | Could use for analysis |

---

## 4. DATA INTEGRATION MAPPING

### 4.1 Required Master Table Lookups

The vendor uses reference codes that need master table lookups:

| Field | Master Table | Purpose |
|-------|--------------|---------|
| `FINCODE` | Companymaster | Get company name, details |
| `RegistrarNo` | Registrarmaster | Get registrar name, contact |
| `STK_ID` | Stockexchangemaster | Get exchange name |

### 4.2 API Endpoints Summary

```
Base URL: https://contentapi.accordwebservices.com/RawData/GetRawDataJSON

IPO Data Endpoints:
1. ?filename=Ipodetails_2&date=ddMMyyyy&section=IPO&sub=&token={token}
2. ?filename=Ipo_Registrar&date=ddMMyyyy&section=IPO&sub=&token={token}
3. ?filename=Ipo_leadmgr&date=ddMMyyyy&section=IPO&sub=&token={token}
4. ?filename=Ipo_listings&date=ddMMyyyy&section=IPO&sub=&token={token}
5. ?filename=Ipo_promoters&date=ddMMyyyy&section=IPO&sub=&token={token}
6. ?filename=Ipo_projects&date=ddMMyyyy&section=IPO&sub=&token={token}
7. ?filename=Ipo_promoterholdings&date=ddMMyyyy&section=IPO&sub=&token={token}
8. ?filename=Ipo_subscriptions&date=ddMMyyyy&section=IPO&sub=&token={token}

Master Data Endpoints:
9.  ?filename=Company_master&date=ddMMyyyy&section=MasterData&sub=&token={token}
10. ?filename=Stockexchangemaster&date=ddMMyyyy&section=MasterData&sub=&token={token}
11. ?filename=Registrarmaster&date=ddMMyyyy&section=MasterData&sub=&token={token}

Draft Prospectus:
https://contentapi.accordwebservices.com/RawData/GetIPODPPDF?section=ipofile&ipocode={ipocode}&token={token}
```

---

## 5. RECOMMENDATIONS

### 5.1 Data Sources Strategy

| Data Category | Primary Source | Alternative Source |
|---------------|----------------|-------------------|
| Basic IPO Info | Accord Fintech | - |
| Pricing & Dates | Accord Fintech | - |
| Subscription Data | Accord Fintech | - |
| Promoter Holdings | Accord Fintech | - |
| **GMP Data** | **Need separate source** | Web scraping |
| **Financial Data** | **Need separate source** | DRHP parsing / API |
| **Analysis (Strengths/Risks)** | **Manual/AI generated** | - |
| **Peer Comparison** | **Need separate source** | External API |
| Current Market Price | **Need separate source** | BSE/NSE API |

### 5.2 Priority Actions

1. **🔴 Critical:** Source GMP data from alternative provider or web scraping
2. **🔴 Critical:** Extract financial data from DRHP PDFs or find additional API
3. **🔴 Critical:** Implement analysis generation (strengths, risks, verdict)
4. **🟡 Important:** Get allotment date from prospectus or additional source
5. **✅ Resolved:** Master table data available (Company, Registrar, Exchange)

### 5.3 Questions for Vendor

1. ~~Is company name available in Companymaster table?~~ ✅ Yes, available via `COMPNAME`
2. Can they provide allotment date, refund date, credit date?
3. What are the `Od` and `Rd` fields in Ipodetails_2?
4. Can they provide financial data (revenue, PAT, P/E ratio)?
5. Is there historical subscription data (day-wise)?
6. Can they provide company website URL?
7. Can they provide company full address?

### 5.4 Data Sources for Newly Added Fields 🆕

| Data Category | Fields | Recommended Source |
|---------------|--------|-------------------|
| Stock Trading Data | Day prices, 52-week, volume | BSE/NSE Bhavcopy API |
| Day-wise Subscription | Historical daily breakdown | Chittorgarh scraping or exchange API |
| BOA Data | Allotment details | Registrar website / BOA document parsing |
| HNI Funding Calculator | Cost calculations | **Calculated** - no external source needed |
| Anchor Investor List | Individual investor details | Anchor book PDF parsing |
| NII Split (bNII/sNII) | Detailed subscription | Exchange / Chittorgarh scraping |
| Additional Documents | Prospectus, BOA, GID URLs | Manual collection / exchange websites |
| Additional Ratios | Book value, Market cap | **Calculated** from existing data |

#### Calculated Fields Note 🆕

Many newly added fields (~20) are **calculated** and don't require external data sources:

| Calculated Field | Formula / Source |
|------------------|------------------|
| Expected Listing Price | Issue Price + GMP |
| Listing Gain/Loss | Listing Price - Issue Price |
| Listing Gain/Loss % | (Listing - Issue) / Issue × 100 |
| Day Total Subscription | Sum of all category subscriptions |
| BOA Times Subscribed | Shares Applied / Shares Offered |
| BOA Allotment Ratio | Shares Offered / Shares Applied |
| BOA Amount Collected | Applications × Application Amount |
| BOA Amount Allotted | Allottees × Allotment Amount |
| HNI Funding Cost | Subscription × Interest Rate × Days |
| Break-even GMP | Funding Cost per Share |
| Retail Max Lots | ₹2L / Lot Value |
| sHNI Min/Max Lots | ₹2L-₹10L / Lot Value |
| bHNI Min Lots | ₹10L / Lot Value |
| Anchor % of QIBs | Anchor Shares / QIB Shares × 100 |
| Anchor Amount | Anchor Shares × Issue Price |
| Anchor % of Total | Investor Shares / Total Anchor × 100 |
| Anchor % of Issue | Investor Shares / Total Issue × 100 |
| Book Value per Share | Net Worth / Total Shares |
| Market Cap (at Issue) | Issue Price × Total Shares |
| Market Cap (Current) | Current Price × Total Shares |

---

## 6. FIELD COUNT SUMMARY

| Category | Count |
|----------|-------|
| **Total fields we need** | ~200 |
| **Original fields** | ~135 |
| **Newly added fields (Jan 2026)** | ~64 🆕 |
| **Vendor provides (matched)** | ~70 |
| **Vendor provides (extra)** | ~30 |
| **Missing from vendor (original)** | ~45 |
| **Missing from vendor (new, need source)** | ~44 🆕 |
| **Calculated fields (derived internally)** | ~20 🧮 |
| **Total needing external source** | ~89 |
| **Coverage percentage** | ~44% (70/160) |

### Calculated Fields Breakdown 🧮

> **Note:** These ~20 fields can be derived from other data and do NOT require external sources.

| Category | Calculated Fields | Formula Basis |
|----------|-------------------|---------------|
| Pricing & Market | Expected Listing Price, Listing Gain/Loss, Listing Gain/Loss % | Issue Price + GMP |
| Subscription | Day Total Subscription | Sum of category subscriptions |
| BOA Data | Times Subscribed, Allotment Ratio, Amount Collected, Amount Allotted | Shares offered/applied ratios |
| HNI Funding | All 6 fields (NII Quota, Cost Formula, Cost/Share, Break-even GMP) | Subscription × Interest × Days |
| Market Lots | Retail Max Lots, sHNI Min/Max Lots, bHNI Min Lots | SEBI thresholds / Lot Value |
| Anchor Investor | % of QIBs, 30/90-Day Lock-in, Amount, % of Total, % of Issue | Anchor shares / totals |
| Financial Ratios | Book Value/Share, Market Cap (Issue), Market Cap (Current) | Net Worth / Shares, Price × Shares |

### Coverage by Category

| Category | Covered | Missing | Coverage | Status |
|----------|---------|---------|----------|--------|
| Basic Info | 8/8 | 0 | 100% | ✅ |
| Pricing | 7/22 | 15 | 32% | ⚠️ |
| Stock Trading Data 🆕 | 0/5 | 5 | 0% | ❌ |
| Issue Structure | 5/10 | 5 | 50% | ⚠️ |
| Financial Data | 0/17 | 17 | 0% | ❌ |
| Subscription | 40+/14 | Complex | High | ✅ |
| Day-wise Subscription 🆕 | 0/8 | 8 | 0% | ❌ |
| Reservation | 3/8 | 5 | 38% | ⚠️ |
| Market Lot Details | 4/9 | 5 | 44% | ⚠️ |
| Anchor Investor | 5/15 | 10 | 33% | ⚠️ |
| BOA Data 🆕 | 0/11 | 11 | 0% | ❌ |
| HNI Funding 🆕 | 0/6 | 6 | 0% | ❌ |
| Promoters | 6/6 | 0 | 100% | ✅ |
| Objectives | 3/3 | 0 | 100% | ✅ |
| Analysis | 0/3 | 3 | 0% | ❌ |
| GMP/Market | 0/10 | 10 | 0% | ❌ |
| Documents | 2/7 | 5 | 29% | ⚠️ |
| Company Info (Master) | 13/13 | 0 | 100% | ✅ |
| Registrar Info (Master) | 7/7 | 0 | 100% | ✅ |

### Critical Gaps - Original Fields (Still Need Alternative Source)

| Gap | Fields Missing | Recommended Action |
|-----|----------------|-------------------|
| **GMP Data** | GMP, GMP trend | Web scraping or alternative vendor |
| **Financial Data** | Revenue, PAT, P/E, EPS, ROE, etc. | DRHP PDF parsing or financial API |
| **Analysis** | Strengths, Risks, Verdict | AI-generated or manual |
| **Market Data** | Current price, first day high/low | BSE/NSE API |
| **Key Dates** | Allotment, Refund, Credit dates | Prospectus or additional source |

### Critical Gaps - Newly Added Fields (Jan 2026) 🆕

#### Need External Source (~44 fields)

| Gap | Fields | Need Source | Recommended Action |
|-----|--------|-------------|-------------------|
| **Stock Trading Data** 🆕 | 5 | 5 | BSE/NSE live data feed API |
| **Day-wise Subscription** 🆕 | 8 | 7 | Historical subscription API or web scraping |
| **BOA Data** 🆕 | 11 | 7 | Post-allotment document parsing / registrar data |
| **Additional Pricing** 🆕 | 9 | 6 | BSE/NSE live market data feed |
| **NII Split Details** 🆕 | 9 | 6 | Detailed subscription breakdown / SEBI data |
| **Anchor Investor List** 🆕 | 9 | 4 | Anchor book PDF parsing |
| **Additional Documents** 🆕 | 4 | 4 | Manual collection / web scraping |

#### Calculated Fields 🧮 (~20 fields) - No External Source Needed

| Category | Fields | Calculated | Notes |
|----------|--------|------------|-------|
| **HNI Funding Calculator** 🧮 | 6 | 4 | Derived from subscription data + interest rates |
| **Additional Pricing** 🧮 | 9 | 3 | Expected Listing, Gain/Loss from Issue Price + GMP |
| **NII Split & Lots** 🧮 | 9 | 3 | Lot calculations from SEBI thresholds |
| **Anchor Investor** 🧮 | 9 | 5 | Percentages & amounts from anchor shares data |
| **BOA Data** 🧮 | 11 | 4 | Ratios from shares offered/applied |
| **Financial Ratios** 🧮 | 3 | 3 | All calculated from Net Worth, Price, Shares |
| **Day-wise Subscription** 🧮 | 8 | 1 | Day Total = sum of categories |

---

*Document generated for IPO Pulse India data integration planning*
