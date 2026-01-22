-- Migration: Seed sample data
-- Description: Insert sample IPO data for testing (Upcoming and Listed examples)
-- NOTE: This is optional and should only be run in development/testing environments

-- =============================================================================
-- SAMPLE IPO 1: Fractal Industries (UPCOMING - Mainboard)
-- =============================================================================

INSERT INTO ipos (
    slug,
    type,
    status,
    company_name,
    sector,
    issue_type,
    sale_type,
    exchange,
    face_value,
    price_band_low,
    price_band_high,
    lot_size,
    min_investment_retail,
    total_issue_amount,
    fresh_issue_amount,
    open_date,
    close_date,
    allotment_date,
    listing_date,
    gmp_current,
    gmp_updated_at,
    promoter_names,
    promoter_holding_pre,
    promoter_holding_post,
    strengths,
    risks,
    verdict,
    company_description,
    lead_managers,
    registrar_name,
    created_at,
    updated_at
) VALUES (
    'fractal-industries-ipo',
    'MAINBOARD',
    'UPCOMING',
    'Fractal Industries Limited',
    'Manufacturing - Industrial',
    'FRESH',
    'Book Built Issue',
    'BSE, NSE',
    10.00,
    180.00,
    195.00,
    75,
    14625.00,
    850.00,
    800.00,
    '2025-02-15',
    '2025-02-18',
    '2025-02-20',
    '2025-02-24',
    45.00,
    NOW(),
    '["Rajesh Kumar", "Priya Sharma"]',
    85.50,
    72.30,
    '["Strong revenue growth", "Diversified product portfolio", "Experienced management team"]',
    '["Highly competitive industry", "Raw material price volatility", "Concentration of revenue from top clients"]',
    'Apply',
    'Fractal Industries is a leading manufacturer of precision industrial components serving automotive, aerospace, and defense sectors.',
    '["Axis Capital", "ICICI Securities"]',
    'Link Intime India Pvt Ltd',
    NOW(),
    NOW()
);

-- =============================================================================
-- SAMPLE IPO 2: Gabion Technologies (LISTED - SME)
-- =============================================================================

INSERT INTO ipos (
    slug,
    type,
    status,
    company_name,
    sector,
    issue_type,
    sale_type,
    exchange,
    face_value,
    price_band_low,
    price_band_high,
    issue_price,
    listing_price,
    listing_gain_amount,
    listing_gain_percent,
    current_price,
    lot_size,
    min_investment_retail,
    total_issue_amount,
    fresh_issue_amount,
    open_date,
    close_date,
    allotment_date,
    listing_date,
    subscription_total,
    subscription_qib,
    subscription_nii,
    subscription_retail,
    subscription_market_maker,
    total_applications,
    promoter_names,
    promoter_holding_pre,
    promoter_holding_post,
    pe_ratio_post,
    eps,
    roe,
    market_cap_at_issue,
    strengths,
    risks,
    verdict,
    company_description,
    lead_managers,
    registrar_name,
    market_maker_name,
    bse_code,
    created_at,
    updated_at
) VALUES (
    'gabion-technologies-ipo',
    'SME',
    'LISTED',
    'Gabion Technologies Limited',
    'IT - Software',
    'FRESH',
    'Fixed Price Issue',
    'BSE SME',
    10.00,
    108.00,
    108.00,
    108.00,
    185.00,
    77.00,
    71.30,
    178.50,
    1200,
    129600.00,
    25.92,
    25.92,
    '2025-01-08',
    '2025-01-10',
    '2025-01-13',
    '2025-01-15',
    187.50,
    NULL,
    245.00,
    156.80,
    1.00,
    35000,
    '["Amit Patel", "Sneha Patel"]',
    100.00,
    72.50,
    28.50,
    3.79,
    32.50,
    78.00,
    '["Niche market leader in gabion solutions", "Strong order book", "High promoter holding"]',
    '["Limited track record", "Small market size", "Concentrated client base"]',
    'Apply',
    'Gabion Technologies specializes in innovative gabion wall systems and erosion control solutions for infrastructure projects.',
    '["Hem Securities Limited"]',
    'Bigshare Services Pvt Ltd',
    'Hem Securities Limited',
    '544789',
    NOW(),
    NOW()
);

-- =============================================================================
-- SAMPLE FINANCIALS FOR GABION TECHNOLOGIES
-- =============================================================================

INSERT INTO ipo_financials (ipo_id, period, period_end_date, is_restated, is_consolidated, assets, revenue, profit_after_tax, net_worth)
SELECT id, 'Year ending Mar 31, 2024', '2024-03-31', true, false, 45.80, 52.30, 4.85, 18.50
FROM ipos WHERE slug = 'gabion-technologies-ipo';

INSERT INTO ipo_financials (ipo_id, period, period_end_date, is_restated, is_consolidated, assets, revenue, profit_after_tax, net_worth)
SELECT id, 'Year ending Mar 31, 2023', '2023-03-31', true, false, 32.50, 38.75, 3.20, 13.65
FROM ipos WHERE slug = 'gabion-technologies-ipo';

INSERT INTO ipo_financials (ipo_id, period, period_end_date, is_restated, is_consolidated, assets, revenue, profit_after_tax, net_worth)
SELECT id, 'Year ending Mar 31, 2022', '2022-03-31', true, false, 25.00, 28.50, 2.10, 10.45
FROM ipos WHERE slug = 'gabion-technologies-ipo';

