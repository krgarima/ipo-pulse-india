-- Migration: Create ipo_subscription_history table
-- Description: Day-by-day subscription tracking during OPEN stage

CREATE TABLE ipo_subscription_history (
    id                          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ipo_id                      UUID NOT NULL REFERENCES ipos(id) ON DELETE CASCADE,
    day_number                  INTEGER,
    recorded_at                 TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- Subscription by category (in times/x)
    qib_subscription            DECIMAL(10,2),
    nii_subscription            DECIMAL(10,2),
    bnii_subscription           DECIMAL(10,2),
    snii_subscription           DECIMAL(10,2),
    retail_subscription         DECIMAL(10,2),
    employee_subscription       DECIMAL(10,2),
    shareholder_subscription    DECIMAL(10,2),
    market_maker_subscription   DECIMAL(10,2),
    total_subscription          DECIMAL(10,2),
    applications_count          BIGINT,

    -- Shares offered/bid by category
    qib_shares_offered          BIGINT,
    qib_shares_bid              BIGINT,
    nii_shares_offered          BIGINT,
    nii_shares_bid              BIGINT,
    bnii_shares_offered         BIGINT,
    bnii_shares_bid             BIGINT,
    snii_shares_offered         BIGINT,
    snii_shares_bid             BIGINT,
    retail_shares_offered       BIGINT,
    retail_shares_bid           BIGINT,
    employee_shares_offered     BIGINT,
    employee_shares_bid         BIGINT,
    shareholder_shares_offered  BIGINT,
    shareholder_shares_bid      BIGINT,
    market_maker_shares_offered BIGINT,
    market_maker_shares_bid     BIGINT,
    total_shares_offered        BIGINT,
    total_shares_bid            BIGINT
);

-- Create index for faster lookups and ordering
CREATE INDEX idx_ipo_subscription_history_ipo_id ON ipo_subscription_history(ipo_id);
CREATE INDEX idx_ipo_subscription_history_recorded_at ON ipo_subscription_history(ipo_id, recorded_at);

-- Add table comment
COMMENT ON TABLE ipo_subscription_history IS 'Day-by-day subscription tracking during OPEN stage (10-50+ rows per IPO)';
