export interface LotCardProp {
  delta: string;
  riskAmount: string;
  sl: string;
  lotSize: string;
}

export interface LotCalculationResult {
  optionSLPoints: number;
  approxQuantity: number;
  lot: number;
  totalQuantity: number;
  actualRisk: number;
  riskDifference: number;
}
