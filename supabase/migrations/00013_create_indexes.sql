-- Migration: Create indexes for query performance
-- Description: Adds all necessary indexes for filtering, searching, and date queries

-- =============================================================================
-- INDEXES FOR IPOS TABLE
-- =============================================================================

-- Status/Type filtering
CREATE INDEX idx_ipos_status ON ipos(status);
CREATE INDEX idx_ipos_type ON ipos(type);
CREATE INDEX idx_ipos_status_type ON ipos(status, type);
CREATE INDEX idx_ipos_exchange ON ipos(exchange);

-- Date-based queries
CREATE INDEX idx_ipos_open_date ON ipos(open_date);
CREATE INDEX idx_ipos_listing_date ON ipos(listing_date);
CREATE INDEX idx_ipos_close_date ON ipos(close_date);

-- Full-text search using trigrams
CREATE INDEX idx_ipos_company_name_trgm ON ipos USING gin(company_name gin_trgm_ops);

-- Full-text search using tsvector for more comprehensive search
CREATE INDEX idx_ipos_search ON ipos USING gin(
    to_tsvector('english',
        company_name || ' ' ||
        COALESCE(company_description, '') || ' ' ||
        COALESCE(sector, '') || ' ' ||
        COALESCE(stock_symbol, '')
    )
);

-- Combined filters for common query patterns
CREATE INDEX idx_ipos_status_open_date ON ipos(status, open_date);
CREATE INDEX idx_ipos_status_listing_date ON ipos(status, listing_date);
CREATE INDEX idx_ipos_type_status ON ipos(type, status);

-- Sector filtering
CREATE INDEX idx_ipos_sector ON ipos(sector);

-- Slug lookup (already has UNIQUE constraint, but adding for clarity)
-- Note: UNIQUE constraint already creates an index

-- GMP sorting/filtering
CREATE INDEX idx_ipos_gmp_current ON ipos(gmp_current) WHERE gmp_current IS NOT NULL;

-- Subscription sorting
CREATE INDEX idx_ipos_subscription_total ON ipos(subscription_total) WHERE subscription_total IS NOT NULL;

-- =============================================================================
-- COMMENTS FOR DOCUMENTATION
-- =============================================================================

COMMENT ON INDEX idx_ipos_status IS 'Filter IPOs by lifecycle status';
COMMENT ON INDEX idx_ipos_type IS 'Filter IPOs by type (MAINBOARD/SME)';
COMMENT ON INDEX idx_ipos_status_type IS 'Combined filter for status and type';
COMMENT ON INDEX idx_ipos_company_name_trgm IS 'Trigram index for fuzzy company name search';
COMMENT ON INDEX idx_ipos_search IS 'Full-text search across company name, description, sector, symbol';
COMMENT ON INDEX idx_ipos_status_open_date IS 'Query upcoming/open IPOs ordered by date';
COMMENT ON INDEX idx_ipos_status_listing_date IS 'Query listed IPOs ordered by listing date';
