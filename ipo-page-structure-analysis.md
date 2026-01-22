# Chittorgarh IPO Detail Page - Complete Structure Analysis

## Overview

The Chittorgarh IPO detail page structure varies based on **6 key dimensions**:

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    DIMENSIONS AFFECTING PAGE STRUCTURE                   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  1. LIFECYCLE STAGE     → What data sections are shown                   │
│  2. IPO TYPE            → URL pattern, financial depth, listing venue    │
│  3. ISSUE COMPOSITION   → Fresh/OFS/Both affects fund utilization        │
│  4. SPECIAL QUOTAS      → Employee/Shareholder/Market Maker sections     │
│  5. ANCHOR INVESTORS    → Anchor section presence                        │
│  6. TIME SINCE EVENT    → Historical data availability                   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 1. LIFECYCLE STAGE (Primary Differentiator)

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│                              IPO LIFECYCLE FLOW                                       │
├──────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                       │
│   UPCOMING ────► OPEN ────► CLOSED ────► ALLOTMENT ────► LISTED                      │
│      │            │           │             │              │                          │
│      │            │           │             │              │                          │
│      ▼            ▼           ▼             ▼              ▼                          │
│  ┌────────┐  ┌─────────┐  ┌────────┐  ┌──────────┐  ┌───────────┐                    │
│  │Tentative│  │Live Sub │  │Final   │  │Basis of  │  │Listing    │                    │
│  │Dates    │  │Data     │  │Sub     │  │Allotment │  │Price/Gain │                    │
│  │RHP Link │  │Day 1,2,3│  │Numbers │  │Refund    │  │CMP        │                    │
│  │GMP Early│  │GMP Hot  │  │GMP Peak│  │Credit    │  │Performance│                    │
│  └────────┘  └─────────┘  └────────┘  └──────────┘  └───────────┘                    │
│                                                                                       │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

### Section Availability Matrix by Stage

| Section | UPCOMING | OPEN | CLOSED | ALLOTMENT | LISTED |
|---------|:--------:|:----:|:------:|:---------:|:------:|
| **Basic Info** (Name, Price Band, Lot Size) | ✅ | ✅ | ✅ | ✅ | ✅ |
| **IPO Dates Table** | ✅ (Tentative) | ✅ | ✅ | ✅ | ✅ |
| **Issue Details** (Size, Fresh/OFS) | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Reservation %** (QIB/NII/RII) | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Lot Size Investment Table** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Company Info** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Objects of Issue** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Financials Table** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Promoter Holding** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Lead Managers/Registrar** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Peer Comparison** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **RHP/DRHP Links** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Anchor Investors Section** | ❌ | ✅ (T-1 day) | ✅ | ✅ | ✅ |
| **Live Subscription Table** | ❌ | ✅ (Updates) | ❌ | ❌ | ❌ |
| **Day-wise Subscription** | ❌ | ✅ | ✅ | ✅ | ✅ |
| **Final Subscription** | ❌ | ❌ | ✅ | ✅ | ✅ |
| **Basis of Allotment** | ❌ | ❌ | ❌ | ✅ | ✅ |
| **Listing Price** | ❌ | ❌ | ❌ | ❌ | ✅ |
| **Listing Gain/Loss %** | ❌ | ❌ | ❌ | ❌ | ✅ |
| **Current Market Price** | ❌ | ❌ | ❌ | ❌ | ✅ |
| **Post-Listing Performance** | ❌ | ❌ | ❌ | ❌ | ✅ |

---

