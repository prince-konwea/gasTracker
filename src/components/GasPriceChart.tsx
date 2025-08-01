import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Block } from '../types/gas';

interface GasPriceChartProps {
  blocks: Block[];
}

interface ChartDataPoint {
  blockNumber: number;
  baseFee: number;
  gasUsed: number;
  time: string;
}

export function GasPriceChart({ blocks }: GasPriceChartProps) {
  const chartData: ChartDataPoint[] = blocks.map(block => ({
    blockNumber: block.blockNumber,
    baseFee: block.baseFeePerGas,
    gasUsed: block.gasUsedRatio * 100,
    time: new Date(block.timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    }),
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || !payload.length) return null;

    const data = payload[0].payload;
    return (
      <div className="bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-600">
        <p className="text-gray-300 text-sm mb-1">Block #{label}</p>
        <p className="text-blue-400 font-medium">
          Base Fee: {data.baseFee} gwei
        </p>
        <p className="text-green-400 text-sm">
          Gas Used: {data.gasUsed.toFixed(1)}%
        </p>
        <p className="text-gray-400 text-xs">
          {data.time}
        </p>
      </div>
    );
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-white mb-4">Gas Price Trend</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="blockNumber"
              stroke="#9CA3AF"
              fontSize={12}
              tickFormatter={(value) => `${value.toString().slice(-3)}`}
            />
            <YAxis 
              stroke="#9CA3AF"
              fontSize={12}
              label={{ value: 'Base Fee (gwei)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle' } }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="baseFee" 
              stroke="#3B82F6" 
              strokeWidth={2}
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#3B82F6', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 text-sm text-gray-400">
        <p>Last 20 blocks • Updates every ~12 seconds</p>
      </div>
    </div>
  );
}