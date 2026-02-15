import { useState } from 'react';
import { useCalculationHistory, HistoryItem } from '@/hooks/useCalculationHistory';
import { Button } from '@/components/ui/button';
import { Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { formatCurrency, formatPercent } from '@/lib/number';
import { getValueColorClass } from '@/lib/valueColor';

interface HistoryPanelProps {
  currencyCode: string;
  vatRate: number;
}

export function HistoryPanel({ currencyCode, vatRate }: HistoryPanelProps) {
  const { history, clearHistory } = useCalculationHistory();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (history.length === 0) {
    return <p className="text-sm text-muted-foreground italic">No calculations saved yet</p>;
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{history.length} saved calculation(s)</p>
        <Button variant="outline" size="sm" onClick={clearHistory}>
          <Trash2 className="h-3 w-3 mr-1" />
          Clear All
        </Button>
      </div>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {history.map((item) => (
          <HistoryItemCard 
            key={item.id} 
            item={item} 
            isExpanded={expandedId === item.id} 
            onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
            currencyCode={currencyCode}
            vatRate={vatRate}
          />
        ))}
      </div>
    </div>
  );
}

function HistoryItemCard({ 
  item, 
  isExpanded, 
  onToggle,
  currencyCode,
  vatRate
}: { 
  item: HistoryItem; 
  isExpanded: boolean; 
  onToggle: () => void;
  currencyCode: string;
  vatRate: number;
}) {
  const dateStr = item.timestamp.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <div className="border border-border rounded-lg p-3 bg-card hover:bg-accent/50 transition-colors">
      <button onClick={onToggle} className="w-full text-left">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground mb-1">{dateStr}</p>
            {item.isComparison ? (
              <div className="text-sm space-y-1">
                <p>
                  <span className="text-muted-foreground">Cost:</span> <span className="font-medium">{formatCurrency(parseFloat(item.cost), currencyCode)}</span>
                </p>
                <p>
                  <span className="text-muted-foreground">A:</span> <span className="font-medium">{formatCurrency(parseFloat(item.salePriceA || '0'), currencyCode)}</span>
                  <span className="text-muted-foreground ml-2">vs</span> <span className="text-muted-foreground ml-2">B:</span>{' '}
                  <span className="font-medium">{formatCurrency(parseFloat(item.salePriceB || '0'), currencyCode)}</span>
                </p>
              </div>
            ) : (
              <div className="text-sm">
                <span className="text-muted-foreground">Cost:</span> <span className="font-medium">{formatCurrency(parseFloat(item.cost), currencyCode)}</span>
                <span className="text-muted-foreground mx-2">→</span>
                <span className="text-muted-foreground">Sale:</span> <span className="font-medium">{formatCurrency(parseFloat(item.salePrice), currencyCode)}</span>
              </div>
            )}
          </div>
          {isExpanded ? <ChevronUp className="h-4 w-4 text-muted-foreground flex-shrink-0" /> : <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />}
        </div>
      </button>
      {isExpanded && (
        <div className="mt-3 pt-3 border-t border-border space-y-2 text-sm">
          {item.isComparison && item.resultsA && item.resultsB ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-medium mb-2">Option A</p>
                <ResultsDisplay results={item.resultsA} currencyCode={currencyCode} vatRate={vatRate} />
              </div>
              <div>
                <p className="font-medium mb-2">Option B</p>
                <ResultsDisplay results={item.resultsB} currencyCode={currencyCode} vatRate={vatRate} />
              </div>
            </div>
          ) : (
            <ResultsDisplay results={item.results} currencyCode={currencyCode} vatRate={vatRate} />
          )}
        </div>
      )}
    </div>
  );
}

function ResultsDisplay({ results, currencyCode, vatRate }: { results: any; currencyCode: string; vatRate: number }) {
  return (
    <div className="space-y-1 text-xs">
      <div className="flex justify-between">
        <span className="text-muted-foreground">Tax (VAT {vatRate}%):</span>
        <span>{formatCurrency(results.tax, currencyCode)}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Margin:</span>
        <span className={getValueColorClass(results.margin)}>
          {formatCurrency(results.margin, currencyCode)}
        </span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Profit %:</span>
        <span className={getValueColorClass(results.profitMarginPercent)}>
          {formatPercent(results.profitMarginPercent)}%
        </span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Cash:</span>
        <span className={getValueColorClass(results.cashMargin)}>
          {formatCurrency(results.cashMargin, currencyCode)}
        </span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Card:</span>
        <span className={getValueColorClass(results.cardMargin)}>
          {formatCurrency(results.cardMargin, currencyCode)}
        </span>
      </div>
    </div>
  );
}
