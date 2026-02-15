import { useLocalStorageState } from './useLocalStorageState';

export function useCostPresets() {
  const [presets, setPresets] = useLocalStorageState<string[]>('cost-presets', []);

  const addPreset = (cost: string) => {
    const trimmed = cost.trim();
    if (!trimmed || trimmed === '0' || trimmed === '0.00') return;
    if (presets.includes(trimmed)) return;
    setPresets([...presets, trimmed]);
  };

  const removePreset = (cost: string) => {
    setPresets(presets.filter((p) => p !== cost));
  };

  return {
    presets,
    addPreset,
    removePreset,
  };
}