## 2. IPO TYPE (Mainboard vs SME)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                     MAINBOARD vs SME DIFFERENCES                         │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌─────────────────────────┐      ┌─────────────────────────┐           │
│  │      MAINBOARD          │      │         SME              │           │
│  ├─────────────────────────┤      ├─────────────────────────┤           │
│  │ URL: /ipo/company-ipo/  │      │ URL: /ipo/sme/company/  │           │
│  │ Exchange: BSE + NSE     │      │ Exchange: BSE SME or    │           │
│  │                         │      │           NSE Emerge    │           │
│  │ Min Issue: ₹10 Cr+      │      │ Max Issue: ~₹25 Cr      │           │
│  │ Lot Size: Variable      │      │ Lot Size: Usually larger│           │
│  │ Min Investment: ~₹15K   │      │ Min Investment: ~₹1-2L  │           │
│  │                         │      │                         │           │
│  │ 3 Year Financials       │      │ 2 Year Financials       │           │
│  │ Stricter Compliance     │      │ Relaxed Norms           │           │
│  │                         │      │                         │           │
│  │ No Market Maker         │      │ ✅ MARKET MAKER Section │           │
│  │                         │      │ (Mandatory for SME)     │           │
│  │                         │      │                         │           │
│  │ Investor Categories:    │      │ Investor Categories:    │           │
│  │ - QIB (50%)             │      │ - QIB (Optional)        │           │
│  │ - NII (15%)             │      │ - NII                   │           │
│  │ - RII (35%)             │      │ - RII                   │           │
│  │ - Employee (if any)     │      │ - Market Maker          │           │
│  │ - Shareholder (if any)  │      │ - Employee (if any)     │           │
│  └─────────────────────────┘      └─────────────────────────┘           │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### Key Schema Differences

| Field | Mainboard | SME |
|-------|-----------|-----|
| `listing_exchange` | BSE, NSE, or Both | BSE SME or NSE Emerge |
| `market_maker` | NULL | Required (Name + Shares) |
| `qib_reservation` | Always present | Optional/Variable |
| `financial_years` | 3+ years | 2 years typically |
| `url_pattern` | `/ipo/{slug}/` | `/ipo/sme/{slug}/` |
| `min_application_value` | ~₹15,000 | ~₹1,00,000 - ₹2,00,000 |

---

## 3. ISSUE COMPOSITION

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      ISSUE COMPOSITION TYPES                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌───────────────┐   ┌───────────────┐   ┌───────────────────────┐      │
│  │  FRESH ISSUE  │   │     OFS       │   │   FRESH + OFS         │      │
│  │    ONLY       │   │    ONLY       │   │     (MIXED)           │      │
│  ├───────────────┤   ├───────────────┤   ├───────────────────────┤      │
│  │               │   │               │   │                       │      │
│  │ ✅ Objects of │   │ ❌ Objects of │   │ ✅ Objects of Issue   │      │
│  │    Issue      │   │    Issue      │   │    (for Fresh part)   │      │
│  │    Section    │   │    Section    │   │                       │      │
│  │               │   │    (N/A)      │   │ ✅ OFS Selling        │      │
│  │ ✅ Fund       │   │               │   │    Shareholders       │      │
│  │    Utilization│   │ ✅ Selling    │   │                       │      │
│  │               │   │    Shareholder│   │ Example:              │      │
│  │ Company gets  │   │    Details    │   │ Bharat Coking Coal    │      │
│  │ the money     │   │               │   │ (100% OFS)            │      │
│  │               │   │ Company gets  │   │                       │      │
│  │ Example:      │   │ NO money      │   │ Shadowfax (Mixed)     │      │
│  │ Many SMEs     │   │               │   │ Fresh: ₹1000 Cr       │      │
│  │               │   │ Example:      │   │ OFS: ₹907 Cr          │      │
│  │               │   │ BCCL (100%OFS)│   │                       │      │
│  └───────────────┘   └───────────────┘   └───────────────────────┘      │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### Fields Affected by Issue Composition

```javascript
// Fresh Issue Fields
fresh_issue_shares: number | null
fresh_issue_amount: number | null
objects_of_issue: string[] | null  // Array of fund utilization purposes

// OFS Fields  
ofs_shares: number | null
ofs_amount: number | null
selling_shareholders: [
  { name: string, shares: number, percentage: number }
] | null

// Combined
total_issue_size: number  // Always present
issue_type: 'FRESH' | 'OFS' | 'MIXED'
```

