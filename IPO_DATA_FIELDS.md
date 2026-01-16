# IPO DETAILS PAGE - DATA FIELDS SPECIFICATION

## Format: Financial Data Structure

**Version:** 1.0
**Purpose:** Data arrangement guide for IPO Pulse India platform
**Last Updated:** 2026-01-15

---

## 1. COMPANY INFORMATION

| Field              | Type   | Notes                                      |
| ------------------ | ------ | ------------------------------------------ |
| Company Name       | Text   | Full legal company name                    |
| Stock Symbol       | Text   | Trading symbol (2-3 chars)                 |
| Exchange           | Enum   | BSE / NSE / BSE SME / NSE SME              |
| IPO Type           | Enum   | Mainboard / SME                            |
| Sale Type          | Text   | Book Built Issue / Fixed Price Issue, etc. |
| Sector             | Text   | Industry/sector classification             |
| Incorporation Year | Number | Year company was incorporated              |

---

## 2. PRICING & VALUATION

| Field                     | Type    | Notes                             |
| ------------------------- | ------- | --------------------------------- |
| Price Band - Low          | Decimal | Minimum price per share (₹)       |
| Price Band - High         | Decimal | Maximum price per share (₹)       |
| Face Value                | Decimal | Par value per share (₹)           |
| Issue Price               | Decimal | Final decided price per share (₹) |
| Listing Price             | Decimal | Opening price on listing day (₹)  |
| Current Share Price       | Decimal | Latest trading price (₹)          |
| Grey Market Premium (GMP) | Decimal | GMP in rupees (₹)                 |
| Price Change              | Decimal | Price change in rupees (₹)        |
| Price Change Percentage   | Decimal | Price change in percentage (%)    |
| First Day High            | Decimal | Highest price on listing day (₹)  |
| First Day Low             | Decimal | Lowest price on listing day (₹)   |

---

## 3. ISSUE STRUCTURE

| Field                       | Type    | Notes                                           |
| --------------------------- | ------- | ----------------------------------------------- |
| Issue Size                  | Text    | Total issue size (e.g., "₹100 Cr" / "₹1000 Cr") |
| Issue Size in Shares        | Number  | Total shares being issued                       |
| Lot Size                    | Number  | Minimum shares per application                  |
| Minimum Investment          | Decimal | Minimum investment amount (₹)                   |
| Employee Discount           | Decimal | Discount for employees (₹) - optional           |
| Fresh Issue Amount          | Decimal | Fresh issue in rupees / percentage (₹ / %)      |
| Fresh Issue Shares          | Number  | Fresh issue in number of shares                 |
| Offer for Sale (OFS) Amount | Decimal | OFS in rupees / percentage (₹ / %)              |
| Offer for Sale (OFS) Shares | Number  | OFS in number of shares                         |

---

## 4. FINANCIAL HISTORY (Year-wise)

| Field                  | Type    | Notes                                                            |
| ---------------------- | ------- | ---------------------------------------------------------------- |
| Period                 | Text    | Format: "Year ending Mar 31, 2025"                               |
| Revenue                | Decimal | Total revenue (₹ Crore)                                          |
| Total Assets           | Decimal | Total assets (₹ Crore)                                           |
| Net Worth              | Decimal | Shareholder equity (₹ Crore)                                     |
| Profit After Tax (PAT) | Decimal | Net profit (₹ Crore)                                             |
| Reserves & Surplus     | Decimal | Accumulated reserves (₹ Crore)                                   |
| Total Borrowing        | Decimal | Total debt (₹ Crore)                                             |
| EBITDA                 | Decimal | Earnings before interest, tax, depreciation (₹ Crore) - optional |

---

## 5. FINANCIAL RATIOS & MULTIPLES

| Field                  | Type    | Notes                                  |
| ---------------------- | ------- | -------------------------------------- |
| P/E Ratio (Pre-IPO)    | Decimal | Price-to-Earnings before IPO           |
| P/E Ratio (Post-IPO)   | Decimal | Price-to-Earnings after IPO - optional |
| ROE (Return on Equity) | Decimal | Return on equity (%)                   |
| Debt-to-Equity Ratio   | Decimal | Total debt / Total equity              |
| ROCE                   | Decimal | Return on Capital Employed (%)         |
| PAT Margin             | Decimal | (PAT / Revenue) × 100 (%)              |
| Price to Book Ratio    | Decimal | Market price / Book value per share    |
| RONW                   | Decimal | Return on Net Worth (%)                |
| EBITDA Margin          | Decimal | (EBITDA / Revenue) × 100 (%)           |
| EPS                    | Decimal | Earnings per share (₹)                 |

