-- Migration: Create Row Level Security (RLS) policies
-- Description: Security policies for public read access

-- =============================================================================
-- ENABLE RLS ON ALL TABLES
-- =============================================================================

ALTER TABLE ipos ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_financials ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_subscription_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_gmp_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_price_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_anchor_investors ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_objectives ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_reservation_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_lot_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_peers ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE ipo_basis_of_allotment ENABLE ROW LEVEL SECURITY;

-- =============================================================================
-- PUBLIC READ POLICIES
-- All tables are publicly readable (anonymous users can read)
-- =============================================================================

-- ipos table
CREATE POLICY "Allow public read access on ipos"
    ON ipos FOR SELECT
    TO anon, authenticated
    USING (true);

-- ipo_financials table
CREATE POLICY "Allow public read access on ipo_financials"
    ON ipo_financials FOR SELECT
    TO anon, authenticated
    USING (true);

-- ipo_subscription_history table
CREATE POLICY "Allow public read access on ipo_subscription_history"
    ON ipo_subscription_history FOR SELECT
    TO anon, authenticated
    USING (true);

-- ipo_gmp_history table
CREATE POLICY "Allow public read access on ipo_gmp_history"
    ON ipo_gmp_history FOR SELECT
    TO anon, authenticated
    USING (true);

-- ipo_price_history table
CREATE POLICY "Allow public read access on ipo_price_history"
    ON ipo_price_history FOR SELECT
    TO anon, authenticated
    USING (true);

-- ipo_anchor_investors table
CREATE POLICY "Allow public read access on ipo_anchor_investors"
    ON ipo_anchor_investors FOR SELECT
    TO anon, authenticated
    USING (true);

-- ipo_objectives table
CREATE POLICY "Allow public read access on ipo_objectives"
    ON ipo_objectives FOR SELECT
    TO anon, authenticated
    USING (true);

-- ipo_reservation_categories table
CREATE POLICY "Allow public read access on ipo_reservation_categories"
    ON ipo_reservation_categories FOR SELECT
    TO anon, authenticated
    USING (true);

-- ipo_lot_categories table
CREATE POLICY "Allow public read access on ipo_lot_categories"
    ON ipo_lot_categories FOR SELECT
    TO anon, authenticated
    USING (true);

-- ipo_peers table
CREATE POLICY "Allow public read access on ipo_peers"
    ON ipo_peers FOR SELECT
    TO anon, authenticated
    USING (true);

-- ipo_faqs table
CREATE POLICY "Allow public read access on ipo_faqs"
    ON ipo_faqs FOR SELECT
    TO anon, authenticated
    USING (true);

-- ipo_basis_of_allotment table
CREATE POLICY "Allow public read access on ipo_basis_of_allotment"
    ON ipo_basis_of_allotment FOR SELECT
    TO anon, authenticated
    USING (true);

-- =============================================================================
-- SERVICE ROLE WRITE POLICIES
-- Only service_role can insert/update/delete (for backend scraping)
-- =============================================================================

-- ipos table
CREATE POLICY "Allow service role full access on ipos"
    ON ipos FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ipo_financials table
CREATE POLICY "Allow service role full access on ipo_financials"
    ON ipo_financials FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ipo_subscription_history table
CREATE POLICY "Allow service role full access on ipo_subscription_history"
    ON ipo_subscription_history FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ipo_gmp_history table
CREATE POLICY "Allow service role full access on ipo_gmp_history"
    ON ipo_gmp_history FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ipo_price_history table
CREATE POLICY "Allow service role full access on ipo_price_history"
    ON ipo_price_history FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ipo_anchor_investors table
CREATE POLICY "Allow service role full access on ipo_anchor_investors"
    ON ipo_anchor_investors FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ipo_objectives table
CREATE POLICY "Allow service role full access on ipo_objectives"
    ON ipo_objectives FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ipo_reservation_categories table
CREATE POLICY "Allow service role full access on ipo_reservation_categories"
    ON ipo_reservation_categories FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ipo_lot_categories table
CREATE POLICY "Allow service role full access on ipo_lot_categories"
    ON ipo_lot_categories FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ipo_peers table
CREATE POLICY "Allow service role full access on ipo_peers"
    ON ipo_peers FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ipo_faqs table
CREATE POLICY "Allow service role full access on ipo_faqs"
    ON ipo_faqs FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ipo_basis_of_allotment table
CREATE POLICY "Allow service role full access on ipo_basis_of_allotment"
    ON ipo_basis_of_allotment FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);
