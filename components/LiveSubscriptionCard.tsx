import React from 'react';
import { TrendingUp, Users, Clock, Info } from 'lucide-react';
import { IPOSubscriptionCategory } from '../types';

interface LiveSubscriptionCardProps {
  subscriptionData: IPOSubscriptionCategory[];
  totalSubscription: number;
  lastUpdated?: string;
  totalApplications?: number;
  title?: string;
  subtitle?: string;
}

const LiveSubscriptionCard: React.FC<LiveSubscriptionCardProps> = ({
  subscriptionData,
  totalSubscription,
  lastUpdated,
  totalApplications,
  title = "Live Subscription Status",
  subtitle = "Real-time subscription tracking",
}) => {
  const getSubscriptionColor = (times: number) => {
    if (times >= 100) return 'bg-s45-teal';
    if (times >= 50) return 'bg-s45-teal/90';
    if (times >= 10) return 'bg-s45-teal/70';
    if (times >= 1) return 'bg-s45-teal/50';
    return 'bg-gray-300';
  };

  const getTextColor = (times: number) => {
    if (times >= 100) return 'text-s45-teal';
    if (times >= 10) return 'text-s45-teal/80';
    if (times >= 1) return 'text-s45-teal/60';
    return 'text-gray-500';
  };

  const getProgressBarWidth = (subscription: number) => {
    const maxDisplay = 500;
    const percentage = Math.min((subscription / maxDisplay) * 100, 100);
    return `${percentage}%`;
  };

  return (
    <div className="bg-white rounded-2xl border border-s45-border shadow-sm overflow-hidden">
      {/* Header with teal gradient */}
      <div className="bg-gradient-to-r from-s45-teal to-s45-teal/80 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
              <TrendingUp size={18} className="text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white font-serif text-lg">
                {title}
              </h3>
              <p className="text-white/60 text-xs">{subtitle}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">{totalSubscription.toFixed(2)}x</div>
            <p className="text-xs text-white/60">Total Subscription</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {lastUpdated && (
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4 pb-4 border-b border-s45-border/50">
            <Clock size={12} className="text-s45-teal" />
            <span>Last updated: {lastUpdated}</span>
          </div>
        )}

        <div className="space-y-4">
          {subscriptionData.map((category, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-800">{category.category}</span>
                  {category.applicationsCount && (
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Users size={12} />
                      {category.applicationsCount.toLocaleString()} applications
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500">
                    {category.sharesOffered?.toLocaleString()} shares
                  </span>
                  <span className={`font-bold text-lg ${getTextColor(category.subscription)}`}>
                    {category.subscription.toFixed(2)}x
                  </span>
                </div>
              </div>
              <div className="h-2.5 bg-s45-offwhite rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${getSubscriptionColor(category.subscription)}`}
                  style={{ width: getProgressBarWidth(category.subscription) }}
                />
              </div>
            </div>
          ))}
        </div>

        {totalApplications && (
          <div className="mt-4 pt-4 border-t border-s45-border/50">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Total Applications Received</span>
              <span className="font-bold text-s45-teal">{totalApplications.toLocaleString()}</span>
            </div>
          </div>
        )}

        {/* Redesigned Note Section */}
        <div className="mt-5 flex items-start gap-3 p-3 bg-s45-offwhite/70 rounded-lg border border-s45-border/30">
          <Info size={14} className="text-gray-400 shrink-0 mt-0.5" />
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Subscription data is updated periodically during market hours. Final numbers available after IPO closure.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LiveSubscriptionCard;
