-- Migration: Create ipo_peers table
-- Description: Peer comparison companies for each IPO

CREATE TABLE ipo_peers (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    company_name        TEXT NOT NULL,
    pe_ratio            DECIMAL(10,2),
    pb_ratio            DECIMAL(10,2),
    roe                 DECIMAL(10,2),
    revenue             DECIMAL(15,2),
    market_cap          DECIMAL(15,2)
);

-- Create index for faster lookups
CREATE INDEX idx_ipo_peers_ipo_id ON ipo_peers(ipo_id);

-- Add table comment
COMMENT ON TABLE ipo_peers IS 'Peer comparison companies for valuation analysis (3-10 rows per IPO)';
