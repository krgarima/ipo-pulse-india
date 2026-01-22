# IPO DETAILS PAGE - DATA FIELDS SPECIFICATION

## Format: Financial Data Structure

**Version:** 1.2
**Purpose:** Data arrangement guide for IPO Pulse India platform
**Last Updated:** 2026-01-20

---

## LEGEND

| Marker   | Meaning                                                    |
| -------- | ---------------------------------------------------------- |
| [CALC]   | Field can be calculated from other existing fields         |
| optional | Field may be null/empty if not applicable                  |

---

## 1. COMPANY INFORMATION

| Field              | Type   | Notes                                      |
| ------------------ | ------ | ------------------------------------------ |
| Company Name       | Text   | Full legal company name                    |
| Stock Symbol       | Text   | Trading symbol (2-3 chars)                 |
| Exchange           | Enum   | BSE / NSE / BSE SME / NSE SME              |
| IPO Type           | Enum   | Mainboard / SME                            |
| IPO Status         | Enum   | Upcoming / Open / Closed / Listed          |
| Sale Type          | Text   | Book Built Issue / Fixed Price Issue, etc. |
| Sector             | Text   | Industry/sector classification             |
| Incorporation Year | Number | Year company was incorporated              |

---

## 2. PRICING & VALUATION

| Field                     | Type     | Notes                                                                      |
| ------------------------- | -------- | -------------------------------------------------------------------------- |
| Price Band - Low          | Decimal  | Minimum price per share (₹)                                                |
| Price Band - High         | Decimal  | Maximum price per share (₹)                                                |
| Face Value                | Decimal  | Par value per share (₹)                                                    |
| Issue Price               | Decimal  | Final decided price per share (₹)                                          |
| Listing Price             | Decimal  | Opening price on listing day (₹)                                           |
| Closing Price             | Decimal  | Closing price on listing day (₹) - optional                                |
| Current Share Price       | Decimal  | Latest trading price (₹)                                                   |
| Grey Market Premium (GMP) | Decimal  | GMP in rupees (₹)                                                          |
| GMP Last Updated          | DateTime | When GMP was last updated                                                  |
| Price Change              | Decimal  | [CALC] Current Price - Listing Price (₹)                                   |
| Price Change Percentage   | Decimal  | [CALC] (Price Change / Listing Price) × 100 (%)                            |
| First Day High            | Decimal  | Highest price on listing day (₹)                                           |
| First Day Low             | Decimal  | Lowest price on listing day (₹)                                            |
| Day Open Price            | Decimal  | Opening price for current day (₹)                                          |
| Day High                  | Decimal  | Highest price for current day (₹)                                          |
| Day Low                   | Decimal  | Lowest price for current day (₹)                                           |
| Previous Day Close        | Decimal  | Previous trading day close (₹)                                             |
| 52 Week High              | Decimal  | Highest price in 52 weeks (₹)                                              |
| 52 Week Low               | Decimal  | Lowest price in 52 weeks (₹)                                               |
| Expected Listing Price    | Decimal  | [CALC] Issue Price + GMP (₹)                                               |
| Listing Gain/Loss         | Decimal  | [CALC] Listing Price - Issue Price (₹)                                     |
| Listing Gain/Loss %       | Decimal  | [CALC] ((Listing Price - Issue Price) / Issue Price) × 100 (%)             |

---

## 3. STOCK TRADING DATA

| Field                 | Type    | Notes                        |
| --------------------- | ------- | ---------------------------- |
| Total Traded Shares   | Number  | Volume of shares traded      |
| Total Number of Trades| Number  | Number of transactions       |
| Net Turnover          | Decimal | Turnover in Rs. Crore        |
| 52 Week High Date     | Date    | Date of 52-week high         |
| 52 Week Low Date      | Date    | Date of 52-week low          |

---

## 4. ISSUE STRUCTURE

