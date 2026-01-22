-- Migration: Create helper views
-- Description: Views for common query patterns

-- =============================================================================
-- VIEW: Active IPOs (UPCOMING, OPEN, CLOSED, ALLOTMENT)
-- =============================================================================
CREATE VIEW active_ipos AS
SELECT *
FROM ipos
WHERE status IN ('UPCOMING', 'OPEN', 'CLOSED', 'ALLOTMENT')
ORDER BY open_date DESC NULLS LAST;

COMMENT ON VIEW active_ipos IS 'All non-listed IPOs currently in progress';

-- =============================================================================
-- VIEW: IPO Summary (for list pages)
-- =============================================================================
CREATE VIEW ipo_summary AS
SELECT
    id,
    slug,
    company_name,
    stock_symbol,
    type,
    status,
    sector,
    logo_url,
    price_band_low,
    price_band_high,
    issue_price,
    lot_size,
    min_investment_retail,
    total_issue_amount,
    open_date,
    close_date,
    listing_date,
    gmp_current,
    gmp_updated_at,
    subscription_total,
    subscription_retail,
    subscription_qib,
    subscription_nii,
    listing_price,
    listing_gain_percent,
    verdict,
    updated_at
FROM ipos
ORDER BY
    CASE status
        WHEN 'OPEN' THEN 1
        WHEN 'UPCOMING' THEN 2
        WHEN 'CLOSED' THEN 3
        WHEN 'ALLOTMENT' THEN 4
        WHEN 'LISTED' THEN 5
        WHEN 'WITHDRAWN' THEN 6
    END,
    open_date DESC NULLS LAST;

COMMENT ON VIEW ipo_summary IS 'Lightweight view for IPO list pages with essential fields only';

-- =============================================================================
-- VIEW: IPO with latest GMP
-- =============================================================================
CREATE VIEW ipo_with_gmp AS
SELECT
    i.id,
    i.slug,
    i.company_name,
    i.type,
    i.status,
    i.price_band_high,
    i.issue_price,
    i.gmp_current,
    i.gmp_updated_at,
    CASE
        WHEN i.issue_price IS NOT NULL AND i.issue_price > 0
        THEN ROUND((i.gmp_current / i.issue_price) * 100, 2)
        WHEN i.price_band_high IS NOT NULL AND i.price_band_high > 0
        THEN ROUND((i.gmp_current / i.price_band_high) * 100, 2)
        ELSE NULL
    END AS gmp_percent,
    i.open_date,
    i.listing_date
FROM ipos i
WHERE i.gmp_current IS NOT NULL
ORDER BY i.gmp_current DESC;

COMMENT ON VIEW ipo_with_gmp IS 'IPOs with GMP data, sorted by GMP value';

-- =============================================================================
-- VIEW: Recently Listed IPOs with performance
-- =============================================================================
CREATE VIEW recently_listed_ipos AS
SELECT
    id,
    slug,
    company_name,
    type,
    sector,
    issue_price,
    listing_price,
    current_price,
    listing_gain_amount,
    listing_gain_percent,
    listing_date,
    subscription_total,
    bse_code,
    nse_symbol
FROM ipos
WHERE status = 'LISTED'
    AND listing_date >= CURRENT_DATE - INTERVAL '90 days'
ORDER BY listing_date DESC;

COMMENT ON VIEW recently_listed_ipos IS 'IPOs listed in the last 90 days with performance metrics';

-- =============================================================================
-- VIEW: Upcoming IPOs Calendar
-- =============================================================================
CREATE VIEW upcoming_ipos_calendar AS
SELECT
    id,
    slug,
    company_name,
    type,
    sector,
    logo_url,
    price_band_low,
    price_band_high,
    lot_size,
    min_investment_retail,
    total_issue_amount,
    open_date,
    close_date,
    gmp_current,
    verdict
FROM ipos
WHERE status IN ('UPCOMING', 'OPEN')
    AND open_date >= CURRENT_DATE
ORDER BY open_date ASC;

COMMENT ON VIEW upcoming_ipos_calendar IS 'Calendar view of upcoming IPOs';
