export function formatPrice(value: number, transaction: "buy" | "rent"): string {
  if (transaction === "rent") {
    return `₹${new Intl.NumberFormat("en-IN").format(value)} / month`;
  }

  if (value >= 10_000_000) {
    return `₹${(value / 10_000_000).toFixed(value % 10_000_000 === 0 ? 0 : 2)} Cr`;
  }

  if (value >= 100_000) {
    return `₹${(value / 100_000).toFixed(value % 100_000 === 0 ? 0 : 1)} L`;
  }

  return `₹${new Intl.NumberFormat("en-IN").format(value)}`;
}

export function titleCase(value: string): string {
  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
