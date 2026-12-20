import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand">Open Ledger</p>
          <p>
            A public directory of non-dilutive funding and startup credits, sorted by deadline and
            checked against organizer pages.
          </p>
        </div>
        <div>
          <p className="footer-label">Browse</p>
          <Link href="/deadlines/closing-this-month">Closing this month</Link>
          <Link href="/deadlines/rolling">Rolling programs</Link>
          <Link href="/eligibility/bootstrapped">Bootstrapped-friendly</Link>
          <Link href="/about">How listings are verified</Link>
        </div>
        <div>
          <p className="footer-label">Participate</p>
          <Link href="/submit">Submit a program</Link>
          <Link href="/sponsor">Sponsor a featured slot</Link>
        </div>
      </div>
    </footer>
  );
}
