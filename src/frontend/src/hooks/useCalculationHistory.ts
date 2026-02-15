import { useLocalStorageState } from './useLocalStorageState';
import { CalculationResults } from '@/lib/calculations';

export interface HistoryItem {
  id: string;
  timestamp: Date;
  cost: string;
  salePrice: string;
  salePriceA?: string;
  salePriceB?: string;
  isComparison: boolean;
  results: CalculationResults;
  resultsA?: CalculationResults;
  resultsB?: CalculationResults;
}

interface StoredHistoryItem extends Omit<HistoryItem, 'timestamp'> {
  timestamp: string;
}

export function useCalculationHistory() {
  const [storedHistory, setStoredHistory] = useLocalStorageState<StoredHistoryItem[]>('calc-history', []);

  const history: HistoryItem[] = storedHistory.map((item) => ({
    ...item,
    timestamp: new Date(item.timestamp),
  }));

  const addHistoryItem = (item: Omit<HistoryItem, 'id' | 'timestamp'>) => {
    const newItem: StoredHistoryItem = {
      ...item,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    setStoredHistory([newItem, ...storedHistory].slice(0, 50)); // Keep last 50
  };

  const clearHistory = () => {
    setStoredHistory([]);
  };

  return {
    history,
    addHistoryItem,
    clearHistory,
  };
}
