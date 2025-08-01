import React from 'react';
import { GasPriceTier as GasPriceTierType } from '../types/gas';

interface GasPriceTierProps {
  tier: GasPriceTierType;
}

export function GasPriceTier({ tier }: GasPriceTierProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border-l-4 hover:bg-gray-750 transition-colors duration-200" 
         style={{ borderLeftColor: tier.color }}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-white">{tier.name}</h3>
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: tier.color }}></div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">Max Fee:</span>
          <span className="text-white font-mono font-medium">{tier.maxFeePerGas} gwei</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">Priority Fee:</span>
          <span className="text-gray-300 font-mono">{tier.priorityFee} gwei</span>
        </div>
        
        <div className="flex justify-between items-center pt-2 border-t border-gray-700">
          <span className="text-gray-400 text-sm">Est. Time:</span>
          <span className="text-white font-medium">{tier.estimatedWaitTime}</span>
        </div>
      </div>
    </div>
  );
}