---

## 6. SUBSCRIPTION DATA

| Field                          | Type     | Notes                                                   |
| ------------------------------ | -------- | ------------------------------------------------------- |
| QIB Subscription Multiple      | Decimal  | Qualified Institutional Buyer subscription (e.g., 2.5x) |
| NII Subscription Multiple      | Decimal  | Non-Institutional Investor subscription (e.g., 1.8x)    |
| Retail Subscription Multiple   | Decimal  | Retail investor subscription (e.g., 3.2x)               |
| Total Subscription Multiple    | Decimal  | Overall subscription (e.g., 5.2x)                       |
| Total Applications Received    | Number   | Total bids received                                     |
| Retail Applications Percentage | Decimal  | Retail share of applications (%)                        |
| BHNI Applications Percentage   | Decimal  | BHNI share of applications (%)                          |
| SHNI Applications Percentage   | Decimal  | SHNI share of applications (%)                          |
| Last Updated                   | DateTime | When subscription data was last updated                 |
| Subscription History           | Array    | Daily subscription data points                          |

---

## 7. RESERVATION CATEGORIES

| Field                 | Type    | Notes                                                   |
| --------------------- | ------- | ------------------------------------------------------- |
| Category Name         | Text    | e.g., "QIB", "NII", "Retail", "Shareholder", "Employee" |
| Allocation Percentage | Decimal | Share allocation (%)                                    |
| Shares Offered        | Number  | Number of shares in this category                       |
| Max Allottees         | Number  | Maximum number of allottees - optional                  |
| Is Market Maker       | Boolean | Whether category is market maker - optional             |

---

## 8. MARKET LOT DETAILS

| Field             | Type    | Notes                                    |
| ----------------- | ------- | ---------------------------------------- |
| Lot Category      | Text    | e.g., "1 Lot", "2 Lots", "3 Lots", etc.  |
| Number of Lots    | Number  | Number of lots in this category          |
| Shares per Lot    | Number  | Total shares (lot size × number of lots) |
| Investment Amount | Decimal | Total investment required (₹)            |

---

## 9. ANCHOR INVESTOR DETAILS

| Field                    | Type   | Notes                                                  |
| ------------------------ | ------ | ------------------------------------------------------ |
| Anchor Bid Date          | Date   | Date of anchor book building                           |
| Anchor Shares Offered    | Number | Number of shares in anchor portion                     |
| Anchor Total Amount      | Text   | Total amount in rupees (e.g., "₹500 Cr")               |
| Anchor Lock-in 50%       | Text   | Lock-in period for 50% of shares (e.g., "90 days")     |
| Anchor Lock-in Remaining | Text   | Lock-in period for remaining shares (e.g., "180 days") |

---

## 10. PROMOTER HOLDINGS

| Field              | Type    | Notes                             |
| ------------------ | ------- | --------------------------------- |
| Promoter Names     | Array   | List of promoter names            |
| Pre-Issue Holding  | Decimal | Promoter ownership before IPO (%) |
| Post-Issue Holding | Decimal | Promoter ownership after IPO (%)  |

---

## 11. IPO OBJECTIVES & USE OF FUNDS

| Field                 | Type    | Notes                                        |
| --------------------- | ------- | -------------------------------------------- |
| Objective Description | Text    | What the funds will be used for              |
| Amount Allocated      | Decimal | Amount allocated to this objective (₹ Crore) |

---

## 12. IPO EXPENSES

| Field              | Type    | Notes                                        |
| ------------------ | ------- | -------------------------------------------- |
| Expense Category   | Text    | e.g., "Brokerage", "Legal", "Printing", etc. |
| Expense Amount     | Decimal | Expense amount (₹ Crore) - optional          |
| Expense Percentage | Decimal | Expense as percentage (%) - optional         |

---

## 13. KEY DATES

| Field              | Type | Notes                                 |
| ------------------ | ---- | ------------------------------------- |
| Bidding Open Date  | Date | When IPO opens for bidding            |
| Bidding Close Date | Date | When IPO closes for bidding           |
| Allotment Date     | Date | When shares are allotted              |
| Listing Date       | Date | When shares start trading             |
| Refund Date        | Date | When refunds are processed - optional |
| Credit Date        | Date | When shares are credited - optional   |

