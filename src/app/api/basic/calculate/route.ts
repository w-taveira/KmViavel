import { NextRequest, NextResponse } from "next/server";

const mockResponse = {
  operationalCosts: {
    costPerKm: 0.6263045454545455,
    fixedMonthlyCost: 638.3333333333333,
    totalMonthlyCost: 3769.856060606061,
  },
  requiredPrice: {
    requiredPricePerKm: 2.4192706374085686,
    breakEvenPricePerKm: 0.7539712121212121,
  },
  viability: {
    monthlyRevenue: 12096.353187042843,
    taxes: 2661.1977011494255,
    grossProfit: 8326.497126436781,
    netProfit: 5665.299425287356,
    breakEvenKm: 356.0208618544817,
    isViable: true,
  },
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    return NextResponse.json(mockResponse);
  } catch (error) {
    console.error(error);
  }
}