| Field                       | Type    | Notes                                                                  |
| --------------------------- | ------- | ---------------------------------------------------------------------- |
| Issue Size                  | Decimal | [CALC] Issue Size in Shares × Issue Price (₹ Cr)                       |
| Issue Size in Shares        | Number  | Total shares being issued                                              |
| Lot Size                    | Number  | Minimum shares per application                                         |
| Minimum Investment          | Decimal | [CALC] Lot Size × Issue Price (₹)                                      |
| Employee Discount           | Decimal | Discount for employees (₹) - optional                                  |
| Fresh Issue Amount          | Decimal | [CALC] Fresh Issue Shares × Issue Price (₹ Cr)                         |
| Fresh Issue Shares          | Number  | Fresh issue in number of shares                                        |
| Offer for Sale (OFS) Amount | Decimal | [CALC] OFS Shares × Issue Price (₹ Cr)                                 |
| Offer for Sale (OFS) Shares | Number  | OFS in number of shares                                                |
| Total Issue Shares          | Number  | [CALC] Fresh Issue Shares + OFS Shares                                 |

---

## 5. FINANCIAL HISTORY (Year-wise)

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

## 6. FINANCIAL RATIOS & MULTIPLES

| Field                  | Type    | Notes                                                              |
| ---------------------- | ------- | ------------------------------------------------------------------ |
| P/E Ratio (Pre-IPO)    | Decimal | [CALC] Issue Price / EPS (Pre-IPO)                                 |
| P/E Ratio (Post-IPO)   | Decimal | [CALC] Issue Price / EPS (Post-IPO) - optional                     |
| ROE (Return on Equity) | Decimal | [CALC] (PAT / Net Worth) × 100 (%)                                 |
| Debt-to-Equity Ratio   | Decimal | [CALC] Total Borrowing / Net Worth                                 |
| ROCE                   | Decimal | [CALC] (EBIT / Capital Employed) × 100 (%)                         |
| PAT Margin             | Decimal | [CALC] (PAT / Revenue) × 100 (%)                                   |
| Price to Book Ratio    | Decimal | [CALC] Issue Price / (Net Worth / Total Shares)                    |
| RONW                   | Decimal | [CALC] (PAT / Net Worth) × 100 (%) - same as ROE                   |
| EBITDA Margin          | Decimal | [CALC] (EBITDA / Revenue) × 100 (%)                                |
| EPS                    | Decimal | [CALC] PAT / Total Shares Outstanding (₹)                          |
| Book Value per Share   | Decimal | [CALC] Net Worth / Total Shares (₹)                                |
| Market Cap (at Issue)  | Decimal | [CALC] Issue Price × Total Shares Post-Issue (₹ Cr)                |
| Market Cap (Current)   | Decimal | [CALC] Current Share Price × Total Shares Outstanding (₹ Cr)       |

---

## 7. SUBSCRIPTION DATA

| Field                             | Type     | Notes                                                                  |
| --------------------------------- | -------- | ---------------------------------------------------------------------- |
| QIB Subscription Multiple         | Decimal  | Qualified Institutional Buyer subscription (e.g., 2.5x)                |
| NII Subscription Multiple         | Decimal  | [CALC] Weighted avg of bNII & sNII based on allocation (e.g., 1.8x)    |
| Retail Subscription Multiple      | Decimal  | Retail investor subscription (e.g., 3.2x)                              |
| Total Subscription Multiple       | Decimal  | [CALC] Weighted avg based on category allocations (e.g., 5.2x)         |
| Anchor Subscription Multiple      | Decimal  | Anchor investor subscription (x)                                       |
| Market Maker Subscription Multiple| Decimal  | Market maker subscription (x) - SME IPOs                               |
| bNII Subscription Multiple        | Decimal  | Big NII (bids > ₹10L) subscription (x)                                 |
| sNII Subscription Multiple        | Decimal  | Small NII (bids < ₹10L) subscription (x)                               |
| Total Applications Received       | Number   | Total bids received                                                    |
| Retail Applications Percentage    | Decimal  | [CALC] (Retail Apps / Total Apps) × 100 (%)                            |
| BHNI Applications Percentage      | Decimal  | [CALC] (BHNI Apps / Total Apps) × 100 (%)                              |
| SHNI Applications Percentage      | Decimal  | [CALC] (SHNI Apps / Total Apps) × 100 (%)                              |
| Last Updated                      | DateTime | When subscription data was last updated                                |
| Subscription History              | Array    | Daily subscription data points                                         |

