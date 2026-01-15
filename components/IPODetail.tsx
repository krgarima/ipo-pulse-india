import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Award,
  BrainCircuit,
  Briefcase,
  Building,
  Calendar,
  CheckCircle,
  ChevronDown,
  DollarSign,
  File,
  FileText,
  HelpCircle,
  Info,
  Layers,
  LineChart as LineChartIcon,
  Lock,
  Mail,
  Phone,
  Share2,
  Tag,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Link, useParams } from "react-router-dom";
import React, { useState } from "react";

import CompanyValuationsCard from "./CompanyValuationsCard";
import IPODocumentsSection from "./IPODocumentsSection";
import { IPOStatus } from "../types";
import LiveSubscriptionCard from "./LiveSubscriptionCard";
import { MOCK_IPOS } from "../constants";
import PlatformBadge from "./PlatformBadge";
import ReservationPieChart from "./ReservationPieChart";
import SubscriptionAnalysisChart from "./SubscriptionAnalysisChart";

const IPODetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<
    "overview" | "issue" | "financials" | "analysis"
  >("overview");
  const ipo = MOCK_IPOS.find((i) => i.id === id);

  if (!ipo)
    return <div className="p-8 text-center text-gray-500">IPO Not Found</div>;

  // Status-based rendering helpers
  const isLiveOrOpen = ipo.status === IPOStatus.OPEN;
  const isListed = ipo.status === IPOStatus.LISTED;
  const isUpcoming = ipo.status === IPOStatus.UPCOMING;
  const isClosed = ipo.status === IPOStatus.CLOSED;

  // Set allotment expanded state based on status
  const [allotmentExpanded, setAllotmentExpanded] = useState(
    isClosed || isListed
  );

  // Prepare data for Financial Bar Chart (Assets vs Revenue vs Profit vs Net Worth vs Reserves vs Borrowing)
  const financialChartData = ipo.financialHistory
    .slice()
    .reverse()
    .map((f) => ({
      period: f.period.split(" ")[2], // Extract Year
      Assets: parseFloat(f.assets),
      Revenue: parseFloat(f.revenue),
      Profit: parseFloat(f.profitAfterTax),
      NetWorth: parseFloat(f.netWorth),
      Reserves: parseFloat(f.reserves),
      Borrowing: parseFloat(f.borrowing),
    }));

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto pb-20">
      {/* 1. Header Area */}
      <div>
        <Link
          to="/ipos"
          className="inline-flex items-center text-sm text-gray-500 hover:text-s45-teal mb-4 transition-colors"
        >
          <ArrowLeft size={16} className="mr-1" /> Back
        </Link>
        <div className="bg-white rounded-2xl border border-s45-border shadow-sm p-4 relative overflow-hidden mb-6">
          <div className="flex flex-col lg:flex-row gap-4 relative z-10">
            {/* Left Section: Logo + Company Info */}
            <div className="flex gap-4 flex-1">
              <div className="h-20 w-20 rounded-2xl bg-s45-dark text-s45-accent flex items-center justify-center font-bold text-2xl border border-s45-accent/20 shadow-lg shrink-0">
                {ipo.symbol.substring(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold font-serif text-s45-dark mb-1.5">
                  {ipo.companyName}
                </h1>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold border bg-s45-offwhite text-s45-dark border-s45-border">
                    {ipo.exchange}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold border ${
                      ipo.status === "Open"
                        ? "bg-accent/10 text-accent border-accent/30"
                        : ipo.status === "Upcoming"
                        ? "bg-link/10 text-link border-link/30"
                        : ipo.status === "Listed"
                        ? "bg-accent/10 text-accent border-accent/30"
                        : "bg-off-white text-gray-600 border-border"
                    }`}
                  >
                    <Activity size={14} className="animate-pulse" />
                    {ipo.status === "Open" ? "Live" : ipo.status}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar size={16} />
                  <span>
                    Offer Date: {ipo.dates.openDate} - {ipo.dates.closeDate}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Section: Min Investment & Actions */}
            <div className="flex flex-col gap-3 items-end">
              <div className="text-right">
                <div className="text-3xl font-bold text-s45-accent mb-1">
                  ₹{(ipo.lotSize * ipo.priceLow).toLocaleString()}{" "}
                  <span className="text-base font-normal text-s45-link">
                    /{ipo.lotSize} Shares
                  </span>
                </div>
                <p className="text-xs text-gray-500">*Min Investment</p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 min-w-[180px]">
                {/* Primary CTA - Status Specific */}
                {isUpcoming && (
                  <button className="w-full py-2 bg-s45-link text-white rounded-xl font-medium shadow-lg shadow-s45-link/20 hover:bg-s45-navy transition-all text-sm">
                    Get Notified
                  </button>
                )}
                {isLiveOrOpen && (
                  <button className="w-full py-2 bg-s45-teal text-white rounded-xl font-medium shadow-lg shadow-s45-teal/20 hover:bg-s45-dark transition-all text-sm">
                    Apply Now
                  </button>
                )}
                <div className="flex gap-2">
                  <button className="flex-1 py-1.5 bg-s45-offwhite border border-s45-border rounded-lg text-s45-dark hover:bg-white text-xs font-medium transition-colors flex items-center justify-center gap-1">
                    <Share2 size={14} /> Share
                  </button>
                  {ipo.documents?.drhp && (
                    <a
                      href={ipo.documents.drhp}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-1.5 bg-s45-offwhite border border-s45-border rounded-lg text-s45-dark hover:bg-white text-xs font-medium transition-colors flex items-center justify-center gap-1"
                    >
                      <File size={14} className="text-s45-link" /> DRHP
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-3 pt-3 border-t border-s45-border">
            <p className="text-gray-600 text-sm leading-relaxed max-w-4xl">
              {ipo.description}
            </p>
          </div>

          {/* Listing Information - For LISTED Status */}
          {isListed && ipo.listingPrice && (
            <div className="mt-3 inline-block">
              <div className="px-4 py-2 bg-accent/10 border border-accent/20 rounded-lg">
                <span className="text-sm font-medium text-accent">
                  📈 Listed on {ipo.dates.listingDate} at ₹{ipo.listingPrice}
                </span>
              </div>
            </div>
          )}

          {/* Key Metrics Row */}
          <div className="mt-3 pt-3 border-t border-s45-border">
            <div className="flex flex-wrap gap-6 text-sm">
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium mb-1">
                  Price Band
                </p>
                <p className="font-bold text-s45-dark text-lg">
                  {ipo.priceBand}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium mb-1">
                  Lot Size
                </p>
                <p className="font-bold text-s45-dark text-lg">
                  {ipo.lotSize}{" "}
                  <span className="text-sm font-normal text-gray-500">
                    Shares
                  </span>
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium mb-1">
                  Total Issue
                </p>
                <p className="font-bold text-s45-dark text-lg">
                  {ipo.issueSize}
                </p>
              </div>
              {isListed && ipo.listingPrice ? (
                <>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-medium mb-1">
                      Issue Price
                    </p>
                    <p className="font-bold text-s45-dark text-lg">
                      ₹{ipo.priceHigh}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-medium mb-1">
                      Listing Price
                    </p>
                    <p className="font-bold text-s45-dark text-lg">
                      ₹{ipo.listingPrice}{" "}
                      <span
                        className={`text-xs font-normal ${
                          ipo.listingPrice > ipo.priceHigh
                            ? "text-s45-accent"
                            : "text-s45-red"
                        }`}
                      >
                        (
                        {(
                          ((ipo.listingPrice - ipo.priceHigh) / ipo.priceHigh) *
                          100
                        ).toFixed(1)}
                        %)
                      </span>
                    </p>
                  </div>
                  {ipo.currentPrice && (
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-medium mb-1">
                        Current Price
                      </p>
                      <p
                        className={`font-bold text-lg ${
                          ipo.priceChange && ipo.priceChange > 0
                            ? "text-s45-accent"
                            : "text-s45-red"
                        }`}
                      >
                        ₹{ipo.currentPrice}{" "}
                        <span className="text-xs font-normal text-gray-500">
                          (
                          {ipo.priceChangePercent
                            ? ipo.priceChangePercent.toFixed(1)
                            : "0.0"}
                          %)
                        </span>
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <div>
                  <p className="text-xs text-gray-500 uppercase font-medium mb-1">
                    GMP
                  </p>
                  <p
                    className={`font-bold text-lg ${
                      ipo.gmp > 0 ? "text-s45-teal" : "text-s45-red"
                    }`}
                  >
                    {ipo.gmp > 0 ? "+" : ""}₹{ipo.gmp}{" "}
                    <span className="text-xs font-normal text-gray-500">
                      ({((ipo.gmp / ipo.priceHigh) * 100).toFixed(1)}%)
                    </span>
                  </p>
                </div>
              )}
              {ipo.employeeDiscount && (
                <div>
                  <p className="text-xs text-gray-500 uppercase font-medium mb-1">
                    Employee Discount
                  </p>
                  <p className="font-bold text-s45-dark text-lg">
                    ₹{ipo.employeeDiscount.toFixed(2)}
                  </p>
                </div>
              )}
              {ipo.issueComposition &&
                (ipo.issueComposition.freshIssue ||
                  ipo.issueComposition.offerForSale) && (
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-medium mb-1">
                      Issue Composition
                    </p>
                    <div className="text-sm">
                      {ipo.issueComposition.freshIssue &&
                        ipo.issueComposition.freshIssue > 0 && (
                          <p className="text-s45-dark">
                            <span className="font-bold">Fresh:</span>{" "}
                            {ipo.issueComposition.freshIssueAmount ||
                              `${(
                                ipo.issueComposition.freshIssue / 10000000
                              ).toFixed(2)} Cr`}
                          </p>
                        )}
                      {ipo.issueComposition.offerForSale &&
                        ipo.issueComposition.offerForSale > 0 && (
                          <p className="text-s45-dark">
                            <span className="font-bold">OFS:</span>{" "}
                            {ipo.issueComposition.ofsAmount ||
                              `${(
                                ipo.issueComposition.offerForSale / 10000000
                              ).toFixed(2)} Cr`}
                          </p>
                        )}
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>

        {/* Reservation Note */}
        {ipo.reservationNote && (
          <div className="mt-6 mb-6 p-4 bg-link/5 text-link text-sm rounded-xl flex gap-3 items-start border border-link/20 shadow-sm">
            <Info size={16} className="shrink-0 mt-0.5 text-link" />
            <p className="leading-relaxed">{ipo.reservationNote}</p>
          </div>
        )}

        {/* Listing Performance Card - For LISTED Status */}
        {isListed && ipo.listingPrice && (
          <div className="mt-6 bg-gradient-to-br from-accent/10 to-teal/10 rounded-2xl border border-accent/20 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-dark text-lg flex items-center gap-2">
                <TrendingUp size={20} className="text-accent" />
                Listing Performance
              </h3>
              <span className="px-3 py-1 rounded-full bg-accent text-white text-xs font-bold">
                LISTED
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 border border-border">
                <p className="text-xs text-gray-500 mb-1">Issue Price</p>
                <p className="font-bold text-dark text-2xl">₹{ipo.priceHigh}</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-border">
                <p className="text-xs text-gray-500 mb-1">Listing Price</p>
                <p className="font-bold text-dark text-2xl">
                  ₹{ipo.listingPrice}
                </p>
                <p
                  className={`text-xs font-semibold mt-1 ${
                    ipo.listingPrice > ipo.priceHigh
                      ? "text-accent"
                      : "text-accent-red"
                  }`}
                >
                  {ipo.listingPrice > ipo.priceHigh ? "+" : ""}
                  {(
                    ((ipo.listingPrice - ipo.priceHigh) / ipo.priceHigh) *
                    100
                  ).toFixed(2)}
                  % Gain
                </p>
              </div>
              {ipo.firstDayHigh && (
                <div className="bg-white rounded-xl p-4 border border-border">
                  <p className="text-xs text-gray-500 mb-1">First Day High</p>
                  <p className="font-bold text-dark text-2xl">
                    ₹{ipo.firstDayHigh}
                  </p>
                </div>
              )}
              {ipo.currentPrice && (
                <div className="bg-white rounded-xl p-4 border border-border">
                  <p className="text-xs text-gray-500 mb-1">Current Price</p>
                  <p className="font-bold text-dark text-2xl">
                    ₹{ipo.currentPrice}
                  </p>
                  <p
                    className={`text-xs font-semibold mt-1 ${
                      ipo.priceChange && ipo.priceChange > 0
                        ? "text-accent"
                        : "text-accent-red"
                    }`}
                  >
                    {ipo.priceChange && ipo.priceChange > 0 ? "+" : ""}
                    {ipo.priceChangePercent
                      ? ipo.priceChangePercent.toFixed(2)
                      : "0.00"}
                    %
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 2. Tabs Navigation - Enhanced */}
        <div
          className={`bg-white rounded-xl border border-s45-border shadow-sm mb-6 ${
            isUpcoming || isListed ? "mt-6" : ""
          }`}
        >
          <div className="flex gap-1 p-1.5 overflow-x-auto no-scrollbar">
            {["overview", "issue", "financials", "analysis"].map((tab) => {
              // Define tab display labels
              const getTabLabel = () => {
                switch (tab) {
                  case "overview":
                    return "Overview";
                  case "issue":
                    return "Issue Details";
                  case "financials":
                    return "Financials & Performance";
                  case "analysis":
                    return "AI Insights";
                  default:
                    return tab.charAt(0).toUpperCase() + tab.slice(1);
                }
              };

              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-6 py-3 text-sm font-semibold whitespace-nowrap rounded-lg transition-all ${
                    activeTab === tab
                      ? "bg-s45-teal text-white shadow-md"
                      : "text-gray-600 hover:bg-s45-offwhite hover:text-black"
                  }`}
                >
                  {getTabLabel()}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Tab Content */}
        <div className="min-h-[500px]">
          {/* TAB: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  {/* Company Background */}
                  {ipo.companyBackground && (
                    <div className="bg-white rounded-2xl border border-s45-border shadow-sm p-6">
                      <h2 className="text-xl font-bold text-black font-serif mb-4 flex items-center gap-2">
                        <Building size={18} className="text-s45-teal" />
                        About {ipo.companyName}
                      </h2>
                      <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
                        <p>
                          Incorporated in{" "}
                          {ipo.companyBackground.incorporationYear},{" "}
                          {ipo.companyName}{" "}
                          {ipo.companyBackground.parentCompany && (
                            <>
                              is involved in the mining of coking coal,
                              non-coking coal, and washed coals. The company is{" "}
                              {ipo.companyBackground.parentCompany}.
                            </>
                          )}
                        </p>

                        {ipo.companyBackground.facilities && (
                          <p>
                            As on March 31, 2025, the company has{" "}
                            {ipo.companyBackground.facilities}.
                          </p>
                        )}

                        {ipo.companyBackground.primaryProducts && (
                          <p>
                            The primary product that the company deals with is{" "}
                            {ipo.companyBackground.primaryProducts}.
                          </p>
                        )}

                        {ipo.companyBackground.reserves &&
                          ipo.companyBackground.marketShare && (
                            <p>
                              The approximate reserve of coking coal that BCCL
                              has, as on April 1, 2024, is{" "}
                              {ipo.companyBackground.reserves}. In Fiscal 2025,
                              BCCL's share in the overall domestic production of
                              coking coal in India is{" "}
                              {ipo.companyBackground.marketShare}.
                            </p>
                          )}

                        {ipo.companyBackground.geographicOperations && (
                          <p>
                            It has operations in{" "}
                            {ipo.companyBackground.geographicOperations}.
                          </p>
                        )}

                        {ipo.companyBackground.businessDomains && (
                          <p>
                            The business domains of the company are{" "}
                            {ipo.companyBackground.businessDomains}.
                          </p>
                        )}

                        {ipo.companyBackground.productionStats && (
                          <p>
                            The coal production of the company grew from{" "}
                            {ipo.companyBackground.productionStats}.
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Subscription Card - For Open, Closed, and Listed IPOs */}
                  {(isLiveOrOpen || isClosed || isListed) &&
                    ipo.subscription.current.length > 0 && (
                      <>
                        <LiveSubscriptionCard
                          subscriptionData={ipo.subscription.current}
                          totalSubscription={ipo.subscription.total}
                          lastUpdated={ipo.subscription.lastUpdated}
                          totalApplications={ipo.subscription.totalApplications}
                          title={
                            isLiveOrOpen
                              ? "Live Subscription Status"
                              : "Final Subscription"
                          }
                          subtitle={
                            isLiveOrOpen
                              ? "Real-time subscription tracking"
                              : "Final subscription numbers"
                          }
                        />
                        {isLiveOrOpen && (
                          <Link
                            to={`/subscription/${ipo.id}`}
                            className="flex items-center justify-center gap-2 py-3 px-6 bg-white border-2 border-s45-border text-gray-700 rounded-xl font-semibold text-sm hover:border-s45-teal hover:text-s45-teal transition-all"
                          >
                            View Full Subscription Details
                            <TrendingUp size={16} />
                          </Link>
                        )}
                      </>
                    )}

                  {/* Subscription Analysis Chart - For Open, Closed, and Listed IPOs with history */}
                  {(isLiveOrOpen || isClosed || isListed) &&
                    ipo.subscription.history &&
                    ipo.subscription.history.length > 0 && (
                      <SubscriptionAnalysisChart
                        subscriptionHistory={ipo.subscription.history}
                      />
                    )}

                  {/* Company Valuations Card - For Live/Open and Listed IPOs */}
                  {(isLiveOrOpen || isListed) && (
                    <CompanyValuationsCard
                      kpis={ipo.kpis}
                      additionalValuations={ipo.additionalValuations}
                      financials={ipo.financials}
                    />
                  )}

                  {/* Status-Specific Notices */}
                  {isUpcoming && (
                    <div className="bg-gradient-to-r from-link/10 to-link/5 border border-link/20 rounded-xl p-4 flex items-start gap-3">
                      <Info
                        size={20}
                        className="text-link flex-shrink-0 mt-0.5"
                      />
                      <p className="text-sm text-link font-medium">
                        Bidding opens on {ipo.dates.openDate}. Get ready to
                        apply!
                      </p>
                    </div>
                  )}
                  {isLiveOrOpen && (
                    <div className="bg-gradient-to-r from-accent/10 to-teal/10 border border-accent/20 rounded-xl p-4 flex items-start gap-3">
                      <Info
                        size={20}
                        className="text-accent flex-shrink-0 mt-0.5"
                      />
                      <p className="text-sm text-accent font-medium">
                        Bids can only be placed till 4 PM on{" "}
                        {ipo.dates.closeDate} (Last Day).
                      </p>
                    </div>
                  )}
                  {isClosed && (
                    <div className="bg-gradient-to-r from-accent-gold/10 to-accent-gold/5 border border-accent-gold/20 rounded-xl p-4 flex items-start gap-3">
                      <Info
                        size={20}
                        className="text-accent-gold flex-shrink-0 mt-0.5"
                      />
                      <p className="text-sm text-accent-gold font-medium">
                        Bidding closed. Allotment expected on{" "}
                        {ipo.dates.allotmentDate}.
                      </p>
                    </div>
                  )}

                  {/* Issue Details Text */}
                  {ipo.issueDetailText && (
                    <div className="bg-white rounded-xl border border-s45-border shadow-sm p-6">
                      <h3 className="font-bold text-s45-dark font-serif mb-4 flex items-center gap-2">
                        <FileText size={18} className="text-s45-teal" /> IPO
                        Details
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed text-justify">
                        {ipo.issueDetailText}
                      </p>
                    </div>
                  )}

                  {/* Strength & Weakness Cards */}
                  {(ipo.strengths.length > 0 || ipo.risks.length > 0) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Strengths Card */}
                      {ipo.strengths.length > 0 && (
                        <div className="bg-white rounded-xl border border-border shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
                          <h3 className="font-bold text-s45-dark font-serif text-lg mb-6 flex items-center gap-2">
                            <CheckCircle size={18} className="text-s45-teal" />
                            Strengths
                          </h3>
                          <ul className="space-y-4">
                            {ipo.strengths.map((strength, idx) => {
                              const parts = strength.split(":");
                              const title = parts[0];
                              const description = parts
                                .slice(1)
                                .join(":")
                                .trim();

                              return (
                                <li
                                  key={idx}
                                  className="text-sm border-b border-border last:border-0 pb-3 last:pb-0"
                                >
                                  <p className="text-dark font-medium mb-1 leading-tight">
                                    {title}
                                  </p>
                                  {description && (
                                    <p className="text-gray-600 font-light leading-relaxed">
                                      {description}
                                    </p>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}

                      {/* Weaknesses Card */}
                      {ipo.risks.length > 0 && (
                        <div className="bg-white rounded-xl border border-border shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
                          <h3 className="font-bold text-s45-dark font-serif text-lg mb-6 flex items-center gap-2">
                            <AlertTriangle
                              size={18}
                              className="text-s45-teal"
                            />
                            Risks
                          </h3>
                          <ul className="space-y-4">
                            {ipo.risks.map((risk, idx) => {
                              const parts = risk.split(":");
                              const title = parts[0];
                              const description = parts
                                .slice(1)
                                .join(":")
                                .trim();

                              return (
                                <li
                                  key={idx}
                                  className="text-sm border-b border-border last:border-0 pb-3 last:pb-0"
                                >
                                  <p className="text-dark font-medium mb-1 leading-tight">
                                    {title}
                                  </p>
                                  {description && (
                                    <p className="text-gray-600 font-light leading-relaxed">
                                      {description}
                                    </p>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                  {/* Timeline */}
                  <div className="bg-white rounded-xl border border-s45-border shadow-sm p-5">
                    <h3 className="font-bold text-s45-dark text-base mb-4 flex items-center gap-2">
                      <Calendar size={16} className="text-s45-teal" /> Timeline
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-s45-offwhite rounded-lg border border-s45-border">
                        <span className="text-xs text-gray-500">Open</span>
                        <span className="font-bold text-s45-dark text-sm">
                          {ipo.dates.openDate}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-s45-offwhite rounded-lg border border-s45-border">
                        <span className="text-xs text-gray-500">Close</span>
                        <span className="font-bold text-s45-dark text-sm">
                          {ipo.dates.closeDate}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-s45-offwhite rounded-lg border border-s45-border">
                        <span className="text-xs text-gray-500">Allotment</span>
                        <span className="font-bold text-s45-dark text-sm">
                          {ipo.dates.allotmentDate}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-s45-offwhite rounded-lg border border-s45-border">
                        <span className="text-xs text-gray-500">Listing</span>
                        <span className="font-bold text-s45-dark text-sm">
                          {ipo.dates.listingDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Investment Recommendation - Compact */}
                  <div className="bg-gradient-to-br from-s45-teal/10 to-s45-accent/10 rounded-xl border border-s45-teal/20 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-black text-sm">
                        Recommendation
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full font-bold text-xs ${
                          ipo.verdict === "Apply"
                            ? "bg-accent text-white"
                            : ipo.verdict === "Avoid"
                            ? "bg-accent-red text-white"
                            : "bg-accent-gold text-white"
                        }`}
                      >
                        {ipo.verdict}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      <div className="text-center p-2 bg-white rounded-lg">
                        <p className="text-[10px] text-gray-500 mb-1">GMP</p>
                        <p className="font-bold text-s45-teal text-sm">
                          ₹{ipo.gmp}
                        </p>
                      </div>
                      <div className="text-center p-2 bg-white rounded-lg">
                        <p className="text-[10px] text-gray-500 mb-1">Gain</p>
                        <p
                          className={`font-bold text-sm ${
                            ipo.gmp > 0 ? "text-accent" : "text-accent-red"
                          }`}
                        >
                          {((ipo.gmp / ipo.priceHigh) * 100).toFixed(1)}%
                        </p>
                      </div>
                      <div className="text-center p-2 bg-white rounded-lg">
                        <p className="text-[10px] text-gray-500 mb-1">P/E</p>
                        <p className="font-bold text-black text-sm">
                          {ipo.financials.peRatioPre}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-700 leading-relaxed">
                      {ipo.verdict === "Apply"
                        ? `Strong fundamentals with ${ipo.strengths.length} key strengths.`
                        : ipo.verdict === "Avoid"
                        ? `Caution advised with ${ipo.risks.length} identified risks.`
                        : `Mixed indicators with balanced strengths and risks.`}
                    </p>
                  </div>

                  {/* Promoters */}
                  {ipo.promoters.names.length > 0 && (
                    <div className="bg-white rounded-xl border border-s45-border shadow-sm p-5">
                      <h3 className="font-bold text-s45-dark text-base mb-3 flex items-center gap-2">
                        <Users size={16} className="text-s45-teal" /> Promoters
                      </h3>
                      <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                        {ipo.promoters.names.join(", ")}
                      </p>
                      <div className="flex gap-3 p-3 bg-s45-offwhite rounded-lg border border-s45-border">
                        <div className="flex-1 text-center border-r border-s45-border">
                          <p className="text-[10px] text-gray-400 uppercase mb-1">
                            Pre Issue
                          </p>
                          <p className="font-bold text-s45-dark text-sm">
                            {ipo.promoters.holdings.preIssue}
                          </p>
                        </div>
                        <div className="flex-1 text-center">
                          <p className="text-[10px] text-gray-400 uppercase mb-1">
                            Post Issue
                          </p>
                          <p className="font-bold text-s45-dark text-sm">
                            {ipo.promoters.holdings.postIssue}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* FAQs - Full Width Below Grid */}
              {ipo.faqs && ipo.faqs.length > 0 && (
                <div className="bg-white rounded-xl border border-s45-border shadow-sm p-6">
                  <h3 className="font-bold text-s45-dark font-serif mb-4 flex items-center gap-2">
                    <HelpCircle size={18} className="text-s45-teal" />{" "}
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-4">
                    {ipo.faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="border border-s45-border rounded-lg p-4 bg-s45-offwhite/50"
                      >
                        <h4 className="font-bold text-sm text-s45-dark mb-2 flex items-start gap-2">
                          <span className="text-s45-teal mt-0.5">Q.</span>{" "}
                          {faq.question}
                        </h4>
                        <p className="text-sm text-gray-600 pl-6">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB: ISSUE DETAILS */}
          {activeTab === "issue" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {/* Issue Details - Clean Grid Design */}
              <div className="bg-white rounded-2xl border border-s45-border shadow-sm overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 border-b border-s45-border bg-gradient-to-r from-s45-offwhite to-white">
                  <h3 className="font-bold text-s45-dark font-serif text-lg flex items-center gap-3">
                    <div className="p-2 bg-s45-teal/10 rounded-lg">
                      <FileText size={18} className="text-s45-teal" />
                    </div>
                    Issue Details
                  </h3>
                </div>

                {/* Content Grid */}
                <div className="p-6">
                  {/* Top Row - Key Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {/* Issue Price */}
                    <div className="text-center p-4 bg-s45-offwhite/50 rounded-xl border border-s45-border/50">
                      <p className="text-[10px] text-gray-500 uppercase font-semibold tracking-wider mb-1">
                        Price Band
                      </p>
                      <p className="font-bold text-s45-dark text-lg">
                        {ipo.priceBand}
                      </p>
                    </div>

                    {/* Face Value */}
                    <div className="text-center p-4 bg-s45-offwhite/50 rounded-xl border border-s45-border/50">
                      <p className="text-[10px] text-gray-500 uppercase font-semibold tracking-wider mb-1">
                        Face Value
                      </p>
                      <p className="font-bold text-s45-dark text-lg">
                        ₹{ipo.faceValue}
                      </p>
                    </div>

                    {/* Issue Size - Highlighted */}
                    <div className="text-center p-4 bg-s45-teal/5 rounded-xl border border-s45-teal/20">
                      <p className="text-[10px] text-s45-teal uppercase font-semibold tracking-wider mb-1">
                        Issue Size
                      </p>
                      <p className="font-bold text-s45-teal text-lg">
                        {ipo.issueSize}
                      </p>
                    </div>

                    {/* Lot Size */}
                    <div className="text-center p-4 bg-s45-offwhite/50 rounded-xl border border-s45-border/50">
                      <p className="text-[10px] text-gray-500 uppercase font-semibold tracking-wider mb-1">
                        Lot Size
                      </p>
                      <p className="font-bold text-s45-dark text-lg">
                        {ipo.lotSize}{" "}
                        <span className="text-sm font-normal text-gray-500">
                          Shares
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-s45-border/50 my-6"></div>

                  {/* Bottom Section - Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Column 1: Issue Structure */}
                    <div className="space-y-3">
                      <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider flex items-center gap-2">
                        <Layers size={12} />
                        Issue Structure
                      </h4>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center py-2 border-b border-s45-border/30">
                          <span className="text-sm text-gray-600">Type</span>
                          <span className="font-semibold text-s45-dark text-sm">
                            {ipo.type}
                          </span>
                        </div>
                        {ipo.saleType && (
                          <div className="flex justify-between items-center py-2 border-b border-s45-border/30">
                            <span className="text-sm text-gray-600">
                              Sale Type
                            </span>
                            <span className="px-2.5 py-1 bg-s45-teal/10 text-s45-teal rounded-md text-xs font-bold">
                              {ipo.saleType}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between items-center py-2">
                          <span className="text-sm text-gray-600">Listing</span>
                          <span className="font-semibold text-s45-dark text-sm">
                            {ipo.exchange}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Column 2: Key Parties */}
                    <div className="space-y-3">
                      <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider flex items-center gap-2">
                        <Users size={12} />
                        Key Parties
                      </h4>
                      <div className="space-y-2">
                        <div className="py-2 border-b border-s45-border/30">
                          <span className="text-xs text-gray-500 block mb-1">
                            Lead Manager
                          </span>
                          <span className="font-semibold text-s45-dark text-sm leading-snug">
                            {ipo.contact?.leadManagers?.[0] || ipo.leadManager}
                          </span>
                        </div>
                        <div className="py-2">
                          <span className="text-xs text-gray-500 block mb-1">
                            Registrar
                          </span>
                          <span className="font-semibold text-s45-dark text-sm leading-snug">
                            {ipo.registrar}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Column 3: Investment Info */}
                    <div className="space-y-3">
                      <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider flex items-center gap-2">
                        <DollarSign size={12} />
                        Min Investment
                      </h4>
                      <div className="bg-gradient-to-br from-s45-teal/10 to-s45-accent/5 rounded-xl p-4 border border-s45-teal/15">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-s45-teal mb-1">
                            ₹{(ipo.lotSize * ipo.priceLow).toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-500">
                            {ipo.lotSize} shares × ₹{ipo.priceLow}
                          </p>
                        </div>
                        <div className="mt-3 pt-3 border-t border-s45-teal/10 text-center">
                          <p className="text-xs text-gray-500">At upper band</p>
                          <p className="font-bold text-s45-dark">
                            ₹{(ipo.lotSize * ipo.priceHigh).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Market Lots */}
              {ipo.marketLots.length > 0 && (
                <div className="bg-white rounded-2xl border border-s45-border shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200">
                  <div className="px-6 py-5 border-b border-s45-border bg-gradient-to-r from-s45-offwhite to-white">
                    <h3 className="font-bold text-s45-dark font-serif text-xl flex items-center gap-2">
                      <div className="p-2 bg-s45-teal/10 rounded-lg">
                        <Layers size={18} className="text-s45-teal" />
                      </div>
                      Market Lot Size
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 ml-11">
                      Investment amounts for different lot sizes
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-s45-offwhite/80 text-xs font-bold text-gray-500 uppercase tracking-wide">
                        <tr>
                          <th className="px-6 py-4">Category</th>
                          <th className="px-6 py-4 text-center">Lots</th>
                          <th className="px-6 py-4 text-center">Shares</th>
                          <th className="px-6 py-4 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-s45-border/70 text-sm text-s45-dark">
                        {ipo.marketLots.map((lot, idx) => (
                          <tr
                            key={idx}
                            className={`hover:bg-s45-offwhite/50 transition-colors ${
                              idx === 0 ? "bg-s45-teal/5" : ""
                            }`}
                          >
                            <td className="px-6 py-4 font-semibold text-s45-dark">
                              {lot.category}
                              {idx === 0 && (
                                <span className="ml-2 text-[10px] px-2 py-0.5 bg-s45-teal/10 text-s45-teal rounded-full font-bold">
                                  Min
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 text-center">
                              {lot.lots}
                            </td>
                            <td className="px-6 py-4 text-center">
                              {lot.shares}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <span className="font-bold text-s45-dark text-base">
                                ₹{lot.amount.toLocaleString()}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Share Reservation - Enhanced with Pie Chart */}
              {ipo.reservation.length > 0 && (
                <ReservationPieChart
                  reservationData={ipo.reservation}
                  showLegend={true}
                />
              )}

              {/* Objectives */}
              {ipo.objectives.length > 0 && (
                <div className="bg-white rounded-2xl border border-s45-border shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
                  <h3 className="font-bold text-s45-dark font-serif text-xl mb-6 flex items-center gap-2">
                    <div className="p-2 bg-s45-teal/10 rounded-lg">
                      <Briefcase size={18} className="text-s45-teal" />
                    </div>
                    Issue Objectives
                  </h3>
                  <div className="space-y-3">
                    {ipo.objectives.map((obj, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center p-4 rounded-xl bg-s45-offwhite/50 border border-s45-border/50 hover:bg-s45-offwhite transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 flex items-center justify-center bg-s45-teal/10 text-s45-teal rounded-full text-xs font-bold">
                            {idx + 1}
                          </span>
                          <span className="text-gray-700 font-medium text-sm">
                            {obj.objective}
                          </span>
                        </div>
                        <span className="font-bold text-s45-dark text-base bg-white px-3 py-1.5 rounded-lg border border-s45-border/50">
                          {obj.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* IPO Expenses Breakdown */}
              {ipo.expenses && ipo.expenses.length > 0 && (
                <div className="bg-white rounded-2xl border border-s45-border shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
                  <h3 className="font-bold text-s45-dark font-serif text-xl mb-6 flex items-center gap-2">
                    <div className="p-2 bg-s45-gold/10 rounded-lg">
                      <DollarSign size={18} className="text-s45-gold" />
                    </div>
                    IPO Expenses Breakdown
                  </h3>
                  <div className="space-y-3">
                    {ipo.expenses.map((expense, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center p-4 rounded-xl bg-s45-offwhite/50 border border-s45-border/50 hover:bg-s45-offwhite transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-2 h-2 bg-s45-gold rounded-full shrink-0"></span>
                          <span className="text-gray-700 font-medium text-sm">
                            {expense.category}
                          </span>
                        </div>
                        <div className="text-right flex items-center gap-2">
                          <span className="font-bold text-s45-dark text-base">
                            {expense.amount || "TBD"}
                          </span>
                          {expense.percentage && (
                            <span className="text-xs text-gray-500 bg-s45-offwhite px-2 py-0.5 rounded-full">
                              {expense.percentage}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* IPO Documents Section */}
              <IPODocumentsSection documents={ipo.documents} />

              {/* Contact Information */}
              {ipo.contact && (
                <div className="space-y-6">
                  <h3 className="font-bold text-s45-dark font-serif text-xl flex items-center gap-2">
                    <div className="p-2 bg-s45-link/10 rounded-lg">
                      <Phone size={18} className="text-s45-link" />
                    </div>
                    Contact Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* IPO Registrar */}
                    <div className="bg-white rounded-2xl border border-s45-border shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
                      <div className="flex items-center gap-3 mb-5">
                        <div className="p-2 bg-s45-teal/10 rounded-lg">
                          <Building size={16} className="text-s45-teal" />
                        </div>
                        <h4 className="font-bold text-s45-dark text-base">
                          IPO Registrar
                        </h4>
                      </div>
                      <p className="text-base font-bold text-s45-link mb-4 pb-3 border-b border-s45-border/50">
                        {ipo.contact.registrar.name}
                      </p>
                      <div className="space-y-3">
                        <a
                          href={`tel:${ipo.contact.registrar.phone}`}
                          className="flex items-center gap-3 text-sm text-gray-700 hover:text-s45-link transition-colors p-2 rounded-lg hover:bg-s45-offwhite"
                        >
                          <Phone size={16} className="text-s45-teal" />
                          {ipo.contact.registrar.phone}
                        </a>
                        <a
                          href={`mailto:${ipo.contact.registrar.email}`}
                          className="flex items-center gap-3 text-sm text-gray-700 hover:text-s45-link transition-colors p-2 rounded-lg hover:bg-s45-offwhite"
                        >
                          <Mail size={16} className="text-s45-teal" />
                          {ipo.contact.registrar.email}
                        </a>
                        {ipo.contact.registrar.website && (
                          <a
                            href={ipo.contact.registrar.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 text-sm text-s45-link font-medium p-2 rounded-lg hover:bg-s45-link/5 transition-colors"
                          >
                            <Building size={16} className="text-s45-link" />
                            Visit Website →
                          </a>
                        )}
                      </div>
                    </div>

                    {/* IPO Lead Manager(s) */}
                    {ipo.contact.leadManagers &&
                      ipo.contact.leadManagers.length > 0 && (
                        <div className="bg-white rounded-2xl border border-s45-border shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
                          <div className="flex items-center gap-3 mb-5">
                            <div className="p-2 bg-s45-accent/10 rounded-lg">
                              <Users size={16} className="text-s45-accent" />
                            </div>
                            <h4 className="font-bold text-s45-dark text-base">
                              IPO Lead Manager(s)
                            </h4>
                          </div>
                          <div className="space-y-2">
                            {ipo.contact.leadManagers.map((manager, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-3 p-3 bg-s45-offwhite/50 rounded-lg border border-s45-border/50"
                              >
                                <span className="w-6 h-6 flex items-center justify-center bg-s45-accent/10 text-s45-accent rounded-full text-xs font-bold shrink-0">
                                  {idx + 1}
                                </span>
                                <span className="text-s45-dark font-medium text-sm">
                                  {manager}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    {/* Contact Details */}
                    <div className="bg-white rounded-2xl border border-s45-border shadow-sm p-6 md:col-span-2 hover:shadow-md transition-shadow duration-200">
                      <div className="flex items-center gap-3 mb-5">
                        <div className="p-2 bg-s45-dark/10 rounded-lg">
                          <Building size={16} className="text-s45-dark" />
                        </div>
                        <h4 className="font-bold text-s45-dark text-base">
                          Company Contact
                        </h4>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <p className="font-bold text-s45-dark text-base mb-2">
                            {ipo.contact.company.name}
                          </p>
                          <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed bg-s45-offwhite/50 p-4 rounded-xl border border-s45-border/50">
                            {ipo.contact.company.address}
                          </p>
                        </div>
                        <div className="space-y-3">
                          <a
                            href={`tel:${ipo.contact.company.phone}`}
                            className="flex items-center gap-3 text-sm text-gray-700 hover:text-s45-link transition-colors p-3 rounded-lg bg-s45-offwhite/50 border border-s45-border/50 hover:bg-white"
                          >
                            <Phone size={16} className="text-s45-teal" />
                            {ipo.contact.company.phone}
                          </a>
                          <a
                            href={`mailto:${ipo.contact.company.email}`}
                            className="flex items-center gap-3 text-sm text-gray-700 hover:text-s45-link transition-colors p-3 rounded-lg bg-s45-offwhite/50 border border-s45-border/50 hover:bg-white"
                          >
                            <Mail size={16} className="text-s45-teal" />
                            {ipo.contact.company.email}
                          </a>
                          {ipo.contact.company.website && (
                            <a
                              href={
                                ipo.contact.company.website.startsWith("http")
                                  ? ipo.contact.company.website
                                  : `https://${ipo.contact.company.website}`
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-3 text-sm text-s45-link font-medium p-3 rounded-lg bg-s45-link/5 border border-s45-link/20 hover:bg-s45-link/10 transition-colors"
                            >
                              <Building size={16} className="text-s45-link" />
                              Visit Company Website →
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* How to Check Allotment - Collapsible (for CLOSED and LISTED status) */}
              {ipo.allotmentChecking &&
                (ipo.status === IPOStatus.CLOSED ||
                  ipo.status === IPOStatus.LISTED) && (
                  <div className="bg-white rounded-2xl border border-s45-border shadow-sm overflow-hidden">
                    <button
                      onClick={() => setAllotmentExpanded(!allotmentExpanded)}
                      className="w-full px-6 py-5 flex items-center justify-between hover:bg-s45-offwhite/50 transition-colors"
                    >
                      <h2 className="font-bold text-s45-dark font-serif text-xl flex items-center gap-2">
                        <div className="p-2 bg-s45-accent/10 rounded-lg">
                          <HelpCircle size={18} className="text-s45-accent" />
                        </div>
                        How to Check IPO Allotment Status
                      </h2>
                      <div
                        className={`p-2 bg-s45-offwhite rounded-full transition-transform duration-200 ${
                          allotmentExpanded ? "rotate-180" : ""
                        }`}
                      >
                        <ChevronDown size={18} className="text-s45-dark" />
                      </div>
                    </button>

                    {allotmentExpanded && (
                      <div className="px-6 pb-6 border-t border-s45-border/50">
                        <p className="text-sm text-gray-600 my-6 leading-relaxed bg-s45-offwhite/50 p-4 rounded-xl border border-s45-border/50">
                          You can check your IPO allotment status online on the
                          website of the IPO registrar and BSE and NSE websites.
                        </p>

                        <div className="space-y-6">
                          {/* BSE Instructions */}
                          <div className="bg-gradient-to-br from-s45-gold/8 via-s45-gold/4 to-transparent rounded-xl p-6 border border-s45-gold/20">
                            <div className="flex items-center gap-3 mb-5">
                              <div className="p-2 bg-s45-gold/10 rounded-lg">
                                <Building size={16} className="text-s45-gold" />
                              </div>
                              <h3 className="font-bold text-s45-dark text-base">
                                Check on BSE
                              </h3>
                            </div>
                            <ol className="space-y-3">
                              {ipo.allotmentChecking.bseSteps.map(
                                (step, idx) => (
                                  <li
                                    key={idx}
                                    className="flex gap-4 p-3 bg-white/60 rounded-lg border border-s45-border/30"
                                  >
                                    <span className="flex-shrink-0 w-7 h-7 bg-s45-gold/15 text-s45-gold rounded-full flex items-center justify-center text-sm font-bold">
                                      {idx + 1}
                                    </span>
                                    <span className="text-sm text-gray-700 leading-relaxed pt-1">
                                      {step}
                                    </span>
                                  </li>
                                )
                              )}
                            </ol>
                          </div>

                          {/* NSE Instructions */}
                          <div className="bg-gradient-to-br from-s45-link/8 via-s45-link/4 to-transparent rounded-xl p-6 border border-s45-link/20">
                            <div className="flex items-center gap-3 mb-5">
                              <div className="p-2 bg-s45-link/10 rounded-lg">
                                <Building size={16} className="text-s45-link" />
                              </div>
                              <h3 className="font-bold text-s45-dark text-base">
                                Check on NSE
                              </h3>
                            </div>
                            <ol className="space-y-3">
                              {ipo.allotmentChecking.nseSteps.map(
                                (step, idx) => (
                                  <li
                                    key={idx}
                                    className="flex gap-4 p-3 bg-white/60 rounded-lg border border-s45-border/30"
                                  >
                                    <span className="flex-shrink-0 w-7 h-7 bg-s45-link/15 text-s45-link rounded-full flex items-center justify-center text-sm font-bold">
                                      {idx + 1}
                                    </span>
                                    <span className="text-sm text-gray-700 leading-relaxed pt-1">
                                      {step}
                                    </span>
                                  </li>
                                )
                              )}
                            </ol>
                          </div>

                          {/* Registrar Instructions */}
                          <div className="bg-gradient-to-br from-s45-teal/8 via-s45-teal/4 to-transparent rounded-xl p-6 border border-s45-teal/20">
                            <div className="flex items-center gap-3 mb-5">
                              <div className="p-2 bg-s45-teal/10 rounded-lg">
                                <Building size={16} className="text-s45-teal" />
                              </div>
                              <h3 className="font-bold text-s45-dark text-base">
                                Check on {ipo.contact.registrar.name}
                              </h3>
                            </div>
                            <ol className="space-y-3">
                              {ipo.allotmentChecking.registrarSteps.map(
                                (step, idx) => (
                                  <li
                                    key={idx}
                                    className="flex gap-4 p-3 bg-white/60 rounded-lg border border-s45-border/30"
                                  >
                                    <span className="flex-shrink-0 w-7 h-7 bg-s45-teal/15 text-s45-teal rounded-full flex items-center justify-center text-sm font-bold">
                                      {idx + 1}
                                    </span>
                                    <span className="text-sm text-gray-700 leading-relaxed pt-1">
                                      {step}
                                    </span>
                                  </li>
                                )
                              )}
                            </ol>
                          </div>
                        </div>

                        {/* Call-to-Action Button */}
                        <div className="mt-8 flex flex-wrap gap-3">
                          <a
                            href={ipo.allotmentChecking.registrarUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-s45-teal text-white rounded-xl font-semibold hover:bg-s45-dark transition-colors shadow-lg shadow-s45-teal/20"
                          >
                            <CheckCircle size={18} />
                            Check Allotment Status
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                )}
            </div>
          )}

          {/* TAB: FINANCIALS */}
          {activeTab === "financials" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {/* Financial Chart */}
              <div className="bg-white rounded-xl border border-s45-border shadow-sm p-6">
                <h3 className="font-bold text-s45-dark font-serif mb-6 flex items-center gap-2">
                  <TrendingUp size={18} className="text-s45-teal" /> Financial
                  Growth (₹ Cr)
                </h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={financialChartData}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#E4EBEA"
                      />
                      <XAxis
                        dataKey="period"
                        tick={{ fontSize: 12, fill: "#64748b" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 12, fill: "#64748b" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "8px",
                          border: "1px solid #E4EBEA",
                        }}
                      />
                      <Legend />
                      <Bar
                        dataKey="Assets"
                        fill="#8884d8"
                        name="Total Assets"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="Revenue"
                        fill="#82ca9d"
                        name="Total Revenue"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="Profit"
                        fill="#00DF9C"
                        name="Profit After Tax"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="NetWorth"
                        fill="#FFD500"
                        name="Net Worth"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="Reserves"
                        fill="#B39DDB"
                        name="Reserves And Surplus"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="Borrowing"
                        fill="#FF9800"
                        name="Total Borrowing"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Financial Table */}
              <div className="bg-white rounded-xl border border-s45-border shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-s45-border flex justify-between items-center">
                  <h3 className="font-bold text-s45-dark font-serif flex items-center gap-2">
                    <DollarSign size={18} className="text-s45-teal" /> Financial
                    Performance (₹ Cr)
                  </h3>
                  <span className="text-xs text-gray-400 italic">
                    *Consolidated Figures
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-s45-offwhite text-xs font-semibold text-gray-500 uppercase">
                      <tr>
                        <th className="px-6 py-3">Period</th>
                        <th className="px-6 py-3 text-right">Revenue</th>
                        <th className="px-6 py-3 text-right">Assets</th>
                        <th className="px-6 py-3 text-right">Net Worth</th>
                        <th className="px-6 py-3 text-right">PAT</th>
                        {ipo.financialHistory.some((f) => f.ebitda) && (
                          <th className="px-6 py-3 text-right">EBITDA</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-s45-border text-sm text-s45-dark">
                      {ipo.financialHistory.map((fin, idx) => (
                        <tr key={idx} className="hover:bg-s45-offwhite/30">
                          <td className="px-6 py-3 font-medium">
                            {fin.period}
                          </td>
                          <td className="px-6 py-3 text-right">
                            {fin.revenue}
                          </td>
                          <td className="px-6 py-3 text-right">{fin.assets}</td>
                          <td className="px-6 py-3 text-right">
                            {fin.netWorth}
                          </td>
                          <td className="px-6 py-3 font-bold text-s45-teal text-right">
                            {fin.profitAfterTax}
                          </td>
                          {ipo.financialHistory.some((f) => f.ebitda) && (
                            <td className="px-6 py-3 text-right">
                              {fin.ebitda || "-"}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* KPIs & Valuation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl border border-s45-border shadow-sm p-6">
                  <h3 className="font-bold text-s45-dark font-serif mb-4 flex items-center gap-2">
                    <Award size={18} className="text-s45-teal" /> Key
                    Performance Indicators
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {ipo.kpis.map((kpi, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-s45-offwhite rounded-lg border border-s45-border flex flex-col justify-between"
                      >
                        <p className="text-xs text-gray-500 mb-1">
                          {kpi.metric}
                        </p>
                        <div className="flex items-end gap-2">
                          <span className="font-bold text-s45-dark text-lg">
                            {kpi.preIPO}
                          </span>
                          {kpi.postIPO && (
                            <span className="text-xs text-gray-400 mb-1">
                              vs {kpi.postIPO} (Post)
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {ipo.anchor && (
                  <div className="bg-white rounded-xl border border-s45-border shadow-sm p-6">
                    <h3 className="font-bold text-s45-dark font-serif mb-4 flex items-center gap-2">
                      <Lock size={18} className="text-s45-teal" /> Anchor Book
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-s45-offwhite rounded-lg">
                        <span className="text-sm text-gray-600">
                          Total Anchor Amount
                        </span>
                        <span className="font-bold text-s45-dark">
                          {ipo.anchor.amount}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-s45-offwhite rounded-lg">
                        <span className="text-sm text-gray-600">
                          Shares Allocated
                        </span>
                        <span className="font-bold text-s45-dark">
                          {ipo.anchor.sharesOffered.toLocaleString()}
                        </span>
                      </div>
                      <div className="mt-4">
                        <p className="text-xs text-gray-400 uppercase mb-2">
                          Lock-in Period
                        </p>
                        <div className="flex gap-4 text-xs">
                          <div className="flex-1 bg-white border border-s45-border p-2 rounded">
                            <span className="block font-bold text-s45-dark">
                              {ipo.anchor.lockIn50}
                            </span>
                            <span className="text-gray-500">50% Shares</span>
                          </div>
                          <div className="flex-1 bg-white border border-s45-border p-2 rounded">
                            <span className="block font-bold text-s45-dark">
                              {ipo.anchor.lockInRemaining}
                            </span>
                            <span className="text-gray-500">Remaining</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Performance Section Separator */}
              <div className="border-t-2 border-s45-border pt-8">
                <h2 className="text-2xl font-bold text-s45-dark font-serif mb-6 flex items-center gap-2">
                  <TrendingUp size={22} className="text-s45-teal" /> Market
                  Performance
                </h2>

                {/* GMP & Subscription Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {/* GMP Trend Analysis */}
                  <div className="bg-white rounded-xl border border-s45-border shadow-sm p-6">
                    <div className="flex justify-between items-start mb-6">
                      <h3 className="font-bold text-s45-dark font-serif flex items-center gap-2">
                        <TrendingUp size={18} className="text-s45-teal" /> GMP
                        Trend Analysis
                      </h3>
                      <Link
                        to={`/gmp/${ipo.id}`}
                        className="text-xs text-s45-link hover:underline"
                      >
                        View Detailed Page
                      </Link>
                    </div>

                    <div className="h-64 mb-6">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={ipo.gmpTrend}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#E4EBEA"
                          />
                          <XAxis
                            dataKey="date"
                            tick={{ fontSize: 12, fill: "#64748b" }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tick={{ fontSize: 12, fill: "#64748b" }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip
                            contentStyle={{
                              borderRadius: "8px",
                              border: "1px solid #E4EBEA",
                            }}
                          />
                          <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#00DF9C"
                            strokeWidth={3}
                            dot={{ r: 4, fill: "#055D56" }}
                            activeDot={{ r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="flex justify-around text-center pt-4 border-t border-s45-border">
                      <div>
                        <p className="text-xs text-gray-400 uppercase">
                          Current GMP
                        </p>
                        <p
                          className={`text-xl font-bold ${
                            ipo.gmp > 0 ? "text-emerald-600" : "text-red-600"
                          }`}
                        >
                          ₹{ipo.gmp}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 uppercase">
                          Est. Listing
                        </p>
                        <p className="text-xl font-bold text-s45-dark">
                          ₹{ipo.priceHigh + ipo.gmp}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 uppercase">
                          Listing Gain
                        </p>
                        <p className="text-xl font-bold text-emerald-600">
                          {((ipo.gmp / ipo.priceHigh) * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Subscription Status */}
                  <div className="bg-white rounded-xl border border-s45-border shadow-sm p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-bold text-s45-dark font-serif flex items-center gap-2">
                        <Users size={18} className="text-s45-teal" />{" "}
                        Subscription Status
                      </h3>
                      {ipo.subscription.lastUpdated && (
                        <p className="text-xs text-gray-400 italic">
                          Last updated: {ipo.subscription.lastUpdated}
                        </p>
                      )}
                    </div>
                    {ipo.subscription.current.length > 0 ? (
                      <>
                        {/* Total Applications Count */}
                        {ipo.subscription.totalApplications && (
                          <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <p className="text-sm text-gray-600">
                              Total Applications Received
                            </p>
                            <p className="text-2xl font-bold text-s45-dark">
                              {ipo.subscription.totalApplications.toLocaleString()}
                            </p>
                          </div>
                        )}

                        {/* Subscription by Applications */}
                        {ipo.subscription.subscriptionByApplications && (
                          <div className="mb-4 p-3 bg-s45-offwhite rounded-lg">
                            <p className="text-xs text-gray-500 mb-2 font-semibold">
                              Subscription by Applications
                            </p>
                            <div className="grid grid-cols-3 gap-2 text-sm">
                              <div>
                                <p className="text-gray-500 text-xs">Retail</p>
                                <p className="font-bold text-s45-dark">
                                  {
                                    ipo.subscription.subscriptionByApplications
                                      .retail
                                  }
                                </p>
                              </div>
                              <div>
                                <p className="text-gray-500 text-xs">BHNI</p>
                                <p className="font-bold text-s45-dark">
                                  {
                                    ipo.subscription.subscriptionByApplications
                                      .bhni
                                  }
                                </p>
                              </div>
                              <div>
                                <p className="text-gray-500 text-xs">SHNI</p>
                                <p className="font-bold text-s45-dark">
                                  {
                                    ipo.subscription.subscriptionByApplications
                                      .shni
                                  }
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="h-56">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                              data={ipo.subscription.current.map((s) => ({
                                name: s.category,
                                value: s.subscription,
                              }))}
                              layout="vertical"
                              margin={{ left: 0 }}
                            >
                              <CartesianGrid
                                strokeDasharray="3 3"
                                horizontal={true}
                                vertical={false}
                                stroke="#E4EBEA"
                              />
                              <XAxis type="number" hide />
                              <YAxis
                                dataKey="name"
                                type="category"
                                width={100}
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                  fill: "#64748b",
                                  fontSize: 12,
                                  fontWeight: 500,
                                }}
                              />
                              <Tooltip
                                cursor={{ fill: "transparent" }}
                                contentStyle={{
                                  borderRadius: "8px",
                                  border: "1px solid #E4EBEA",
                                }}
                              />
                              <Bar
                                dataKey="value"
                                fill="#055D56"
                                radius={[0, 4, 4, 0]}
                                barSize={20}
                              />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                        <div className="space-y-3 pt-4">
                          {ipo.subscription.current.map((s, idx) => (
                            <div
                              key={idx}
                              className="flex justify-between text-sm"
                            >
                              <span className="text-gray-500">
                                {s.category}
                              </span>
                              <span className="font-bold text-s45-dark">
                                {s.subscription}x
                              </span>
                            </div>
                          ))}
                          <div className="flex justify-between text-sm pt-2 font-bold border-t border-s45-border">
                            <span>Total</span>
                            <span className="text-s45-teal">
                              {ipo.subscription.total}x
                            </span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="h-full flex items-center justify-center text-gray-400">
                        Subscription data not available
                      </div>
                    )}
                  </div>
                </div>

                {/* Market Analysis (For Listed IPOs) */}
                {ipo.status === "Listed" && ipo.listingTrend && (
                  <div className="bg-white rounded-xl border border-s45-border shadow-sm p-6">
                    <h3 className="font-bold text-s45-dark font-serif mb-2 flex items-center gap-2">
                      <LineChartIcon size={18} className="text-s45-teal" />{" "}
                      Market Analysis: Listing Day
                    </h3>
                    <p className="text-sm text-gray-500 mb-6">
                      Actual Share Price vs Pre-Listing Projections
                    </p>
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={ipo.listingTrend}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#E4EBEA"
                          />
                          <XAxis
                            dataKey="date"
                            tick={{ fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            domain={["auto", "auto"]}
                            tick={{ fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip
                            contentStyle={{
                              borderRadius: "8px",
                              border: "1px solid #E4EBEA",
                            }}
                          />
                          <Line
                            type="monotone"
                            dataKey="value"
                            name="Actual Price"
                            stroke="#055D56"
                            strokeWidth={3}
                          />
                          <Line
                            type="monotone"
                            dataKey="projected"
                            name="Projected Price"
                            stroke="#94a3b8"
                            strokeDasharray="5 5"
                            strokeWidth={2}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: ANALYSIS */}
          {activeTab === "analysis" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="bg-gradient-to-br from-s45-dark to-s45-navy rounded-2xl p-8 text-white border border-s45-accent/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <BrainCircuit size={150} />
                </div>
                <div className="flex items-start gap-6 relative z-10">
                  <div className="p-4 bg-s45-teal/20 rounded-2xl border border-s45-accent/20">
                    <BrainCircuit className="text-s45-accent" size={32} />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold font-serif mb-2">
                      S45.AI Analyst Verdict
                    </h2>
                    <p className="text-s45-accent/80 text-xs uppercase tracking-widest font-medium mb-8">
                      Powered by Gemini 3.0
                    </p>

                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <div className="mb-6">
                          <span className="text-gray-400 text-sm block mb-1">
                            Recommendation
                          </span>
                          <span
                            className={`text-4xl font-bold ${
                              ipo.verdict === "Apply"
                                ? "text-s45-accent"
                                : ipo.verdict === "Avoid"
                                ? "text-s45-red"
                                : "text-s45-gold"
                            }`}
                          >
                            {ipo.verdict}
                          </span>
                        </div>
                        <p className="text-base text-gray-300 leading-relaxed border-l-2 border-s45-accent/30 pl-4">
                          The company shows strong fundamentals with a P/E of{" "}
                          {ipo.kpis?.[0]?.preIPO || "N/A"}, which is attractive
                          compared to industry peers. High subscription in QIB
                          category (
                          {ipo.subscription.current.find(
                            (c) => c.category === "QIB"
                          )?.subscription || 0}
                          x) indicates institutional confidence. However,
                          investors should be wary of the high dependency on top
                          clients.
                        </p>
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wide border-b border-white/10 pb-2">
                          Strengths & Risks
                        </h4>
                        {ipo.strengths.map((s, i) => (
                          <div
                            key={i}
                            className="flex gap-3 text-sm text-gray-300"
                          >
                            <CheckCircle
                              size={18}
                              className="text-s45-accent shrink-0 mt-0.5"
                            />
                            <span>{s}</span>
                          </div>
                        ))}
                        {ipo.risks.map((r, i) => (
                          <div
                            key={i}
                            className="flex gap-3 text-sm text-gray-300"
                          >
                            <AlertTriangle
                              size={18}
                              className="text-s45-red shrink-0 mt-0.5"
                            />
                            <span>{r}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Peer Comparison */}
              {ipo.peers && ipo.peers.length > 0 && (
                <div className="bg-white rounded-xl border border-s45-border shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-s45-border">
                    <h3 className="font-bold text-s45-dark font-serif flex items-center gap-2">
                      <Layers size={18} className="text-s45-teal" /> Peer
                      Comparison
                    </h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-s45-offwhite text-xs font-semibold text-gray-500 uppercase">
                        <tr>
                          <th className="px-6 py-3">Company</th>
                          <th className="px-6 py-3">P/E Ratio</th>
                          <th className="px-6 py-3">P/B Ratio</th>
                          <th className="px-6 py-3">RoNW</th>
                          <th className="px-6 py-3">Revenue</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-s45-border text-sm text-s45-dark">
                        {ipo.peers.map((peer, idx) => (
                          <tr
                            key={idx}
                            className={
                              idx === 0
                                ? "bg-emerald-50/50"
                                : "hover:bg-s45-offwhite/30"
                            }
                          >
                            <td className="px-6 py-3 font-medium">
                              {peer.name}{" "}
                              {idx === 0 && (
                                <span className="text-[10px] text-s45-teal ml-1">
                                  (This IPO)
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-3">{peer.peRatio}</td>
                            <td className="px-6 py-3">{peer.pbRatio || "-"}</td>
                            <td className="px-6 py-3">{peer.roe || "-"}</td>
                            <td className="px-6 py-3">{peer.revenue || "-"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IPODetail;
