import { safeParseFloat } from './number';

export interface CalculationResults {
  tax: number;
  margin: number;
  cashMargin: number;
  cardMargin: number;
  tabbySalePrice: number;
  tabbyMargin: number;
  profitMarginPercent: number;
}

/**
 * Compute all pricing calculations for a given cost, sale price, and VAT rate
 * @param costStr - Cost as string
 * @param salePriceStr - Sale price as string
 * @param vatRate - VAT rate as percentage (e.g., 15 for 15%)
 */
export function calculateResults(costStr: string, salePriceStr: string, vatRate: number = 15): CalculationResults {
  const cost = safeParseFloat(costStr);
  const salePrice = safeParseFloat(salePriceStr);
  const r = vatRate / 100; // Convert percentage to decimal (e.g., 15% -> 0.15)

  // Tax = Sale Price × r
  const tax = salePrice * r;

  // Margin = (Sale Price ÷ (1 + r)) − Cost
  const margin = salePrice / (1 + r) - cost;

  // Cash Margin = Margin
  const cashMargin = margin;

  // Card Margin = Margin − (Sale Price × 0.025)
  const cardMargin = margin - salePrice * 0.025;

  // Tabby/Tamara Sale Price = Sale Price × 1.08
  const tabbySalePrice = salePrice * 1.08;

  // Tabby/Tamara Margin = (Tabby/Tamara Sale Price ÷ (1 + r)) − Cost
  const tabbyMargin = tabbySalePrice / (1 + r) - cost;

  // Profit Margin % = (Margin ÷ (Sale Price ÷ (1 + r))) × 100
  const salePriceExclTax = salePrice / (1 + r);
  const profitMarginPercent = salePriceExclTax > 0 ? (margin / salePriceExclTax) * 100 : 0;

  return {
    tax,
    margin,
    cashMargin,
    cardMargin,
    tabbySalePrice,
    tabbyMargin,
    profitMarginPercent,
  };
}
