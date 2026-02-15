import { useState } from 'react';
import { CurrencyInput } from './CurrencyInput';
import { CalculationResults } from '@/lib/calculations';
import { formatCurrency, formatPercent } from '@/lib/number';
import { getValueColorClass } from '@/lib/valueColor';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ComparisonPanelProps {
  salePriceA: string;
  salePriceB: string;
  onSalePriceAChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSalePriceBChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  resultsA: CalculationResults;
  resultsB: CalculationResults;
  currencyCode: string;
  vatRate: number;
}

export function ComparisonPanel({ 
  salePriceA, 
  salePriceB, 
  onSalePriceAChange, 
  onSalePriceBChange, 
  resultsA, 
  resultsB,
  currencyCode,
  vatRate
}: ComparisonPanelProps) {
  const [showFullMetrics, setShowFullMetrics] = useState(false);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <CurrencyInput 
          id="salePriceA" 
          label="Sale Price A" 
          value={salePriceA} 
          onChange={onSalePriceAChange}
          currencyCode={currencyCode}
        />
        <CurrencyInput 
          id="salePriceB" 
          label="Sale Price B" 
          value={salePriceB} 
          onChange={onSalePriceBChange}
          currencyCode={currencyCode}
        />
      </div>

      {/* Compact Key Metrics Summary */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2 p-3 border border-border rounded-lg bg-card">
          <h4 className="font-medium text-xs text-primary">Option A</h4>
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-muted-foreground">Margin</span>
              <span className={`text-xs font-semibold ${getValueColorClass(resultsA.margin)}`}>
                {formatCurrency(resultsA.margin, currencyCode)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-muted-foreground">Profit %</span>
              <span className={`text-xs font-semibold ${getValueColorClass(resultsA.profitMarginPercent)}`}>
                {formatPercent(resultsA.profitMarginPercent)}%
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2 p-3 border border-border rounded-lg bg-card">
          <h4 className="font-medium text-xs text-primary">Option B</h4>
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-muted-foreground">Margin</span>
              <span className={`text-xs font-semibold ${getValueColorClass(resultsB.margin)}`}>
                {formatCurrency(resultsB.margin, currencyCode)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-muted-foreground">Profit %</span>
              <span className={`text-xs font-semibold ${getValueColorClass(resultsB.profitMarginPercent)}`}>
                {formatPercent(resultsB.profitMarginPercent)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Expand/Collapse Full Metrics */}
      <Button 
        variant="outline" 
        size="sm" 
        onClick={() => setShowFullMetrics(!showFullMetrics)}
        className="w-full h-8 text-xs"
      >
        {showFullMetrics ? (
          <>
            <ChevronUp className="h-3 w-3 mr-1" />
            Hide Full Metrics
          </>
        ) : (
          <>
            <ChevronDown className="h-3 w-3 mr-1" />
            Show Full Metrics
          </>
        )}
      </Button>

      {/* Full Metrics - Expandable */}
      {showFullMetrics && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-2 p-3 border border-border rounded-lg bg-card">
            <h4 className="font-medium text-xs text-primary mb-2">Option A - Full Details</h4>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Tax (VAT {vatRate}%)</span>
                <span className="text-xs font-medium">{formatCurrency(resultsA.tax, currencyCode)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Margin</span>
                <span className={`text-xs font-semibold ${getValueColorClass(resultsA.margin)}`}>
                  {formatCurrency(resultsA.margin, currencyCode)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Profit Margin %</span>
                <span className={`text-xs font-semibold ${getValueColorClass(resultsA.profitMarginPercent)}`}>
                  {formatPercent(resultsA.profitMarginPercent)}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Cash Margin</span>
                <span className={`text-xs font-medium ${getValueColorClass(resultsA.cashMargin)}`}>
                  {formatCurrency(resultsA.cashMargin, currencyCode)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Card Margin</span>
                <span className={`text-xs font-medium ${getValueColorClass(resultsA.cardMargin)}`}>
                  {formatCurrency(resultsA.cardMargin, currencyCode)}
                </span>
              </div>
              <div className="flex justify-between items-center pt-1 border-t border-border">
                <span className="text-[10px] text-muted-foreground">Tabby/Tamara Sale</span>
                <span className="text-xs font-medium">{formatCurrency(resultsA.tabbySalePrice, currencyCode)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Tabby/Tamara Margin</span>
                <span className={`text-xs font-medium ${getValueColorClass(resultsA.tabbyMargin)}`}>
                  {formatCurrency(resultsA.tabbyMargin, currencyCode)}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2 p-3 border border-border rounded-lg bg-card">
            <h4 className="font-medium text-xs text-primary mb-2">Option B - Full Details</h4>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Tax (VAT {vatRate}%)</span>
                <span className="text-xs font-medium">{formatCurrency(resultsB.tax, currencyCode)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Margin</span>
                <span className={`text-xs font-semibold ${getValueColorClass(resultsB.margin)}`}>
                  {formatCurrency(resultsB.margin, currencyCode)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Profit Margin %</span>
                <span className={`text-xs font-semibold ${getValueColorClass(resultsB.profitMarginPercent)}`}>
                  {formatPercent(resultsB.profitMarginPercent)}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Cash Margin</span>
                <span className={`text-xs font-medium ${getValueColorClass(resultsB.cashMargin)}`}>
                  {formatCurrency(resultsB.cashMargin, currencyCode)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Card Margin</span>
                <span className={`text-xs font-medium ${getValueColorClass(resultsB.cardMargin)}`}>
                  {formatCurrency(resultsB.cardMargin, currencyCode)}
                </span>
              </div>
              <div className="flex justify-between items-center pt-1 border-t border-border">
                <span className="text-[10px] text-muted-foreground">Tabby/Tamara Sale</span>
                <span className="text-xs font-medium">{formatCurrency(resultsB.tabbySalePrice, currencyCode)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-muted-foreground">Tabby/Tamara Margin</span>
                <span className={`text-xs font-medium ${getValueColorClass(resultsB.tabbyMargin)}`}>
                  {formatCurrency(resultsB.tabbyMargin, currencyCode)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