---

## 4. SPECIAL QUOTAS / RESERVATIONS

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        SPECIAL QUOTA VARIATIONS                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Standard Categories (Always Present):                                   │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │  QIB (Qualified Institutional Buyers)  │  ~50% (Mainboard)      │    │
│  │  NII (Non-Institutional Investors)     │  ~15%                  │    │
│  │  RII (Retail Individual Investors)     │  ~35%                  │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  Optional/Conditional Categories:                                        │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │                                                                  │    │
│  │  ┌──────────────────┐  When Present:                            │    │
│  │  │ EMPLOYEE QUOTA   │  - employee_shares: number                │    │
│  │  │                  │  - employee_discount: number (₹ per share)│    │
│  │  └──────────────────┘  - Separate subscription tracking         │    │
│  │                                                                  │    │
│  │  ┌──────────────────┐  When Present (OFS from parent company):  │    │
│  │  │ SHAREHOLDER      │  - shareholder_shares: number             │    │
│  │  │ QUOTA            │  - eligible_companies: string[]           │    │
│  │  └──────────────────┘  Example: Coal India shareholders for BCCL│    │
│  │                                                                  │    │
│  │  ┌──────────────────┐  SME Only:                                │    │
│  │  │ MARKET MAKER     │  - market_maker_name: string              │    │
│  │  │ (SME Only)       │  - market_maker_shares: number            │    │
│  │  └──────────────────┘  - market_maker_percentage: number        │    │
│  │                                                                  │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### Subscription Table Columns Vary

**Without Special Quotas:**
| Category | Shares Offered | Shares Bid | Subscription |
|----------|---------------|------------|--------------|
| QIB | X | Y | Z times |
| NII | X | Y | Z times |
| RII | X | Y | Z times |
| **Total** | X | Y | Z times |

**With Employee + Shareholder Quotas:**
| Category | Shares Offered | Shares Bid | Subscription |
|----------|---------------|------------|--------------|
| QIB | X | Y | Z times |
| NII | X | Y | Z times |
| RII | X | Y | Z times |
| **Employee** | X | Y | Z times |
| **Shareholder** | X | Y | Z times |
| **Total** | X | Y | Z times |

---

## 5. ANCHOR INVESTORS

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      ANCHOR INVESTOR VARIATIONS                          │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌─────────────────────────┐      ┌─────────────────────────┐           │
│  │   NO ANCHOR (Small IPO) │      │   WITH ANCHOR           │           │
│  ├─────────────────────────┤      ├─────────────────────────┤           │
│  │                         │      │                         │           │
│  │ - No anchor section     │      │ - Anchor bid date (T-1) │           │
│  │ - QIB = Full allocation │      │ - Anchor amount raised  │           │
│  │                         │      │ - Anchor investor list  │           │
│  │ Common in SME IPOs      │      │ - Anchor lock-in period │           │
│  │                         │      │                         │           │
│  │                         │      │ QIB split:              │           │
│  │                         │      │ - Anchor: ~60% of QIB   │           │
│  │                         │      │ - Non-Anchor: ~40%      │           │
│  └─────────────────────────┘      └─────────────────────────┘           │
│                                                                          │
│  Anchor Section Fields:                                                  │
│  - anchor_bid_date: Date                                                 │
│  - anchor_amount: number (₹ Cr)                                         │
│  - anchor_shares: number                                                 │
│  - anchor_price: number (usually upper band)                            │
│  - anchor_investors_pdf_link: string                                    │
│  - anchor_investors_list: [{ name, shares, amount }]                    │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 6. TIME-BASED DATA AVAILABILITY

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    TIME-BASED DATA VARIATIONS                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Timeline: ─────────────────────────────────────────────────────────►   │
│                                                                          │
│  T-7 days     T-1 day      T (Open)    T+3      T+6      T+30+         │
│     │            │            │          │        │         │           │
│     ▼            ▼            ▼          ▼        ▼         ▼           │
│  ┌──────┐   ┌────────┐   ┌────────┐  ┌──────┐ ┌──────┐ ┌────────┐      │
│  │DRHP  │   │Anchor  │   │Live    │  │Final │ │Basis │ │Listing │      │
│  │Filed │   │Bidding │   │Subs    │  │Subs  │ │of    │ │+ CMP   │      │
│  │      │   │        │   │Day 1,2,│  │      │ │Allot │ │        │      │
│  │      │   │RHP     │   │3       │  │      │ │      │ │Post-   │      │
│  │      │   │Final   │   │        │  │      │ │Refund│ │listing │      │
│  └──────┘   └────────┘   └────────┘  └──────┘ └──────┘ └────────┘      │
│                                                                          │
│  Historical IPOs (Listed 1+ year ago):                                  │
│  - May have archived/static subscription data                           │
│  - Performance charts available                                         │
│  - 52-week high/low available                                           │
│  - Full financial history                                               │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 7. SUB-PAGES STRUCTURE

