-- ============================================================================
-- IPO PULSE INDIA - COMPLETE DATABASE SCHEMA
-- ============================================================================
-- This file contains the complete schema for easy deployment to Supabase
-- Run this file in the Supabase SQL Editor to set up all tables at once
--
-- Alternatively, run individual migrations in the migrations/ folder in order
-- ============================================================================

-- =============================================================================
-- EXTENSIONS AND SETUP
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- =============================================================================
-- HELPER FUNCTION: Auto-update updated_at timestamp
-- =============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =============================================================================
-- ENUM TYPES
-- =============================================================================

CREATE TYPE ipo_type AS ENUM ('MAINBOARD', 'SME');
CREATE TYPE ipo_status AS ENUM ('UPCOMING', 'OPEN', 'CLOSED', 'ALLOTMENT', 'LISTED', 'WITHDRAWN');
CREATE TYPE verdict_type AS ENUM ('Apply', 'Avoid', 'Neutral');
-- Note: issue_type and sale_type use TEXT for flexibility with unknown source values

-- =============================================================================
-- TABLE: ipos (Main table - ~80 columns)
-- =============================================================================

CREATE TABLE ipos (
    -- IDENTIFIERS
    id                          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    chittorgarh_id              INTEGER UNIQUE,
    slug                        TEXT UNIQUE NOT NULL,
    source_url                  TEXT,

    -- CLASSIFICATION
    type                        ipo_type NOT NULL,
    status                      ipo_status NOT NULL,
    issue_type                  TEXT,  -- e.g., 'Book Built Issue', 'Fixed Price Issue'
    sale_type                   TEXT,  -- e.g., 'Fresh Issue', 'OFS', 'Fresh Capital & OFS'
    exchange                    TEXT,

    -- COMPANY INFO
    company_name                TEXT NOT NULL,
    stock_symbol                TEXT,
    sector                      TEXT,
    incorporation_year          INTEGER,
    company_description         TEXT,
    logo_url                    TEXT,

    -- PRICING
    face_value                  DECIMAL(10,2),
    price_band_low              DECIMAL(10,2),
    price_band_high             DECIMAL(10,2),
    issue_price                 DECIMAL(10,2),
    listing_price               DECIMAL(10,2),
    closing_price_day1          DECIMAL(10,2),
    first_day_high              DECIMAL(10,2),
    first_day_low               DECIMAL(10,2),
    current_price               DECIMAL(10,2),
    price_52_week_high          DECIMAL(10,2),
    price_52_week_low           DECIMAL(10,2),
    price_52_week_high_date     DATE,
    price_52_week_low_date      DATE,

    -- ISSUE STRUCTURE
    total_issue_shares          BIGINT,
    total_issue_amount          DECIMAL(15,2),
    fresh_issue_shares          BIGINT,
    fresh_issue_amount          DECIMAL(15,2),
    ofs_shares                  BIGINT,
    ofs_amount                  DECIMAL(15,2),
    lot_size                    INTEGER,
    min_investment_retail       DECIMAL(15,2),
    employee_discount           DECIMAL(10,2),

    -- SHARES
    shares_pre_issue            BIGINT,
    shares_post_issue           BIGINT,

    -- DATES
    open_date                   DATE,
    close_date                  DATE,
    allotment_date              DATE,
    refund_date                 DATE,
    credit_date                 DATE,
    listing_date                DATE,
    anchor_bid_date             DATE,

    -- GMP (latest values)
    gmp_current                 DECIMAL(10,2),
    gmp_updated_at              TIMESTAMPTZ,

    -- SUBSCRIPTION SUMMARY (final values)
    subscription_total          DECIMAL(10,2),
    subscription_qib            DECIMAL(10,2),
    subscription_nii            DECIMAL(10,2),
    subscription_bnii           DECIMAL(10,2),
    subscription_snii           DECIMAL(10,2),
    subscription_retail         DECIMAL(10,2),
    subscription_employee       DECIMAL(10,2),
    subscription_shareholder    DECIMAL(10,2),
    subscription_market_maker   DECIMAL(10,2),
    total_applications          BIGINT,
    subscription_updated_at     TIMESTAMPTZ,

    -- PROMOTER HOLDINGS
    promoter_names              JSONB,
    promoter_holding_pre        DECIMAL(5,2),
    promoter_holding_post       DECIMAL(5,2),

    -- KPIs
    pe_ratio_pre                DECIMAL(10,2),
    pe_ratio_post               DECIMAL(10,2),
    eps_pre                     DECIMAL(10,2),  -- Pre-IPO EPS
    eps                         DECIMAL(10,2),  -- Post-IPO EPS
    roe                         DECIMAL(10,2),
    ronw                        DECIMAL(10,2),
    roce                        DECIMAL(10,2),
    pat_margin                  DECIMAL(10,2),
    ebitda_margin               DECIMAL(10,2),
    debt_to_equity              DECIMAL(10,2),
    price_to_book               DECIMAL(10,2),
    market_cap_at_issue         DECIMAL(15,2),

    -- ANCHOR SUMMARY
    anchor_amount               DECIMAL(15,2),
    anchor_shares               BIGINT,
    anchor_investors_pdf        TEXT,
    anchor_lock_in_30_days_date DATE,
    anchor_lock_in_90_days_date DATE,

    -- SME SPECIFIC
    market_maker_name           TEXT,
    market_maker_shares         BIGINT,

    -- LISTING PERFORMANCE
    listing_gain_amount         DECIMAL(10,2),
    listing_gain_percent        DECIMAL(10,2),
    bse_code                    TEXT,
    nse_symbol                  TEXT,

    -- ANALYSIS (JSON)
    strengths                   JSONB,
    risks                       JSONB,
    verdict                     verdict_type,

    -- CONTACT INFO
    company_address             TEXT,
    company_phone               TEXT,
    company_email               TEXT,
    company_website             TEXT,
    registrar_name              TEXT,
    registrar_address           TEXT,
    registrar_phone             TEXT,
    registrar_email             TEXT,
    registrar_website           TEXT,
    lead_managers               JSONB,

    -- DOCUMENT LINKS
    drhp_url                    TEXT,
    rhp_url                     TEXT,
    final_prospectus_url        TEXT,
    anchor_details_url          TEXT,
    basis_of_allotment_url      TEXT,

    -- RAW DATA
    raw_markdown                TEXT,

    -- METADATA
    created_at                  TIMESTAMPTZ DEFAULT NOW(),
    updated_at                  TIMESTAMPTZ DEFAULT NOW(),
    last_crawled_at             TIMESTAMPTZ
);

