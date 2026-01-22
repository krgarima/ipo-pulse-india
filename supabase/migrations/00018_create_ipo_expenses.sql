-- Migration: Create ipo_expenses table
-- Description: IPO issue expenses breakdown (0-10 rows per IPO)

CREATE TABLE ipo_expenses (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id              UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    expense_type        TEXT NOT NULL,
    description         TEXT,
    amount              DECIMAL(15,2),
    sort_order          INTEGER DEFAULT 0,
    created_at          TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster lookups
CREATE INDEX idx_ipo_expenses_ipo_id ON ipo_expenses(ipo_id);

-- Add table comment
COMMENT ON TABLE ipo_expenses IS 'IPO issue expenses breakdown (0-10 rows per IPO)';
COMMENT ON COLUMN ipo_expenses.expense_type IS 'e.g., BRLM_FEES, SCSB_COMMISSION, REGISTRAR_FEES, PRINTING, ADVERTISING, REGULATORY_FEES, LEGAL_FEES';