Each IPO has multiple related pages on Chittorgarh:

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         IPO SUB-PAGES                                    │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Main Detail Page                                                        │
│  /ipo/company-name-ipo/{id}/                                            │
│       │                                                                  │
│       ├── /ipo_subscription/company-name-ipo/{id}/                      │
│       │   └── Live/Final subscription data, Day-wise breakdown          │
│       │                                                                  │
│       ├── /ipo_allotment_status/company-name-ipo/{id}/                  │
│       │   └── Allotment check links, basis of allotment                 │
│       │                                                                  │
│       ├── /ipo_review/company-name-ipo/{id}/                            │
│       │   └── Analyst reviews, recommendations                          │
│       │                                                                  │
│       ├── /ipo_news/company-name-ipo/{id}/                              │
│       │   └── Related news articles                                     │
│       │                                                                  │
│       └── /ipo_gmp/company-name-ipo/{id}/  (if available)               │
│           └── Grey market premium history                               │
│                                                                          │
│  Document Links (on main page):                                         │
│  - RHP PDF                                                              │
│  - DRHP PDF                                                             │
│  - Anchor Investors Letter PDF                                          │
│  - Basis of Allotment PDF (post-allotment)                             │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 8. COMPLETE PAGE SECTIONS MAP

```
┌─────────────────────────────────────────────────────────────────────────┐
│              CHITTORGARH IPO DETAIL PAGE - ALL SECTIONS                  │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ HEADER SECTION                                                   │    │
│  │ - Company Name + IPO                                            │    │
│  │ - IPO Status Badge (Upcoming/Open/Closed/Listed)                │    │
│  │ - Quick Stats (Price, Dates, Lot Size)                          │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ IPO DETAILS TABLE                                                │    │
│  │ - Issue Open/Close Dates                                        │    │
│  │ - Allotment Date                                                │    │
│  │ - Refund Initiation Date                                        │    │
│  │ - Credit to Demat Date                                          │    │
│  │ - Listing Date                                                  │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ ISSUE SIZE & STRUCTURE                                          │    │
│  │ - Total Issue Size (₹ Cr)                                       │    │
│  │ - Fresh Issue Amount & Shares                                   │    │
│  │ - OFS Amount & Shares (if applicable)                           │    │
│  │ - Face Value                                                    │    │
│  │ - Price Band (Low - High)                                       │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ RESERVATION BREAKDOWN                           [VARIES]        │    │
│  │ - QIB: X shares (Y%)                                            │    │
│  │ - NII: X shares (Y%)                                            │    │
│  │ - RII: X shares (Y%)                                            │    │
│  │ - Anchor: X shares (Y%)  [if applicable]                        │    │
│  │ - Employee: X shares     [if applicable]                        │    │
│  │ - Shareholder: X shares  [if applicable]                        │    │
│  │ - Market Maker: X shares [SME only]                             │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ LOT SIZE & INVESTMENT TABLE                                     │    │
│  │ - Retail: Min/Max lots, Amount                                  │    │
│  │ - sNII: Min lots, Amount                                        │    │
│  │ - bNII: Min lots, Amount                                        │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ ANCHOR INVESTORS SECTION              [Only if anchors exist]   │    │
│  │ - Anchor Bid Date                                               │    │
│  │ - Amount Raised                                                 │    │
│  │ - PDF Link to Anchor Letter                                     │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ LIVE SUBSCRIPTION TABLE               [Only during OPEN stage]  │    │
│  │ - Category-wise bids (Real-time)                                │    │
│  │ - Applications received                                         │    │
│  │ - Subscription times                                            │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ COMPANY INFORMATION                                             │    │
│  │ - About the Company                                             │    │
│  │ - Business Description                                          │    │
│  │ - Key Strengths                                                 │    │
│  │ - Risk Factors                                                  │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ OBJECTS OF ISSUE                      [Only for Fresh Issue]    │    │
│  │ - Fund utilization breakdown                                    │    │
│  │ - Amount allocated per objective                                │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ FINANCIALS TABLE                                                │    │
│  │ - Revenue (3 years for Mainboard, 2 for SME)                   │    │
│  │ - Net Profit / PAT                                              │    │
│  │ - Net Worth                                                     │    │
│  │ - Total Borrowing                                               │    │
│  │ - EPS (Pre & Post Issue)                                        │    │
│  │ - P/E Ratio                                                     │    │
│  │ - RoNW                                                          │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ PROMOTER HOLDING                                                │    │
│  │ - Pre-Issue Holding %                                           │    │
│  │ - Post-Issue Holding %                                          │    │
│  │ - Promoter Names                                                │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ PEER COMPARISON TABLE                                           │    │
│  │ - Listed peers with P/E, EPS, Market Cap                        │    │
│  │ - Industry comparison                                           │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ INTERMEDIARIES                                                  │    │
│  │ - Lead Manager(s)                                               │    │
│  │ - Registrar (with contact)                                      │    │
│  │ - Market Maker [SME only]                                       │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ LISTING INFORMATION                   [Only after LISTED]       │    │
│  │ - Listing Date & Time                                           │    │
│  │ - Listing Price                                                 │    │
│  │ - Listing Gain/Loss %                                           │    │
│  │ - Current Market Price (CMP)                                    │    │
│  │ - 52-week High/Low                                              │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │ DOCUMENT LINKS                                                  │    │
│  │ - RHP PDF                                                       │    │
│  │ - DRHP PDF                                                      │    │
│  │ - Anchor Letter PDF                                             │    │
│  │ - Basis of Allotment PDF                                        │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 9. DECISION FLOWCHART FOR SCRAPING

```
                                    START
                                      │
                                      ▼
                            ┌─────────────────┐
                            │  Parse URL      │
                            │  Pattern        │
                            └────────┬────────┘
                                     │
                    ┌────────────────┴────────────────┐
                    ▼                                 ▼
            /ipo/sme/...                        /ipo/...
                    │                                 │
                    ▼                                 ▼
            ┌───────────┐                     ┌───────────┐
            │ SME IPO   │                     │ MAINBOARD │
            │ Schema    │                     │ Schema    │
            └─────┬─────┘                     └─────┬─────┘
                  │                                 │
                  └────────────┬──────────────────-─┘
                               │
                               ▼
                    ┌─────────────────┐
                    │ Detect Status   │
                    │ from Content    │
                    └────────┬────────┘
                             │
         ┌───────────────────┼───────────────────┐
         ▼                   ▼                   ▼
    ┌─────────┐        ┌──────────┐        ┌─────────┐
    │UPCOMING │        │  OPEN    │        │ LISTED  │
    │/CLOSED/ │        │          │        │         │
    │ALLOTMENT│        │          │        │         │
    └────┬────┘        └────┬─────┘        └────┬────┘
         │                  │                   │
         ▼                  ▼                   ▼
    Skip Live          Extract Live        Extract
    Subscription       Subscription        Listing
    Section            + Day-wise          Data
         │                  │                   │
         └──────────────────┼───────────────────┘
                            │
                            ▼
                    ┌─────────────────┐
                    │ Check Issue     │
                    │ Composition     │
                    └────────┬────────┘
                             │
         ┌───────────────────┼───────────────────┐
         ▼                   ▼                   ▼
    ┌─────────┐        ┌──────────┐        ┌─────────┐
    │ FRESH   │        │   OFS    │        │ MIXED   │
    │ ONLY    │        │   ONLY   │        │         │
    └────┬────┘        └────┬─────┘        └────┬────┘
         │                  │                   │
         ▼                  ▼                   ▼
    Extract            Skip Objects        Extract Both
    Objects of         of Issue            Sections
    Issue                                       │
         │                  │                   │
         └──────────────────┼───────────────────┘
                            │
                            ▼
                    ┌─────────────────┐
                    │ Check Special   │
                    │ Quotas Present  │
                    └────────┬────────┘
                             │
         ┌─────────┬─────────┼─────────┬─────────┐
         ▼         ▼         ▼         ▼         ▼
      Employee  Shareholder Anchor  Market    None
      Quota     Quota       Inv.    Maker
         │         │         │      (SME)        │
         │         │         │         │         │
         ▼         ▼         ▼         ▼         ▼
      Extract   Extract   Extract   Extract   Skip
      Employee  S/holder  Anchor    MM Data   Optional
      Data      Data      Data                Sections
         │         │         │         │         │
         └─────────┴─────────┴─────────┴─────────┘
                            │
                            ▼
                    ┌─────────────────┐
                    │ Extract Common  │
                    │ Sections        │
                    │ (Financials,    │
                    │  Promoters,     │
                    │  Peers, etc.)   │
                    └────────┬────────┘
                             │
                             ▼
                          DONE