-- =============================================================================
-- SAMPLE GMP HISTORY FOR FRACTAL INDUSTRIES
-- =============================================================================

INSERT INTO ipo_gmp_history (ipo_id, gmp_value, recorded_at)
SELECT id, 35.00, NOW() - INTERVAL '7 days' FROM ipos WHERE slug = 'fractal-industries-ipo';

INSERT INTO ipo_gmp_history (ipo_id, gmp_value, recorded_at)
SELECT id, 38.00, NOW() - INTERVAL '5 days' FROM ipos WHERE slug = 'fractal-industries-ipo';

INSERT INTO ipo_gmp_history (ipo_id, gmp_value, recorded_at)
SELECT id, 42.00, NOW() - INTERVAL '3 days' FROM ipos WHERE slug = 'fractal-industries-ipo';

INSERT INTO ipo_gmp_history (ipo_id, gmp_value, recorded_at)
SELECT id, 45.00, NOW() FROM ipos WHERE slug = 'fractal-industries-ipo';

-- =============================================================================
-- SAMPLE OBJECTIVES FOR FRACTAL INDUSTRIES
-- =============================================================================

INSERT INTO ipo_objectives (ipo_id, objective, amount, sort_order)
SELECT id, 'Expansion of manufacturing facilities', 350.00, 1 FROM ipos WHERE slug = 'fractal-industries-ipo';

INSERT INTO ipo_objectives (ipo_id, objective, amount, sort_order)
SELECT id, 'Working capital requirements', 250.00, 2 FROM ipos WHERE slug = 'fractal-industries-ipo';

INSERT INTO ipo_objectives (ipo_id, objective, amount, sort_order)
SELECT id, 'General corporate purposes', NULL, 3 FROM ipos WHERE slug = 'fractal-industries-ipo';

-- =============================================================================
-- SAMPLE RESERVATION CATEGORIES FOR FRACTAL INDUSTRIES
-- =============================================================================

INSERT INTO ipo_reservation_categories (ipo_id, category, percentage, shares_offered)
SELECT id, 'QIB', 50.00, 21795000 FROM ipos WHERE slug = 'fractal-industries-ipo';

INSERT INTO ipo_reservation_categories (ipo_id, category, percentage, shares_offered)
SELECT id, 'NII', 15.00, 6538500 FROM ipos WHERE slug = 'fractal-industries-ipo';

INSERT INTO ipo_reservation_categories (ipo_id, category, percentage, shares_offered)
SELECT id, 'Retail', 35.00, 15256500 FROM ipos WHERE slug = 'fractal-industries-ipo';

-- =============================================================================
-- SAMPLE LOT CATEGORIES FOR FRACTAL INDUSTRIES
-- =============================================================================

INSERT INTO ipo_lot_categories (ipo_id, category, lots, shares, amount)
SELECT id, 'Retail Min', 1, 75, 14625.00 FROM ipos WHERE slug = 'fractal-industries-ipo';

INSERT INTO ipo_lot_categories (ipo_id, category, lots, shares, amount)
SELECT id, 'Retail Max', 13, 975, 190125.00 FROM ipos WHERE slug = 'fractal-industries-ipo';

INSERT INTO ipo_lot_categories (ipo_id, category, lots, shares, amount)
SELECT id, 'sHNI Min', 14, 1050, 204750.00 FROM ipos WHERE slug = 'fractal-industries-ipo';

INSERT INTO ipo_lot_categories (ipo_id, category, lots, shares, amount)
SELECT id, 'bHNI Min', 68, 5100, 994500.00 FROM ipos WHERE slug = 'fractal-industries-ipo';

-- =============================================================================
-- SAMPLE FAQS FOR GABION TECHNOLOGIES
-- =============================================================================

INSERT INTO ipo_faqs (ipo_id, question, answer, sort_order)
SELECT id, 'What is the lot size for Gabion Technologies IPO?', 'The lot size for Gabion Technologies IPO is 1200 shares.', 1
FROM ipos WHERE slug = 'gabion-technologies-ipo';

INSERT INTO ipo_faqs (ipo_id, question, answer, sort_order)
SELECT id, 'What is the minimum investment required?', 'The minimum investment required is Rs 1,29,600 (1200 shares x Rs 108).', 2
FROM ipos WHERE slug = 'gabion-technologies-ipo';

INSERT INTO ipo_faqs (ipo_id, question, answer, sort_order)
SELECT id, 'Where is Gabion Technologies listed?', 'Gabion Technologies is listed on BSE SME platform with BSE code 544789.', 3
FROM ipos WHERE slug = 'gabion-technologies-ipo';

-- =============================================================================
-- SAMPLE BASIS OF ALLOTMENT FOR GABION TECHNOLOGIES
-- =============================================================================

INSERT INTO ipo_basis_of_allotment (ipo_id, category, applications_received, times_subscribed, allotment_ratio)
SELECT id, 'Retail', 28500, 156.80, '1:157'
FROM ipos WHERE slug = 'gabion-technologies-ipo';

INSERT INTO ipo_basis_of_allotment (ipo_id, category, applications_received, times_subscribed, allotment_ratio)
SELECT id, 'NII', 4200, 245.00, '1:245'
FROM ipos WHERE slug = 'gabion-technologies-ipo';

INSERT INTO ipo_basis_of_allotment (ipo_id, category, applications_received, times_subscribed, allotment_ratio)
SELECT id, 'Market Maker', 1, 1.00, '1:1'
FROM ipos WHERE slug = 'gabion-technologies-ipo';
