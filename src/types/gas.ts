export interface Block {
  blockNumber: number;
  baseFeePerGas: number; // in gwei
  gasUsedRatio: number; // 0-1 representing how full the block is
  timestamp: number;
}

export interface GasPriceTier {
  name: 'Low' | 'Average' | 'High';
  priorityFee: number; // in gwei
  maxFeePerGas: number; // in gwei
  estimatedWaitTime: string;
  color: string;
}

export interface GasData {
  currentBaseFee: number;
  blocks: Block[];
  gasPriceTiers: GasPriceTier[];
  lastUpdated: number;
}