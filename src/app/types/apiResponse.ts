export interface apiResponse {
  operationalCosts: {
    costPerKm: number;
    fixedMonthlyCost: number;
    totalMonthlyCost: number;
  };
  requiredPrice: {
    requiredPricePerKm: number;
    breakEvenPricePerKm: number;
  };
  viability: {
    monthlyRevenue: number;
    taxes: number;
    grossProfit: number;
    netProfit: number;
    breakEvenKm: number;
    isViable: boolean;
  };
}
