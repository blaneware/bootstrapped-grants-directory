import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { siteName } from "@/lib/site";
import { socialTags } from "@/lib/social";

const title = "Sponsor a featured slot";
const description = "Ask about a clearly labeled featured slot on Open Ledger.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sponsor" },
  ...socialTags(`${title} · ${siteName}`, description, "/sponsor"),
};

export default function SponsorPage() {
  return (
    <div className="wrap narrow">
      <p className="eyebrow">Featured slot</p>
      <h1>Sponsor a featured slot</h1>
      <p className="lede">
        A featured slot is a labeled placement, separate from the deadline ranking. Sponsorship does
        not buy a better position in search results or hide a closed program. Tell us what you want
        featured and we will reply if the slot is available.
      </p>
      <InquiryForm kind="sponsor" />
    </div>
  );
}
