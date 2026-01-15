import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDownRight, ChevronRight, LayoutGrid, List as ListIcon, Calendar, Clock, TrendingUp, Info } from 'lucide-react';
import { MOCK_IPOS } from '../constants';
import { IPOStatus, IPOType, IPOData } from '../types';

const statusColor = (status: IPOStatus) => {
  switch (status) {
    case IPOStatus.OPEN: return 'bg-red-50 text-red-600 border-red-200';
    case IPOStatus.CLOSED: return 'bg-amber-50 text-amber-700 border-amber-200';
    case IPOStatus.UPCOMING: return 'bg-s45-teal/10 text-s45-teal border-s45-teal/20';
    case IPOStatus.LISTED: return 'bg-s45-accent/10 text-s45-teal border-s45-accent/20';
    default: return 'bg-gray-100 text-gray-700';
  }
};

// Utility Functions
const calculatePremiumPercent = (gmp: number, priceHigh: number): number => {
  return (gmp / priceHigh) * 100;
};

const calculateListingPremium = (listingPrice: number, offerPrice: number): { amount: number; percentage: number } => {
  const amount = listingPrice - offerPrice;
  const percentage = (amount / offerPrice) * 100;
  return { amount, percentage };
};

const getActionButtons = (status: IPOStatus): { primary: string; secondary?: string } => {
  switch (status) {
    case IPOStatus.OPEN:
      return { primary: 'Apply', secondary: 'View' };
    case IPOStatus.CLOSED:
      return { primary: 'Check Allotment', secondary: 'View' };
    case IPOStatus.UPCOMING:
      return { primary: 'View' };
    case IPOStatus.LISTED:
      return { primary: 'Check Allotment', secondary: 'View' };
    default:
      return { primary: 'View' };
  }
};

const getInfoNote = (ipo: IPOData): string | null => {
  switch (ipo.status) {
    case IPOStatus.CLOSED:
      return 'Bid history for current IPOs can be checked from Orders/Bids Page (Side Menu > Orders)';
    case IPOStatus.LISTED:
      if (ipo.listingPrice) {
        const premium = calculateListingPremium(ipo.listingPrice, ipo.priceHigh);
        return `Listing Price: ₹${ipo.listingPrice} at a Premium of ${premium.percentage.toFixed(2)}%`;
      }
      return null;
    default:
      return null;
  }
};

// Reusable Components
interface ActionButtonProps {
  label: string;
  variant: 'primary' | 'secondary';
  onClick?: () => void;
  className?: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({ label, variant, onClick, className = '' }) => {
  const baseClasses = "px-4 py-2 rounded-lg font-medium text-sm transition-all";
  const variantClasses = variant === 'primary'
    ? "bg-s45-teal text-white hover:bg-s45-teal/90 shadow-md shadow-s45-teal/20"
    : "border border-s45-teal/30 text-s45-teal hover:bg-s45-teal/5";

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick?.();
      }}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {label}
    </button>
  );
};

