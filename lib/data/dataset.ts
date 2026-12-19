// Type definitions and exports for MetroMart x HSIC Dashboard
import analyticsData from './analytics-data.json';

export interface PaymentSoW {
  paymentMethod: string;
  fy2025: number;
  fy2026: number;
  changePp: number;
}

export interface MonthlySoWPoint {
  fiscalYear: string;
  monthName: string;
  date: string;
  totalSpend: number;
  customers: number;
  [key: string]: string | number | null;
}

export interface YoYMonthlyComparison {
  month: string;
  fy2025_hsic_sow: number;
  fy2026_hsic_sow: number;
  hsic_change_pp: number;
  fy2025_wallet_sow: number;
  fy2026_wallet_sow: number;
  fy2025_cash_upi_sow: number;
  fy2026_cash_upi_sow: number;
  fy2025_debit_sow: number;
  fy2026_debit_sow: number;
  fy2025_other_card_sow: number;
  fy2026_other_card_sow: number;
}

export interface FinalGroup {
  id: string;
  name: string;
  strategy: string;
  codes: string;
  customers: number;
  prime: number;
  nonPrime: number;
  sowFy25: number | null;
  sowFy26: number | null;
  spendFy25M: number;
  spendFy26M: number;
  lostPoolM: number;
  mixFy26: string;
  sub?: string;
}

export interface MonthlyGroupPoint {
  group: string;
  month: string;
  hsicSowPct: number | null;
}

export const EXECUTIVE_OVERVIEW_DATA = analyticsData.EXECUTIVE_OVERVIEW_DATA;
export const CATEGORY_LOOKUP = analyticsData.CATEGORY_LOOKUP;
export const PAYMENT_LOOKUP = analyticsData.PAYMENT_LOOKUP;
export const OVERALL_SOW_CHANGE = analyticsData.OVERALL_SOW_CHANGE as PaymentSoW[];
export const DECLINING_COHORT_SOW_CHANGE = analyticsData.DECLINING_COHORT_SOW_CHANGE as PaymentSoW[];
export const FY25_MONTHLY_SOW = analyticsData.FY25_MONTHLY_SOW as MonthlySoWPoint[];
export const FY26_MONTHLY_SOW = analyticsData.FY26_MONTHLY_SOW as MonthlySoWPoint[];
export const YOY_MONTHLY_COMPARISON = analyticsData.YOY_MONTHLY_COMPARISON as YoYMonthlyComparison[];
export const EDA_CUSTOMER_DEMOGRAPHICS = analyticsData.EDA_CUSTOMER_DEMOGRAPHICS;
export const EDA_TRANSACTIONS = analyticsData.EDA_TRANSACTIONS;
export const DATA_EXPLORER_SAMPLES = analyticsData.DATA_EXPLORER_SAMPLES;

export const FIXED_COHORT_SUMMARY = analyticsData.FIXED_COHORT_SUMMARY;

// Final analysis: 20,779 customers, 4 strategy groups + healthy group
export const FINAL_DATA = analyticsData.FINAL_DATA as {
  portfolio: { customers: number; records: number; fixedCohort: number; decliners: number; healthy: number };
  groups: FinalGroup[];
  monthlyHsicSowByGroup: MonthlyGroupPoint[];
};

export * from "./strategy-config";