---

## 8. RESERVATION CATEGORIES

| Field                 | Type    | Notes                                                                  |
| --------------------- | ------- | ---------------------------------------------------------------------- |
| Category Name         | Text    | e.g., "QIB", "NII", "Retail", "Shareholder", "Employee"                |
| Allocation Percentage | Decimal | Share allocation (%)                                                   |
| Shares Offered        | Number  | [CALC] Total Issue Shares × Allocation Percentage                      |
| Max Allottees         | Number  | [CALC] Shares Offered / Lot Size - optional                            |
| Is Market Maker       | Boolean | Whether category is market maker - optional                            |
| bNII Min Investment   | Decimal | Fixed ₹10L (SEBI regulation)                                           |
| sNII Min Investment   | Decimal | ₹2L to ₹10L range (SEBI regulation)                                    |
| Market Maker Shares   | Number  | Market maker allocation (SME IPOs)                                     |

---

## 9. MARKET LOT DETAILS

| Field             | Type    | Notes                                                              |
| ----------------- | ------- | ------------------------------------------------------------------ |
| Lot Category      | Text    | e.g., "1 Lot", "2 Lots", "3 Lots", etc.                            |
| Number of Lots    | Number  | Number of lots in this category                                    |
| Shares per Lot    | Number  | [CALC] Lot Size × Number of Lots                                   |
| Investment Amount | Decimal | [CALC] Shares per Lot × Issue Price (₹)                            |
| Retail Min Lots   | Number  | Minimum lots for retail (usually 1)                                |
| Retail Max Lots   | Number  | [CALC] Floor(₹2L / (Lot Size × Issue Price))                       |
| sHNI Min Lots     | Number  | [CALC] Ceil(₹2L / (Lot Size × Issue Price))                        |
| sHNI Max Lots     | Number  | [CALC] Floor(₹10L / (Lot Size × Issue Price))                      |
| bHNI Min Lots     | Number  | [CALC] Ceil(₹10L / (Lot Size × Issue Price))                       |

---

## 10. ANCHOR INVESTOR DETAILS

| Field                        | Type   | Notes                                                              |
| ---------------------------- | ------ | ------------------------------------------------------------------ |
| Anchor Bid Date              | Date   | Date of anchor book building                                       |
| Anchor Shares Offered        | Number | [CALC] 60% of QIB Shares (up to 60% can be allocated to anchors)   |
| Anchor Total Amount          | Decimal| [CALC] Anchor Shares Offered × Issue Price (₹ Cr)                  |
| Anchor Lock-in 50%           | Text   | Lock-in period for 50% of shares (typically 90 days per SEBI)      |
| Anchor Lock-in Remaining     | Text   | Lock-in period for remaining shares (typically 30 days per SEBI)   |
| Anchor Investors as % of QIBs| Decimal| [CALC] (Anchor Shares / QIB Shares) × 100 (%)                      |
| Anchor Shares 30-Day Lock-in | Number | [CALC] 50% of Anchor Shares Allotted                               |
| Anchor Shares 90-Day Lock-in | Number | [CALC] 50% of Anchor Shares Allotted                               |
| Anchor Investor List         | Array  | Individual investor details (see below)                            |

### Anchor Investor List (Array Structure)

| Field                        | Type    | Notes                                                          |
| ---------------------------- | ------- | -------------------------------------------------------------- |
| Anchor Investor Name         | Text    | Name of anchor investor                                        |
| Anchor Group Entity          | Text    | Parent group (e.g., HDFC, 360 ONE)                             |
| Anchor Shares Allotted       | Number  | Shares allotted                                                |
| Anchor Amount                | Decimal | [CALC] Anchor Shares Allotted × Issue Price (₹ Cr)             |
| Anchor Percentage of Total   | Decimal | [CALC] (Investor Shares / Total Anchor Shares) × 100 (%)       |
| Anchor Percentage of Issue   | Decimal | [CALC] (Investor Shares / Total Issue Shares) × 100 (%)        |

