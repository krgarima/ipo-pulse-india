import { IPOData, IPOStatus, IPOType, NewsItem, PortfolioItem } from './types';

export const MOCK_IPOS: IPOData[] = [
  {
    id: 'bcc-1',
    companyName: 'Bharat Coking Coal Limited',
    symbol: 'BCCL',
    type: IPOType.MAINBOARD,
    status: IPOStatus.UPCOMING,
    exchange: 'NSE',
    saleType: 'Book Built Issue',
    priceBand: '₹21 - ₹23',
    priceLow: 21,
    priceHigh: 23,
    issueSize: '₹1,071.11 Cr',
    issueSizeShares: 465700000,
    lotSize: 600,
    faceValue: 10,
    employeeDiscount: 1,
    dates: {
      openDate: '2026-01-09',
      closeDate: '2026-01-13',
      allotmentDate: '2026-01-14',
      listingDate: '2026-01-16',
      refundDate: '2026-01-15',
      creditDate: '2026-01-15',
    },
    gmp: 12,
    gmpUpdated: 'Live',
    gmpTrend: [
      { date: '05 Jan', value: 8 },
      { date: '06 Jan', value: 10 },
      { date: '07 Jan', value: 12 },
    ],
    marketLots: [
        { category: 'Retail (Min)', lots: 1, shares: 600, amount: 13800 },
        { category: 'Retail (Max)', lots: 14, shares: 8400, amount: 193200 },
        { category: 'sHNI (Min)', lots: 15, shares: 9000, amount: 207000 },
        { category: 'sHNI (Max)', lots: 72, shares: 43200, amount: 993600 },
        { category: 'bHNI (Min)', lots: 73, shares: 43800, amount: 1007400 },
    ],
    reservation: [
        { category: 'Shareholders (Coal India)', sharesOffered: 46570000, percent: 10 },
        { category: 'Net Offer', sharesOffered: 419130000, percent: 90 },
    ],
    reservationNote: "The company has reserved 4,65,70,000 equity shares(10%) under shareholder quota. Eligible Shareholders of Coal India Limited as of the RHP date(2nd Jan), would be eligible to apply for this Offer under the Shareholder's Reservation Portion.",
    issueDetailText: "Bharat Coking Coal IPO is a book-built issue of ₹1071.11 crores. The total issue size is ₹1071.11 crores. The IPO of Bharat Coking Coal is priced at ₹21-23 per equity share, which has a face value of ₹10 Per Equity Share each. IPO bidding starts from Jan 9, 2026 and ends on Jan 13, 2026. The allotment for Bharat Coking Coal IPO will be finalized on Jan 14, 2026. Bharat Coking Coal IPO will be listed on BSE, NSE, with a tentative listing date fixed as Jan 16, 2026.",
    companyDetails: {
      minesOperational: 34,
      minesUnderground: 4,
      minesOpencast: 26,
      minesMixed: 4,
      coalReserves: '7,910 million tonnes',
      marketShare: '58.50% of domestic production'
    },
    financialHistory: [
        { period: '30 Sep 2025', assets: '18711.13', revenue: '6311.51', profitAfterTax: '123.88', netWorth: '5830.89', reserves: '1006.52', borrowing: '1559.13', ebitda: '459.93' },
        { period: '31 Mar 2025', assets: '18000', revenue: '10500', profitAfterTax: '800', netWorth: '6000', reserves: '4500', borrowing: '3500' },
        { period: '31 Mar 2024', assets: '16500', revenue: '9800', profitAfterTax: '650', netWorth: '5200', reserves: '3800', borrowing: '3000' },
        { period: '31 Mar 2023', assets: '15000', revenue: '8200', profitAfterTax: '400', netWorth: '4800', reserves: '3200', borrowing: '2800' },
    ],
    kpis: [
        { metric: 'P/E Ratio', preIPO: '8.64', postIPO: '43.23' },
        { metric: 'EPS (₹)', preIPO: '2.66', postIPO: '0.53' },
        { metric: 'ROCE (%)', preIPO: '30.13%', postIPO: '-' },
        { metric: 'RoNW (%)', preIPO: '20.83%', postIPO: '-' },
        { metric: 'Price to Book', preIPO: '1.63', postIPO: '-' },
        { metric: 'Market Cap', preIPO: '₹10,711 Cr', postIPO: '-' },
        { metric: 'PAT Margin (%)', preIPO: '8.61%', postIPO: '-' },
        { metric: 'EBITDA Margin (%)', preIPO: '16.36%', postIPO: '-' },
    ],
    promoters: {
        names: ['The President of India (Ministry of Coal)', 'Coal India Limited'],
        holdings: { preIssue: '100%', postIssue: '90%' }
    },
    objectives: [
        { objective: 'Offer For Sale (OFS)', amount: '₹1,071.11 Cr' },
    ],
    expenses: [
      { category: 'BRLM Fees', amount: 'TBD' },
      { category: 'Brokerage and Selling Commission', amount: 'TBD' },
      { category: 'Registrar Fees', amount: 'TBD' },
      { category: 'Other Professional Fees', amount: 'TBD' },
      { category: 'Listing Fees', amount: 'TBD' },
      { category: 'Legal Counsel Fees', amount: 'TBD' },
      { category: 'Miscellaneous Expenses', amount: 'TBD' }
    ],
    subscription: {
        total: 0,
        current: [],
        history: []
    },
    peers: [
        { name: 'Bharat Coking Coal', peRatio: '8.64', pbRatio: '1.63', roe: '20.83%', revenue: '12.82% Growth' },
        { name: 'Alpha Metallurgical', peRatio: '11.48', pbRatio: '2.33', roe: '19.44%', revenue: '-' },
        { name: 'Warrior Met Coal, Inc', peRatio: '14.87', pbRatio: '-', roe: '11.48%', revenue: '-' },
    ],
    faqs: [
        { question: 'What is Bharat Coking Coal Limited IPO?', answer: 'Bharat Coking Coal IPO is a mainboard IPO of ₹1071.11 crores, which is entirely an Offer for Sale.' },
        { question: 'When does the IPO open and close?', answer: 'The IPO opens on Jan 9, 2026, and closes on Jan 13, 2026.' },
        { question: 'What is the lot size?', answer: 'The minimum market lot size is 600 shares, requiring an investment of ₹13,800.' },
        { question: 'How can I apply for the Shareholder Quota?', answer: 'Eligible Shareholders of Coal India Limited as of the RHP date (Jan 2, 2026) can apply under the Shareholder Reservation Portion.' }
    ],
    contact: {
        company: {
            name: 'Bharat Coking Coal Limited',
            address: 'Koyla Bhawan, Koyla Nagar Dhanbad, Jharkhand, 826005',
            phone: '0326-2230190',
            email: 'cos.bccl@coalindia.in',
            website: 'www.bcclweb.in'
        },
        registrar: {
            name: 'Kfin Technologies Limited',
            address: 'Selenium Tower B, Plot 31-32, Gachibowli, Hyderabad',
            phone: '04067162222',
            email: 'bccl.ipo@kfintech.com',
            website: 'https://ipostatus.kfintech.com/'
        },
        leadManagers: [
            'IDBI Capital Markets Services Ltd.',
            'ICICI Securities Ltd.'
        ]
    },
    companyBackground: {
        incorporationYear: 1972,
        parentCompany: 'a wholly-owned subsidiary of Coal India Limited',
        facilities: '32 mining facilities, which consist of 25 opencast, 3 underground, and 4 mixed mining facilities',
        primaryProducts: 'Coking coal, which is served to the steel and power sectors',
        reserves: '7,910 million tonnes (as on April 1, 2024)',
        marketShare: '58.50 percent',
        geographicOperations: 'Jharia, Jharkhand, and Raniganj in West Bengal, with a total leasehold area of 288.31 square kilometers',
        businessDomains: 'opencast and underground mining, coal washeries, monetization of idle coal washeries via the \'Washery Developer Operator (WDO)\' approach, restarting abandoned underground mining via the \'Mine Developer Operator (MDO)\' approach, and the monetization of a solar power project via self-consumption as well as injection into the grid',
        productionStats: '30.51 million tons in Fiscal 2022 to 40.50 million tons in Fiscal 2025. In Fiscal 2024, the company\'s output of coking coal stood at 39.11 million tons, while that of non-coking coal was 1.99 million tons'
    },
    allotmentChecking: {
        bseUrl: 'https://www.bseindia.com/investors/appli_check.aspx',
        nseUrl: 'https://www.nseindia.com/products/dynaContent/equities/ipos/ipo_login.jsp',
        registrarUrl: 'https://kosmic.kfintech.com/ipostatus/',
        ipoJiUrl: 'https://www.ipoji.com/ipo-allotment-status',
        bseSteps: [
            'Go to BSE\'s IPO allotment page',
            'Choose Equity under the "Issue Type" dropdown',
            'Choose Bharat Coking Coal Limited IPO from the "Issue Name" dropdown',
            'Provide your Application Number and PAN ID',
            'Tick the \'I am not a robot\' box',
            'Click on the "Search" button to view your status'
        ],
        nseSteps: [
            'Go to NSE IPO Allotment',
            'Select Bharat Coking Coal Limited IPO from the dropdown menu',
            'Enter your application number, PAN, and captcha',
            'Click on "search" to see your allotment status'
        ],
        registrarSteps: [
            'Go to Kfin Technologies Ltd. IPO page',
            'Choose Bharat Coking Coal Limited IPO from the list',
            'Pick either PAN (Permanent Account Number), Demat Account number, or Application number',
            'Fill in the details based on your selected mode',
            'Enter the captcha code',
            'Click on the "Submit" button to view your allotment status'
        ],
        ipoJiSteps: [
            'Launch the IPO Ji app on your mobile device or visit ipoji.com',
            'Navigate to the IPO Allotment Page directly from the home screen or by clicking the link',
            'Create your free account by providing your PAN and Demat details (one-time process)',
            'Choose Bharat Coking Coal Limited IPO from the list of available IPOs',
            'Click on the Check Status button',
            'Your allotment status will be displayed on the screen'
        ]
    },
    documents: {
        drhp: '#',
        rhp: '#'
    },
    sector: 'Mining',
    description: 'Incorporated in 1972, Bharat Coking Coal Limited (BCCL) is a wholly owned subsidiary of Coal India Limited involved in mining coking coal. With 34 operational mines (4 underground, 26 opencast, 4 mixed) and coal reserves of 7,910 million tonnes, BCCL holds 58.50% market share of domestic coking coal production.',
    strengths: [
        'Largest Producer of Coking Coal with Huge Reserves: BCCL is the biggest producer of coking coal in India, accounting for 58.50% of Indian production during FY 2025. The firm has reserves of 7.91 billion tons of coking coal; hence, it is the only supplier of better quality coking coal in India (CRISIL Report). Its massive reserves ensure adequate availability for major sectors like steel, power, cement, and fertilizer.',
        'Well-Located Mines with Advanced Washery Capacity: BCCL\'s mining operations are situated within the rich Jharia and Raniganj coal deposits, ensuring their direct access to huge reserves of coal. BCCL has the highest coking coal washery capacity within India, standing at 13.65 MTPA, which makes it easier to produce high-quality coal.',
        'Strong Position to Tap into Growing Demand for Coking Coal: The demand for coking coal in India is expected to increase from 67 million tons in FY 2025 to 104 million tons in FY 2030 (CRISIL report).'
    ],
    risks: [
        'Geographic Concentration of Mines and Reserves: The activities of BCCL are geographically concentrated in the Jharia coalfields in Jharkhand and Raniganj coalfields in West Bengal. The depletion of reserves or unavailability of reserves in these areas may result in affecting their production and may adversely affect their business.',
        'Dependence on a Limited Vendor Base: The group is dependent on a few key vendors for its vital inputs and services such as diesel supplies, explosives, overburden removal services, coal production services, transportation services, and coal washing services. Should there be any disruption in these vendor relationships due to operations and financial problems faced by these vendors, it could influence the operations and performance.',
        'Heavy Reliance on Third-Party Contractors: One of the primary factors that contribute to the coal mining and handling process at the company is the heavy use of third-party contractors; that is, the reliance on third-party contractors is rather high (approximately 78.47% in FY 2025). This is a threat to the organization because the third-party contractors may not be efficient and stable in terms of costs and quality.'
    ],
    verdict: 'Apply',
    financials: {
        revenue: '₹10,500 Cr',
        profitAfterTax: '₹800 Cr',
        netWorth: '₹6,000 Cr',
        eps: '₹2.66',
        peRatioPre: '8.64x',
        peRatioPost: '43.23x',
        roe: '20.83%',
    },
    leadManager: 'IDBI Capital Markets Services Ltd., ICICI Securities Ltd.',
    registrar: 'Kfin Technologies Ltd',
  },
  {
    id: 'gabion-1',
    companyName: 'Gabion Technologies India Limited',
    symbol: 'GABION',
    type: IPOType.SME,
    status: IPOStatus.OPEN,
    exchange: 'BSE SME',
    saleType: 'Fixed Price Issue',
    priceBand: '₹76 - ₹81',
    priceLow: 76,
    priceHigh: 81,
    issueSize: '₹29.16 Cr',
    issueSizeShares: 3600000,
    lotSize: 3200,
    faceValue: 10,
    issueComposition: {
      freshIssue: 3600000,
      offerForSale: 0,
      freshIssueAmount: '₹29.16 Cr',
      ofsAmount: '₹0'
    },
    companyStats: {
      employeeCount: 150,
      projectsCompleted: 76,
      productCategories: 12,
      establishmentYear: 2008
    },
    additionalValuations: {
      roce: '18.5%',
      patMargin: '12.3%',
      priceToBook: '3.2',
      marketCap: '₹108.24 Cr',
      ronw: '22.4%',
      ebitdaMargin: '16.2%',
      debtToEquity: '0.45'
    },
    dates: {
      openDate: '2026-01-06',
      closeDate: '2026-01-08',
      allotmentDate: '2026-01-09',
      listingDate: '2026-01-13',
      refundDate: '2026-01-10',
      creditDate: '2026-01-10',
    },
    gmp: 15,
    gmpUpdated: 'Live',
    gmpTrend: [
      { date: '03 Jan', value: 10 },
      { date: '04 Jan', value: 12 },
      { date: '05 Jan', value: 13 },
      { date: '06 Jan', value: 14 },
      { date: '07 Jan', value: 15 },
    ],
    marketLots: [
      { category: 'Retail (Min)', lots: 1, shares: 3200, amount: 259200 },
      { category: 'Retail (Max)', lots: 1, shares: 3200, amount: 259200 },
      { category: 'sHNI (Min)', lots: 2, shares: 6400, amount: 518400 },
      { category: 'sHNI (Max)', lots: 14, shares: 44800, amount: 3628800 },
      { category: 'bHNI (Min)', lots: 15, shares: 48000, amount: 3888000 },
    ],
    reservation: [
      { category: 'Anchor Investor', sharesOffered: 0, percent: 0 },
      { category: 'Market Maker', sharesOffered: 180000, percent: 5, isMarketMaker: true },
      { category: 'QIB', sharesOffered: 864000, percent: 24 },
      { category: 'NII (HNI)', sharesOffered: 648000, percent: 18 },
      { category: 'Retail Individual', sharesOffered: 1908000, percent: 53, maxAllottees: 596 },
    ],
    reservationNote: '5% of the issue is reserved for Market Maker as per BSE SME norms. Maximum allotment for retail investors is limited to 596 investors.',
    issueDetailText: "Gabion Technologies India IPO is a book-built issue of ₹29.16 crores. The issue comprises entirely of a fresh issue of 36,00,000 equity shares. The IPO is priced at ₹76-81 per equity share with a face value of ₹10. The bidding for the IPO started on Jan 6, 2026 and closes on Jan 8, 2026. The allotment will be finalized on Jan 9, 2026 and the shares will be listed on BSE SME with a tentative listing date of Jan 13, 2026.",
    financialHistory: [
      { period: '30 Sep 2025', assets: '85.50', revenue: '42.30', profitAfterTax: '5.20', netWorth: '28.40', reserves: '18.40', borrowing: '12.80', ebitda: '6.85' },
      { period: '31 Mar 2025', assets: '78.20', revenue: '52.80', profitAfterTax: '6.50', netWorth: '25.60', reserves: '15.60', borrowing: '15.20' },
      { period: '31 Mar 2024', assets: '65.80', revenue: '45.20', profitAfterTax: '5.10', netWorth: '21.30', reserves: '11.30', borrowing: '18.50' },
      { period: '31 Mar 2023', assets: '52.40', revenue: '38.90', profitAfterTax: '4.20', netWorth: '16.80', reserves: '6.80', borrowing: '21.20' },
    ],
    kpis: [
      { metric: 'P/E Ratio', preIPO: '15.38', postIPO: '16.62' },
      { metric: 'EPS (₹)', preIPO: '5.26', postIPO: '4.87' },
      { metric: 'ROE (%)', preIPO: '22.43%', postIPO: '-' },
      { metric: 'ROCE (%)', preIPO: '18.52%', postIPO: '-' },
      { metric: 'RoNW (%)', preIPO: '22.40%', postIPO: '-' },
      { metric: 'Debt/Equity', preIPO: '0.45', postIPO: '-' },
      { metric: 'PAT Margin (%)', preIPO: '12.31%', postIPO: '-' },
      { metric: 'EBITDA Margin (%)', preIPO: '16.19%', postIPO: '-' },
      { metric: 'Price to Book', preIPO: '3.16', postIPO: '-' },
      { metric: 'Market Cap', preIPO: '₹108.24 Cr', postIPO: '-' },
    ],
    anchor: {
      bidDate: 'Jan 03, 2026',
      sharesOffered: 540000,
      amount: '₹4.37 Cr',
      lockIn50: '30 days',
      lockInRemaining: '90 days'
    },
    promoters: {
      names: ['Mr. Rajesh Kumar', 'Mrs. Sunita Kumar', 'Gabion Holdings Pvt Ltd'],
      holdings: { preIssue: '100%', postIssue: '73.08%' }
    },
    objectives: [
      { objective: 'Funding capital expenditure for manufacturing equipment', amount: '₹12.50 Cr' },
      { objective: 'Working Capital Requirements', amount: '₹8.00 Cr' },
      { objective: 'General Corporate Purposes', amount: '₹5.50 Cr' },
      { objective: 'Issue Related Expenses', amount: '₹3.16 Cr' },
    ],
    expenses: [
      { category: 'BRLM Fees', amount: '₹0.58 Cr', percentage: '2.0%' },
      { category: 'Brokerage and Selling Commission', amount: '₹0.73 Cr', percentage: '2.5%' },
      { category: 'Registrar Fees', amount: '₹0.15 Cr', percentage: '0.5%' },
      { category: 'Marketing and Advertising', amount: '₹0.35 Cr', percentage: '1.2%' },
      { category: 'Listing Fees', amount: '₹0.12 Cr', percentage: '0.4%' },
      { category: 'Legal Counsel Fees', amount: '₹0.18 Cr', percentage: '0.6%' },
      { category: 'Printing and Stationery', amount: '₹0.09 Cr', percentage: '0.3%' },
      { category: 'Miscellaneous Expenses', amount: '₹0.96 Cr', percentage: '3.3%' },
      { category: 'Total Issue Expenses', amount: '₹3.16 Cr', percentage: '10.8%' }
    ],
    subscription: {
      total: 176.67,
      totalApplications: 12458,
      lastUpdated: '08 Jan 2026, 05:30 PM',
      subscriptionByApplications: {
        retail: '12,458',
        bhni: '285',
        shni: '542'
      },
      current: [
        { category: 'QIB', subscription: 6.45, sharesOffered: 864000 },
        { category: 'NIIs', subscription: 326.18, sharesOffered: 648000 },
        { category: 'BHNI', subscription: 372.80, sharesOffered: 388800 },
        { category: 'SHNI', subscription: 232.94, sharesOffered: 259200 },
        { category: 'Retail', subscription: 275.21, sharesOffered: 1908000, applicationsCount: 12458 },
      ],
      history: [
        { date: 'Day 1 (06-01-26)', qib: 0.52, nii: 1.85, retail: 2.12, total: 1.68 },
        { date: 'Day 2 (07-01-26)', qib: 2.93, nii: 260.44, retail: 239.73, total: 176.67 },
      ]
    },
    peers: [
      { name: 'Gabion Technologies', peRatio: '15.38', pbRatio: '3.16', roe: '22.43%', revenue: '16.5% Growth' },
      { name: 'Tech Solutions Ltd', peRatio: '18.50', pbRatio: '4.20', roe: '19.20%', revenue: '12.3% Growth' },
      { name: 'Industrial Systems', peRatio: '16.80', pbRatio: '3.85', roe: '20.10%', revenue: '14.8% Growth' },
    ],
    faqs: [
      { question: 'What is Gabion Technologies India IPO?', answer: 'Gabion Technologies India IPO is an SME IPO of ₹29.16 crores listed on BSE SME platform.' },
      { question: 'When does the IPO open and close?', answer: 'The IPO opens on Jan 6, 2026, and closes on Jan 8, 2026.' },
      { question: 'What is the lot size?', answer: 'The minimum lot size is 3,200 shares, requiring an investment of ₹2,59,200.' },
      { question: 'What does the company do?', answer: 'Gabion Technologies specializes in manufacturing gabion structures and related civil engineering products for infrastructure projects.' }
    ],
    documents: {
      drhp: 'https://example.com/gabion-drhp.pdf',
      rhp: 'https://example.com/gabion-rhp.pdf',
    },
    contact: {
      company: {
        name: 'Gabion Technologies India Limited',
        address: 'Plot No. 45, Industrial Area, Sector 18, Gurugram, Haryana, 122015',
        phone: '0124-4567890',
        email: 'investors@gabiontech.in',
        website: 'www.gabiontech.in'
      },
      registrar: {
        name: 'Bigshare Services Pvt Ltd',
        address: 'E-2/3, Ansa Industrial Estate, Saki Vihar Road, Mumbai',
        phone: '022-62638200',
        email: 'gabionipo@bigshareonline.com',
        website: 'https://ipo.bigshareonline.com/'
      },
      leadManagers: [
        'Spread X Securities Pvt Ltd',
      ]
    },
    companyBackground: {
      incorporationYear: 2008,
      facilities: '2 state-of-the-art manufacturing facilities in Haryana and Maharashtra with annual production capacity of 50,000 metric tons',
      primaryProducts: 'Gabion boxes, gabion mattresses, rockfall protection systems, soil reinforcement products',
      geographicOperations: 'Pan-India presence with major projects in North and West India',
      businessDomains: 'Civil engineering, infrastructure development, erosion control solutions',
      productionStats: '76 projects completed till date with a combined project value of over ₹200 crores across infrastructure and civil engineering sectors'
    },
    allotmentChecking: {
      bseUrl: 'https://www.bseindia.com/investors/appli_check.aspx',
      registrarUrl: 'https://ipo.bigshareonline.com/',
      bseSteps: [
        'Go to BSE\'s IPO allotment page',
        'Choose Equity under the "Issue Type" dropdown',
        'Choose Gabion Technologies India Limited IPO from the "Issue Name" dropdown',
        'Provide your Application Number and PAN ID',
        'Click on the "Search" button to view your status'
      ],
      registrarSteps: [
        'Visit Bigshare Services IPO status page',
        'Select Gabion Technologies India Limited from the company dropdown',
        'Enter your application number or PAN',
        'Submit to check your allotment status'
      ],
      nseSteps: [],
      ipoJiSteps: []
    },
    sector: 'Civil Engineering & Infrastructure',
    description: 'Leading manufacturer of gabion structures and erosion control solutions for infrastructure and civil engineering projects',
    strengths: [
      'Strong order book of ₹85 crores',
      'Experienced management team with 15+ years in industry',
      'Diversified product portfolio across 12 categories',
      'Healthy financial metrics with improving profitability',
      'Strategic presence in high-growth infrastructure sector'
    ],
    risks: [
      'Heavy dependence on government infrastructure projects',
      'Competition from unorganized sector players',
      'Raw material price volatility (steel wire)',
      'Working capital intensive business model',
      'Limited export exposure'
    ],
    verdict: 'Apply',
    financials: {
      revenue: '₹52.80 Cr',
      profitAfterTax: '₹6.50 Cr',
      netWorth: '₹25.60 Cr',
      eps: '₹5.26',
      peRatioPre: '15.38x',
      peRatioPost: '16.62x',
      roe: '22.43%',
      debtEquityRatio: '0.45',
    },
    leadManager: 'Spread X Securities Pvt Ltd',
    registrar: 'Bigshare Services Pvt Ltd',
  },
  {
    id: 'mdrc-1',
    companyName: 'Modern Diagnostic & Research Centre Limited',
    symbol: 'MDRC',
    type: IPOType.SME,
    status: IPOStatus.LISTED,
    exchange: 'BSE SME',
    saleType: 'Book Built Issue',
    priceBand: '₹85 - ₹90',
    priceLow: 85,
    priceHigh: 90,
    issueSize: '₹36.89 Cr',
    issueSizeShares: 4099200,
    lotSize: 1600,
    faceValue: 10,
    issueComposition: {
      freshIssue: 4099200,
      offerForSale: 0,
      freshIssueAmount: '₹36.89 Cr',
      ofsAmount: '₹0'
    },
    dates: {
      openDate: '2025-12-31',
      closeDate: '2026-01-02',
      allotmentDate: '2026-01-05',
      listingDate: '2026-01-07',
    },
    gmp: 0,
    gmpUpdated: 'Listed',
    gmpTrend: [
      { date: '30 Dec', value: 10 },
      { date: '31 Dec', value: 11 },
      { date: '01 Jan', value: 12 },
      { date: '02 Jan', value: 13 },
    ],
    listingPrice: 99.5,
    firstDayHigh: 102,
    firstDayLow: 96,
    currentPrice: 105,
    priceChange: 5.5,
    priceChangePercent: 5.53,
    marketLots: [
      { category: 'Individual (Min)', lots: 2, shares: 3200, amount: 288000 },
      { category: 'Individual (Max)', lots: 2, shares: 3200, amount: 288000 },
      { category: 'sHNI (Min)', lots: 3, shares: 4800, amount: 432000 },
      { category: 'sHNI (Max)', lots: 6, shares: 9600, amount: 864000 },
      { category: 'bHNI (Min)', lots: 7, shares: 11200, amount: 1008000 },
    ],
    reservation: [
      { category: 'Anchor Investor', sharesOffered: 1161600, percent: 28.34, isMarketMaker: false },
      { category: 'Market Maker', sharesOffered: 206400, percent: 5.04, isMarketMaker: true },
      { category: 'QIB', sharesOffered: 782400, percent: 19.09 },
      { category: 'NII (HNI)', sharesOffered: 585600, percent: 14.29 },
      { category: 'bNII > ₹10L', sharesOffered: 390400, percent: 9.39, maxAllottees: 81 },
      { category: 'sNII < ₹10L', sharesOffered: 195200, percent: 4.85, maxAllottees: 41 },
      { category: 'Individual', sharesOffered: 1363200, percent: 33.26, maxAllottees: 426 },
    ],
    financialHistory: [
      { period: '30 Jun 2025', assets: '79.00', revenue: '23.00', profitAfterTax: '2.65', netWorth: '24.00', reserves: '13.00', borrowing: '31.00' },
      { period: '31 Mar 2025', assets: '65.00', revenue: '79.00', profitAfterTax: '9.10', netWorth: '21.50', reserves: '10.50', borrowing: '23.00' },
      { period: '31 Mar 2024', assets: '50.00', revenue: '69.50', profitAfterTax: '8.00', netWorth: '12.50', reserves: '11.00', borrowing: '0' },
      { period: '31 Mar 2023', assets: '37.50', revenue: '56.50', profitAfterTax: '-6.50', netWorth: '5.00', reserves: '5.00', borrowing: '16.00' },
    ],
    kpis: [
      { metric: 'P/E Ratio', preIPO: '11.04', postIPO: '11.33' },
      { metric: 'EPS (₹)', preIPO: '8.15', postIPO: '7.94' },
      { metric: 'ROE (%)', preIPO: '55.21%', postIPO: '-' },
      { metric: 'ROCE (%)', preIPO: '36.18%', postIPO: '-' },
      { metric: 'RoNW (%)', preIPO: '43.27%', postIPO: '-' },
      { metric: 'Debt/Equity', preIPO: '1.07', postIPO: '-' },
      { metric: 'PAT Margin (%)', preIPO: '11.51%', postIPO: '-' },
      { metric: 'Price to Book', preIPO: '4.78', postIPO: '-' },
      { metric: 'Market Cap', preIPO: '₹135.89 Cr', postIPO: '-' },
    ],
    promoters: {
      names: ['Mr. Devendra Singh Yadav', 'Mrs. Deepali Yadav', 'Mrs. Asha Yadav', 'Mr. Jitendra Singh'],
      holdings: { preIssue: '99.99%', postIssue: '72.85%' }
    },
    objectives: [
      { objective: 'Funding capital expenditure for purchase of medical Equipments', amount: 'TBD' },
      { objective: 'Funding Working Capital Requirement', amount: 'TBD' },
      { objective: 'Repayment of certain outstanding borrowings', amount: 'TBD' },
      { objective: 'General Corporate Expenses', amount: 'TBD' },
    ],
    anchor: {
      bidDate: 'Dec 30, 2025',
      sharesOffered: 1161600,
      amount: '₹10.45 Cr',
      lockIn50: '30 days',
      lockInRemaining: '90 days'
    },
    subscription: {
      total: 376.97,
      totalApplications: 189518,
      lastUpdated: '02 Jan 2026, 05:57 PM',
      subscriptionByApplications: {
        retail: '342.46x',
        bhni: '354.68x',
        shni: '360.76x'
      },
      current: [
        { category: 'QIB', subscription: 193.51, sharesOffered: 782400 },
        { category: 'NIIs', subscription: 702.43, sharesOffered: 585600 },
        { category: 'BHNI', subscription: 863.37, sharesOffered: 390400 },
        { category: 'SHNI', subscription: 380.57, sharesOffered: 195200 },
        { category: 'Individual', subscription: 342.46, sharesOffered: 1363200, applicationsCount: 189518 },
      ],
      history: [
        { date: 'Day 1 (31-12-25)', qib: 4.01, nii: 9.42, retail: 5.51, total: 5.92 },
        { date: 'Day 2 (01-01-26)', qib: 8.94, nii: 53.57, retail: 33.85, total: 30.94 },
        { date: 'Day 3 (02-01-26)', qib: 193.51, nii: 702.43, retail: 342.46, total: 376.97 },
      ]
    },
    contact: {
      company: {
        name: 'Modern Diagnostic & Research Centre',
        address: 'Plot No H-64, 1st Floor BLK-H, Bali Nagar, Ramesh Nagar, West Delhi, New Delhi, 110015',
        phone: '9999474297',
        email: 'compliance@mdrcindia.com',
        website: 'www.mdrcindia.com'
      },
      registrar: {
        name: 'MUFG Intime India Private Limited (Link Intime)',
        address: 'Mumbai Office',
        phone: '+91-22-4918 6270',
        email: 'moderndiagnostic.smeipo@in.mpms.mufg.com',
        website: 'https://in.mpms.mufg.com/Initial_Offer/public-issues.html'
      }
    },
    documents: {
      drhp: '#',
      anchor: '#'
    },
    sector: 'Healthcare',
    description: 'Incorporated in 1985, Modern Diagnostic & Research Centre Limited (MDRC) is an Indian diagnostic chain offering diverse services in pathology, radiology, and other related fields. The organization has 21 centers (18 labs and 3 diagnostic centers) in 8 states with diagnostic services in ultrasound, CT scan, MRI scan, X-ray, ECG, PFT, and heart and neurological specialties labs.',
    strengths: [
      '21 centers across 8 states with comprehensive diagnostic services.',
      'Advanced technology including 3-Tesla MRI machine and 128-slice CT scanner.',
      'Home sample collection facility available in multiple cities.'
    ],
    risks: [
      'High debt-to-equity ratio of 1.07 indicates leverage risk.',
      'Negative PAT in FY 2023 shows historical profitability concerns.',
      'Competitive diagnostic services market with established players.'
    ],
    verdict: 'Neutral',
    financials: {
      revenue: '₹79 Cr',
      profitAfterTax: '₹9.10 Cr',
      netWorth: '₹21.50 Cr',
      eps: '₹8.15',
      peRatioPre: '11.04x',
      peRatioPost: '11.33x',
      roe: '55.21%',
      debtEquityRatio: '1.07'
    },
    leadManager: 'Beeline Capital Advisors Pvt.Ltd.',
    registrar: 'MUFG Intime India Pvt.Ltd.',
  },
  {
    id: '1',
    companyName: 'Zetta Technologies Ltd',
    symbol: 'ZETTA',
    type: IPOType.MAINBOARD,
    status: IPOStatus.OPEN,
    exchange: 'NSE',
    priceBand: '₹450 - ₹475',
    priceLow: 450,
    priceHigh: 475,
    issueSize: '₹1,200 Cr',
    issueSizeShares: 25263157,
    lotSize: 30,
    faceValue: 10,
    dates: {
      openDate: '2026-01-15',
      closeDate: '2026-01-18',
      allotmentDate: '2026-01-19',
      listingDate: '2026-01-23',
    },
    gmp: 125,
    gmpUpdated: '2 hours ago',
    gmpTrend: [
      { date: '10 Jan', value: 80 },
      { date: '11 Jan', value: 95 },
      { date: '12 Jan', value: 105 },
      { date: '13 Jan', value: 115 },
      { date: '14 Jan', value: 125 },
    ],
    
    // Detailed Sections
    marketLots: [
      { category: 'Retail (Min)', lots: 1, shares: 30, amount: 14250 },
      { category: 'Retail (Max)', lots: 13, shares: 390, amount: 185250 },
      { category: 'sHNI (Min)', lots: 14, shares: 420, amount: 199500 },
      { category: 'sHNI (Max)', lots: 69, shares: 2070, amount: 983250 },
      { category: 'bHNI (Min)', lots: 70, shares: 2100, amount: 997500 },
    ],
    reservation: [
      { category: 'QIB', sharesOffered: 12631578, percent: 50 },
      { category: 'NII (HNI)', sharesOffered: 3789473, percent: 15 },
      { category: 'Retail', sharesOffered: 8842105, percent: 35 },
    ],
    subscription: {
      total: 18.2,
      current: [
        { category: 'QIB', subscription: 15.4, sharesOffered: 12631578 },
        { category: 'NII', subscription: 42.1, sharesOffered: 3789473 },
        { category: 'Retail', subscription: 8.5, sharesOffered: 8842105 },
      ],
      history: [
        { date: 'Day 1', qib: 0.45, nii: 1.2, retail: 2.5, total: 1.1 },
        { date: 'Day 2', qib: 3.5, nii: 8.5, retail: 5.2, total: 6.8 },
        { date: 'Day 3', qib: 15.4, nii: 42.1, retail: 8.5, total: 18.2 },
      ]
    },
    financialHistory: [
      { period: '31 Mar 2025', assets: '1250.5', revenue: '850.2', profitAfterTax: '120.5', netWorth: '450.0', reserves: '350.0', borrowing: '150.0' },
      { period: '31 Mar 2024', assets: '980.0', revenue: '620.0', profitAfterTax: '85.0', netWorth: '330.0', reserves: '230.0', borrowing: '180.0' },
      { period: '31 Mar 2023', assets: '750.0', revenue: '450.0', profitAfterTax: '42.0', netWorth: '280.0', reserves: '180.0', borrowing: '200.0' },
    ],
    kpis: [
      { metric: 'P/E Ratio', preIPO: '32.5', postIPO: '36.2' },
      { metric: 'Market Cap (Cr)', preIPO: '3800', postIPO: '5000' },
      { metric: 'ROE (%)', preIPO: '22.5%', postIPO: '-' },
      { metric: 'ROCE (%)', preIPO: '24.1%', postIPO: '-' },
      { metric: 'EPS (₹)', preIPO: '12.5', postIPO: '13.1' },
      { metric: 'RoNW (%)', preIPO: '18.5%', postIPO: '-' },
    ],
    promoters: {
      names: ['Rajesh Gupta', 'Zetta Holdings Pvt Ltd'],
      holdings: { preIssue: '92.5%', postIssue: '75.2%' }
    },
    objectives: [
      { objective: 'Expansion of Cloud Infrastructure', amount: '₹600 Cr' },
      { objective: 'Repayment of Borrowings', amount: '₹150 Cr' },
      { objective: 'General Corporate Purposes', amount: '₹450 Cr' },
    ],
    anchor: {
      bidDate: '14 Jan 2026',
      sharesOffered: 7500000,
      amount: '₹356 Cr',
      lockIn50: '18 Feb 2026',
      lockInRemaining: '15 Apr 2026'
    },
    contact: {
      company: {
        name: 'Zetta Technologies Ltd',
        address: 'Plot 45, Tech Park, Whitefield, Bangalore - 560066',
        phone: '+91 80 1234 5678',
        email: 'investor@zetta.tech',
        website: 'www.zetta.tech'
      },
      registrar: {
        name: 'Link Intime India Pvt Ltd',
        address: 'C-101, 247 Park, LBS Marg, Vikhroli (West), Mumbai - 400083',
        phone: '+91 22 4918 6270',
        email: 'zetta.ipo@linkintime.co.in',
        website: 'www.linkintime.co.in'
      }
    },
    peers: [
        { name: 'Zetta Technologies', peRatio: '32.5', pbRatio: '4.2', roe: '22.5%' },
        { name: 'Netweb Technologies', peRatio: '45.1', pbRatio: '8.5', roe: '18.4%' },
        { name: 'Dell India (Unlisted)', peRatio: 'N/A', pbRatio: 'N/A', roe: 'N/A' },
    ],
    faqs: [
        { question: 'What is the face value of Zetta Technologies?', answer: 'The face value is ₹10 per equity share.' },
        { question: 'What is the lot size?', answer: '30 shares.' }
    ],
    sector: 'Technology',
    description: 'Zetta Technologies is a leading provider of cloud infrastructure and AI-driven enterprise solutions in the APAC region. The company has shown consistent 40% YoY growth.',
    strengths: [
      'Market leader in APAC cloud solutions',
      'Strong consistent revenue growth (40% CAGR)',
      'High client retention rate of 92%'
    ],
    risks: [
      'High dependency on top 5 clients',
      'Rapidly changing technology landscape'
    ],
    verdict: 'Apply',
    financials: {
      revenue: '₹850 Cr',
      profitAfterTax: '₹120 Cr',
      netWorth: '₹450 Cr',
      eps: '₹12.5',
      peRatioPre: '32x',
      peRatioPost: '36x',
      roe: '22%',
    },
    leadManager: 'Kotak Mahindra Capital',
    registrar: 'Link Intime India',
  },
  {
    id: '3',
    companyName: 'Urban Logistics Ltd',
    symbol: 'URLOG',
    type: IPOType.MAINBOARD,
    status: IPOStatus.LISTED,
    exchange: 'NSE',
    priceBand: '₹210 - ₹225',
    priceLow: 210,
    priceHigh: 225,
    issueSize: '₹800 Cr',
    issueSizeShares: 35555555,
    lotSize: 65,
    faceValue: 5,
    listingPrice: 310,
    firstDayHigh: 320,
    firstDayLow: 302,
    currentPrice: 305,
    priceChange: 80,
    priceChangePercent: 35.56,
    closingPrice: 305,
    listingTrend: [
        { date: '10:00', value: 310, projected: 280 },
        { date: '11:00', value: 315, projected: 282 },
        { date: '12:00', value: 308, projected: 285 },
        { date: '13:00', value: 302, projected: 288 },
        { date: '14:00', value: 305, projected: 290 },
        { date: '15:30', value: 305, projected: 292 },
    ],
    dates: {
      openDate: '2026-01-10',
      closeDate: '2026-01-12',
      allotmentDate: '2026-01-13',
      listingDate: '2026-01-17',
    },
    gmp: 0,
    gmpTrend: [],
    gmpUpdated: 'Listed',
    marketLots: [],
    reservation: [],
    financialHistory: [],
    kpis: [],
    promoters: { names: [], holdings: { preIssue: '', postIssue: '' } },
    objectives: [],
    subscription: {
      total: 1.9,
      current: [],
      history: []
    },
    contact: {
      company: { name: '', address: '', phone: '', email: '', website: '' },
      registrar: { name: '', address: '', phone: '', email: '', website: '' }
    },
    sector: 'Logistics',
    description: 'Tech-enabled last-mile delivery services.',
    strengths: [],
    risks: [],
    verdict: 'Neutral',
    financials: {
      revenue: '₹550 Cr',
      profitAfterTax: '₹42 Cr',
      netWorth: '₹280 Cr',
      eps: '₹6.8',
      peRatioPre: '45x',
      peRatioPost: '48x',
      roe: '14%',
    },
    leadManager: 'Axis Capital',
    registrar: 'KFin Technologies',
  },
  {
    id: '2',
    companyName: 'GreenEnergy Solutions',
    symbol: 'GES',
    type: IPOType.SME,
    status: IPOStatus.UPCOMING,
    exchange: 'NSE SME',
    priceBand: '₹85 - ₹90',
    priceLow: 85,
    priceHigh: 90,
    issueSize: '₹45 Cr',
    issueSizeShares: 5000000,
    lotSize: 1600,
    faceValue: 10,
    dates: {
      openDate: '2026-01-20',
      closeDate: '2026-01-22',
      allotmentDate: '2026-01-23',
      listingDate: '2026-01-28',
    },
    gmp: 45,
    gmpUpdated: '5 hours ago',
    gmpTrend: [
        { date: '12 Jan', value: 20 },
        { date: '13 Jan', value: 30 },
        { date: '14 Jan', value: 45 },
    ],
    marketLots: [],
    reservation: [],
    financialHistory: [],
    kpis: [],
    promoters: { names: [], holdings: { preIssue: '', postIssue: '' } },
    objectives: [],
    subscription: { total: 0, current: [], history: [] },
    contact: {
      company: { name: '', address: '', phone: '', email: '', website: '' },
      registrar: { name: '', address: '', phone: '', email: '', website: '' }
    },
    sector: 'Renewable Energy',
    description: 'Specializing in solar panel manufacturing.',
    strengths: [],
    risks: [],
    verdict: 'Neutral',
    financials: {
      revenue: '₹120 Cr',
      profitAfterTax: '₹15 Cr',
      netWorth: '₹60 Cr',
      eps: '₹4.2',
      peRatioPre: '20x',
      peRatioPost: '25x',
      roe: '18%',
    },
    leadManager: 'Hem Securities',
    registrar: 'Bigshare Services',
  },
   {
    id: '4',
    companyName: 'FinServe Capital',
    symbol: 'FINCAP',
    type: IPOType.MAINBOARD,
    exchange: 'BSE',
    status: IPOStatus.OPEN,
    priceBand: '₹1200 - ₹1250',
    priceLow: 1200,
    priceHigh: 1250,
    issueSize: '₹5,000 Cr',
    issueSizeShares: 40000000,
    lotSize: 12,
    faceValue: 10,
    dates: {
      openDate: '2026-01-14',
      closeDate: '2026-01-16',
      allotmentDate: '2026-01-17',
      listingDate: '2026-01-21',
    },
    gmp: -20,
    gmpUpdated: '10 mins ago',
    gmpTrend: [
        { date: '10 Jan', value: 100 },
        { date: '11 Jan', value: 50 },
        { date: '12 Jan', value: 0 },
        { date: '13 Jan', value: -20 },
    ],
    marketLots: [],
    reservation: [],
    financialHistory: [],
    kpis: [],
    promoters: { names: [], holdings: { preIssue: '', postIssue: '' } },
    objectives: [],
    subscription: { total: 0.7, current: [], history: [] },
    contact: {
      company: { name: '', address: '', phone: '', email: '', website: '' },
      registrar: { name: '', address: '', phone: '', email: '', website: '' }
    },
    sector: 'Finance',
    description: 'Non-banking financial company.',
    strengths: [],
    risks: [],
    verdict: 'Avoid',
    financials: {
      revenue: '₹2,100 Cr',
      profitAfterTax: '₹350 Cr',
      netWorth: '₹1,500 Cr',
      eps: '₹45.0',
      peRatioPre: '26x',
      peRatioPost: '28x',
      roe: '19%',
    },
    leadManager: 'SBI Capital',
    registrar: 'Link Intime India',
  },
  {
    id: '5',
    companyName: 'TechVision Solutions Ltd',
    symbol: 'TECHVIS',
    type: IPOType.MAINBOARD,
    status: IPOStatus.CLOSED,
    exchange: 'NSE',
    priceBand: '₹145 - ₹155',
    priceLow: 145,
    priceHigh: 155,
    issueSize: '₹425 Cr',
    issueSizeShares: 27419355,
    lotSize: 95,
    faceValue: 10,
    dates: {
      openDate: '2026-01-06',
      closeDate: '2026-01-08',
      allotmentDate: '2026-01-09',
      listingDate: '2026-01-13',
    },
    gmp: 35,
    gmpUpdated: 'Closed',
    gmpTrend: [
      { date: '03 Jan', value: 25 },
      { date: '04 Jan', value: 28 },
      { date: '06 Jan', value: 32 },
      { date: '08 Jan', value: 35 },
    ],
    marketLots: [
      { category: 'Retail (Min)', lots: 1, shares: 95, amount: 14725 },
      { category: 'Retail (Max)', lots: 13, shares: 1235, amount: 191425 },
      { category: 'sHNI (Min)', lots: 14, shares: 1330, amount: 206150 },
      { category: 'bHNI (Min)', lots: 68, shares: 6460, amount: 1001300 },
    ],
    reservation: [
      { category: 'QIB', sharesOffered: 14714839, percent: 50 },
      { category: 'NII', sharesOffered: 4114839, percent: 15 },
      { category: 'Retail', sharesOffered: 9595161, percent: 35 },
    ],
    financialHistory: [
      { period: '31 Mar 2025', assets: '425.00', revenue: '312.50', profitAfterTax: '42.30', netWorth: '185.00', reserves: '92.00', borrowing: '88.50' },
      { period: '31 Mar 2024', assets: '385.00', revenue: '275.00', profitAfterTax: '35.20', netWorth: '142.70', reserves: '72.00', borrowing: '105.00' },
      { period: '31 Mar 2023', assets: '320.00', revenue: '225.50', profitAfterTax: '28.90', netWorth: '107.50', reserves: '53.50', borrowing: '92.00' },
    ],
    kpis: [
      { metric: 'P/E Ratio', preIPO: '14.25', postIPO: '15.80' },
      { metric: 'EPS (₹)', preIPO: '10.88', postIPO: '9.81' },
      { metric: 'ROE (%)', preIPO: '22.86%' },
      { metric: 'ROCE (%)', preIPO: '19.45%' },
    ],
    promoters: {
      names: ['Mr. Rajesh Kumar', 'Mrs. Priya Kumar', 'TechVision Holdings Pvt Ltd'],
      holdings: { preIssue: '85.40%', postIssue: '68.90%' }
    },
    objectives: [
      { objective: 'Expansion of Development Centers', amount: '₹185 Cr' },
      { objective: 'Working Capital Requirements', amount: '₹150 Cr' },
      { objective: 'General Corporate Purposes', amount: '₹90 Cr' },
    ],
    subscription: {
      total: 42.85,
      totalApplications: 265432,
      lastUpdated: '08 Jan 2026, 05:00 PM',
      subscriptionByApplications: {
        retail: '58.42x',
        bhni: '35.67x',
        shni: '28.94x'
      },
      current: [
        { category: 'QIB', subscription: 48.92, sharesOffered: 14714839 },
        { category: 'NII', subscription: 32.45, sharesOffered: 4114839 },
        { category: 'Retail', subscription: 58.42, sharesOffered: 9595161, applicationsCount: 265432 },
      ],
      history: [
        { date: 'Day 1 (06-01-26)', qib: 3.85, nii: 5.62, retail: 12.34, total: 8.92 },
        { date: 'Day 2 (07-01-26)', qib: 18.45, nii: 19.38, retail: 35.78, total: 25.67 },
        { date: 'Day 3 (08-01-26)', qib: 48.92, nii: 32.45, retail: 58.42, total: 42.85 },
      ]
    },
    contact: {
      company: {
        name: 'TechVision Solutions Ltd',
        address: 'Tech Tower, Sector 62, Noida, Uttar Pradesh, 201301',
        phone: '+91-120-4567890',
        email: 'investors@techvision.com',
        website: 'www.techvision.com'
      },
      registrar: {
        name: 'Link Intime India Private Limited',
        address: 'C-101, 247 Park, L.B.S Marg, Vikhroli West, Mumbai, 400083',
        phone: '+91-22-4918 6200',
        email: 'techvision.ipo@linkintime.co.in',
        website: 'https://linkintime.co.in/initial_offer/public-issues.html'
      },
      leadManagers: ['ICICI Securities Limited', 'Kotak Mahindra Capital Company Limited']
    },
    allotmentChecking: {
      bseUrl: 'https://www.bseindia.com/investors/appli_check.aspx',
      nseUrl: 'https://www.nseindia.com/products/dynaContent/equities/ipos/ipo_login.jsp',
      registrarUrl: 'https://linkintime.co.in/initial_offer/public-issues.html',
      ipoJiUrl: 'https://www.ipoji.com/ipo-allotment-status',
      bseSteps: [
        'Go to BSE\'s IPO allotment page',
        'Choose Equity under the "Issue Type" dropdown',
        'Choose TechVision Solutions Ltd IPO from the "Issue Name" dropdown',
        'Provide your Application Number and PAN ID',
        'Tick the \'I am not a robot\' box',
        'Click on the "Search" button to view your status'
      ],
      nseSteps: [
        'Go to NSE IPO Allotment',
        'Select TechVision Solutions Ltd IPO from the dropdown menu',
        'Enter your application number, PAN, and captcha',
        'Click on "search" to see your allotment status'
      ],
      registrarSteps: [
        'Go to Link Intime India IPO page',
        'Choose TechVision Solutions Ltd IPO from the list',
        'Pick either PAN (Permanent Account Number), Demat Account number, or Application number',
        'Fill in the details based on your selected mode',
        'Enter the captcha code',
        'Click on the "Submit" button to view your allotment status'
      ],
      ipoJiSteps: [
        'Launch the IPO Ji app on your mobile device or visit ipoji.com',
        'Navigate to the IPO Allotment Page',
        'Create your free account by providing your PAN and Demat details (one-time process)',
        'Choose TechVision Solutions Ltd IPO from the list',
        'Click on the Check Status button',
        'Your allotment status will be displayed on the screen'
      ]
    },
    documents: {
      drhp: '#',
      rhp: '#'
    },
    sector: 'Information Technology',
    description: 'TechVision Solutions is a leading software development and IT consulting company specializing in digital transformation, cloud solutions, and enterprise software development. With over 2,500 employees across 8 development centers in India.',
    strengths: [
      'Strong Client Base: Over 150 enterprise clients across US, Europe, and Asia',
      'High Revenue Growth: 35% CAGR over last 3 years with improving margins',
      'Skilled Workforce: 2,500+ certified professionals with expertise in emerging technologies'
    ],
    risks: [
      'Client Concentration: Top 5 clients contribute 42% of revenue',
      'Currency Fluctuation: 68% revenue from exports exposes to forex risks',
      'Intense Competition: Facing pressure from both established and emerging IT players'
    ],
    verdict: 'Apply',
    financials: {
      revenue: '₹312.50 Cr',
      profitAfterTax: '₹42.30 Cr',
      netWorth: '₹185.00 Cr',
      eps: '₹10.88',
      peRatioPre: '14.25x',
      peRatioPost: '15.80x',
      roe: '22.86%',
    },
    leadManager: 'ICICI Securities Limited, Kotak Mahindra Capital',
    registrar: 'Link Intime India Private Limited',
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Zetta Technologies IPO subscribed 18.2x on Day 3',
    source: 'MoneyControl',
    time: '2 hours ago',
    sentiment: 'Positive',
    category: 'Subscription'
  },
  {
    id: '2',
    title: 'SEBI proposes tighter norms for SME IPO listings to protect retail investors',
    source: 'Economic Times',
    time: '5 hours ago',
    sentiment: 'Neutral',
    category: 'Regulation'
  },
  {
    id: '3',
    title: 'FinServe Capital GMP turns negative amid market correction',
    source: 'Chittorgarh',
    time: '1 day ago',
    sentiment: 'Negative',
    category: 'GMP'
  },
  {
    id: '4',
    title: 'Upcoming GreenEnergy Solutions IPO: Complete Analysis',
    source: 'LiveMint',
    time: '1 day ago',
    sentiment: 'Positive',
    category: 'Analysis'
  }
];

export const MOCK_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'p1',
    companyName: 'MediCare Plus',
    symbol: 'MEDIPLUS',
    allottedShares: 45,
    buyPrice: 320,
    currentPrice: 415,
    listingDate: '2026-01-05',
    status: 'Held'
  },
  {
    id: 'p2',
    companyName: 'TechNova Solutions',
    symbol: 'TECHNOVA',
    allottedShares: 0,
    buyPrice: 0,
    currentPrice: 0,
    listingDate: '2025-12-20',
    status: 'Held'
  }
];
