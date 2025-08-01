import { Block, GasData, GasPriceTier } from '../types/gas';

export function calculateMaxFee(baseFee: number, priorityFee: number): number {
  return baseFee + priorityFee;
}

export function calculateNextBaseFee(prevBaseFee: number, gasUsedRatio: number): number {
  const maxChangeDenominator = 8; // 12.5% max change
  const targetGasUsed = 0.5; // 50% target utilization
  

  const delta = prevBaseFee * ((gasUsedRatio - targetGasUsed) / targetGasUsed) / maxChangeDenominator;
  

  return Math.max(1, prevBaseFee + delta);
}

export function generateRandomGasUsedRatio(): number {

  const rand = Math.random();
  
  if (rand < 0.1) {

    return 0.2 + Math.random() * 0.2;
  } else if (rand < 0.8) {

    return 0.4 + Math.random() * 0.4;
  } else {

    return 0.8 + Math.random() * 0.2;
  }
}

export function generateInitialBlocks(): Block[] {
  const blocks: Block[] = [];
  const currentBlockNumber = 18500000; // Approximate current block
  let currentBaseFee = 15; // Start with 15 gwei base fee
  
  for (let i = 19; i >= 0; i--) {
    const gasUsedRatio = generateRandomGasUsedRatio();
    
    blocks.push({
      blockNumber: currentBlockNumber - i,
      baseFeePerGas: Math.round(currentBaseFee * 100) / 100, // Round to 2 decimals
      gasUsedRatio,
      timestamp: Date.now() - (i * 12000), // 12 seconds per block
    });
    
    // Calculate next base fee for the next iteration
    currentBaseFee = calculateNextBaseFee(currentBaseFee, gasUsedRatio);
  }
  
  return blocks;
}

export function generateNewBlock(prevBlock: Block): Block {
  const gasUsedRatio = generateRandomGasUsedRatio();
  const newBaseFee = calculateNextBaseFee(prevBlock.baseFeePerGas, prevBlock.gasUsedRatio);
  
  return {
    blockNumber: prevBlock.blockNumber + 1,
    baseFeePerGas: Math.round(newBaseFee * 100) / 100,
    gasUsedRatio,
    timestamp: Date.now(),
  };
}

export function calculateGasPriceTiers(currentBaseFee: number): GasPriceTier[] {
  const priorityFees = {
    Low: 1,    // 1 gwei
    Average: 2, // 2 gwei  
    High: 3,   // 3 gwei
  };
  
  const waitTimes = {
    Low: '~2-3 minutes',
    Average: '~1-2 minutes',
    High: '~15-30 seconds',
  };
  
  const colors = {
    Low: '#10B981',    // green
    Average: '#F59E0B', // yellow
    High: '#EF4444',   // red
  };
  
  return [
    {
      name: 'Low',
      priorityFee: priorityFees.Low,
      maxFeePerGas: Math.round(calculateMaxFee(currentBaseFee, priorityFees.Low) * 100) / 100,
      estimatedWaitTime: waitTimes.Low,
      color: colors.Low,
    },
    {
      name: 'Average',
      priorityFee: priorityFees.Average,
      maxFeePerGas: Math.round(calculateMaxFee(currentBaseFee, priorityFees.Average) * 100) / 100,
      estimatedWaitTime: waitTimes.Average,
      color: colors.Average,
    },
    {
      name: 'High',
      priorityFee: priorityFees.High,
      maxFeePerGas: Math.round(calculateMaxFee(currentBaseFee, priorityFees.High) * 100) / 100,
      estimatedWaitTime: waitTimes.High,
      color: colors.High,
    },
  ];
}

export function simulateGasData(): GasData {
  const blocks = generateInitialBlocks();
  const currentBaseFee = blocks[blocks.length - 1].baseFeePerGas;
  const gasPriceTiers = calculateGasPriceTiers(currentBaseFee);
  
  return {
    currentBaseFee,
    blocks,
    gasPriceTiers,
    lastUpdated: Date.now(),
  };
}