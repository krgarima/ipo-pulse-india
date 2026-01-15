import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Info } from 'lucide-react';
import { MOCK_IPOS, MOCK_NEWS } from '../constants';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const GMPDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const ipo = MOCK_IPOS.find(i => i.id === id);

  if (!ipo) return <div className="p-8 text-center text-gray-500">IPO Not Found</div>;

  // Filter news related to GMP or this IPO
  const relatedNews = MOCK_NEWS.filter(n => n.category === 'GMP' || n.title.includes(ipo.companyName));

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto">
       <Link to="/gmp" className="inline-flex items-center text-sm text-gray-500 hover:text-s45-teal transition-colors">
          <ArrowLeft size={16} className="mr-1" /> Back to Tracker
       </Link>

       <div className="flex justify-between items-center">
          <div>
              <h1 className="text-3xl font-bold font-serif text-s45-dark">{ipo.companyName} GMP</h1>
              <p className="text-gray-500 mt-1">Detailed Grey Market Premium Analysis</p>
          </div>
          <div className="text-right">
              <p className="text-sm text-gray-500 uppercase">Current Premium</p>
              <p className={`text-4xl font-bold ${ipo.gmp > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {ipo.gmp > 0 ? '+' : ''}₹{ipo.gmp}
              </p>
          </div>
       </div>

       {/* Main Chart */}
       <div className="bg-white p-6 rounded-xl border border-s45-border shadow-sm">
           <h3 className="font-bold text-s45-dark mb-6 flex items-center gap-2">
               <TrendingUp size={20} className="text-s45-teal" /> Premium Trend
           </h3>
           <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={ipo.gmpTrend}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4EBEA" />
                        <XAxis dataKey="date" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                        <YAxis tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{borderRadius: '8px', border: '1px solid #E4EBEA'}} />
                        <Line type="monotone" dataKey="value" stroke="#055D56" strokeWidth={3} dot={{r: 6, fill: '#055D56'}} />
                    </LineChart>
                </ResponsiveContainer>
           </div>
       </div>

       {/* Analysis Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="bg-white p-6 rounded-xl border border-s45-border shadow-sm">
               <h3 className="font-bold text-s45-dark mb-4">Estimated Returns</h3>
               <div className="space-y-4">
                   <div className="flex justify-between p-3 bg-s45-offwhite rounded-lg">
                       <span className="text-gray-600">Base Price</span>
                       <span className="font-bold text-s45-dark">₹{ipo.priceHigh}</span>
                   </div>
                    <div className="flex justify-between p-3 bg-s45-offwhite rounded-lg">
                       <span className="text-gray-600">Listing Price (Est.)</span>
                       <span className="font-bold text-s45-dark">₹{ipo.priceHigh + ipo.gmp}</span>
                   </div>
                    <div className="flex justify-between p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                       <span className="text-emerald-800">Profit Per Lot</span>
                       <span className="font-bold text-emerald-700">₹{(ipo.gmp * ipo.lotSize).toLocaleString()}</span>
                   </div>
               </div>
           </div>

           <div className="bg-white p-6 rounded-xl border border-s45-border shadow-sm">
               <h3 className="font-bold text-s45-dark mb-4">Market Sentiment</h3>
               {relatedNews.length > 0 ? (
                   <div className="space-y-3">
                       {relatedNews.map(news => (
                           <div key={news.id} className="p-3 border border-s45-border rounded-lg hover:bg-s45-offwhite transition-colors">
                               <p className="text-sm font-medium text-s45-dark line-clamp-1">{news.title}</p>
                               <div className="flex gap-2 mt-1">
                                   <span className={`text-[10px] px-1.5 rounded-full ${news.sentiment === 'Positive' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                       {news.sentiment}
                                   </span>
                                   <span className="text-[10px] text-gray-400">{news.time}</span>
                               </div>
                           </div>
                       ))}
                   </div>
               ) : (
                   <p className="text-gray-400 text-sm">No specific news impacting GMP currently.</p>
               )}
           </div>
       </div>
    </div>
  );
};

export default GMPDetail;
