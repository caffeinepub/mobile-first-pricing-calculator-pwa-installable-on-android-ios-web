import { CalculationResults } from './calculations';
import { formatCurrency, formatPercent } from './number';

export interface ShareData {
  cost: string;
  salePrice: string;
  results: CalculationResults;
  timestamp: Date;
  currencyCode: string;
  vatRate: number;
}

export interface ComparisonShareData {
  cost: string;
  salePriceA: string;
  salePriceB: string;
  resultsA: CalculationResults;
  resultsB: CalculationResults;
  timestamp: Date;
  currencyCode: string;
  vatRate: number;
}

/**
 * Generate a human-readable summary for sharing
 */
export function generateShareText(data: ShareData): string {
  const { cost, salePrice, results, timestamp, currencyCode, vatRate } = data;
  const dateStr = timestamp.toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return `Pricing Calculator - ${dateStr}

Cost: ${formatCurrency(parseFloat(cost) || 0, currencyCode)}
Sale Price: ${formatCurrency(parseFloat(salePrice) || 0, currencyCode)}

Tax (VAT ${vatRate}%): ${formatCurrency(results.tax, currencyCode)}
Margin: ${formatCurrency(results.margin, currencyCode)}
Profit Margin: ${formatPercent(results.profitMarginPercent)}%

Cash Margin: ${formatCurrency(results.cashMargin, currencyCode)}
Card Margin: ${formatCurrency(results.cardMargin, currencyCode)}

Tabby/Tamara Sale Price: ${formatCurrency(results.tabbySalePrice, currencyCode)}
Tabby/Tamara Margin: ${formatCurrency(results.tabbyMargin, currencyCode)}`;
}

/**
 * Generate a comparison summary for sharing
 */
export function generateComparisonShareText(data: ComparisonShareData): string {
  const { cost, salePriceA, salePriceB, resultsA, resultsB, timestamp, currencyCode, vatRate } = data;
  const dateStr = timestamp.toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return `Pricing Calculator - Comparison - ${dateStr}

Cost: ${formatCurrency(parseFloat(cost) || 0, currencyCode)}

Option A - Sale Price: ${formatCurrency(parseFloat(salePriceA) || 0, currencyCode)}
  Tax (VAT ${vatRate}%): ${formatCurrency(resultsA.tax, currencyCode)}
  Margin: ${formatCurrency(resultsA.margin, currencyCode)}
  Profit Margin: ${formatPercent(resultsA.profitMarginPercent)}%
  Cash Margin: ${formatCurrency(resultsA.cashMargin, currencyCode)}
  Card Margin: ${formatCurrency(resultsA.cardMargin, currencyCode)}

Option B - Sale Price: ${formatCurrency(parseFloat(salePriceB) || 0, currencyCode)}
  Tax (VAT ${vatRate}%): ${formatCurrency(resultsB.tax, currencyCode)}
  Margin: ${formatCurrency(resultsB.margin, currencyCode)}
  Profit Margin: ${formatPercent(resultsB.profitMarginPercent)}%
  Cash Margin: ${formatCurrency(resultsB.cashMargin, currencyCode)}
  Card Margin: ${formatCurrency(resultsB.cardMargin, currencyCode)}`;
}

/**
 * Share via Web Share API or fallback to clipboard
 */
export async function shareOrCopy(text: string): Promise<{ success: boolean; method: 'share' | 'clipboard' }> {
  // Try Web Share API first
  if (navigator.share) {
    try {
      await navigator.share({ text });
      return { success: true, method: 'share' };
    } catch (err) {
      // User cancelled or share failed, fall through to clipboard
      if ((err as Error).name === 'AbortError') {
        return { success: false, method: 'share' };
      }
    }
  }

  // Fallback to clipboard
  try {
    await navigator.clipboard.writeText(text);
    return { success: true, method: 'clipboard' };
  } catch (err) {
    return { success: false, method: 'clipboard' };
  }
}
