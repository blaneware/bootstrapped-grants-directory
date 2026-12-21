import type { Metadata } from "next";
import { catalogUpdated } from "@/lib/programs";
import { siteName } from "@/lib/site";
import { socialTags } from "@/lib/social";

const title = "How listings are verified";
const description = "How Open Ledger checks grant deadlines, rolling programs, and retired contests.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  ...socialTags(`${title} · ${siteName}`, description, "/about"),
};

export default function AboutPage() {
  return (
    <div className="wrap narrow prose">
      <p className="eyebrow">Method</p>
      <h1>How listings are verified</h1>
      <p>
        Open Ledger is a directory, not the organizer. The catalog lives in <code>data/programs.json</code> so
        deadlines and new programs can be updated on a nightly pass without rewriting the site.
      </p>
      <p>Last catalog check: {catalogUpdated}.</p>
      <h2>What gets listed</h2>
      <ul>
        <li>The program has an official organizer page.</li>
        <li>Award amounts and eligibility come from that page or its rules, not from a recycled directory.</li>
        <li>A fixed deadline is published only when the organizer states it.</li>
        <li>Monthly and quarterly programs are labeled as cycles. The next close date is calculated from the published rule.</li>
        <li>Rolling programs say rolling. If a cutoff time was not published, the listing says so.</li>
        <li>Paused, closed, and retired programs stay searchable so old links do not look open.</li>
      </ul>
      <h2>What we will not do</h2>
      <ul>
        <li>Invent a deadline to make a program look urgent.</li>
        <li>Treat a past contest as open because an old page still ranks in search.</li>
        <li>Rank programs by affiliate relationships.</li>
      </ul>
      <p>
        If an official page conflicts with itself, the listing says the deadline needs confirmation
        instead of picking one date.
      </p>
    </div>
  );
}
