import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalculationResults } from '@/lib/calculations';
import { formatCurrency, formatPercent } from '@/lib/number';
import { getValueColorClass } from '@/lib/valueColor';

interface KeyResultsSummaryProps {
  results: CalculationResults;
  currencyCode: string;
  vatRate: number;
}

export function KeyResultsSummary({ results, currencyCode, vatRate }: KeyResultsSummaryProps) {
  return (
    <Card className="compact-card">
      <CardHeader className="compact-card-header">
        <CardTitle className="text-base">Key Results</CardTitle>
      </CardHeader>
      <CardContent className="compact-card-content space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Tax (VAT {vatRate}%)</span>
          <span className="text-base font-semibold">{formatCurrency(results.tax, currencyCode)}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Margin</span>
          <span className={`text-base font-semibold ${getValueColorClass(results.margin)}`}>
            {formatCurrency(results.margin, currencyCode)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Profit Margin %</span>
          <span className={`text-base font-semibold ${getValueColorClass(results.profitMarginPercent)}`}>
            {formatPercent(results.profitMarginPercent)}%
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
