export const siteName = "Open Ledger";

export const siteDescription =
  "A deadline-sorted directory of bootstrapped grants, pitch competitions, and startup credits for founders and US small businesses.";

export const publicSiteUrl = "https://witty-heron-7449.apps.grok.bot";

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || publicSiteUrl;
}
