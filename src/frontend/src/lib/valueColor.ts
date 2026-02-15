/**
 * Returns Tailwind color classes based on numeric value sign
 */
export function getValueColorClass(value: number): string {
  if (value < 0) return 'text-red-600 dark:text-red-400';
  if (value > 0) return 'text-green-600 dark:text-green-400';
  return '';
}
