/**
 * VAT/Tax presets by country
 */
export interface VATPreset {
  country: string;
  rate: number;
}

export const VAT_PRESETS: VATPreset[] = [
  { country: 'Saudi Arabia', rate: 15 },
  { country: 'United Arab Emirates', rate: 5 },
  { country: 'Kuwait', rate: 0 },
  { country: 'Bahrain', rate: 10 },
  { country: 'Oman', rate: 5 },
  { country: 'Qatar', rate: 0 },
  { country: 'United Kingdom', rate: 20 },
  { country: 'Germany', rate: 19 },
  { country: 'France', rate: 20 },
  { country: 'Italy', rate: 22 },
  { country: 'Spain', rate: 21 },
  { country: 'Netherlands', rate: 21 },
  { country: 'Belgium', rate: 21 },
  { country: 'Sweden', rate: 25 },
  { country: 'Denmark', rate: 25 },
  { country: 'Norway', rate: 25 },
  { country: 'Finland', rate: 24 },
  { country: 'Poland', rate: 23 },
  { country: 'Austria', rate: 20 },
  { country: 'Switzerland', rate: 7.7 },
  { country: 'United States', rate: 0 },
  { country: 'Canada', rate: 5 },
  { country: 'Australia', rate: 10 },
  { country: 'New Zealand', rate: 15 },
  { country: 'Japan', rate: 10 },
  { country: 'China', rate: 13 },
  { country: 'India', rate: 18 },
  { country: 'Singapore', rate: 8 },
  { country: 'South Korea', rate: 10 },
  { country: 'Turkey', rate: 18 },
  { country: 'Brazil', rate: 17 },
  { country: 'Mexico', rate: 16 },
  { country: 'South Africa', rate: 15 },
  { country: 'Egypt', rate: 14 },
  { country: 'Israel', rate: 17 },
];

export const DEFAULT_VAT_COUNTRY = 'Saudi Arabia';
export const DEFAULT_VAT_RATE = 15;

export function getVATRateByCountry(country: string): number {
  const preset = VAT_PRESETS.find((p) => p.country === country);
  return preset ? preset.rate : DEFAULT_VAT_RATE;
}
