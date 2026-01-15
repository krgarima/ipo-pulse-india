import React, { useState } from 'react';
import { MOCK_NEWS } from '../constants';
import { Radio, Search, Filter } from 'lucide-react';

const News: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const filteredNews = filter === 'All' ? MOCK_NEWS : MOCK_NEWS.filter(n => n.category === filter);

  const categories = ['All', 'Subscription', 'GMP', 'Regulation', 'Analysis'];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
         <div>
            <h1 className="text-3xl font-bold font-serif text-s45-dark">News & Insights</h1>
            <p className="text-gray-500 mt-1">Curated updates from SEBI, Exchanges, and Top Financial Media.</p>
         </div>
         
         <div className="flex items-center gap-2 bg-white border border-s45-border rounded-xl px-3 py-2 w-full md:w-64">
            <Search size={16} className="text-gray-400" />
            <input type="text" placeholder="Search news..." className="bg-transparent outline-none text-sm w-full" />
         </div>
       </div>

       {/* Categories */}
       <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map(cat => (
             <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                   filter === cat 
                   ? 'bg-s45-dark text-white' 
                   : 'bg-white text-gray-500 border border-s45-border hover:bg-s45-offwhite'
                }`}
             >
                {cat}
             </button>
          ))}
       </div>

       {/* News Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredNews.map(news => (
             <div key={news.id} className="bg-white p-6 rounded-xl border border-s45-border shadow-sm hover:shadow-md hover:border-s45-teal/30 transition-all group cursor-pointer flex flex-col h-full">
                <div className="flex justify-between items-start mb-3">
                   <span className="text-xs font-semibold bg-s45-offwhite px-2 py-1 rounded text-s45-dark border border-s45-border">
                      {news.category}
                   </span>
                   <span className="text-xs text-gray-400">{news.time}</span>
                </div>
                
                <h3 className="text-lg font-bold text-s45-dark mb-3 group-hover:text-s45-teal transition-colors leading-snug">
                   {news.title}
                </h3>
                
                <div className="mt-auto pt-4 border-t border-s45-border flex justify-between items-center">
                   <span className="text-xs font-medium text-gray-500">{news.source}</span>
                   <span className={`text-xs px-2 py-0.5 rounded-full ${
                      news.sentiment === 'Positive' ? 'bg-emerald-50 text-emerald-600' :
                      news.sentiment === 'Negative' ? 'bg-red-50 text-red-600' :
                      'bg-gray-50 text-gray-500'
                   }`}>
                      {news.sentiment}
                   </span>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};

export default News;
