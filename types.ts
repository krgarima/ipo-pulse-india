export enum IPOStatus {
  UPCOMING = 'Upcoming',
  OPEN = 'Open',
  CLOSED = 'Closed',
  LISTED = 'Listed',
}

export enum IPOType {
  MAINBOARD = 'Mainboard',
  SME = 'SME',
}

export interface IPODates {
  openDate: string;
  closeDate: string;
  allotmentDate: string;
  listingDate: string;
  refundDate?: string;
  creditDate?: string;
}

export interface IPOLotCategory {
  category: string;
  lots: number;
  shares: number;
  amount: number;
}

export interface IPOReservationCategory {
  category: string;
  sharesOffered: number;
  percent: number;
  maxAllottees?: number;
  isMarketMaker?: boolean;
}

export interface IPOFinancialYear {
  period: string;
  assets: string;
  revenue: string;
  profitAfterTax: string;
  netWorth: string;
  reserves: string;
  borrowing: string;
  ebitda?: string;
}

export interface IPOKPI {
  metric: string;
  preIPO: string;
  postIPO?: string;
}

export interface IPOPromoterHolding {
  preIssue: string;
  postIssue: string;
}

export interface IPOContactDetails {
  name: string;
  address: string;
  phone: string;
  email: string;
  website: string;
}

export interface IPOCompanyBackground {
  incorporationYear: number;
  parentCompany?: string;
  facilities?: string;
  primaryProducts?: string;
  reserves?: string;
  marketShare?: string;
  geographicOperations?: string;
  businessDomains?: string;
  productionStats?: string;
}

export interface IPOAllotmentChecking {
  bseSteps: string[];
  nseSteps: string[];
  registrarSteps: string[];
  ipoJiSteps: string[];
  bseUrl?: string;
  nseUrl?: string;
  registrarUrl?: string;
  ipoJiUrl?: string;
}

export interface IPOObjective {
  objective: string;
  amount: string;
}

export interface IPOAnchorDetails {
  bidDate: string;
  sharesOffered: number;
  amount: string;
  lockIn50: string;
  lockInRemaining: string;
}

export interface IPOSubscriptionCategory {
  category: string;
  subscription: number;
  sharesOffered?: number;
  applicationsCount?: number;
}

export interface IPOSubscriptionDay {
  date: string;
  qib: number;
  nii: number;
  retail: number;
  total: number;
}

export interface TrendPoint {
  date: string;
  value: number;
  projected?: number;
}

export interface IPOPeer {
  name: string;
  peRatio: string;
  pbRatio?: string;
  roe?: string;
  revenue?: string;
}

export interface IPOFAQ {
  question: string;
  answer: string;
}

export interface IPODocuments {
  drhp?: string;
  rhp?: string;
  anchor?: string;
}

export interface IPOExpense {
  category: string;
  amount?: string;
  percentage?: string;
}

export interface IPOIssueComposition {
  freshIssue?: number;
  offerForSale?: number;
  freshIssueAmount?: string;
  ofsAmount?: string;
}

export type IPOExchange = 'BSE' | 'NSE' | 'BSE SME' | 'NSE SME';

export interface IPOCompanyStats {
  employeeCount?: number;
  projectsCompleted?: number;
  productCategories?: number;
  establishmentYear?: number;
}

export interface IPOAdditionalValuations {
  roce?: string;
  patMargin?: string;
  priceToBook?: string;
  marketCap?: string;
  ronw?: string;
  ebitdaMargin?: string;
  debtToEquity?: string;
}

export interface IPOData {
  id: string;
  companyName: string;
  symbol: string;
  type: IPOType;
  status: IPOStatus;
  exchange: IPOExchange;
  saleType?: string; // e.g., "Book Built Issue", "Fixed Price Issue", etc.

  // Basic Info
  priceBand: string;
  priceLow: number;
  priceHigh: number;
  issueSize: string;
  issueSizeShares: number;
  lotSize: number;
  faceValue: number;
  employeeDiscount?: number;
  issueComposition?: IPOIssueComposition;

  // Company Statistics
  companyStats?: IPOCompanyStats;

  // Additional Valuations
  additionalValuations?: IPOAdditionalValuations;

  // Dates
  dates: IPODates;
  
  // Market Data
  gmp: number;
  gmpUpdated: string;
  gmpTrend: TrendPoint[]; // New: GMP over time
  listingPrice?: number;
  closingPrice?: number;
  listingTrend?: TrendPoint[]; // New: Post-listing performance vs projection

  // Listing performance (for LISTED status)
  firstDayHigh?: number;
  firstDayLow?: number;
  currentPrice?: number;
  priceChange?: number;
  priceChangePercent?: number;
  
  // Detailed Data
  reservationNote?: string; // New: Specific note about reservation (e.g., Coal India)
  issueDetailText?: string; // New: Long text description of the issue
  marketLots: IPOLotCategory[];
  reservation: IPOReservationCategory[];
  financialHistory: IPOFinancialYear[];
  kpis: IPOKPI[];
  promoters: {
    names: string[];
    holdings: IPOPromoterHolding;
  };
  objectives: IPOObjective[];
  anchor?: IPOAnchorDetails;
  subscription: {
    current: IPOSubscriptionCategory[];
    history: IPOSubscriptionDay[];
    total: number;
    totalApplications?: number;
    lastUpdated?: string;
    subscriptionByApplications?: {
      retail?: string;
      bhni?: string;
      shni?: string;
    };
  };
  contact: {
    company: IPOContactDetails;
    registrar: IPOContactDetails;
    leadManagers?: string[];
  };

  // New sections
  companyBackground?: IPOCompanyBackground;
  allotmentChecking?: IPOAllotmentChecking;

  // Analysis
  sector: string;
  description: string;
  strengths: string[];
  risks: string[];
  verdict: 'Apply' | 'Avoid' | 'Neutral';
  peers?: IPOPeer[]; // New: Peers comparison
  faqs?: IPOFAQ[]; // New: FAQs
  documents?: IPODocuments; // New: Doc links
  expenses?: IPOExpense[];
  companyDetails?: {
    minesOperational?: number;
    minesUnderground?: number;
    minesOpencast?: number;
    minesMixed?: number;
    coalReserves?: string;
    marketShare?: string;
  };
  
  // Legacy Financials (Simple)
  financials: {
    revenue: string;
    profitAfterTax: string;
    netWorth: string;
    eps: string;
    peRatioPre: string;
    peRatioPost: string;
    roe: string;
    debtEquityRatio?: string;
  };
  
  leadManager: string;
  registrar: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  time: string;
  sentiment: 'Positive' | 'Negative' | 'Neutral';
  category: string;
}

export interface PortfolioItem {
  id: string;
  companyName: string;
  symbol: string;
  allottedShares: number;
  buyPrice: number;
  currentPrice: number;
  listingDate: string;
  status: 'Held' | 'Sold';
}
