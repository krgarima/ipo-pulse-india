-- Migration: Create ipo_lot_categories table
-- Description: Market lot details for different investor types

CREATE TABLE ipo_lot_categories (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    category            TEXT NOT NULL,
    lots                INTEGER,
    shares              INTEGER,
    amount              DECIMAL(15,2)
);

-- Create index for faster lookups
CREATE INDEX idx_ipo_lot_categories_ipo_id ON ipo_lot_categories(ipo_id);

-- Add table comment
COMMENT ON TABLE ipo_lot_categories IS 'Market lot details for different investor types (4-6 rows per IPO)';
COMMENT ON COLUMN ipo_lot_categories.category IS 'Retail Min, Retail Max, sHNI Min, bHNI Min, etc.';
