/**
 * One-line summary for tables / dashboard.
 * @param {object} addr - shippingAddress from order
 */
export function formatOrderAddressLine(addr) {
  if (!addr || typeof addr !== "object") return "—";
  const street = (addr.street || "").replace(/\s+/g, " ").trim();
  const city = (addr.city || "").trim();
  const state = (addr.state || "").trim();
  const zip = (addr.zip || "").trim();
  const country = (addr.country || "").trim();
  const line2 = [city, state, zip].filter(Boolean).join(", ");
  const parts = [street, line2, country].filter(Boolean);
  return parts.length ? parts.join(" · ") : "—";
}

/**
 * Multi-line block for tooltips / detail previews.
 */
export function formatOrderAddressBlock(addr) {
  if (!addr || typeof addr !== "object") return "—";
  const lines = [];
  if (addr.street) lines.push(String(addr.street).trim());
  const mid = [addr.city, addr.state, addr.zip].filter(Boolean).join(", ");
  if (mid) lines.push(mid);
  if (addr.country) lines.push(String(addr.country).trim());
  return lines.length ? lines.join("\n") : "—";
}