---

## 14. TREND DATA

| Field                | Type  | Notes                                                 |
| -------------------- | ----- | ----------------------------------------------------- |
| GMP Trend Points     | Array | Historical GMP data: [{ date, value }, ...]           |
| Listing Trend Points | Array | Post-listing trend: [{ date, value, projected }, ...] |

---

## 15. INVESTMENT ANALYSIS

| Field              | Type  | Notes                        |
| ------------------ | ----- | ---------------------------- |
| Strengths          | Array | List of investment strengths |
| Risks              | Array | List of investment risks     |
| Investment Verdict | Enum  | Apply / Avoid / Neutral      |

---

## 16. PEER COMPARISON

| Field             | Type    | Notes                                       |
| ----------------- | ------- | ------------------------------------------- |
| Peer Company Name | Text    | Name of comparable company                  |
| Peer P/E Ratio    | Decimal | Peer company P/E ratio                      |
| Peer P/B Ratio    | Decimal | Peer company Price-to-Book ratio - optional |
| Peer ROE          | Decimal | Peer company ROE (%) - optional             |
| Peer Revenue      | Text    | Peer company revenue - optional             |

---

## 17. CONTACT INFORMATION

### Company Contact

| Field           | Type | Notes             |
| --------------- | ---- | ----------------- |
| Company Name    | Text | Legal entity name |
| Company Address | Text | Full address      |
| Company Phone   | Text | Contact number    |
| Company Email   | Text | Email address     |
| Company Website | Text | Website URL       |

### IPO Registrar

| Field             | Type | Notes             |
| ----------------- | ---- | ----------------- |
| Registrar Name    | Text | Name of registrar |
| Registrar Address | Text | Full address      |
| Registrar Phone   | Text | Contact number    |
| Registrar Email   | Text | Email address     |
| Registrar Website | Text | Website URL       |

### Lead Managers

| Field              | Type  | Notes                      |
| ------------------ | ----- | -------------------------- |
| Lead Manager Names | Array | List of lead manager names |

---

## 18. ALLOTMENT CHECKING GUIDE

| Field           | Type  | Notes                                      |
| --------------- | ----- | ------------------------------------------ |
| BSE Steps       | Array | Numbered instructions for BSE              |
| BSE URL         | Text  | BSE website link                           |
| NSE Steps       | Array | Numbered instructions for NSE              |
| NSE URL         | Text  | NSE website link                           |
| Registrar Steps | Array | Numbered instructions for registrar        |
| Registrar URL   | Text  | Registrar website link                     |
| IPOji Steps     | Array | Numbered instructions for IPOji - optional |
| IPOji URL       | Text  | IPOji website link - optional              |

---

## 19. DOCUMENTS

| Field              | Type | Notes                                |
| ------------------ | ---- | ------------------------------------ |
| DRHP URL           | Text | Detailed Red Herring Prospectus link |
| RHP URL            | Text | Red Herring Prospectus link          |
| Anchor Details URL | Text | Anchor book details document link    |

---

## 20. ADDITIONAL INFORMATION

| Field              | Type  | Notes                                      |
| ------------------ | ----- | ------------------------------------------ |
| Company Background | Text  | Company history and overview               |
| Description        | Text  | IPO description/summary                    |
| Issue Detail Text  | Text  | Detailed information about the issue       |
| Reservation Note   | Text  | Special reservation information - optional |
| FAQ                | Array | Q&A pairs: [{ question, answer }, ...]     |

---

## SUMMARY

- **Total Categories:** 20
- **Total Data Points:** ~120 fields
- **Data Types Used:** Text, Number, Decimal, Date, DateTime, Enum, Array, Boolean
- **Optional Fields:** Marked where applicable

---

## NOTES FOR DATA ARRANGEMENT

1. All currency amounts in ₹ (Indian Rupees)
2. Financial metrics in ₹ Crore where specified
3. Percentages as decimal values (e.g., 25.5 for 25.5%)
4. Dates in YYYY-MM-DD format
5. Array fields contain structured objects with specified properties
6. Enum values are mutually exclusive options
7. Optional fields may be null/empty if not applicable

---
