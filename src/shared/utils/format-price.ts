/** "50EUR", or the word for "free" when there is nothing to pay. `unit` follows the number without a space. */
export function formatPrice(value: number | null | undefined, free: string, unit = 'EUR'): string {
  return value && value > 0 ? `${value}${unit}` : free;
}
