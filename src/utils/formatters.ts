// ============================================================================
// FORMATTERS UTILITY
// ============================================================================

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatHSCode(code: string): string {
  const clean = code.replace(/\D/g, '');
  if (clean.length === 8) {
    return `${clean.slice(0, 4)}.${clean.slice(4, 6)}.${clean.slice(6, 8)}`;
  }
  if (clean.length === 6) {
    return `${clean.slice(0, 4)}.${clean.slice(4, 6)}`;
  }
  return code;
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}
