-- Migration: Create ipo_anchor_investors table
-- Description: Individual anchor investor details for each IPO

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

-- Create index for faster lookups
CREATE INDEX idx_ipo_anchor_investors_ipo_id ON ipo_anchor_investors(ipo_id);

-- Add table comment
COMMENT ON TABLE ipo_anchor_investors IS 'Individual anchor investor details (0-50 rows per IPO)';