```

---

## 10. RECOMMENDED DATABASE SCHEMA APPROACH

Based on the variations, here's the recommended schema strategy:

```typescript
// Main IPO Table - Handles all variations with nullable fields
interface IPO {
  // === IDENTIFIERS ===
  id: string                    // UUID
  chittorgarh_id: number        // Their internal ID from URL
  slug: string                  // company-name-ipo
  url: string                   // Full URL
  
  // === CLASSIFICATION ===
  type: 'MAINBOARD' | 'SME'
  status: 'UPCOMING' | 'OPEN' | 'CLOSED' | 'ALLOTMENT' | 'LISTED' | 'WITHDRAWN'
  issue_type: 'FRESH' | 'OFS' | 'MIXED'
  
  // === BASIC INFO (Always Present) ===
  company_name: string
  price_band_low: number
  price_band_high: number
  issue_price: number | null    // Final price (after book building)
  face_value: number
  lot_size: number
  
  // === DATES ===
  open_date: Date | null
  close_date: Date | null
  allotment_date: Date | null
  refund_date: Date | null
  credit_date: Date | null
  listing_date: Date | null
  
  // === ISSUE SIZE ===
  total_issue_shares: number
  total_issue_amount: number
  fresh_issue_shares: number | null
  fresh_issue_amount: number | null
  ofs_shares: number | null
  ofs_amount: number | null
  
