-- Migration: Create ipo_financials table
-- Description: Year-wise financial data (typically 2-4 years per IPO)

CREATE TABLE ipo_financials (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    period              TEXT NOT NULL,
    period_end_date     DATE,
    is_restated         BOOLEAN DEFAULT true,
    is_consolidated     BOOLEAN DEFAULT false,

    -- Financial metrics (in Crores)
    assets              DECIMAL(15,2),
    revenue             DECIMAL(15,2),
    profit_after_tax    DECIMAL(15,2),
    ebitda              DECIMAL(15,2),
    net_worth           DECIMAL(15,2),
    reserves_surplus    DECIMAL(15,2),
    total_borrowing     DECIMAL(15,2),

    -- KPIs (calculated per period)
    debt_to_equity      DECIMAL(10,2),
    ronw                DECIMAL(10,2),
    ebitda_margin       DECIMAL(10,2),
    price_to_book       DECIMAL(10,2),

    created_at          TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT unique_ipo_period UNIQUE(ipo_id, period)
);

-- Create index for faster lookups by ipo_id
CREATE INDEX idx_ipo_financials_ipo_id ON ipo_financials(ipo_id);

-- Add table comment
COMMENT ON TABLE ipo_financials IS 'Year-wise financial data for each IPO (typically 2-4 years per IPO)';
