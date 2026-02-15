import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, X } from 'lucide-react';
import { useCostPresets } from '@/hooks/useCostPresets';
import { formatCurrency } from '@/lib/number';

interface CostPresetsProps {
  currentCost: string;
  onApplyPreset: (cost: string) => void;
}

export function CostPresets({ currentCost, onApplyPreset }: CostPresetsProps) {
  const { presets, addPreset, removePreset } = useCostPresets();

  const handleAddCurrent = () => {
    if (currentCost && currentCost.trim() !== '' && currentCost !== '0') {
      addPreset(currentCost);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Quick cost presets</p>
        <Button variant="outline" size="sm" onClick={handleAddCurrent} disabled={!currentCost || currentCost === '0'}>
          <Plus className="h-3 w-3 mr-1" />
          Add Current
        </Button>
      </div>
      {presets.length === 0 ? (
        <p className="text-xs text-muted-foreground italic">No presets saved yet</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {presets.map((preset) => (
            <Badge
              key={preset}
              variant="secondary"
              className="cursor-pointer hover:bg-accent group relative pr-7"
              onClick={() => onApplyPreset(preset)}
            >
              {formatCurrency(parseFloat(preset))}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removePreset(preset);
                }}
                className="absolute right-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