---

## 11. PROMOTER HOLDINGS

| Field              | Type    | Notes                                                              |
| ------------------ | ------- | ------------------------------------------------------------------ |
| Promoter Names     | Array   | List of promoter names                                             |
| Pre-Issue Holding  | Decimal | Promoter ownership before IPO (%)                                  |
| Post-Issue Holding | Decimal | [CALC] (Pre-Issue Shares / Post-Issue Total Shares) × 100 (%)      |

---

## 12. IPO OBJECTIVES & USE OF FUNDS

| Field                 | Type    | Notes                                        |
| --------------------- | ------- | -------------------------------------------- |
| Objective Description | Text    | What the funds will be used for              |
| Amount Allocated      | Decimal | Amount allocated to this objective (₹ Crore) |

---

## 13. IPO EXPENSES

| Field              | Type    | Notes                                                      |
| ------------------ | ------- | ---------------------------------------------------------- |
| Expense Category   | Text    | e.g., "Brokerage", "Legal", "Printing", etc.               |
| Expense Amount     | Decimal | Expense amount (₹ Crore) - optional                        |
| Expense Percentage | Decimal | [CALC] (Expense Amount / Issue Size) × 100 (%) - optional  |

---

## 14. KEY DATES

| Field              | Type | Notes                                 |
| ------------------ | ---- | ------------------------------------- |
| Bidding Open Date  | Date | When IPO opens for bidding            |
| Bidding Close Date | Date | When IPO closes for bidding           |
| Allotment Date     | Date | When shares are allotted              |
| Listing Date       | Date | When shares start trading             |
| Refund Date        | Date | When refunds are processed - optional |
| Credit Date        | Date | When shares are credited - optional   |

---

## 15. TREND DATA

| Field                | Type  | Notes                                                 |
| -------------------- | ----- | ----------------------------------------------------- |
| GMP Trend Points     | Array | Historical GMP data: [{ date, value }, ...]           |
| Listing Trend Points | Array | Post-listing trend: [{ date, value, projected }, ...] |

---

## 16. INVESTMENT ANALYSIS

| Field              | Type  | Notes                        |
| ------------------ | ----- | ---------------------------- |
| Strengths          | Array | List of investment strengths |
| Risks              | Array | List of investment risks     |
| Investment Verdict | Enum  | Apply / Avoid / Neutral      |

---

## 17. PEER COMPARISON

| Field             | Type    | Notes                                       |
| ----------------- | ------- | ------------------------------------------- |
| Peer Company Name | Text    | Name of comparable company                  |
| Peer P/E Ratio    | Decimal | Peer company P/E ratio                      |
| Peer P/B Ratio    | Decimal | Peer company Price-to-Book ratio - optional |
| Peer ROE          | Decimal | Peer company ROE (%) - optional             |
| Peer Revenue      | Text    | Peer company revenue - optional             |

---

## 18. DAY-WISE SUBSCRIPTION HISTORY

| Field                  | Type     | Notes                                                          |
| ---------------------- | -------- | -------------------------------------------------------------- |
| Day Number             | Number   | Day 1, 2, 3                                                    |
| Day Date               | Date     | Date of the day                                                |
| Day Timestamp          | DateTime | Timestamp of data update                                       |
| Day QIB Subscription   | Decimal  | QIB (Ex Anchor) subscription that day (x)                      |
| Day bNII Subscription  | Decimal  | Big NII subscription that day (x)                              |
| Day sNII Subscription  | Decimal  | Small NII subscription that day (x)                            |
| Day Retail Subscription| Decimal  | Retail subscription that day (x)                               |
| Day Total Subscription | Decimal  | [CALC] Weighted avg of category subscriptions that day (x)     |

---

## 19. BASIS OF ALLOTMENT (BOA) DATA

