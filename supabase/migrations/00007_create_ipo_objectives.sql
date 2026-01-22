-- Migration: Create ipo_objectives table
-- Description: Objects of issue / fund utilization breakdown

CREATE TABLE ipo_objectives (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    objective           TEXT NOT NULL,
    amount              DECIMAL(15,2),
    sort_order          INTEGER DEFAULT 0
);

-- Create index for faster lookups
CREATE INDEX idx_ipo_objectives_ipo_id ON ipo_objectives(ipo_id);

-- Add table comment
COMMENT ON TABLE ipo_objectives IS 'Objects of issue / fund utilization (2-5 rows per IPO)';
