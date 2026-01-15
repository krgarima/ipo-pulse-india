import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, Users, Building2, UserCheck, BarChart3, ChevronRight } from 'lucide-react';
import { IPOSubscriptionDay } from '../types';

interface SubscriptionAnalysisChartProps {
  subscriptionHistory: IPOSubscriptionDay[];
}

const SubscriptionAnalysisChart: React.FC<SubscriptionAnalysisChartProps> = ({ subscriptionHistory }) => {
  const [activeView, setActiveView] = useState<'combined' | 'category'>('combined');

  if (!subscriptionHistory || subscriptionHistory.length === 0) {
    return null;
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-xl border border-s45-border shadow-xl">
          <p className="font-bold text-gray-800 mb-3 pb-2 border-b border-s45-border/50">{label}</p>
          <div className="space-y-1.5">
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }}></span>
                  <span className="text-sm text-gray-600">{entry.name}</span>
                </div>
                <span className="font-bold text-sm" style={{ color: entry.color }}>{entry.value.toFixed(2)}x</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  const latestData = subscriptionHistory[subscriptionHistory.length - 1];
  const previousData = subscriptionHistory.length > 1 ? subscriptionHistory[subscriptionHistory.length - 2] : null;

  // Calculate growth
  const getGrowth = (current: number, previous: number | null) => {
    if (!previous || previous === 0) return null;
    return ((current - previous) / previous * 100).toFixed(1);
  };

  return (
    <div className="bg-white rounded-2xl border border-s45-border shadow-sm overflow-hidden">
      {/* Header - neutral with teal accent */}
      <div className="px-6 py-4 border-b border-s45-border bg-gradient-to-r from-s45-offwhite to-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-s45-teal/10 rounded-lg">
              <BarChart3 size={18} className="text-s45-teal" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 font-serif text-lg">
                Subscription Analysis
              </h3>
              <p className="text-xs text-gray-500">Day-wise subscription trends</p>
            </div>
          </div>
          <div className="flex gap-2 bg-s45-offwhite p-1 rounded-lg">
            <button
              onClick={() => setActiveView('combined')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-all ${
                activeView === 'combined'
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Combined
            </button>
            <button
              onClick={() => setActiveView('category')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-all ${
                activeView === 'category'
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              By Category
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Chart */}
        <div className="mb-6 p-4 bg-s45-offwhite/30 rounded-xl border border-s45-border/30">
          <ResponsiveContainer width="100%" height={280}>
            {activeView === 'combined' ? (
              <AreaChart data={subscriptionHistory}>
                <defs>
                  <linearGradient id="totalGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6B7280" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6B7280" stopOpacity={0.02}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4ebea" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: '#6B7280' }}
                  stroke="#e4ebea"
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#6B7280' }}
                  stroke="#e4ebea"
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#374151"
                  strokeWidth={2.5}
                  fill="url(#totalGradient)"
                  name="Total Subscription"
                  dot={{ fill: '#374151', r: 4, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, stroke: '#374151', strokeWidth: 2, fill: '#fff' }}
                />
              </AreaChart>
            ) : (
              <LineChart data={subscriptionHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4ebea" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: '#6B7280' }}
                  stroke="#e4ebea"
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#6B7280' }}
                  stroke="#e4ebea"
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: '12px', paddingTop: '16px' }}
                  iconType="circle"
                />
                <Line
                  type="monotone"
                  dataKey="qib"
                  stroke="#6B7280"
                  strokeWidth={2}
                  name="QIB"
                  dot={{ fill: '#6B7280', r: 3, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="nii"
                  stroke="#9CA3AF"
                  strokeWidth={2}
                  name="NII"
                  dot={{ fill: '#9CA3AF', r: 3, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="retail"
                  stroke="#055D56"
                  strokeWidth={2}
                  name="Retail"
                  dot={{ fill: '#055D56', r: 3, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Latest Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-4 bg-s45-offwhite/50 rounded-xl border border-s45-border/50">
            <div className="flex items-center gap-2 mb-2">
              <Building2 size={14} className="text-gray-400" />
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">QIB</span>
            </div>
            <div className="text-2xl font-bold text-gray-800 mb-1">
              {latestData.qib.toFixed(2)}x
            </div>
            <div className="text-[10px] text-gray-500">Qualified Institutional</div>
          </div>

          <div className="p-4 bg-s45-offwhite/50 rounded-xl border border-s45-border/50">
            <div className="flex items-center gap-2 mb-2">
              <UserCheck size={14} className="text-gray-400" />
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">NII</span>
            </div>
            <div className="text-2xl font-bold text-gray-800 mb-1">
              {latestData.nii.toFixed(2)}x
            </div>
            <div className="text-[10px] text-gray-500">Non-Institutional</div>
          </div>

          <div className="p-4 bg-s45-offwhite/50 rounded-xl border border-s45-border/50">
            <div className="flex items-center gap-2 mb-2">
              <Users size={14} className="text-gray-400" />
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Retail</span>
            </div>
            <div className="text-2xl font-bold text-gray-800 mb-1">
              {latestData.retail.toFixed(2)}x
            </div>
            <div className="text-[10px] text-gray-500">Retail Individual</div>
          </div>

          <div className="p-4 bg-s45-teal/10 rounded-xl border border-s45-teal/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={14} className="text-s45-teal" />
              <span className="text-[10px] text-s45-teal uppercase font-bold tracking-wider">Total</span>
            </div>
            <div className="text-2xl font-bold text-s45-teal mb-1">
              {latestData.total.toFixed(2)}x
            </div>
            <div className="text-[10px] text-gray-500">Overall Subscription</div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-hidden rounded-xl border border-s45-border">
          <div className="bg-s45-offwhite/50 px-4 py-3 border-b border-s45-border/50">
            <h4 className="text-sm font-bold text-gray-700">Day-wise Breakdown</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-s45-offwhite/30">
                <tr>
                  <th className="text-left py-3 px-4 text-gray-500 font-bold text-[10px] uppercase tracking-wider">Day</th>
                  <th className="text-right py-3 px-4 text-gray-500 font-bold text-[10px] uppercase tracking-wider">QIB</th>
                  <th className="text-right py-3 px-4 text-gray-500 font-bold text-[10px] uppercase tracking-wider">NII</th>
                  <th className="text-right py-3 px-4 text-gray-500 font-bold text-[10px] uppercase tracking-wider">Retail</th>
                  <th className="text-right py-3 px-4 text-gray-500 font-bold text-[10px] uppercase tracking-wider">Total</th>
                </tr>
              </thead>
              <tbody>
                {subscriptionHistory.map((day, index) => (
                  <tr
                    key={index}
                    className={`border-b border-s45-border/20 transition-colors ${
                      index === subscriptionHistory.length - 1
                        ? 'bg-s45-teal/5'
                        : 'hover:bg-s45-offwhite/30'
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-800">{day.date}</span>
                        {index === subscriptionHistory.length - 1 && (
                          <span className="text-[9px] px-2 py-0.5 bg-s45-teal text-white rounded-full font-bold">
                            Latest
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-gray-700">{day.qib.toFixed(2)}x</td>
                    <td className="py-3 px-4 text-right font-semibold text-gray-700">{day.nii.toFixed(2)}x</td>
                    <td className="py-3 px-4 text-right font-semibold text-gray-700">{day.retail.toFixed(2)}x</td>
                    <td className="py-3 px-4 text-right">
                      <span className="font-bold text-s45-teal">
                        {day.total.toFixed(2)}x
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionAnalysisChart;