| Field                   | Type    | Notes                                                          |
| ----------------------- | ------- | -------------------------------------------------------------- |
| BOA Category            | Text    | QIB Ex Anchor, Anchor, bNII, sNII, Retail                      |
| BOA Shares Offered      | Number  | Shares allocated to category                                   |
| BOA Allotment Price     | Decimal | Price per share (₹)                                            |
| BOA Applications Received | Number | Number of applications                                        |
| BOA Shares Applied      | Number  | Total shares bid for                                           |
| BOA Amount Collected    | Decimal | [CALC] BOA Shares Applied × BOA Allotment Price (₹ Cr)         |
| BOA Times Subscribed    | Decimal | [CALC] BOA Shares Applied / BOA Shares Offered (x)             |
| BOA Shares Allotted     | Number  | Shares actually allotted                                       |
| BOA Amount Allotted     | Decimal | [CALC] BOA Shares Allotted × BOA Allotment Price (₹ Cr)        |
| BOA Number of Allottees | Number  | Successful applicants count                                    |
| BOA Allotment Ratio     | Text    | [CALC] e.g., "1:5" = 1 lot per 5 applications                  |

---

## 20. HNI FUNDING CALCULATOR

| Field                    | Type    | Notes                                                                       |
| ------------------------ | ------- | --------------------------------------------------------------------------- |
| NII IPO Quota            | Decimal | [CALC] Issue Size × NII Allocation % (₹ Cr)                                 |
| Funding Period Days      | Number  | Typical funding period (7 days)                                             |
| Interest Rate Range      | Text    | e.g., "7% - 12%"                                                            |
| HNI Funding Cost Formula | Text    | [CALC] Issue Price × NII Subscription × (Rate/100) × (Days/365)             |
| Cost per Share (at rate) | Decimal | [CALC] Issue Price × Subscription × Rate × Days / 365 (₹)                   |
| Break-even GMP           | Decimal | [CALC] Minimum GMP needed to cover funding cost (₹)                         |

---

## 21. CONTACT INFORMATION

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

## 22. ALLOTMENT CHECKING GUIDE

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

## 23. DOCUMENTS

| Field                      | Type | Notes                                |
| -------------------------- | ---- | ------------------------------------ |
| DRHP URL                   | Text | Detailed Red Herring Prospectus link |
| RHP URL                    | Text | Red Herring Prospectus link          |
| Anchor Details URL         | Text | Anchor book details document link    |
| Final Prospectus URL       | Text | Final prospectus document link       |
| Anchor Investor Details URL| Text | Anchor investor details link         |
| BOA URL                    | Text | Basis of Allotment document link     |
| GID URL                    | Text | General Information Document link    |

---

## 24. ADDITIONAL INFORMATION

| Field              | Type  | Notes                                      |
| ------------------ | ----- | ------------------------------------------ |
| Company Background | Text  | Company history and overview               |
| Description        | Text  | IPO description/summary                    |
| Issue Detail Text  | Text  | Detailed information about the issue       |
| Reservation Note   | Text  | Special reservation information - optional |
| FAQ                | Array | Q&A pairs: [{ question, answer }, ...]     |

---

## 25. COMPANY STATISTICS (Optional)

| Field               | Type   | Notes                                    |
| ------------------- | ------ | ---------------------------------------- |
| Employee Count      | Number | Total number of employees - optional     |
| Projects Completed  | Number | Number of completed projects - optional  |
| Product Categories  | Number | Number of product categories - optional  |
| Establishment Year  | Number | Year business was established - optional |

---

## 26. COMPANY OPERATIONAL DETAILS (Domain-Specific)

| Field              | Type    | Notes                                         |
| ------------------ | ------- | --------------------------------------------- |
| Mines Operational  | Number  | Total operational mines - optional            |
| Mines Underground  | Number  | Number of underground mines - optional        |
| Mines Opencast     | Number  | Number of opencast mines - optional           |
| Mines Mixed        | Number  | Number of mixed mines - optional              |
| Coal Reserves      | Text    | Total coal reserves description - optional    |
| Market Share       | Decimal | Company's market share percentage - optional  |

