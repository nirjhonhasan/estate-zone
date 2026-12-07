// Price helpers (Bangladeshi Taka)

// 8500000 -> "৳ 85,00,000"
export function formatPrice(price) {
  return `৳ ${Number(price || 0).toLocaleString("en-IN")}`;
}

// 8500000 -> "৳ 85 Lakh", 25000000 -> "৳ 2.5 Cr"
export function shortPrice(price) {
  const n = Number(price || 0);
  // Cut (don't round) to 2 decimals, so money is never shown bigger than it is:
  // 9,99,999 -> "9.99 Lakh" (not "10 Lakh")
  const round = (x) => (Math.floor(x * 100 + 1e-9) / 100).toString();
  if (n >= 10000000) return `৳ ${round(n / 10000000)} Cr`;
  if (n >= 100000) return `৳ ${round(n / 100000)} Lakh`;
  if (n >= 1000) return `৳ ${round(n / 1000)}K`;
  return `৳ ${n}`;
}

// "2026-12-07T10:00:00Z" -> "7 Dec 2026" (always Bangladesh time, same on server and browser)
export function formatDate(value, withTime = false) {
  if (!value) return "-";
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit", hour12: true } : {}),
    timeZone: "Asia/Dhaka",
  });
}
