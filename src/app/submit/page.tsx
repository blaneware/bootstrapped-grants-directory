import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Submit a program",
  description: "Suggest a grant, pitch competition, or startup credit program for the Open Ledger directory.",
  alternates: { canonical: "/submit" },
};

export default function SubmitPage() {
  return (
    <div className="wrap narrow">
      <p className="eyebrow">Directory submissions</p>
      <h1>Submit a program</h1>
      <p className="lede">
        Send a grant, pitch competition, credit program, or bootstrapped-friendly accelerator. Include
        the official URL. We check the organizer&apos;s page before a listing is added, and we do not
        publish unverified deadlines.
      </p>
      <InquiryForm kind="submit" />
    </div>
  );
}