CREATE TRIGGER update_ipos_updated_at
    BEFORE UPDATE ON ipos
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- =============================================================================
-- TABLE: ipo_financials (2-4 rows per IPO)
-- =============================================================================

CREATE TABLE ipo_financials (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    period              TEXT NOT NULL,
    period_end_date     DATE,
    is_restated         BOOLEAN DEFAULT true,
    is_consolidated     BOOLEAN DEFAULT false,
    assets              DECIMAL(15,2),
    revenue             DECIMAL(15,2),
    profit_after_tax    DECIMAL(15,2),
    ebitda              DECIMAL(15,2),
    net_worth           DECIMAL(15,2),
    reserves_surplus    DECIMAL(15,2),
    total_borrowing     DECIMAL(15,2),
    -- KPIs (calculated per period)
    debt_to_equity      DECIMAL(10,2),
    ronw                DECIMAL(10,2),
    ebitda_margin       DECIMAL(10,2),
    price_to_book       DECIMAL(10,2),
    created_at          TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT unique_ipo_period UNIQUE(ipo_id, period)
);

-- =============================================================================
-- TABLE: ipo_subscription_history (10-50+ rows per IPO)
-- =============================================================================

CREATE TABLE ipo_subscription_history (
    id                          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id                      UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    day_number                  INTEGER,
    recorded_at                 TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    qib_subscription            DECIMAL(10,2),
    nii_subscription            DECIMAL(10,2),
    bnii_subscription           DECIMAL(10,2),
    snii_subscription           DECIMAL(10,2),
    retail_subscription         DECIMAL(10,2),
    employee_subscription       DECIMAL(10,2),
    shareholder_subscription    DECIMAL(10,2),
    market_maker_subscription   DECIMAL(10,2),
    total_subscription          DECIMAL(10,2),
    applications_count          BIGINT,
    -- Shares offered/bid by category
    qib_shares_offered          BIGINT,
    qib_shares_bid              BIGINT,
    nii_shares_offered          BIGINT,
    nii_shares_bid              BIGINT,
    bnii_shares_offered         BIGINT,
    bnii_shares_bid             BIGINT,
    snii_shares_offered         BIGINT,
    snii_shares_bid             BIGINT,
    retail_shares_offered       BIGINT,
    retail_shares_bid           BIGINT,
    employee_shares_offered     BIGINT,
    employee_shares_bid         BIGINT,
    shareholder_shares_offered  BIGINT,
    shareholder_shares_bid      BIGINT,
    market_maker_shares_offered BIGINT,
    market_maker_shares_bid     BIGINT,
    total_shares_offered        BIGINT,
    total_shares_bid            BIGINT
);

