export const siteName = "Open Ledger";

export const siteDescription =
  "A deadline-sorted directory of bootstrapped grants, pitch competitions, and startup credits for founders and US small businesses.";

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://127.0.0.1:3000";
}
