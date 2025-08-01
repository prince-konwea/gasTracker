import { useState, useEffect, useCallback } from 'react';
import { GasData } from '../types/gas';
import { simulateGasData, generateNewBlock, calculateGasPriceTiers } from '../utils/gasSimulation';

export function useGasData() {
  const [gasData, setGasData] = useState<GasData>(() => simulateGasData());
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);

  const updateGasData = useCallback(() => {
    setGasData(prevData => {
      const latestBlock = prevData.blocks[prevData.blocks.length - 1];
      const newBlock = generateNewBlock(latestBlock);
      
      // Keep only the last 20 blocks
      const updatedBlocks = [...prevData.blocks.slice(1), newBlock];
      const currentBaseFee = newBlock.baseFeePerGas;
      const gasPriceTiers = calculateGasPriceTiers(currentBaseFee);
      
      return {
        currentBaseFee,
        blocks: updatedBlocks,
        gasPriceTiers,
        lastUpdated: Date.now(),
      };
    });
  }, []);

  const refreshData = useCallback(() => {
    updateGasData();
  }, [updateGasData]);

  const toggleAutoRefresh = useCallback(() => {
    setIsAutoRefresh(prev => !prev);
  }, []);

  // Auto-refresh every 12 seconds (simulating Ethereum block time)
  useEffect(() => {
    if (!isAutoRefresh) return;
    
    const interval = setInterval(updateGasData, 12000);
    return () => clearInterval(interval);
  }, [isAutoRefresh, updateGasData]);

  return {
    gasData,
    isAutoRefresh,
    refreshData,
    toggleAutoRefresh,
  };
}