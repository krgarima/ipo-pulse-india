import React, { useState } from 'react';
import { MOCK_IPOS } from '../constants';
import { IPOData } from '../types';
import { Check, X, Search, Scale } from 'lucide-react';

const CompareIPOs: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      if (selectedIds.length < 3) {
        setSelectedIds([...selectedIds, id]);
      }
    }
  };

  const selectedIPOs = MOCK_IPOS.filter(i => selectedIds.includes(i.id));
  const searchResults = MOCK_IPOS.filter(i => 
    !selectedIds.includes(i.id) && 
    (i.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || i.symbol.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
         <div>
            <h1 className="text-3xl font-bold font-serif text-s45-dark">Compare IPOs</h1>
            <p className="text-gray-500 mt-1">Analyze up to 3 IPOs side-by-side.</p>
         </div>
      </div>

      {/* Selector */}
      <div className="bg-white p-6 rounded-xl border border-s45-border shadow-sm">
         <h3 className="font-bold text-s45-dark mb-4">Select IPOs to Compare</h3>
         <div className="flex gap-4 mb-4">
             {selectedIPOs.map(ipo => (
                 <div key={ipo.id} className="flex items-center gap-2 bg-s45-offwhite border border-s45-teal text-s45-dark px-3 py-2 rounded-lg">
                     <span className="font-semibold">{ipo.symbol}</span>
                     <button onClick={() => handleSelect(ipo.id)} className="text-gray-400 hover:text-s45-red"><X size={16}/></button>
                 </div>
             ))}
             {selectedIds.length < 3 && (
                 <div className="relative flex-1 max-w-sm">
                     <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
                     <input 
                        type="text" 
                        placeholder="Search to add..." 
                        className="w-full pl-9 pr-4 py-2 bg-white border border-s45-border rounded-lg focus:outline-none focus:border-s45-teal"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                     />
                     {searchTerm && (
                         <div className="absolute top-full left-0 w-full mt-1 bg-white border border-s45-border rounded-lg shadow-lg z-20 max-h-60 overflow-y-auto">
                             {searchResults.map(ipo => (
                                 <div key={ipo.id} className="px-4 py-2 hover:bg-s45-offwhite cursor-pointer" onClick={() => { handleSelect(ipo.id); setSearchTerm(''); }}>
                                     <p className="font-medium text-s45-dark">{ipo.companyName}</p>
                                     <p className="text-xs text-gray-500">{ipo.symbol}</p>
                                 </div>
                             ))}
                         </div>
                     )}
                 </div>
             )}
         </div>
      </div>

      {/* Comparison Table */}
      {selectedIPOs.length > 0 && (
          <div className="bg-white rounded-xl border border-s45-border shadow-sm overflow-hidden">
             <div className="overflow-x-auto">
                 <table className="w-full text-left">
                     <thead>
                         <tr className="bg-s45-offwhite">
                             <th className="p-4 w-48 text-gray-500 font-semibold text-sm">Metric</th>
                             {selectedIPOs.map(ipo => (
                                 <th key={ipo.id} className="p-4 min-w-[200px]">
                                     <div className="flex items-center gap-3">
                                         <div className="h-10 w-10 rounded-lg bg-s45-dark text-s45-accent flex items-center justify-center font-bold text-xs border border-s45-accent/20">
                                            {ipo.symbol.substring(0, 2)}
                                         </div>
                                         <span className="font-bold text-s45-dark">{ipo.symbol}</span>
                                     </div>
                                 </th>
                             ))}
                         </tr>
                     </thead>
                     <tbody className="divide-y divide-s45-border">
                         <tr>
                             <td className="p-4 font-medium text-gray-600">Price Band</td>
                             {selectedIPOs.map(ipo => <td key={ipo.id} className="p-4 font-bold">{ipo.priceBand}</td>)}
                         </tr>
                         <tr>
                             <td className="p-4 font-medium text-gray-600">Issue Size</td>
                             {selectedIPOs.map(ipo => <td key={ipo.id} className="p-4">{ipo.issueSize}</td>)}
                         </tr>
                         <tr>
                             <td className="p-4 font-medium text-gray-600">GMP</td>
                             {selectedIPOs.map(ipo => (
                                 <td key={ipo.id} className={`p-4 font-bold ${ipo.gmp > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                     ₹{ipo.gmp}
                                 </td>
                             ))}
                         </tr>
                         <tr>
                             <td className="p-4 font-medium text-gray-600">P/E Ratio</td>
                             {selectedIPOs.map(ipo => <td key={ipo.id} className="p-4">{ipo.kpis?.[0]?.preIPO || ipo.financials.peRatioPre}</td>)}
                         </tr>
                         <tr>
                             <td className="p-4 font-medium text-gray-600">Subscription</td>
                             {selectedIPOs.map(ipo => <td key={ipo.id} className="p-4 font-bold text-s45-teal">{ipo.subscription.total}x</td>)}
                         </tr>
                         <tr>
                             <td className="p-4 font-medium text-gray-600">Verdict</td>
                             {selectedIPOs.map(ipo => (
                                 <td key={ipo.id} className="p-4">
                                     <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${ipo.verdict === 'Apply' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                         {ipo.verdict}
                                     </span>
                                 </td>
                             ))}
                         </tr>
                     </tbody>
                 </table>
             </div>
          </div>
      )}

      {selectedIPOs.length === 0 && (
          <div className="text-center py-20 text-gray-400">
              <Scale size={48} className="mx-auto mb-4 opacity-50" />
              <p>Select IPOs above to start comparing</p>
          </div>
      )}
    </div>
  );
};

export default CompareIPOs;
