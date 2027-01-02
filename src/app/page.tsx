import type { Metadata } from "next";
import Link from "next/link";
import { Directory } from "@/components/Directory";
import { FounderStack } from "@/components/FounderStack";
import { ProgramCard } from "@/components/ProgramCard";
import { catalogUpdated, getPrograms } from "@/lib/programs";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import { socialTags } from "@/lib/social";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  ...socialTags(
    `${siteName} · Bootstrapped grants, pitch competitions, and startup credits`,
    siteDescription,
    "/",
  ),
};

export default function HomePage() {
  const programs = getPrograms();
  const closingSoon = programs.filter((program) => program.closingThisWeek || program.closingThisMonth).slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Bootstrapped grants, pitch competitions, and startup credits",
    itemListElement: programs.slice(0, 20).map((program, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl()}/programs/${program.slug}`,
      name: program.name,
    })),
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero">
        <p className="eyebrow">Tracked by deadline · Last catalog check {catalogUpdated}</p>
        <h1>Non-dilutive funding, sorted by the date it closes.</h1>
        <p className="lede">
          For bootstrapped founders, indie hackers, and US small business owners who are tired of
          stale grant lists. Every listing links to the organizer and shows the last verified date.
          Recurring and rolling programs are marked as such. Deadlines are never invented.
        </p>
        <div className="hero-links">
          <Link href="/deadlines/closing-this-week">Closing this week</Link>
          <Link href="/deadlines/january-march-2027">January–March 2027 deadlines</Link>
          <Link href="/eligibility/bootstrapped">No VC required</Link>
          <Link href="/type/non-dilutive-grant">Grants</Link>
          <Link href="/type/startup-credits">Startup credits</Link>
        </div>
      </section>

      <section className="closing-soon" aria-labelledby="closing-soon-title">
        <div className="section-heading">
          <div>
            <div className="section-kicker">Closing soon</div>
            <h2 id="closing-soon-title">Deadlines in the next few weeks</h2>
          </div>
          <Link href="/deadlines/closing-this-month">See everything closing this month</Link>
        </div>
        {closingSoon.length === 0 ? (
          <p className="empty">No verified deadlines fall in the current week or month.</p>
        ) : (
          <div className="program-grid">
            {closingSoon.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        )}
      </section>

      <Directory programs={programs} />
      <FounderStack />
    </div>
  );
}
