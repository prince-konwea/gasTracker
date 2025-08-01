import React from 'react';
import { RefreshCw, Activity, TrendingUp, Clock } from 'lucide-react';
import { useGasData } from '../hooks/useGasData';
import { GasPriceChart } from './GasPriceChart';
import { GasPriceTier } from './GasPriceTier';

export function GasTracker() {
  const { gasData, isAutoRefresh, refreshData, toggleAutoRefresh } = useGasData();

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  const latestBlock = gasData.blocks[gasData.blocks.length - 1];
  const avgGasUsage = (gasData.blocks.reduce((sum, block) => sum + block.gasUsedRatio, 0) / gasData.blocks.length * 100);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Activity className="h-8 w-8 text-blue-400" />
              <div>
                <h1 className="text-2xl font-bold text-white"> Pk Gas Tracker</h1>
                {/* <p className="text-gray-400">Real-time gas price simulation with EIP-1559</p> */}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-400">Last Updated</p>
                <p className="text-white font-mono">{formatTimestamp(gasData.lastUpdated)}</p>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={toggleAutoRefresh}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isAutoRefresh 
                      ? 'bg-green-600 text-white hover:bg-green-700' 
                      : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                  }`}
                >
                  {isAutoRefresh ? 'Auto ON' : 'Auto OFF'}
                </button>
                
                <button
                  onClick={refreshData}
                  className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Current Base Fee</p>
                <p className="text-2xl font-bold text-white">{gasData.currentBaseFee} <span className="text-lg text-gray-400">gwei</span></p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-400" />
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Latest Block</p>
                <p className="text-2xl font-bold text-white">#{latestBlock.blockNumber.toLocaleString()}</p>
              </div>
              <Activity className="h-8 w-8 text-green-400" />
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center justify-between">
              {/* <div>
                <p className="text-gray-400 text-sm">Network Utilization</p>
                <p className="text-2xl font-bold text-white">{avgGasUsage.toFixed(1)}%</p>
              </div> */}
              <div className="h-8 w-8 rounded-full bg-yellow-400 flex items-center justify-center">
                <div className="h-4 w-4 bg-gray-800 rounded-full"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Block Time</p>
                <p className="text-2xl font-bold text-white">~12 <span className="text-lg text-gray-400">sec</span></p>
              </div>
              <Clock className="h-8 w-8 text-purple-400" />
            </div>
          </div>
        </div>

        {/* Gas Price Tiers */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Gas Price predictions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gasData.gasPriceTiers.map((tier) => (
              <GasPriceTier key={tier.name} tier={tier} />
            ))}
          </div>
        </div>

        {/* Chart
        <GasPriceChart blocks={gasData.blocks} /> */}

        {/* Recent Blocks Table */}
        <div className="mt-8 bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Recent Blocks</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Block</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Base Fee</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Gas Used</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-medium">Time</th>
                </tr>
              </thead>
              <tbody>
                {gasData.blocks.slice(-10).reverse().map((block) => (
                  <tr key={block.blockNumber} className="border-b border-gray-700 hover:bg-gray-750 transition-colors">
                    <td className="py-3 px-4 text-white font-mono">#{block.blockNumber.toLocaleString()}</td>
                    <td className="py-3 px-4 text-white font-mono">{block.baseFeePerGas} gwei</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-blue-400 h-2 rounded-full transition-all duration-300" 
                            style={{ width: `${block.gasUsedRatio * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-white text-sm">{(block.gasUsedRatio * 100).toFixed(1)}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-300 font-mono">{formatTimestamp(block.timestamp)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          {/* <p>This is a simulation using accurate Ethereum EIP-1559 gas fee mechanics.</p> */}
          {/* <p>Data is generated locally and does not represent real network conditions.</p> */}
        </div>
      </div>
    </div>
  );
}