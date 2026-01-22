-- Migration: Create ipo_faqs table
-- Description: FAQ entries for each IPO

CREATE TABLE ipo_faqs (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    question            TEXT NOT NULL,
    answer              TEXT NOT NULL,
    sort_order          INTEGER DEFAULT 0
);

-- Create index for faster lookups
CREATE INDEX idx_ipo_faqs_ipo_id ON ipo_faqs(ipo_id);

-- Add table comment
COMMENT ON TABLE ipo_faqs IS 'FAQ entries for each IPO (5-15 rows per IPO)';
