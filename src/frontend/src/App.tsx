import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Calculator, RotateCcw, History, Bookmark, Share2 } from 'lucide-react';
import { CurrencyInput } from '@/components/CurrencyInput';
import { CompactSection } from '@/components/CompactSection';
import { CostPresets } from '@/components/CostPresets';
import { HistoryPanel } from '@/components/HistoryPanel';
import { ComparisonPanel } from '@/components/ComparisonPanel';
import { ShareExport } from '@/components/ShareExport';
import { KeyResultsSummary } from '@/components/KeyResultsSummary';
import { calculateResults } from '@/lib/calculations';
import { formatCurrency, formatPercent } from '@/lib/number';
import { getValueColorClass } from '@/lib/valueColor';
import { useCalculationHistory } from '@/hooks/useCalculationHistory';
import { useLocalStorageState } from '@/hooks/useLocalStorageState';
import { CURRENCIES, DEFAULT_CURRENCY } from '@/lib/currencies';
import { VAT_PRESETS, DEFAULT_VAT_COUNTRY, getVATRateByCountry } from '@/lib/vatPresets';

function App() {
  const [cost, setCost] = useState<string>('');
  const [salePrice, setSalePrice] = useState<string>('');
  const [salePriceA, setSalePriceA] = useState<string>('');
  const [salePriceB, setSalePriceB] = useState<string>('');
  const [isComparisonMode, setIsComparisonMode] = useState(false);

  // Currency and VAT settings with localStorage persistence
  const [currencyCode, setCurrencyCode] = useLocalStorageState<string>('pricing-calculator-currency', DEFAULT_CURRENCY);
  const [vatCountry, setVatCountry] = useLocalStorageState<string>('pricing-calculator-vat-country', DEFAULT_VAT_COUNTRY);
  const [vatRate, setVatRate] = useLocalStorageState<number>('pricing-calculator-vat-rate', getVATRateByCountry(DEFAULT_VAT_COUNTRY));

  const { addHistoryItem } = useCalculationHistory();

  const results = calculateResults(cost, isComparisonMode ? '0' : salePrice, vatRate);
  const resultsA = calculateResults(cost, salePriceA, vatRate);
  const resultsB = calculateResults(cost, salePriceB, vatRate);

  const handleInputChange = (setter: (value: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setter(value);
    }
  };

  const handleClear = () => {
    setCost('');
    setSalePrice('');
    setSalePriceA('');
    setSalePriceB('');
  };

  const handleVatCountryChange = (country: string) => {
    setVatCountry(country);
    setVatRate(getVATRateByCountry(country));
  };

  const handleVatRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      const rate = parseFloat(value) || 0;
      setVatRate(Math.min(100, Math.max(0, rate)));
    }
  };

  const handleSaveToHistory = () => {
    if (!cost || cost === '0') return;

    if (isComparisonMode) {
      if (!salePriceA && !salePriceB) return;
      addHistoryItem({
        cost,
        salePrice: '',
        salePriceA,
        salePriceB,
        isComparison: true,
        results,
        resultsA,
        resultsB,
      });
    } else {
      if (!salePrice) return;
      addHistoryItem({
        cost,
        salePrice,
        isComparison: false,
        results,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container mx-auto px-3 py-3">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            <h1 className="text-lg font-semibold text-foreground">Pricing Calculator</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-3 py-3 max-w-2xl">
        <div className="space-y-3">
          {/* Inputs Section */}
          <Card className="compact-card">
            <CardHeader className="compact-card-header">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Inputs</CardTitle>
                <Button variant="outline" size="sm" onClick={handleClear} className="h-7 text-xs">
                  <RotateCcw className="h-3 w-3 mr-1" />
                  Clear
                </Button>
              </div>
            </CardHeader>
            <CardContent className="compact-card-content space-y-3">
              {/* Settings Group */}
              <div className="p-3 bg-muted/30 rounded-lg space-y-3">
                <h3 className="text-xs font-medium text-foreground">Settings</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Currency Selector */}
                  <div className="space-y-1.5">
                    <Label htmlFor="currency" className="text-xs">Currency</Label>
                    <Select value={currencyCode} onValueChange={setCurrencyCode}>
                      <SelectTrigger id="currency" className="h-9 text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="max-h-[min(var(--radix-select-content-available-height,300px),300px)]">
                        {CURRENCIES.map((currency) => (
                          <SelectItem key={currency.code} value={currency.code}>
                            {currency.code} - {currency.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* VAT Country Preset */}
                  <div className="space-y-1.5">
                    <Label htmlFor="vat-country" className="text-xs">VAT / Tax Country</Label>
                    <Select value={vatCountry} onValueChange={handleVatCountryChange}>
                      <SelectTrigger id="vat-country" className="h-9 text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="max-h-[min(var(--radix-select-content-available-height,300px),300px)]">
                        {VAT_PRESETS.map((preset) => (
                          <SelectItem key={preset.country} value={preset.country}>
                            {preset.country} ({preset.rate}%)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* VAT Rate Override */}
                <div className="space-y-1.5">
                  <Label htmlFor="vat-rate" className="text-xs">VAT / Tax Rate (%)</Label>
                  <Input
                    id="vat-rate"
                    type="text"
                    inputMode="decimal"
                    placeholder="15"
                    value={vatRate}
                    onChange={handleVatRateChange}
                    className="h-9 text-sm"
                  />
                  <p className="text-[10px] text-muted-foreground">
                    Adjust the rate manually if needed (0-100%)
                  </p>
                </div>
              </div>

              {/* Pricing Inputs */}
              <div className="space-y-3">
                <CurrencyInput 
                  id="cost" 
                  label="Cost" 
                  value={cost} 
                  onChange={handleInputChange(setCost)}
                  currencyCode={currencyCode}
                />

                <div className="flex items-center space-x-2 py-1">
                  <Switch id="comparison-mode" checked={isComparisonMode} onCheckedChange={setIsComparisonMode} />
                  <Label htmlFor="comparison-mode" className="text-xs cursor-pointer">
                    Comparison Mode
                  </Label>
                </div>

                {isComparisonMode ? (
                  <ComparisonPanel
                    salePriceA={salePriceA}
                    salePriceB={salePriceB}
                    onSalePriceAChange={handleInputChange(setSalePriceA)}
                    onSalePriceBChange={handleInputChange(setSalePriceB)}
                    resultsA={resultsA}
                    resultsB={resultsB}
                    currencyCode={currencyCode}
                    vatRate={vatRate}
                  />
                ) : (
                  <CurrencyInput 
                    id="salePrice" 
                    label="Sale Price" 
                    value={salePrice} 
                    onChange={handleInputChange(setSalePrice)}
                    currencyCode={currencyCode}
                  />
                )}
              </div>
            </CardContent>
          </Card>

          {/* Key Results Summary - Only show in normal mode */}
          {!isComparisonMode && (
            <KeyResultsSummary results={results} currencyCode={currencyCode} vatRate={vatRate} />
          )}

          {/* Quick Actions */}
          <div className="flex gap-2">
            <Button variant="default" size="sm" className="flex-1 h-9 text-sm" onClick={handleSaveToHistory} disabled={!cost || cost === '0'}>
              <Bookmark className="h-3 w-3 mr-1.5" />
              Save to History
            </Button>
          </div>

          {/* Detailed Results - Only show in normal mode, collapsible */}
          {!isComparisonMode && (
            <>
              <CompactSection title="Tax Details" defaultOpen={false} compact>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Tax (VAT {vatRate}%)</span>
                    <span className="text-base font-semibold">{formatCurrency(results.tax, currencyCode)}</span>
                  </div>
                </div>
              </CompactSection>

              <CompactSection title="Margin Details" defaultOpen={false} compact>
                <div className="space-y-2">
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
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Cash Margin</span>
                    <span className={`text-base font-semibold ${getValueColorClass(results.cashMargin)}`}>
                      {formatCurrency(results.cashMargin, currencyCode)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Card Margin</span>
                    <span className={`text-base font-semibold ${getValueColorClass(results.cardMargin)}`}>
                      {formatCurrency(results.cardMargin, currencyCode)}
                    </span>
                  </div>
                </div>
              </CompactSection>

              <CompactSection title="Tabby/Tamara Details" defaultOpen={false} compact>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Sale Price</span>
                    <span className="text-base font-semibold">{formatCurrency(results.tabbySalePrice, currencyCode)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Margin</span>
                    <span className={`text-base font-semibold ${getValueColorClass(results.tabbyMargin)}`}>
                      {formatCurrency(results.tabbyMargin, currencyCode)}
                    </span>
                  </div>
                </div>
              </CompactSection>
            </>
          )}

          {/* Cost Presets - Collapsed by default */}
          <CompactSection title="Quick Presets" icon={<Bookmark className="h-4 w-4 text-primary" />} defaultOpen={false} compact>
            <CostPresets currentCost={cost} onApplyPreset={setCost} />
          </CompactSection>

          {/* History - Collapsed by default */}
          <CompactSection title="Calculation History" icon={<History className="h-4 w-4 text-primary" />} defaultOpen={false} compact>
            <HistoryPanel currencyCode={currencyCode} vatRate={vatRate} />
          </CompactSection>

          {/* Share/Export - Collapsed by default */}
          <CompactSection title="Share / Export" icon={<Share2 className="h-4 w-4 text-primary" />} defaultOpen={false} compact>
            <ShareExport
              data={
                isComparisonMode
                  ? {
                      cost,
                      salePriceA,
                      salePriceB,
                      resultsA,
                      resultsB,
                      timestamp: new Date(),
                      currencyCode,
                      vatRate,
                    }
                  : {
                      cost,
                      salePrice,
                      results,
                      timestamp: new Date(),
                      currencyCode,
                      vatRate,
                    }
              }
              isComparison={isComparisonMode}
            />
          </CompactSection>
        </div>
      </main>

      <footer className="border-t border-border mt-8 py-4">
        <div className="container mx-auto px-3 text-center text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} · Built with love using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'pricing-calculator')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