  // === RESERVATIONS (Percentages) ===
  qib_percentage: number | null
  nii_percentage: number | null
  rii_percentage: number | null
  employee_shares: number | null
  employee_discount: number | null
  shareholder_shares: number | null
  market_maker_shares: number | null      // SME Only
  market_maker_name: string | null        // SME Only
  
  // === ANCHOR (Optional) ===
  anchor_date: Date | null
  anchor_amount: number | null
  anchor_shares: number | null
  anchor_investors_pdf: string | null
  
  // === SUBSCRIPTION (Stage-dependent) ===
  subscription_total: number | null
  subscription_qib: number | null
  subscription_nii: number | null
  subscription_rii: number | null
  subscription_employee: number | null
  subscription_shareholder: number | null
  total_applications: number | null
  
  // === LISTING (Only when LISTED) ===
  listing_price: number | null
  listing_gain_percent: number | null
  current_price: number | null
  listing_exchange: string | null         // BSE, NSE, BSE SME, NSE Emerge
  bse_code: string | null
  nse_symbol: string | null
  
  // === COMPANY INFO ===
  about_company: string | null
  business_description: string | null
  strengths: string[] | null              // JSON array
  risks: string[] | null                  // JSON array
  objects_of_issue: object | null         // JSON with fund allocation
  
