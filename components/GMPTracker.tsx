import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDownRight, TrendingUp, Info } from 'lucide-react';
import { MOCK_IPOS } from '../constants';
import { IPOStatus } from '../types';

const GMPTracker: React.FC = () => {
  // Sort IPOs by GMP percentage descending
  const sortedIPOs = [...MOCK_IPOS].sort((a, b) => {
    const gmpPercA = (a.gmp / a.priceHigh) * 100;
    const gmpPercB = (b.gmp / b.priceHigh) * 100;
    return gmpPercB - gmpPercA;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="text-3xl font-bold font-serif text-s45-dark">GMP Tracker</h1>
            <p className="text-gray-500 mt-1">Real-time Grey Market Premium signals.</p>
         </div>
         <div className="bg-s45-offwhite p-2 rounded-lg text-xs text-gray-500 border border-s45-border flex items-center gap-2">
            <Info size={14} />
            <span>GMP is unofficial and volatile. Invest cautiously.</span>
         </div>
      </div>

      <div className="bg-white rounded-xl border border-s45-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-s45-offwhite border-b border-s45-border">
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">IPO Company</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">Price</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">GMP (₹)</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">Est. Listing</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">Gain %</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-s45-border">
              {sortedIPOs.map((ipo) => {
                 const gmpPercent = ((ipo.gmp / ipo.priceHigh) * 100).toFixed(1);
                 const estListing = ipo.priceHigh + ipo.gmp;
                 
                 return (
                  <tr key={ipo.id} className="hover:bg-s45-offwhite/50 transition-colors">
                    <td className="px-6 py-4">
                      <Link to={`/ipo/${ipo.id}`} className="flex items-center group">
                        <div className="h-8 w-8 rounded-lg bg-s45-dark text-s45-accent flex items-center justify-center font-bold text-xs mr-3 border border-s45-accent/20">
                          {ipo.symbol.substring(0, 2)}
                        </div>
                        <div>
                          <div className="font-semibold text-s45-dark group-hover:text-s45-teal transition-colors">{ipo.companyName}</div>
                          <div className="text-xs text-gray-500">{ipo.type}</div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      ₹{ipo.priceHigh}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                       <span className={`font-bold ${ipo.gmp > 0 ? 'text-emerald-600' : ipo.gmp < 0 ? 'text-red-600' : 'text-gray-500'}`}>
                          {ipo.gmp > 0 ? '+' : ''}₹{ipo.gmp}
                       </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-s45-dark font-medium">
                       ₹{estListing}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                       <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${Number(gmpPercent) > 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : Number(gmpPercent) < 0 ? 'bg-red-50 text-red-700 border-red-200' : 'bg-gray-50 text-gray-600 border-gray-200'}`}>
                          {Number(gmpPercent) > 0 ? <ArrowUpRight size={12} className="mr-1" /> : Number(gmpPercent) < 0 ? <ArrowDownRight size={12} className="mr-1" /> : null}
                          {gmpPercent}%
                       </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-xs text-gray-500">{ipo.status}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Legend / Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-s45-navy p-5 rounded-xl text-white border border-s45-accent/10">
            <h3 className="font-bold flex items-center gap-2 mb-2">
               <TrendingUp className="text-s45-accent" size={18} /> High Demand
            </h3>
            <p className="text-sm text-gray-400">GMP {'>'} 50% usually indicates extremely high subscription numbers from HNI and QIB categories.</p>
         </div>
         <div className="bg-white p-5 rounded-xl border border-s45-border shadow-sm">
            <h3 className="font-bold text-s45-dark mb-2">Update Frequency</h3>
            <p className="text-sm text-gray-500">GMP is updated 3 times a day: 10:30 AM, 2:30 PM, and 6:00 PM IST based on market intel.</p>
         </div>
         <div className="bg-white p-5 rounded-xl border border-s45-border shadow-sm">
            <h3 className="font-bold text-s45-dark mb-2">Kostak Rates</h3>
            <p className="text-sm text-gray-500">Fixed application rates are currently trending at ₹600 per application for Mainboard IPOs.</p>
         </div>
      </div>
    </div>
  );
};

export default GMPTracker;
