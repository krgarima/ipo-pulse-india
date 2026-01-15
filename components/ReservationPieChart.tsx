import React from 'react';
import { PieChart as RePieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { PieChart, Award } from 'lucide-react';
import { IPOReservationCategory } from '../types';

interface ReservationPieChartProps {
  reservationData: IPOReservationCategory[];
  showLegend?: boolean;
}

const COLORS = ['#055D56', '#00DF9C', '#0099FF', '#FFD500', '#02181A', '#FF2F00', '#050E15', '#00DF9C'];

const ReservationPieChart: React.FC<ReservationPieChartProps> = ({
  reservationData,
  showLegend = true,
}) => {
  const chartData = reservationData
    .filter(item => item.percent > 0)
    .map(item => ({
      name: item.category,
      value: item.percent,
      shares: item.sharesOffered,
      isMarketMaker: item.isMarketMaker,
    }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 rounded-xl border border-s45-border shadow-lg">
          <p className="font-semibold text-s45-dark mb-1">{data.name}</p>
          <p className="text-sm text-gray-600">
            Allocation: <span className="font-bold">{data.value}%</span>
          </p>
          <p className="text-sm text-gray-600">
            Shares: <span className="font-bold">{data.shares.toLocaleString()}</span>
          </p>
          {data.isMarketMaker && (
            <p className="text-xs text-s45-accent mt-1 flex items-center gap-1">
              <Award size={10} />
              Market Maker
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

    if (percent < 0.05) return null; // Don't show label for very small slices

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        className="text-xs font-bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-s45-border shadow-sm p-6">
      <h3 className="font-bold text-s45-dark font-serif text-lg mb-6 flex items-center gap-2">
        <PieChart size={18} className="text-s45-teal" />
        Share Reservation
      </h3>

      <div className="flex flex-col lg:flex-row items-center gap-6">
        <div className="w-full lg:w-1/2">
          <ResponsiveContainer width="100%" height={300}>
            <RePieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomLabel}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </RePieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full lg:w-1/2 space-y-3">
          {reservationData.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <div>
                  <p className="text-sm font-semibold text-s45-dark flex items-center gap-1.5">
                    {item.category}
                    {item.isMarketMaker && (
                      <Award size={12} className="text-s45-accent" />
                    )}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.sharesOffered.toLocaleString()} shares
                    {item.maxAllottees && ` • Max ${item.maxAllottees} allottees`}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-s45-dark">{item.percent}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 p-3 bg-[#E6F9F5] border border-s45-teal/20 rounded-xl">
        <p className="text-xs text-s45-teal">
          <span className="font-semibold">Share Allocation:</span> The total issue is divided among different investor categories as per SEBI guidelines to ensure fair distribution across retail, institutional, and high net-worth investors.
        </p>
      </div>
    </div>
  );
};

export default ReservationPieChart;
