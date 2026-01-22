-- Migration: Create ipo_gmp_history table
-- Description: Historical GMP (Grey Market Premium) tracking for trends

CREATE TABLE ipo_gmp_history (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    gmp_value           DECIMAL(10,2) NOT NULL,
    recorded_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes for faster lookups and ordering
CREATE INDEX idx_ipo_gmp_history_ipo_id ON ipo_gmp_history(ipo_id);
CREATE INDEX idx_ipo_gmp_history_recorded_at ON ipo_gmp_history(ipo_id, recorded_at);

-- Add table comment
COMMENT ON TABLE ipo_gmp_history IS 'Historical GMP tracking for trends (20-100+ rows per IPO)';
