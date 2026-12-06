/**
 * Formatting helpers for Indian Rupee (INR) and USD display across dashboards.
 */

export function formatCurrency(amountInr, currency = 'INR', usdRate = 84) {
  const value = Number(amountInr || 0);
  if (currency === 'USD') {
    const usd = Math.round(value / usdRate);
    return `$${usd.toLocaleString('en-US')}`;
  }
  return `₹${value.toLocaleString('en-IN')}`;
}

export function formatLakhs(amountInr, currency = 'INR', usdRate = 84) {
  const value = Number(amountInr || 0);
  if (currency === 'USD') {
    const usd = value / usdRate;
    return `$${(usd / 1000).toFixed(1)}K`;
  }
  return `₹${(value / 100000).toFixed(1)}L`;
}
