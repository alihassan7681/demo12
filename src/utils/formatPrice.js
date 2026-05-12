export function formatPrice(value) {
  const n = Number(value);
  if (Number.isNaN(n)) return "—";
  return new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR" }).format(n);
}