interface StatusBadgeProps {
  status: IPOStatus;
  isLive?: boolean;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, isLive = false }) => {
  const getBadgeConfig = () => {
    switch (status) {
      case IPOStatus.OPEN:
        return {
          text: 'Live',
          className: 'bg-red-50 text-red-600 border-red-200'
        };
      case IPOStatus.CLOSED:
        return {
          text: 'Allotment Awaited',
          className: 'bg-amber-50 text-amber-700 border-amber-200'
        };
      case IPOStatus.UPCOMING:
        return {
          text: 'Upcoming',
          className: 'bg-s45-teal/10 text-s45-teal border-s45-teal/20'
        };
      case IPOStatus.LISTED:
        return {
          text: 'Listed',
          className: 'bg-s45-accent/10 text-s45-teal border-s45-accent/20'
        };
      default:
        return {
          text: status,
          className: 'bg-gray-100 text-gray-700 border-gray-200'
        };
    }
  };

  const config = getBadgeConfig();
  return (
    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${config.className} inline-flex items-center gap-1 whitespace-nowrap`}>
      {isLive && status === IPOStatus.OPEN && (
        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
      )}
      {config.text}
    </span>
  );
};

interface SubscriptionDisplayProps {
  total?: number;
  totalApplications?: number;
  showProgress?: boolean;
}

const SubscriptionDisplay: React.FC<SubscriptionDisplayProps> = ({
  total,
  totalApplications,
  showProgress = true
}) => {
  if (!total && !totalApplications) {
    return <span className="text-xs text-gray-400">Not Available</span>;
  }

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-gray-600 font-medium">No of Apps:</span>
        <span className="font-bold text-s45-dark">
          {totalApplications?.toLocaleString() || 'N/A'}
          {total !== undefined && <span className="ml-1">| {total.toFixed(2)}x times</span>}
        </span>
      </div>
      {showProgress && total && (
        <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden mt-1">
          <div
            className="bg-gradient-to-r from-s45-teal to-s45-accent h-1.5 rounded-full transition-all"
            style={{ width: `${Math.min(total * 2, 100)}%` }}
          />
        </div>
      )}
    </div>
  );
};

interface InfoNoteProps {
  text: string;
}

const InfoNote: React.FC<InfoNoteProps> = ({ text }) => {
  return (
    <div className="mt-4 pt-4 border-t border-s45-border">
      <div className="flex items-start gap-2 text-xs text-gray-600 bg-amber-50 p-3 rounded-lg">
        <Info size={14} className="mt-0.5 flex-shrink-0 text-amber-600" />
        <p className="leading-relaxed">{text}</p>
      </div>
    </div>
  );
};

interface IPOCardProps {
  ipo: IPOData;
  activeTab: 'live' | 'upcoming' | 'listed';
}

const IPOCard: React.FC<IPOCardProps> = ({ ipo, activeTab }) => {
  const actionButtons = getActionButtons(ipo.status);
  const infoNote = getInfoNote(ipo);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const formatDateRange = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const startMonth = startDate.toLocaleDateString('en-US', { month: 'short' });
    const endMonth = endDate.toLocaleDateString('en-US', { month: 'short' });
    const startDay = startDate.getDate();
    const endDay = endDate.getDate();

    if (startMonth === endMonth) {
      return `${startMonth} ${startDay}-${endDay}`;
    }
    return `${startMonth} ${startDay} - ${endMonth} ${endDay}`;
  };

  return (
    <div className="bg-white rounded-xl border border-s45-border shadow-sm hover:shadow-md hover:border-s45-teal/20 transition-all p-4 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center text-sm font-bold">
            {ipo.symbol.substring(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-800 text-base leading-tight">{ipo.companyName}</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-gray-500">{ipo.exchange}</span>
              <span className="text-gray-300">•</span>
              <span className="text-xs text-gray-500">{ipo.issueSize}</span>
            </div>
          </div>
        </div>
        <StatusBadge status={ipo.status} isLive={ipo.status === IPOStatus.OPEN} />
      </div>

      {/* Status-Specific Content */}
      {ipo.status === IPOStatus.UPCOMING ? (
        /* UPCOMING Layout */
        <>
          <div className="mb-3 p-3 bg-s45-offwhite/50 rounded-lg border border-s45-border/50">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Offer Date</p>
            <p className="text-sm font-semibold text-s45-teal">Coming Soon</p>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
            {ipo.description || 'Details coming soon'}
          </p>
        </>
      ) : (
        /* OPEN/CLOSED/LISTED Layout */
        <>
          {/* Dates and Pricing for Listed */}
          {ipo.status === IPOStatus.LISTED ? (
            <>
              {/* Compact Info Grid */}
              <div className="grid grid-cols-4 gap-3 mb-3 p-3 bg-s45-offwhite/50 rounded-lg border border-s45-border/50">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Offer</p>
                  <p className="font-semibold text-gray-700 text-sm">{formatDateRange(ipo.dates.openDate, ipo.dates.closeDate)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Price</p>
                  <p className="font-semibold text-gray-700 text-sm">{ipo.priceBand}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">List</p>
                  <p className="font-semibold text-gray-700 text-sm">₹{ipo.listingPrice}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Lot</p>
                  <p className="font-semibold text-gray-700 text-sm">{ipo.lotSize}</p>
                </div>
              </div>

              {/* Listing Gains - Subtle highlight */}
              {ipo.listingPrice && (
                <div className={`flex items-center justify-between py-2 px-3 rounded-lg mb-3 ${ipo.listingPrice > ipo.priceHigh ? 'bg-s45-teal/5 border border-s45-teal/20' : 'bg-red-50 border border-red-100'}`}>
                  <span className="text-sm text-gray-500">Listing Gains</span>
                  <span className={`text-sm font-bold ${ipo.listingPrice > ipo.priceHigh ? 'text-s45-teal' : 'text-red-600'}`}>
                    {ipo.listingPrice > ipo.priceHigh ? '+' : ''}{(((ipo.listingPrice - ipo.priceHigh) / ipo.priceHigh) * 100).toFixed(1)}%
                  </span>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Compact Info Grid for OPEN/CLOSED */}
              <div className="grid grid-cols-3 gap-3 mb-3 p-3 bg-s45-offwhite/50 rounded-lg border border-s45-border/50">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Offer</p>
                  <p className="font-semibold text-gray-700 text-sm">{formatDateRange(ipo.dates.openDate, ipo.dates.closeDate)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Price</p>
                  <p className="font-semibold text-gray-700 text-sm">{ipo.priceBand}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Lot</p>
                  <p className="font-semibold text-gray-700 text-sm">{ipo.lotSize}</p>
                </div>
              </div>
            </>
          )}

          {/* Grey Market Premium (OPEN only) */}
          {ipo.status === IPOStatus.OPEN && ipo.gmp !== undefined && ipo.gmp !== 0 && (
            <div className="flex items-center justify-between py-2.5 px-3 bg-s45-offwhite/30 rounded-lg border border-s45-border/30 mb-3">
              <span className="text-sm text-gray-500">GMP</span>
              <span className={`text-base font-bold ${ipo.gmp > 0 ? 'text-s45-teal' : 'text-red-600'}`}>
                {ipo.gmp > 0 ? '+' : ''}₹{ipo.gmp} ({calculatePremiumPercent(ipo.gmp, ipo.priceHigh).toFixed(0)}%)
              </span>
            </div>
          )}

          {/* Subscription - Compact */}
          <div className="mb-3">
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-gray-500">Subscription</span>
              <span className="font-bold text-gray-700">
                {ipo.subscription?.total ? `${ipo.subscription.total.toFixed(1)}x` : 'N/A'}
                {ipo.subscription?.totalApplications && (
                  <span className="text-gray-400 font-normal text-xs ml-1">• {ipo.subscription.totalApplications.toLocaleString()} apps</span>
                )}
              </span>
            </div>
            {ipo.subscription?.total && ipo.status === IPOStatus.OPEN && (
              <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-s45-teal h-1.5 rounded-full transition-all"
                  style={{ width: `${Math.min(ipo.subscription.total * 2, 100)}%` }}
                />
              </div>
            )}
          </div>

          {/* Expected Premium (CLOSED only) */}
          {ipo.status === IPOStatus.CLOSED && ipo.gmp !== undefined && ipo.gmp !== 0 && (
            <div className="p-3 bg-s45-offwhite/50 rounded-lg border border-s45-border/50 mb-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 uppercase">Exp. Premium</span>
                <span className={`text-base font-bold ${ipo.gmp > 0 ? 'text-s45-teal' : 'text-red-600'}`}>
                  {ipo.gmp > 0 ? '+' : ''}₹{ipo.gmp} ({calculatePremiumPercent(ipo.gmp, ipo.priceHigh).toFixed(0)}%)
                </span>
              </div>
              <div className="text-xs text-gray-500 mt-2 pt-2 border-t border-s45-border/30">
                Allotment: <span className="font-semibold text-gray-700">{ipo.dates.allotmentDate}</span>
              </div>
            </div>
          )}
        </>
      )}

      {/* Action Buttons */}
      <div className="mt-auto pt-3 border-t border-s45-border/50">
        <div className="flex gap-2">
          {actionButtons.secondary && (
            <Link to={`/ipo/${ipo.id}`} className="flex-1">
              <button className="w-full px-3 py-2 text-sm font-medium rounded-lg border border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-all">
                {actionButtons.secondary}
              </button>
            </Link>
          )}
          <Link to={`/ipo/${ipo.id}`} className={actionButtons.secondary ? 'flex-1' : 'w-full'}>
            <button className="w-full px-3 py-2 text-sm font-medium rounded-lg bg-s45-teal text-white hover:bg-s45-teal/90 transition-all">
              {actionButtons.primary}
            </button>
          </Link>
        </div>
      </div>

      {/* Info Note - Compact */}
      {infoNote && (
        <div className="mt-3 pt-3 border-t border-s45-border/30">
          <div className="flex items-start gap-2 text-xs text-gray-500 bg-s45-offwhite/50 p-2.5 rounded-lg">
            <Info size={14} className="mt-0.5 flex-shrink-0 text-gray-400" />
            <p className="leading-relaxed">{infoNote}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const IPOList: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'live' | 'upcoming' | 'listed'>('live');
  const [viewMode, setViewMode] = useState<'list' | 'card'>('list');

  const filteredIPOs = MOCK_IPOS.filter(ipo => {
    if (activeTab === 'live') return ipo.status === IPOStatus.OPEN || ipo.status === IPOStatus.CLOSED;
    if (activeTab === 'upcoming') return ipo.status === IPOStatus.UPCOMING;
    if (activeTab === 'listed') return ipo.status === IPOStatus.LISTED;
    return true;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold font-serif text-s45-dark">IPO Discovery</h1>
          <p className="text-gray-500 mt-1">Real-time data for Mainboard & SME IPOs.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Tabs */}
          <div className="flex p-1 bg-white border border-s45-border rounded-xl">
             <button 
               onClick={() => setActiveTab('upcoming')}
               className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'upcoming' ? 'bg-s45-dark text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
             >
               Upcoming
             </button>
             <button
               onClick={() => setActiveTab('live')}
               className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'live' ? 'bg-s45-dark text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
             >
               Current
             </button>
             <button 
               onClick={() => setActiveTab('listed')}
               className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'listed' ? 'bg-s45-dark text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
             >
               Listed
             </button>
          </div>

          {/* View Toggle */}
          <div className="flex p-1 bg-white border border-s45-border rounded-xl">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-s45-teal/10 text-s45-teal' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <ListIcon size={18} />
            </button>
            <button
              onClick={() => setViewMode('card')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'card' ? 'bg-s45-teal/10 text-s45-teal' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <LayoutGrid size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {viewMode === 'list' ? (
        <div className="bg-white rounded-xl border border-s45-border shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-s45-offwhite border-b border-s45-border">
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">Company</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">
                     {activeTab === 'listed' ? 'Listing Date' : 'Offer Dates'}
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">Offer Price</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">Lot Size</th>
                  {activeTab === 'listed' ? (
                    <>
                       <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">Listing Price</th>
                       <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">Gain/Loss</th>
                    </>
                  ) : (
                    <>
                       <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">GMP</th>
                       <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">Subscription</th>
                    </>
                  )}
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-s45-border">
                {filteredIPOs.map((ipo) => (
                  <tr key={ipo.id} className="hover:bg-s45-offwhite/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-s45-dark text-s45-accent flex items-center justify-center font-bold text-xs mr-3 border border-s45-accent/20">
                          {ipo.symbol.substring(0, 2)}
                        </div>
                        <div>
                          <div className="font-semibold text-s45-dark">{ipo.companyName}</div>
                          <div className="text-xs text-gray-500 flex items-center mt-0.5">
                            <span className="bg-gray-100 px-1.5 py-0.5 rounded text-[10px] mr-2">{ipo.type}</span>
                            {ipo.sector}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {activeTab === 'listed' ? (
                          <div className="text-sm text-gray-700 font-medium">{ipo.dates.listingDate}</div>
                      ) : (
                          <>
                             <div className="text-sm text-gray-700 font-medium">{ipo.dates.openDate} - {ipo.dates.closeDate.split('-')[2]}</div>
                             <div className="mt-1.5">
                               <StatusBadge status={ipo.status} isLive={ipo.status === IPOStatus.OPEN} />
                             </div>
                          </>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-medium">
                      {ipo.priceBand}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-s45-dark">
                      {ipo.lotSize}
                    </td>

                    {activeTab === 'listed' ? (
                        <>
                           <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-s45-dark">
                              ₹{ipo.listingPrice}
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap">
                              {ipo.listingPrice && (
                                  <span className={`flex items-center text-sm font-bold ${ipo.listingPrice > ipo.priceHigh ? 'text-s45-teal' : 'text-red-600'}`}>
                                      {ipo.listingPrice > ipo.priceHigh ? '+' : ''}
                                      {(((ipo.listingPrice - ipo.priceHigh) / ipo.priceHigh) * 100).toFixed(2)}%
                                  </span>
                              )}
                           </td>
                        </>
                    ) : (
                        <>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className={`flex items-center text-sm font-bold ${ipo.gmp > 0 ? 'text-s45-teal' : ipo.gmp < 0 ? 'text-s45-red' : 'text-gray-500'}`}>
                                {ipo.gmp > 0 ? <ArrowUpRight size={16} className="mr-1" /> : ipo.gmp < 0 ? <ArrowDownRight size={16} className="mr-1" /> : null}
                                ₹{ipo.gmp} ({((ipo.gmp / ipo.priceHigh) * 100).toFixed(1)}%)
                              </div>
                              <div className="text-[10px] text-gray-400 mt-0.5">Updated {ipo.gmpUpdated}</div>
                            </td>
                            <td className="px-6 py-4">
                               {ipo.subscription?.total || ipo.subscription?.totalApplications ? (
                                   <div>
                                       <div className="flex items-center justify-between text-xs mb-1">
                                           <span className="text-gray-600 font-medium">Subscribed</span>
                                           <span className="font-bold text-s45-dark">{ipo.subscription.total?.toFixed(2) || '0.00'}x</span>
                                       </div>
                                       <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                                           <div
                                               className="h-full rounded-full bg-gradient-to-r from-s45-teal to-s45-accent transition-all duration-500"
                                               style={{ width: `${Math.min((ipo.subscription.total || 0) * 10, 100)}%` }}
                                           ></div>
                                       </div>
                                       <div className="text-[10px] text-gray-400 mt-1">
                                           {ipo.subscription.totalApplications?.toLocaleString() || 'N/A'} Applications
                                       </div>
                                   </div>
                               ) : (
                                   <span className="text-xs text-gray-400">Not Available</span>
                               )}
                            </td>
                        </>
                    )}
                    
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <Link 
                        to={`/ipo/${ipo.id}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-s45-border text-gray-400 hover:text-s45-teal hover:border-s45-teal transition-all"
                      >
                        <ChevronRight size={16} />
                      </Link>
                    </td>
                  </tr>
                ))}
                {filteredIPOs.length === 0 && (
                   <tr>
                     <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                       No IPOs found in this category.
                     </td>
                   </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIPOs.map((ipo) => (
            <IPOCard key={ipo.id} ipo={ipo} activeTab={activeTab} />
          ))}
          {filteredIPOs.length === 0 && (
            <div className="col-span-full text-center py-12 text-gray-400">
              No IPOs found in this category.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default IPOList;
