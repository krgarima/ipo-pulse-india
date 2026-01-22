-- Migration: Create ipo_basis_of_allotment table
-- Description: Allotment details per category (only for ALLOTMENT/LISTED stage)

CREATE TABLE ipo_basis_of_allotment (
    id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id                  UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    category                TEXT NOT NULL,
    shares_offered          BIGINT,
    allotment_price         DECIMAL(10,2),
    applications_received   BIGINT,
    shares_applied          BIGINT,
    times_subscribed        DECIMAL(10,2),
    shares_allotted         BIGINT,
    number_of_allottees     BIGINT,
    allotment_ratio         TEXT,

    CONSTRAINT unique_ipo_allotment_category UNIQUE(ipo_id, category)
);

-- Create index for faster lookups
CREATE INDEX idx_ipo_basis_of_allotment_ipo_id ON ipo_basis_of_allotment(ipo_id);

-- Add table comment
COMMENT ON TABLE ipo_basis_of_allotment IS 'Allotment details per category - only populated for ALLOTMENT/LISTED IPOs (4-8 rows per IPO)';
