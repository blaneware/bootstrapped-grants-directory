import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="brand">
          <span className="brand-mark">Open Ledger</span>
          <span className="brand-sub">Grants, pitches, and credits</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/deadlines/closing-this-week">Closing soon</Link>
          <Link href="/deadlines/january-march-2027">Jan–Mar 2027</Link>
          <Link href="/type/startup-credits">Credits</Link>
          <Link href="/submit">Submit a program</Link>
          <Link href="/sponsor">Sponsor</Link>
        </nav>
      </div>
    </header>
  );
}
