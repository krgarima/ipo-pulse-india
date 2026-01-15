import React from 'react';
import { PieChart, Info } from 'lucide-react';
import { IPOAdditionalValuations, IPOKPI } from '../types';

interface CompanyValuationsCardProps {
  kpis?: IPOKPI[];
  additionalValuations?: IPOAdditionalValuations;
  financials?: {
    eps: string;
    peRatioPre: string;
    peRatioPost: string;
    roe: string;
    debtEquityRatio?: string;
  };
}

const CompanyValuationsCard: React.FC<CompanyValuationsCardProps> = ({
  kpis,
  additionalValuations,
  financials,
}) => {
  const valuationMetrics: { label: string; value: string; postValue?: string }[] = [];

  // Add KPIs if available
  if (kpis && kpis.length > 0) {
    kpis.forEach(kpi => {
      valuationMetrics.push({
        label: kpi.metric,
        value: kpi.preIPO,
        postValue: kpi.postIPO,
      });
    });
  } else {
    // Fallback to financials
    if (financials) {
      valuationMetrics.push(
        { label: 'EPS (₹)', value: financials.eps },
        { label: 'P/E Ratio (Pre)', value: financials.peRatioPre },
        { label: 'P/E Ratio (Post)', value: financials.peRatioPost },
        { label: 'ROE', value: financials.roe },
      );
      if (financials.debtEquityRatio) {
        valuationMetrics.push({ label: 'Debt/Equity', value: financials.debtEquityRatio });
      }
    }
  }

  // Add additional valuations
  if (additionalValuations) {
    if (additionalValuations.roce && !valuationMetrics.find(m => m.label.includes('ROCE'))) {
      valuationMetrics.push({ label: 'ROCE', value: additionalValuations.roce });
    }
    if (additionalValuations.ronw && !valuationMetrics.find(m => m.label.includes('RoNW'))) {
      valuationMetrics.push({ label: 'RoNW', value: additionalValuations.ronw });
    }
    if (additionalValuations.patMargin) {
      valuationMetrics.push({ label: 'PAT Margin', value: additionalValuations.patMargin });
    }
    if (additionalValuations.ebitdaMargin) {
      valuationMetrics.push({ label: 'EBITDA Margin', value: additionalValuations.ebitdaMargin });
    }
    if (additionalValuations.priceToBook) {
      valuationMetrics.push({ label: 'Price to Book', value: additionalValuations.priceToBook });
    }
    if (additionalValuations.marketCap) {
      valuationMetrics.push({ label: 'Market Cap', value: additionalValuations.marketCap });
    }
    if (additionalValuations.debtToEquity && !valuationMetrics.find(m => m.label.includes('Debt'))) {
      valuationMetrics.push({ label: 'Debt/Equity', value: additionalValuations.debtToEquity });
    }
  }

  if (valuationMetrics.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl border border-s45-border shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-s45-border bg-gradient-to-r from-s45-offwhite to-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-s45-teal/10 rounded-lg">
            <PieChart size={18} className="text-s45-teal" />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 font-serif text-lg">
              Company Valuations
            </h3>
            <p className="text-xs text-gray-500">Key financial metrics & ratios</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {valuationMetrics.map((metric, index) => (
            <div
              key={index}
              className="p-4 bg-s45-offwhite/50 rounded-xl border border-s45-border/50 hover:border-s45-teal/30 transition-colors"
            >
              <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mb-1.5">
                {metric.label}
              </p>
              <p className="text-xl font-bold text-s45-teal">{metric.value}</p>
              {metric.postValue && metric.postValue !== '-' && (
                <p className="text-xs text-gray-500 mt-1">
                  Post: <span className="font-semibold text-gray-700">{metric.postValue}</span>
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-5 flex items-start gap-3 p-3 bg-s45-offwhite/50 rounded-lg border border-s45-border/30">
          <Info size={14} className="text-gray-400 shrink-0 mt-0.5" />
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Pre-IPO values reflect current state. Post-IPO values calculated post-issue.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompanyValuationsCard;
