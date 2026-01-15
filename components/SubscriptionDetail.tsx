import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Users, Calendar, DollarSign, Clock } from 'lucide-react';
import { MOCK_IPOS } from '../constants';
import { IPOSubscriptionCategory } from '../types';

const SubscriptionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const ipo = MOCK_IPOS.find((i) => i.id === id);

  if (!ipo) {
    return <div className="p-8 text-center text-gray-500">IPO Not Found</div>;
  }

  // Helper function to format numbers in Indian style (12,34,567)
  const formatIndianNumber = (num: number): string => {
    return num.toLocaleString('en-IN');
  };

  // Helper function to convert shares to Lakhs
  const toLakhs = (num: number): string => {
    return (num / 100000).toFixed(2) + 'L';
  };

  // Helper function to convert to Crores
  const toCrores = (num: number): string => {
    return (num / 10000000).toFixed(2);
  };

  // Calculate minimum investment
  const minInvestment = ipo.lotSize * ipo.priceLow;

  // Calculate demand in crores for each category
  const calculateDemandInCrores = (category: IPOSubscriptionCategory, totalIssueSize: string) => {
    // Extract numeric value from issue size (e.g., "₹29.16 Cr" -> 29.16)
    const issueSizeMatch = totalIssueSize.match(/[\d.]+/);
    const totalIssueCr = issueSizeMatch ? parseFloat(issueSizeMatch[0]) : 0;

    // Calculate offered amount for this category
    const totalShares = ipo.subscription.current.reduce(
      (sum, cat) => sum + (cat.sharesOffered || 0),
      0
    );
    const categoryOffered =
      totalShares > 0 ? (totalIssueCr * (category.sharesOffered || 0)) / totalShares : 0;

    // Calculate demand
    const demand = categoryOffered * category.subscription;

    return {
      offered: categoryOffered.toFixed(2),
      demand: demand.toFixed(2),
    };
  };

  return (
    <div className="min-h-screen bg-s45-offwhite py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to={`/ipo/${ipo.id}`}
          className="inline-flex items-center gap-2 text-s45-link hover:text-s45-teal font-medium mb-6 transition-colors"
        >
          <ArrowLeft size={18} />
          Back to IPO Details
        </Link>

        {/* IPO Header */}
        <div className="bg-white rounded-2xl border border-s45-border shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold font-serif text-s45-dark mb-2">
                {ipo.companyName}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-s45-teal/10 text-s45-teal rounded-lg font-semibold">
                  {ipo.exchange}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar size={14} />
                  {ipo.dates.openDate} - {ipo.dates.closeDate}
                </span>
                <span className="inline-flex items-center gap-1">
                  <DollarSign size={14} />
                  Min Investment: ₹{formatIndianNumber(minInvestment)}
                </span>
              </div>
            </div>
            {ipo.subscription.lastUpdated && (
              <div className="text-sm text-gray-500 flex items-center gap-1.5">
                <Clock size={14} />
                Last updated: {ipo.subscription.lastUpdated}
              </div>
            )}
          </div>
        </div>

        {/* Subscription Details (Share Count) */}
        <div className="bg-white rounded-2xl border border-s45-border shadow-sm p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-[#E6F9F5] flex items-center justify-center">
              <TrendingUp className="text-s45-teal" size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif text-s45-dark">
                Subscription Details (Shares)
              </h2>
              <p className="text-xs text-gray-500">Share-wise subscription breakdown</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-s45-offwhite text-xs font-semibold text-gray-500 uppercase">
                <tr>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3 text-right">Shares Offered</th>
                  <th className="px-4 py-3 text-right">Applications</th>
                  <th className="px-4 py-3 text-right">Subscription (Times)</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {ipo.subscription.current.map((category, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3 font-semibold text-s45-dark">{category.category}</td>
                    <td className="px-4 py-3 text-right text-gray-600">
                      {category.sharesOffered ? toLakhs(category.sharesOffered) : '--'}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-600">
                      {category.applicationsCount
                        ? formatIndianNumber(category.applicationsCount)
                        : '--'}
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-bold ${
                        category.subscription >= 100
                          ? 'text-s45-accent'
                          : category.subscription >= 10
                          ? 'text-s45-link'
                          : category.subscription >= 1
                          ? 'text-s45-gold'
                          : 'text-gray-600'
                      }`}
                    >
                      {category.subscription.toFixed(2)}x
                    </td>
                  </tr>
                ))}
                <tr className="bg-s45-teal/5 font-bold">
                  <td className="px-4 py-3 text-s45-dark">Total</td>
                  <td className="px-4 py-3 text-right text-gray-600">
                    {toLakhs(
                      ipo.subscription.current.reduce(
                        (sum, cat) => sum + (cat.sharesOffered || 0),
                        0
                      )
                    )}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-600">
                    {ipo.subscription.totalApplications
                      ? formatIndianNumber(ipo.subscription.totalApplications)
                      : '--'}
                  </td>
                  <td className="px-4 py-3 text-right text-s45-accent text-lg">
                    {ipo.subscription.total.toFixed(2)}x
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Application Wise Breakup */}
        <div className="bg-white rounded-2xl border border-s45-border shadow-sm p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-[#E6F4FF] flex items-center justify-center">
              <Users className="text-s45-link" size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif text-s45-dark">
                Application Wise Breakup
              </h2>
              <p className="text-xs text-gray-500">Number of applications received</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-s45-offwhite text-xs font-semibold text-gray-500 uppercase">
                <tr>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3 text-right">Applications</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {ipo.subscription.current
                  .filter((cat) => cat.applicationsCount)
                  .map((category, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3 font-semibold text-s45-dark">
                        {category.category}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-600 font-medium">
                        {formatIndianNumber(category.applicationsCount!)}
                      </td>
                    </tr>
                  ))}
                {ipo.subscription.current.filter((cat) => cat.applicationsCount).length === 0 && (
                  <tr>
                    <td colSpan={2} className="px-4 py-8 text-center text-gray-400">
                      Application data not yet available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Subscription Details (In Crores) */}
        <div className="bg-white rounded-2xl border border-s45-border shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-[#FFFAEB] flex items-center justify-center">
              <DollarSign className="text-s45-gold" size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif text-s45-dark">
                Subscription Details (₹ Crores)
              </h2>
              <p className="text-xs text-gray-500">Financial breakdown of subscription</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-s45-offwhite text-xs font-semibold text-gray-500 uppercase">
                <tr>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3 text-right">Offered (₹ Cr)</th>
                  <th className="px-4 py-3 text-right">Demand (₹ Cr)</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {ipo.subscription.current.map((category, index) => {
                  const { offered, demand } = calculateDemandInCrores(category, ipo.issueSize);
                  return (
                    <tr
                      key={index}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3 font-semibold text-s45-dark">
                        {category.category}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-600">₹{offered}</td>
                      <td className="px-4 py-3 text-right font-bold text-s45-accent">
                        ₹{demand}
                      </td>
                    </tr>
                  );
                })}
                <tr className="bg-s45-teal/5 font-bold">
                  <td className="px-4 py-3 text-s45-dark">Total</td>
                  <td className="px-4 py-3 text-right text-gray-600">
                    ₹{ipo.issueSize.match(/[\d.]+/)?.[0]}
                  </td>
                  <td className="px-4 py-3 text-right text-s45-accent text-lg">
                    ₹
                    {ipo.subscription.current
                      .reduce((sum, category) => {
                        const { demand } = calculateDemandInCrores(category, ipo.issueSize);
                        return sum + parseFloat(demand);
                      }, 0)
                      .toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 p-4 bg-[#E6F9F5] border border-s45-teal/20 rounded-xl">
          <p className="text-sm text-s45-teal">
            <span className="font-semibold">Note:</span> Subscription data is updated periodically
            during market hours. Final subscription numbers will be available after IPO closure. All
            figures are approximate and subject to change based on final allotment.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionDetail;
