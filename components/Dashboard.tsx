import React from 'react';
import { MOCK_IPOS, MOCK_NEWS } from '../constants';
import { TrendingUp, Users, Calendar, ArrowRight, ArrowUpRight, ArrowDownRight, Radio, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', value: 2 },
  { name: 'Feb', value: 5 },
  { name: 'Mar', value: 3 },
  { name: 'Apr', value: 8 },
  { name: 'May', value: 6 },
  { name: 'Jun', value: 10 },
];

const Dashboard: React.FC = () => {
  const openIPOs = MOCK_IPOS.filter(i => i.status === 'Open');
  const upcomingIPOs = MOCK_IPOS.filter(i => i.status === 'Upcoming');
  const avgGMP = Math.round(MOCK_IPOS.reduce((acc, curr) => acc + curr.gmp, 0) / MOCK_IPOS.length);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
           <h1 className="text-3xl font-bold text-s45-dark font-serif">Market Pulse</h1>
           <p className="text-gray-500 mt-1">Overview of the Indian IPO Market.</p>
        </div>
        <span className="text-xs font-medium bg-s45-offwhite px-3 py-1 rounded-full text-gray-500 border border-s45-border">
          Updated: Live
        </span>
      </div>

      {/* Hero Stats - Refined Minimal Style */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Active IPOs Card - White Minimal */}
        <div className="bg-white rounded-2xl p-6 border border-s45-border shadow-sm flex flex-col justify-between h-40 relative overflow-hidden group hover:border-s45-teal/30 transition-all">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
             <Calendar size={60} />
          </div>
          <div>
            <p className="text-gray-400 font-medium text-sm uppercase tracking-wide">Active IPOs</p>
            <h2 className="text-5xl font-bold text-s45-dark mt-2">{openIPOs.length}</h2>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <span>{openIPOs.length} closing soon</span>
            <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
          <Link to="/ipos" className="absolute inset-0" />
        </div>

        {/* Avg GMP Card */}
        <div className="bg-white rounded-2xl p-6 border border-s45-border shadow-sm flex flex-col justify-between h-40 relative overflow-hidden group hover:border-s45-teal/30 transition-all">
           <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
             <TrendingUp size={60} />
          </div>
           <div>
            <p className="text-gray-400 font-medium text-sm uppercase tracking-wide">Avg GMP</p>
            <div className="flex items-baseline gap-2 mt-2">
               <h2 className="text-4xl font-bold text-s45-dark">₹{avgGMP}</h2>
               <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center">
                  <ArrowUpRight size={12} className="mr-0.5" /> 12%
               </span>
            </div>
          </div>
          <p className="text-sm text-gray-500">High demand in Mainboard</p>
          <Link to="/gmp" className="absolute inset-0" />
        </div>

        {/* Retail Interest Card */}
        <div className="bg-white rounded-2xl p-6 border border-s45-border shadow-sm flex flex-col justify-between h-40 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-5">
             <Users size={60} />
          </div>
           <div>
            <p className="text-gray-400 font-medium text-sm uppercase tracking-wide">Retail Subs</p>
            <h2 className="text-4xl font-bold text-s45-dark mt-2">18.5x</h2>
          </div>
          <p className="text-sm text-gray-500">Avg subscription this month</p>
        </div>

        {/* Upcoming Card */}
        <div className="bg-s45-dark rounded-2xl p-6 text-white shadow-lg shadow-s45-dark/10 flex flex-col justify-between h-40 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-4 opacity-10">
             <Calendar size={60} />
          </div>
           <div>
            <p className="text-s45-accent/80 font-medium text-sm uppercase tracking-wide">Upcoming</p>
            <h2 className="text-4xl font-bold mt-2">{upcomingIPOs.length} IPOs</h2>
          </div>
          <div className="flex items-center text-sm text-gray-300">
             <span>Next: {upcomingIPOs[0]?.dates.openDate || 'TBA'}</span>
             <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
          <Link to="/ipos" className="absolute inset-0" />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Charts & News) */}
        <div className="lg:col-span-2 space-y-8">
           
           {/* Chart Section */}
           <div className="bg-white rounded-2xl p-6 border border-s45-border shadow-sm">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-lg font-bold text-s45-dark font-serif">Market Activity Trend</h3>
               <select className="text-xs border border-s45-border rounded-lg px-2 py-1 text-gray-500 outline-none">
                  <option>Last 6 Months</option>
                  <option>YTD</option>
               </select>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#055D56" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#055D56" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4EBEA" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{borderRadius: '8px', border: '1px solid #E4EBEA', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Area type="monotone" dataKey="value" stroke="#055D56" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent News Snippet */}
          <div className="bg-white rounded-2xl p-6 border border-s45-border shadow-sm">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-s45-dark font-serif flex items-center gap-2">
                   <Radio size={20} className="text-s45-teal" /> Latest News
                </h3>
                <Link to="/news" className="text-sm text-s45-link hover:underline">View All</Link>
             </div>
             <div className="space-y-4">
                {MOCK_NEWS.slice(0, 3).map(news => (
                   <div key={news.id} className="flex gap-4 items-start group">
                      <div className="min-w-[60px] text-xs text-gray-400 pt-1">{news.time.split(' ')[0]} {news.time.split(' ')[1]}</div>
                      <div>
                         <h4 className="text-sm font-semibold text-s45-dark group-hover:text-s45-teal transition-colors leading-snug">
                            {news.title}
                         </h4>
                         <div className="flex gap-2 mt-1">
                            <span className="text-[10px] text-gray-500">{news.source}</span>
                            <span className={`text-[10px] px-1.5 rounded-full ${news.sentiment === 'Positive' ? 'bg-emerald-50 text-emerald-600' : news.sentiment === 'Negative' ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-500'}`}>
                               {news.sentiment}
                            </span>
                         </div>
                      </div>
                   </div>
                ))}
             </div>
          </div>

        </div>

        {/* Right Column (Top Gainers & Upcoming) */}
        <div className="space-y-8">
           
           {/* Top GMP Gainers */}
           <div className="bg-white rounded-2xl p-6 border border-s45-border shadow-sm">
             <h3 className="text-lg font-bold text-s45-dark mb-4 font-serif">Top GMP Gainers</h3>
             <div className="space-y-4">
               {MOCK_IPOS.filter(i => i.gmp > 0).slice(0, 4).map(ipo => (
                 <Link key={ipo.id} to={`/ipo/${ipo.id}`} className="flex items-center justify-between pb-4 border-b border-s45-border last:border-0 last:pb-0 group">
                   <div className="flex items-center">
                      <div className="h-10 w-10 rounded-lg bg-s45-dark text-s45-accent flex items-center justify-center text-xs font-bold mr-3 border border-s45-accent/20">
                          {ipo.symbol.substring(0, 2)}
                      </div>
                      <div>
                          <p className="text-sm font-semibold text-s45-dark group-hover:text-s45-teal transition-colors">{ipo.symbol}</p>
                          <p className="text-xs text-gray-500">{ipo.type}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-sm font-bold text-emerald-600 flex items-center justify-end">
                         <ArrowUpRight size={14} className="mr-0.5" />
                         ₹{ipo.gmp}
                      </p>
                      <p className="text-[10px] text-gray-400">Exp. Gain {((ipo.gmp / ipo.priceHigh) * 100).toFixed(0)}%</p>
                   </div>
                 </Link>
               ))}
             </div>
             <Link to="/gmp" className="block w-full py-3 mt-4 text-center text-sm text-s45-dark font-medium bg-s45-offwhite rounded-xl hover:bg-gray-100 transition-colors border border-s45-border">
                View Full Tracker
             </Link>
          </div>

          {/* Quick upcoming list */}
          <div className="bg-s45-navy rounded-2xl p-6 text-white border border-s45-accent/10">
             <h3 className="text-lg font-bold mb-4 font-serif">Opening Soon</h3>
             {upcomingIPOs.length > 0 ? (
                <div className="space-y-4">
                   {upcomingIPOs.map(ipo => (
                      <div key={ipo.id} className="bg-white/5 p-3 rounded-xl border border-white/5">
                         <div className="flex justify-between items-center mb-2">
                            <span className="font-bold text-sm">{ipo.symbol}</span>
                            <span className="text-[10px] bg-s45-teal px-2 py-0.5 rounded text-white">{ipo.dates.openDate}</span>
                         </div>
                         <p className="text-xs text-gray-400 line-clamp-2">{ipo.description}</p>
                      </div>
                   ))}
                </div>
             ) : (
                <p className="text-sm text-gray-400">No upcoming IPOs announced.</p>
             )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
