import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface CurrencyInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  currencyCode?: string;
}

export function CurrencyInput({ id, label, value, onChange, placeholder = '0.00', currencyCode = 'SAR' }: CurrencyInputProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs">{label}</Label>
      <div className="relative">
        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-medium min-w-[2.5rem]">
          {currencyCode}
        </span>
        <Input
          id={id}
          type="text"
          inputMode="decimal"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="h-9 text-sm pl-14"
        />
      </div>
    </div>
  );
}