---

## SUMMARY

- **Total Categories:** 26
- **Total Data Points:** ~200 fields
- **Calculated Fields:** ~55 fields marked with [CALC]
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
8. NII split into bNII (>₹10L) and sNII (₹2L-₹10L) for detailed tracking
9. Day-wise subscription data tracks subscription progress across IPO period
10. BOA data provides detailed allotment breakdown by investor category
11. **[CALC] fields** can be computed at runtime - store source data, derive calculated values
12. Some [CALC] fields may still be stored for performance (pre-computed) or when source data unavailable

---

## CALCULATED FIELDS REFERENCE

Quick reference for all calculated field formulas:

| Field                        | Formula                                                    |
| ---------------------------- | ---------------------------------------------------------- |
| Price Change                 | Current Price - Listing Price                              |
| Price Change %               | (Price Change / Listing Price) × 100                       |
| Expected Listing Price       | Issue Price + GMP                                          |
| Listing Gain/Loss            | Listing Price - Issue Price                                |
| Listing Gain/Loss %          | ((Listing Price - Issue Price) / Issue Price) × 100        |
| Issue Size (₹)               | Issue Size in Shares × Issue Price                         |
| Minimum Investment           | Lot Size × Issue Price                                     |
| Fresh Issue Amount           | Fresh Issue Shares × Issue Price                           |
| OFS Amount                   | OFS Shares × Issue Price                                   |
| Total Issue Shares           | Fresh Issue Shares + OFS Shares                            |
| P/E Ratio                    | Issue Price / EPS                                          |
| ROE / RONW                   | (PAT / Net Worth) × 100                                    |
| Debt-to-Equity               | Total Borrowing / Net Worth                                |
| PAT Margin                   | (PAT / Revenue) × 100                                      |
| Price to Book                | Issue Price / Book Value per Share                         |
| EBITDA Margin                | (EBITDA / Revenue) × 100                                   |
| EPS                          | PAT / Total Shares Outstanding                             |
| Book Value per Share         | Net Worth / Total Shares                                   |
| Market Cap                   | Share Price × Total Shares Outstanding                     |
| NII Subscription             | Weighted avg of bNII & sNII subscriptions                  |
| Total Subscription           | Weighted avg of all category subscriptions                 |
| Shares Offered (category)    | Total Shares × Allocation %                                |
| Max Allottees                | Shares Offered / Lot Size                                  |
| Shares per Lot               | Lot Size × Number of Lots                                  |
| Investment Amount            | Shares per Lot × Issue Price                               |
| Retail Max Lots              | Floor(₹2L / (Lot Size × Issue Price))                      |
| sHNI Min/Max Lots            | Based on ₹2L-₹10L thresholds                               |
| bHNI Min Lots                | Ceil(₹10L / (Lot Size × Issue Price))                      |
| Anchor Total Amount          | Anchor Shares × Issue Price                                |
| Anchor % of QIBs             | (Anchor Shares / QIB Shares) × 100                         |
| Anchor Lock-in Shares        | 50% split for 30-day and 90-day periods                    |
| Anchor Investor Amount       | Investor Shares × Issue Price                              |
| Anchor % of Total/Issue      | (Investor Shares / Reference Shares) × 100                 |
| Post-Issue Holding           | (Pre-Issue Shares / Post-Issue Total) × 100                |
| Expense %                    | (Expense Amount / Issue Size) × 100                        |
| Day Total Subscription       | Weighted avg of daily category subscriptions               |
| BOA Amount Collected         | Shares Applied × Price                                     |
| BOA Times Subscribed         | Shares Applied / Shares Offered                            |
| BOA Amount Allotted          | Shares Allotted × Price                                    |
| BOA Allotment Ratio          | Shares Offered : Total Applications                        |
| NII IPO Quota                | Issue Size × NII Allocation %                              |
| HNI Funding Cost             | Issue Price × Subscription × Rate × Days / 365             |
| Break-even GMP               | Minimum GMP to cover funding cost                          |

---
