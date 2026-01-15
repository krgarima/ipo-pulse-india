import React from 'react';
import { MOCK_PORTFOLIO } from '../constants';
import { PieChart, Wallet, TrendingUp, AlertCircle, Plus } from 'lucide-react';

const Portfolio: React.FC = () => {
  const investedAmount = MOCK_PORTFOLIO.reduce((acc, curr) => acc + (curr.allottedShares * curr.buyPrice), 0);
  const currentValue = MOCK_PORTFOLIO.reduce((acc, curr) => acc + (curr.allottedShares * curr.currentPrice), 0);
  const totalPL = currentValue - investedAmount;
  const plPercent = investedAmount > 0 ? (totalPL / investedAmount) * 100 : 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
       <div className="flex justify-between items-center">
         <div>
            <h1 className="text-3xl font-bold font-serif text-s45-dark">My Portfolio</h1>
            <p className="text-gray-500 mt-1">Track your IPO allotments and listing gains.</p>
         </div>
         <button className="bg-s45-dark text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-s45-teal transition-colors shadow-lg shadow-s45-dark/20">
            <Plus size={18} /> Add Allotment
         </button>
       </div>

       {/* Summary Cards */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-s45-border shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5">
                <Wallet size={80} />
             </div>
             <p className="text-gray-400 font-medium text-xs uppercase tracking-wide mb-1">Total Invested</p>
             <h2 className="text-3xl font-bold text-s45-dark">₹{investedAmount.toLocaleString()}</h2>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-s45-border shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5">
                <PieChart size={80} />
             </div>
             <p className="text-gray-400 font-medium text-xs uppercase tracking-wide mb-1">Current Value</p>
             <h2 className="text-3xl font-bold text-s45-dark">₹{currentValue.toLocaleString()}</h2>
          </div>

          <div className="bg-s45-dark p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <TrendingUp size={80} />
             </div>
             <p className="text-s45-accent/80 font-medium text-xs uppercase tracking-wide mb-1">Total P/L</p>
             <h2 className={`text-3xl font-bold ${totalPL >= 0 ? 'text-s45-accent' : 'text-red-400'}`}>
                {totalPL >= 0 ? '+' : ''}₹{totalPL.toLocaleString()}
             </h2>
             <p className={`text-sm mt-1 ${totalPL >= 0 ? 'text-emerald-300' : 'text-red-300'}`}>
                {plPercent.toFixed(2)}% Return
             </p>
          </div>
       </div>

       {/* Holdings List */}
       <div className="bg-white rounded-xl border border-s45-border shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-s45-border bg-s45-offwhite/50">
             <h3 className="font-bold text-s45-dark">Holdings</h3>
          </div>
          {MOCK_PORTFOLIO.length > 0 ? (
            <div className="divide-y divide-s45-border">
               {MOCK_PORTFOLIO.map(item => {
                  const itemPL = (item.currentPrice - item.buyPrice) * item.allottedShares;
                  const itemPLPercent = item.buyPrice > 0 ? ((item.currentPrice - item.buyPrice) / item.buyPrice) * 100 : 0;
                  
                  if (item.allottedShares === 0) return null; // Skip non-allotted for holdings view

                  return (
                     <div key={item.id} className="p-6 flex flex-col md:flex-row items-center justify-between gap-4 hover:bg-s45-offwhite/30 transition-colors">
                        <div className="flex items-center gap-4 w-full md:w-auto">
                           <div className="h-12 w-12 rounded-xl bg-s45-dark text-white flex items-center justify-center font-bold text-sm">
                              {item.symbol.substring(0, 2)}
                           </div>
                           <div>
                              <h4 className="font-bold text-s45-dark">{item.companyName}</h4>
                              <p className="text-xs text-gray-500">{item.allottedShares} Shares @ ₹{item.buyPrice}</p>
                           </div>
                        </div>

                        <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                           <div className="text-right">
                              <p className="text-xs text-gray-400 uppercase">Current Price</p>
                              <p className="font-semibold text-s45-dark">₹{item.currentPrice}</p>
                           </div>
                           <div className="text-right">
                              <p className="text-xs text-gray-400 uppercase">Profit/Loss</p>
                              <p className={`font-bold ${itemPL >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                 {itemPL >= 0 ? '+' : ''}₹{itemPL.toLocaleString()}
                              </p>
                              <p className={`text-xs ${itemPL >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                                 {itemPLPercent.toFixed(2)}%
                              </p>
                           </div>
                        </div>
                     </div>
                  );
               })}
            </div>
          ) : (
             <div className="p-12 text-center">
                <AlertCircle className="mx-auto text-gray-300 mb-2" size={40} />
                <p className="text-gray-500">No holdings found. Add an allotment to track.</p>
             </div>
          )}
       </div>
    </div>
  );
};

export default Portfolio;
