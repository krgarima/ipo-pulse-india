-- Migration: Create helper functions
-- Description: Utility functions for common IPO operations

-- =============================================================================
-- FUNCTION: Search IPOs by company name (fuzzy search)
-- =============================================================================

CREATE OR REPLACE FUNCTION search_ipos(search_term TEXT, result_limit INTEGER DEFAULT 10)
RETURNS SETOF ipos AS $$
BEGIN
    RETURN QUERY
    SELECT *
    FROM ipos
    WHERE
        company_name ILIKE '%' || search_term || '%'
        OR stock_symbol ILIKE '%' || search_term || '%'
        OR sector ILIKE '%' || search_term || '%'
    ORDER BY
        -- Prioritize exact matches
        CASE WHEN company_name ILIKE search_term THEN 0 ELSE 1 END,
        -- Then prefix matches
        CASE WHEN company_name ILIKE search_term || '%' THEN 0 ELSE 1 END,
        -- Then by status priority
        CASE status
            WHEN 'OPEN' THEN 1
            WHEN 'UPCOMING' THEN 2
            WHEN 'CLOSED' THEN 3
            WHEN 'ALLOTMENT' THEN 4
            WHEN 'LISTED' THEN 5
            ELSE 6
        END
    LIMIT result_limit;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION search_ipos IS 'Fuzzy search for IPOs by company name, symbol, or sector';

-- =============================================================================
-- FUNCTION: Get IPO by slug with all related data
-- =============================================================================

CREATE OR REPLACE FUNCTION get_ipo_full(ipo_slug TEXT)
RETURNS JSON AS $$
DECLARE
    ipo_record ipos%ROWTYPE;
    result JSON;
BEGIN
    SELECT * INTO ipo_record FROM ipos WHERE slug = ipo_slug;

    IF ipo_record IS NULL THEN
        RETURN NULL;
    END IF;

    SELECT json_build_object(
        'ipo', row_to_json(ipo_record),
        'financials', (
            SELECT COALESCE(json_agg(row_to_json(f)), '[]'::json)
            FROM ipo_financials f
            WHERE f.ipo_id = ipo_record.id
            ORDER BY f.period_end_date DESC
        ),
        'subscription_history', (
            SELECT COALESCE(json_agg(row_to_json(s)), '[]'::json)
            FROM ipo_subscription_history s
            WHERE s.ipo_id = ipo_record.id
            ORDER BY s.recorded_at DESC
        ),
        'gmp_history', (
            SELECT COALESCE(json_agg(row_to_json(g)), '[]'::json)
            FROM ipo_gmp_history g
            WHERE g.ipo_id = ipo_record.id
            ORDER BY g.recorded_at DESC
        ),
        'objectives', (
            SELECT COALESCE(json_agg(row_to_json(o)), '[]'::json)
            FROM ipo_objectives o
            WHERE o.ipo_id = ipo_record.id
            ORDER BY o.sort_order
        ),
        'reservation_categories', (
            SELECT COALESCE(json_agg(row_to_json(r)), '[]'::json)
            FROM ipo_reservation_categories r
            WHERE r.ipo_id = ipo_record.id
        ),
        'lot_categories', (
            SELECT COALESCE(json_agg(row_to_json(l)), '[]'::json)
            FROM ipo_lot_categories l
            WHERE l.ipo_id = ipo_record.id
        ),
        'anchor_investors', (
            SELECT COALESCE(json_agg(row_to_json(a)), '[]'::json)
            FROM ipo_anchor_investors a
            WHERE a.ipo_id = ipo_record.id
        ),
        'peers', (
            SELECT COALESCE(json_agg(row_to_json(p)), '[]'::json)
            FROM ipo_peers p
            WHERE p.ipo_id = ipo_record.id
        ),
        'faqs', (
            SELECT COALESCE(json_agg(row_to_json(f)), '[]'::json)
            FROM ipo_faqs f
            WHERE f.ipo_id = ipo_record.id
            ORDER BY f.sort_order
        ),
        'basis_of_allotment', (
            SELECT COALESCE(json_agg(row_to_json(b)), '[]'::json)
            FROM ipo_basis_of_allotment b
            WHERE b.ipo_id = ipo_record.id
        )
    ) INTO result;

    RETURN result;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION get_ipo_full IS 'Get complete IPO data with all related tables as JSON';

-- =============================================================================
-- FUNCTION: Get IPOs by status with pagination
-- =============================================================================

