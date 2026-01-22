-- Migration: Create ipo_price_history table
-- Description: Post-listing price tracking for LISTED IPOs

CREATE TABLE ipo_price_history (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    price               DECIMAL(10,2) NOT NULL,
    day_high            DECIMAL(10,2),
    day_low             DECIMAL(10,2),
    day_open            DECIMAL(10,2),
    volume              BIGINT,
    recorded_date       DATE NOT NULL,
    recorded_at         TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT unique_ipo_price_date UNIQUE(ipo_id, recorded_date)
);

-- Create indexes for faster lookups and ordering
CREATE INDEX idx_ipo_price_history_ipo_id ON ipo_price_history(ipo_id);
CREATE INDEX idx_ipo_price_history_recorded_date ON ipo_price_history(ipo_id, recorded_date);

-- Add table comment
COMMENT ON TABLE ipo_price_history IS 'Post-listing daily price tracking for LISTED IPOs (ongoing rows)';
