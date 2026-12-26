// Indian number formatting: lakh-crore comma style (₹1,00,000).

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const inrExact = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** ₹36,500 — rounded, for headline numbers. */
export function formatRupees(value) {
  return inr.format(Math.round(value));
}

/** ₹1,234.56 — exact, for table rows. */
export function formatRupeesExact(value) {
  return inrExact.format(value);
}

/** 14.2% — one decimal place. */
export function formatPercent(value) {
  return `${value.toFixed(1)}%`;
}
