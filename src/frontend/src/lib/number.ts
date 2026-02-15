/**
 * Safe numeric parsing and formatting utilities to prevent NaN/Infinity in UI
 */

export function safeParseFloat(value: string): number {
  if (!value || value.trim() === '') return 0;
  const parsed = parseFloat(value);
  return isNaN(parsed) || !isFinite(parsed) ? 0 : parsed;
}

export function formatCurrency(value: number, currencyCode: string = 'SAR'): string {
  if (!isFinite(value) || isNaN(value)) return '0.00';
  
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  } catch (err) {
    // Fallback if currency code is invalid
    return value.toFixed(2);
  }
}

export function formatPercent(value: number): string {
  if (!isFinite(value) || isNaN(value)) return '0.00';
  return value.toFixed(2);
}
