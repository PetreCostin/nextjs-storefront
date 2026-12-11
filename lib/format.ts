const ron = new Intl.NumberFormat('ro-RO', { style: 'currency', currency: 'RON' });

/** Prices are stored as integers in bani (1 RON = 100 bani) to avoid float errors. */
export function formatPrice(bani: number): string {
  return ron.format(bani / 100);
}
