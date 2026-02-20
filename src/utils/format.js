export const fmt = (v) => {
  if (Math.abs(v) >= 1e6) return `$${(v/1e6).toFixed(2)}M`;
  if (Math.abs(v) >= 1e3) return `$${(v/1e3).toFixed(1)}K`;
  return `$${v.toFixed(0)}`;
};

export const fmtPrice = (v) =>
  v >= 1000
    ? `$${v.toLocaleString("en-US", { maximumFractionDigits: 0 })}`
    : `$${v.toFixed(2)}`;

export const pct = (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)}%`;