CREATE OR REPLACE FUNCTION get_ipos_by_status(
    ipo_status ipo_status,
    ipo_type_filter ipo_type DEFAULT NULL,
    page_number INTEGER DEFAULT 1,
    page_size INTEGER DEFAULT 20
)
RETURNS TABLE(
    id UUID,
    slug TEXT,
    company_name TEXT,
    type ipo_type,
    status ipo_status,
    sector TEXT,
    price_band_high DECIMAL,
    issue_price DECIMAL,
    lot_size INTEGER,
    total_issue_amount DECIMAL,
    open_date DATE,
    close_date DATE,
    listing_date DATE,
    gmp_current DECIMAL,
    subscription_total DECIMAL,
    listing_gain_percent DECIMAL,
    total_count BIGINT
) AS $$
DECLARE
    offset_val INTEGER;
    total BIGINT;
BEGIN
    offset_val := (page_number - 1) * page_size;

    -- Get total count
    SELECT COUNT(*) INTO total
    FROM ipos i
    WHERE i.status = ipo_status
      AND (ipo_type_filter IS NULL OR i.type = ipo_type_filter);

    RETURN QUERY
    SELECT
        i.id,
        i.slug,
        i.company_name,
        i.type,
        i.status,
        i.sector,
        i.price_band_high,
        i.issue_price,
        i.lot_size,
        i.total_issue_amount,
        i.open_date,
        i.close_date,
        i.listing_date,
        i.gmp_current,
        i.subscription_total,
        i.listing_gain_percent,
        total AS total_count
    FROM ipos i
    WHERE i.status = ipo_status
      AND (ipo_type_filter IS NULL OR i.type = ipo_type_filter)
    ORDER BY
        CASE
            WHEN ipo_status IN ('UPCOMING', 'OPEN') THEN i.open_date
            WHEN ipo_status = 'LISTED' THEN i.listing_date
            ELSE i.close_date
        END DESC NULLS LAST
    LIMIT page_size
    OFFSET offset_val;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION get_ipos_by_status IS 'Get paginated IPOs filtered by status and optionally by type';

-- =============================================================================
-- FUNCTION: Calculate expected listing price from GMP
-- =============================================================================

CREATE OR REPLACE FUNCTION calculate_expected_listing_price(ipo_id_param UUID)
RETURNS DECIMAL AS $$
DECLARE
    issue_price_val DECIMAL;
    price_band_high_val DECIMAL;
    gmp_val DECIMAL;
    base_price DECIMAL;
BEGIN
    SELECT issue_price, price_band_high, gmp_current
    INTO issue_price_val, price_band_high_val, gmp_val
    FROM ipos
    WHERE id = ipo_id_param;

    IF gmp_val IS NULL THEN
        RETURN NULL;
    END IF;

    -- Use issue price if available, otherwise price band high
    base_price := COALESCE(issue_price_val, price_band_high_val);

    IF base_price IS NULL OR base_price = 0 THEN
        RETURN NULL;
    END IF;

    RETURN base_price + gmp_val;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION calculate_expected_listing_price IS 'Calculate expected listing price based on current GMP';

-- =============================================================================
-- FUNCTION: Get GMP trend for an IPO
-- =============================================================================

CREATE OR REPLACE FUNCTION get_gmp_trend(ipo_id_param UUID, days_limit INTEGER DEFAULT 30)
RETURNS TABLE(
    recorded_at TIMESTAMPTZ,
    gmp_value DECIMAL,
    gmp_percent DECIMAL
) AS $$
DECLARE
    base_price DECIMAL;
BEGIN
    -- Get base price for percentage calculation
    SELECT COALESCE(issue_price, price_band_high) INTO base_price
    FROM ipos
    WHERE id = ipo_id_param;

    RETURN QUERY
    SELECT
        g.recorded_at,
        g.gmp_value,
        CASE
            WHEN base_price IS NOT NULL AND base_price > 0
            THEN ROUND((g.gmp_value / base_price) * 100, 2)
            ELSE NULL
        END AS gmp_percent
    FROM ipo_gmp_history g
    WHERE g.ipo_id = ipo_id_param
      AND g.recorded_at >= NOW() - (days_limit || ' days')::INTERVAL
    ORDER BY g.recorded_at ASC;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION get_gmp_trend IS 'Get GMP trend for an IPO over specified days';

-- =============================================================================
-- FUNCTION: Get market statistics
-- =============================================================================