  // === FINANCIALS (JSON - varies by years available) ===
  financials: object | null               // Flexible JSON structure
  
  // === PROMOTERS ===
  promoter_names: string[] | null
  promoter_holding_pre: number | null
  promoter_holding_post: number | null
  
  // === INTERMEDIARIES ===
  lead_managers: string[] | null
  registrar_name: string | null
  registrar_email: string | null
  registrar_phone: string | null
  
  // === DOCUMENTS ===
  rhp_url: string | null
  drhp_url: string | null
  basis_of_allotment_url: string | null
  
  // === RAW DATA ===
  raw_markdown: string                    // Store full crawled MD
  
  // === METADATA ===
  created_at: Date
  updated_at: Date
  last_crawled_at: Date
}

// Separate tables for normalized data
interface IPOSubscriptionDay {
  ipo_id: string
  day: number                  // 1, 2, 3
  date: Date
  qib_subscription: number
  nii_subscription: number
  rii_subscription: number
  employee_subscription: number | null
  shareholder_subscription: number | null
  total_subscription: number
  applications: number | null
}

interface IPOAnchorInvestor {
  ipo_id: string
  investor_name: string
  shares: number
  amount: number
}

interface IPOPeerComparison {
  ipo_id: string
  peer_name: string
  market_cap: number | null
  pe_ratio: number | null
  eps: number | null
}
```

---

## 11. SUMMARY: KEY VARIATIONS TO HANDLE

| Dimension | Variations | Impact on Scraping |
|-----------|------------|-------------------|
| **Lifecycle** | 5 stages | Different sections visible, subscription data structure |
| **Type** | Mainboard vs SME | URL pattern, Market Maker field, financial depth |
| **Issue** | Fresh/OFS/Mixed | Objects of Issue presence, selling shareholder data |
| **Quotas** | 0-4 special quotas | Extra columns in subscription tables |
| **Anchors** | With/Without | Anchor section presence |
| **Time** | Recent vs Old | Data freshness, historical charts |

**Recommendation**: Use AI (Gemini) for extraction because:
1. Page structure has many conditional sections
2. Field names/positions may shift slightly
3. AI can normalize varying formats into consistent schema
4. Handles edge cases gracefully

---

## 12. TEST IPO COVERAGE MATRIX

| Test IPO | Type | Status | Issue | Special Quotas | Anchor |
|----------|------|--------|-------|----------------|--------|
| Shadowfax | Mainboard | OPEN | Mixed | Employee | ✅ Yes |
| Bharat Coking | Mainboard | LISTED | OFS | Employee + Shareholder | ✅ Yes |
| LG Electronics | Mainboard | LISTED | OFS | Employee | ✅ Yes |
| Stallion India | Mainboard | LISTED | Mixed | None | ✅ Yes |
| INDO SMC | SME | ALLOTMENT | Fresh | Market Maker | ❓ Check |

This gives good coverage across most variations!
