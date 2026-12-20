import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Sponsor a featured slot",
  description: "Ask about a clearly labeled featured slot on Open Ledger.",
  alternates: { canonical: "/sponsor" },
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