CREATE OR REPLACE FUNCTION get_market_stats()
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_ipos', (SELECT COUNT(*) FROM ipos),
        'open_ipos', (SELECT COUNT(*) FROM ipos WHERE status = 'OPEN'),
        'upcoming_ipos', (SELECT COUNT(*) FROM ipos WHERE status = 'UPCOMING'),
        'listed_this_month', (
            SELECT COUNT(*)
            FROM ipos
            WHERE status = 'LISTED'
              AND listing_date >= DATE_TRUNC('month', CURRENT_DATE)
        ),
        'listed_this_year', (
            SELECT COUNT(*)
            FROM ipos
            WHERE status = 'LISTED'
              AND listing_date >= DATE_TRUNC('year', CURRENT_DATE)
        ),
        'avg_listing_gain', (
            SELECT ROUND(AVG(listing_gain_percent), 2)
            FROM ipos
            WHERE status = 'LISTED'
              AND listing_gain_percent IS NOT NULL
              AND listing_date >= CURRENT_DATE - INTERVAL '90 days'
        ),
        'total_funds_raised_this_year', (
            SELECT ROUND(SUM(total_issue_amount), 2)
            FROM ipos
            WHERE status = 'LISTED'
              AND listing_date >= DATE_TRUNC('year', CURRENT_DATE)
        ),
        'mainboard_count', (SELECT COUNT(*) FROM ipos WHERE type = 'MAINBOARD'),
        'sme_count', (SELECT COUNT(*) FROM ipos WHERE type = 'SME')
    ) INTO result;

    RETURN result;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION get_market_stats IS 'Get overall IPO market statistics';

-- =============================================================================
-- FUNCTION: Upsert IPO (for scraping)
-- =============================================================================

CREATE OR REPLACE FUNCTION upsert_ipo(ipo_data JSON)
RETURNS UUID AS $$
DECLARE
    ipo_id UUID;
BEGIN
    INSERT INTO ipos (
        slug,
        chittorgarh_id,
        source_url,
        type,
        status,
        issue_type,
        sale_type,
        exchange,
        company_name,
        stock_symbol,
        sector,
        face_value,
        price_band_low,
        price_band_high,
        issue_price,
        lot_size,
        min_investment_retail,
        total_issue_amount,
        fresh_issue_amount,
        ofs_amount,
        open_date,
        close_date,
        allotment_date,
        listing_date,
        gmp_current,
        gmp_updated_at,
        company_description,
        lead_managers,
        registrar_name,
        raw_markdown,
        last_crawled_at
    )
    SELECT
        ipo_data->>'slug',
        (ipo_data->>'chittorgarh_id')::INTEGER,
        ipo_data->>'source_url',
        (ipo_data->>'type')::ipo_type,
        (ipo_data->>'status')::ipo_status,
        (ipo_data->>'issue_type')::issue_type,
        (ipo_data->>'sale_type')::sale_type,
        ipo_data->>'exchange',
        ipo_data->>'company_name',
        ipo_data->>'stock_symbol',
        ipo_data->>'sector',
        (ipo_data->>'face_value')::DECIMAL,
        (ipo_data->>'price_band_low')::DECIMAL,
        (ipo_data->>'price_band_high')::DECIMAL,
        (ipo_data->>'issue_price')::DECIMAL,
        (ipo_data->>'lot_size')::INTEGER,
        (ipo_data->>'min_investment_retail')::DECIMAL,
        (ipo_data->>'total_issue_amount')::DECIMAL,
        (ipo_data->>'fresh_issue_amount')::DECIMAL,
        (ipo_data->>'ofs_amount')::DECIMAL,
        (ipo_data->>'open_date')::DATE,
        (ipo_data->>'close_date')::DATE,
        (ipo_data->>'allotment_date')::DATE,
        (ipo_data->>'listing_date')::DATE,
        (ipo_data->>'gmp_current')::DECIMAL,
        NOW(),
        ipo_data->>'company_description',
        (ipo_data->'lead_managers')::JSONB,
        ipo_data->>'registrar_name',
        ipo_data->>'raw_markdown',
        NOW()
    ON CONFLICT (slug) DO UPDATE SET
        chittorgarh_id = COALESCE(EXCLUDED.chittorgarh_id, ipos.chittorgarh_id),
        source_url = COALESCE(EXCLUDED.source_url, ipos.source_url),
        status = EXCLUDED.status,
        issue_price = COALESCE(EXCLUDED.issue_price, ipos.issue_price),
        gmp_current = COALESCE(EXCLUDED.gmp_current, ipos.gmp_current),
        gmp_updated_at = CASE WHEN EXCLUDED.gmp_current IS NOT NULL THEN NOW() ELSE ipos.gmp_updated_at END,
        raw_markdown = COALESCE(EXCLUDED.raw_markdown, ipos.raw_markdown),
        last_crawled_at = NOW(),
        updated_at = NOW()
    RETURNING id INTO ipo_id;

    RETURN ipo_id;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION upsert_ipo IS 'Insert or update an IPO from scraped data';
