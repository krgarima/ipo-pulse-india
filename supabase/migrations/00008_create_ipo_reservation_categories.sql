-- Migration: Create ipo_reservation_categories table
-- Description: Reservation breakdown per investor category

CREATE TABLE ipo_reservation_categories (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    category            TEXT NOT NULL,
    shares_offered      BIGINT,
    percentage          DECIMAL(5,2),
    min_investment      DECIMAL(15,2),
    max_allottees       INTEGER,

    -- Future: Investor Category Bidding Limits (add when needed)
    -- bidding_limit_min   DECIMAL(15,2),
    -- bidding_limit_max   DECIMAL(15,2),
    -- cutoff_allowed      BOOLEAN DEFAULT false,

    CONSTRAINT unique_ipo_category UNIQUE(ipo_id, category)
);

-- Create index for faster lookups
CREATE INDEX idx_ipo_reservation_categories_ipo_id ON ipo_reservation_categories(ipo_id);

-- Add table comment
COMMENT ON TABLE ipo_reservation_categories IS 'Reservation breakdown per investor category (4-8 rows per IPO)';
COMMENT ON COLUMN ipo_reservation_categories.category IS 'QIB, NII, bNII, sNII, Retail, Employee, Shareholder, Market Maker, Anchor';