-- =============================================================================
-- TABLE: ipo_gmp_history (20-100+ rows per IPO)
-- =============================================================================

CREATE TABLE ipo_gmp_history (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    gmp_value           DECIMAL(10,2) NOT NULL,
    recorded_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- TABLE: ipo_price_history (ongoing rows per listed IPO)
-- =============================================================================

CREATE TABLE ipo_price_history (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    price               DECIMAL(10,2) NOT NULL,
    day_high            DECIMAL(10,2),
    day_low             DECIMAL(10,2),
    day_open            DECIMAL(10,2),
    volume              BIGINT,
    recorded_date       DATE NOT NULL,
    recorded_at         TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT unique_ipo_price_date UNIQUE(ipo_id, recorded_date)
);

-- =============================================================================
-- TABLE: ipo_anchor_investors (0-50 rows per IPO)
-- =============================================================================

CREATE TABLE ipo_anchor_investors (
    id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id                  UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    investor_name           TEXT NOT NULL,
    group_entity            TEXT,
    shares_allotted         BIGINT,
    amount                  DECIMAL(15,2),
    percentage_of_anchor    DECIMAL(5,2),
    percentage_of_issue     DECIMAL(5,2)
);

-- =============================================================================
-- TABLE: ipo_objectives (2-5 rows per IPO)
-- =============================================================================

CREATE TABLE ipo_objectives (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    objective           TEXT NOT NULL,
    amount              DECIMAL(15,2),
    sort_order          INTEGER DEFAULT 0
);

-- =============================================================================
-- TABLE: ipo_reservation_categories (4-8 rows per IPO)
-- =============================================================================

CREATE TABLE ipo_reservation_categories (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    category            TEXT NOT NULL,
    shares_offered      BIGINT,
    percentage          DECIMAL(5,2),
    min_investment      DECIMAL(15,2),
    max_allottees       INTEGER,
    CONSTRAINT unique_ipo_category UNIQUE(ipo_id, category)
);

-- =============================================================================
-- TABLE: ipo_lot_categories (4-6 rows per IPO)
-- =============================================================================

CREATE TABLE ipo_lot_categories (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    category            TEXT NOT NULL,
    lots                INTEGER,
    shares              INTEGER,
    amount              DECIMAL(15,2)
);

-- =============================================================================
-- TABLE: ipo_peers (3-10 rows per IPO)
-- =============================================================================

CREATE TABLE ipo_peers (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    company_name        TEXT NOT NULL,
    pe_ratio            DECIMAL(10,2),
    pb_ratio            DECIMAL(10,2),
    roe                 DECIMAL(10,2),
    revenue             DECIMAL(15,2),
    market_cap          DECIMAL(15,2)
);

-- =============================================================================
-- TABLE: ipo_faqs (5-15 rows per IPO)
-- =============================================================================

CREATE TABLE ipo_faqs (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    question            TEXT NOT NULL,
    answer              TEXT NOT NULL,
    sort_order          INTEGER DEFAULT 0
);

-- =============================================================================
-- TABLE: ipo_basis_of_allotment (4-8 rows per IPO)
-- =============================================================================

CREATE TABLE ipo_basis_of_allotment (
    id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id                  UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    category                TEXT NOT NULL,
    shares_offered          BIGINT,
    allotment_price         DECIMAL(10,2),
    applications_received   BIGINT,
    shares_applied          BIGINT,
    times_subscribed        DECIMAL(10,2),
    shares_allotted         BIGINT,
    number_of_allottees     BIGINT,
    allotment_ratio         TEXT,
    CONSTRAINT unique_ipo_allotment_category UNIQUE(ipo_id, category)
);

-- =============================================================================
-- TABLE: ipo_expenses (0-10 rows per IPO)
-- =============================================================================

CREATE TABLE ipo_expenses (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    expense_type        TEXT NOT NULL,
    description         TEXT,
    amount              DECIMAL(15,2),
    sort_order          INTEGER DEFAULT 0,
    created_at          TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================================
-- INDEXES
-- =============================================================================

-- ipos table indexes
CREATE INDEX idx_ipos_status ON ipos(status);
CREATE INDEX idx_ipos_type ON ipos(type);
CREATE INDEX idx_ipos_status_type ON ipos(status, type);
CREATE INDEX idx_ipos_exchange ON ipos(exchange);
CREATE INDEX idx_ipos_open_date ON ipos(open_date);
CREATE INDEX idx_ipos_listing_date ON ipos(listing_date);
CREATE INDEX idx_ipos_close_date ON ipos(close_date);
CREATE INDEX idx_ipos_company_name_trgm ON ipos USING gin(company_name gin_trgm_ops);
CREATE INDEX idx_ipos_search ON ipos USING gin(
    to_tsvector('english',
        company_name || ' ' ||
        COALESCE(company_description, '') || ' ' ||
        COALESCE(sector, '') || ' ' ||
        COALESCE(stock_symbol, '')
    )
);
CREATE INDEX idx_ipos_status_open_date ON ipos(status, open_date);
CREATE INDEX idx_ipos_status_listing_date ON ipos(status, listing_date);
CREATE INDEX idx_ipos_type_status ON ipos(type, status);
CREATE INDEX idx_ipos_sector ON ipos(sector);
CREATE INDEX idx_ipos_gmp_current ON ipos(gmp_current) WHERE gmp_current IS NOT NULL;
CREATE INDEX idx_ipos_subscription_total ON ipos(subscription_total) WHERE subscription_total IS NOT NULL;

-- Related tables indexes
CREATE INDEX idx_ipo_financials_ipo_id ON ipo_financials(ipo_id);
CREATE INDEX idx_ipo_subscription_history_ipo_id ON ipo_subscription_history(ipo_id);
CREATE INDEX idx_ipo_subscription_history_recorded_at ON ipo_subscription_history(ipo_id, recorded_at);
CREATE INDEX idx_ipo_gmp_history_ipo_id ON ipo_gmp_history(ipo_id);
CREATE INDEX idx_ipo_gmp_history_recorded_at ON ipo_gmp_history(ipo_id, recorded_at);
CREATE INDEX idx_ipo_price_history_ipo_id ON ipo_price_history(ipo_id);
CREATE INDEX idx_ipo_price_history_recorded_date ON ipo_price_history(ipo_id, recorded_date);
CREATE INDEX idx_ipo_anchor_investors_ipo_id ON ipo_anchor_investors(ipo_id);
CREATE INDEX idx_ipo_objectives_ipo_id ON ipo_objectives(ipo_id);
CREATE INDEX idx_ipo_reservation_categories_ipo_id ON ipo_reservation_categories(ipo_id);
CREATE INDEX idx_ipo_lot_categories_ipo_id ON ipo_lot_categories(ipo_id);
CREATE INDEX idx_ipo_peers_ipo_id ON ipo_peers(ipo_id);
CREATE INDEX idx_ipo_faqs_ipo_id ON ipo_faqs(ipo_id);
CREATE INDEX idx_ipo_basis_of_allotment_ipo_id ON ipo_basis_of_allotment(ipo_id);
CREATE INDEX idx_ipo_expenses_ipo_id ON ipo_expenses(ipo_id);

-- =============================================================================
-- VIEWS
-- =============================================================================

CREATE VIEW active_ipos AS
SELECT * FROM ipos
WHERE status IN ('UPCOMING', 'OPEN', 'CLOSED', 'ALLOTMENT')
ORDER BY open_date DESC NULLS LAST;

CREATE VIEW ipo_summary AS
SELECT
    id, slug, company_name, stock_symbol, type, status, sector, logo_url,
    price_band_low, price_band_high, issue_price, lot_size, min_investment_retail,
    total_issue_amount, open_date, close_date, listing_date, gmp_current,
    gmp_updated_at, subscription_total, subscription_retail, subscription_qib,
    subscription_nii, listing_price, listing_gain_percent, verdict, updated_at
FROM ipos
ORDER BY
    CASE status
        WHEN 'OPEN' THEN 1 WHEN 'UPCOMING' THEN 2 WHEN 'CLOSED' THEN 3
        WHEN 'ALLOTMENT' THEN 4 WHEN 'LISTED' THEN 5 ELSE 6
    END,
    open_date DESC NULLS LAST;

CREATE VIEW recently_listed_ipos AS
SELECT
    id, slug, company_name, type, sector, issue_price, listing_price, current_price,
    listing_gain_amount, listing_gain_percent, listing_date, subscription_total, bse_code, nse_symbol
FROM ipos
WHERE status = 'LISTED' AND listing_date >= CURRENT_DATE - INTERVAL '90 days'
ORDER BY listing_date DESC;

-- =============================================================================
-- ROW LEVEL SECURITY
-- =============================================================================

ALTER TABLE ipos ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_financials ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_subscription_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_gmp_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_price_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_anchor_investors ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_objectives ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_reservation_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_lot_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_peers ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_basis_of_allotment ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_expenses ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Public read" ON ipos FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read" ON ipo_financials FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read" ON ipo_subscription_history FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read" ON ipo_gmp_history FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read" ON ipo_price_history FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read" ON ipo_anchor_investors FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read" ON ipo_objectives FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read" ON ipo_reservation_categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read" ON ipo_lot_categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read" ON ipo_peers FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read" ON ipo_faqs FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read" ON ipo_basis_of_allotment FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read" ON ipo_expenses FOR SELECT TO anon, authenticated USING (true);

-- Service role full access
CREATE POLICY "Service write" ON ipos FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service write" ON ipo_financials FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service write" ON ipo_subscription_history FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service write" ON ipo_gmp_history FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service write" ON ipo_price_history FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service write" ON ipo_anchor_investors FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service write" ON ipo_objectives FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service write" ON ipo_reservation_categories FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service write" ON ipo_lot_categories FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service write" ON ipo_peers FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service write" ON ipo_faqs FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service write" ON ipo_basis_of_allotment FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service write" ON ipo_expenses FOR ALL TO service_role USING (true) WITH CHECK (true);

-- =============================================================================
-- HELPER FUNCTIONS
-- =============================================================================

-- Search IPOs
CREATE OR REPLACE FUNCTION search_ipos(search_term TEXT, result_limit INTEGER DEFAULT 10)
RETURNS SETOF ipos AS $$
BEGIN
    RETURN QUERY
    SELECT * FROM ipos
    WHERE company_name ILIKE '%' || search_term || '%'
       OR stock_symbol ILIKE '%' || search_term || '%'
       OR sector ILIKE '%' || search_term || '%'
    ORDER BY
        CASE WHEN company_name ILIKE search_term THEN 0 ELSE 1 END,
        CASE WHEN company_name ILIKE search_term || '%' THEN 0 ELSE 1 END,
        CASE status WHEN 'OPEN' THEN 1 WHEN 'UPCOMING' THEN 2 WHEN 'CLOSED' THEN 3
            WHEN 'ALLOTMENT' THEN 4 WHEN 'LISTED' THEN 5 ELSE 6 END
    LIMIT result_limit;
END;
$$ LANGUAGE plpgsql STABLE;

-- Get market stats
CREATE OR REPLACE FUNCTION get_market_stats()
RETURNS JSON AS $$
BEGIN
    RETURN json_build_object(
        'total_ipos', (SELECT COUNT(*) FROM ipos),
        'open_ipos', (SELECT COUNT(*) FROM ipos WHERE status = 'OPEN'),
        'upcoming_ipos', (SELECT COUNT(*) FROM ipos WHERE status = 'UPCOMING'),
        'listed_this_month', (SELECT COUNT(*) FROM ipos WHERE status = 'LISTED' AND listing_date >= DATE_TRUNC('month', CURRENT_DATE)),
        'avg_listing_gain', (SELECT ROUND(AVG(listing_gain_percent), 2) FROM ipos WHERE status = 'LISTED' AND listing_gain_percent IS NOT NULL AND listing_date >= CURRENT_DATE - INTERVAL '90 days'),
        'mainboard_count', (SELECT COUNT(*) FROM ipos WHERE type = 'MAINBOARD'),
        'sme_count', (SELECT COUNT(*) FROM ipos WHERE type = 'SME')
    );
END;
$$ LANGUAGE plpgsql STABLE;

-- =============================================================================
-- TABLE COMMENTS
-- =============================================================================

COMMENT ON TABLE ipos IS 'Main table storing core IPO information (~80 columns)';
COMMENT ON TABLE ipo_financials IS 'Year-wise financial data (2-4 rows per IPO)';
COMMENT ON TABLE ipo_subscription_history IS 'Day-by-day subscription tracking (10-50+ rows per IPO)';
COMMENT ON TABLE ipo_gmp_history IS 'Historical GMP tracking (20-100+ rows per IPO)';
COMMENT ON TABLE ipo_price_history IS 'Post-listing price tracking (ongoing)';
COMMENT ON TABLE ipo_anchor_investors IS 'Anchor investor details (0-50 rows per IPO)';
COMMENT ON TABLE ipo_objectives IS 'Fund utilization objectives (2-5 rows per IPO)';
COMMENT ON TABLE ipo_reservation_categories IS 'Category reservation breakdown (4-8 rows per IPO)';
COMMENT ON TABLE ipo_lot_categories IS 'Lot size details (4-6 rows per IPO)';
COMMENT ON TABLE ipo_peers IS 'Peer comparison companies (3-10 rows per IPO)';
COMMENT ON TABLE ipo_faqs IS 'FAQ entries (5-15 rows per IPO)';
COMMENT ON TABLE ipo_basis_of_allotment IS 'Allotment details by category (4-8 rows per IPO)';
COMMENT ON TABLE ipo_expenses IS 'IPO issue expenses breakdown (0-10 rows per IPO)';
