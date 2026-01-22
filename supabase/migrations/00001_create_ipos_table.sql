-- Migration: Create main ipos table
-- Description: Core IPO information table with ~80 columns covering all IPO lifecycle stages

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create updated_at trigger function (reusable)
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create ENUM types for better data integrity
CREATE TYPE ipo_type AS ENUM ('MAINBOARD', 'SME');
CREATE TYPE ipo_status AS ENUM ('UPCOMING', 'OPEN', 'CLOSED', 'ALLOTMENT', 'LISTED', 'WITHDRAWN');
CREATE TYPE verdict_type AS ENUM ('Apply', 'Avoid', 'Neutral');
-- Note: issue_type and sale_type use TEXT for flexibility with unknown source values

-- Create main ipos table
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

    -- GMP (latest values, history in separate table)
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

    -- KPIs (from latest financials)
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

    -- ANALYSIS (JSON for flexibility)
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

-- Create trigger for updated_at
CREATE TRIGGER update_ipos_updated_at
    BEFORE UPDATE ON ipos
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Add table comment
COMMENT ON TABLE ipos IS 'Main table storing core IPO information for all lifecycle stages';
