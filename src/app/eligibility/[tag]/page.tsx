import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgramList } from "@/components/ProgramList";
import { ELIGIBILITY_LABELS, ELIGIBILITY_SLUGS } from "@/lib/labels";
import { getPrograms } from "@/lib/programs";
import { siteName } from "@/lib/site";
import { socialTags } from "@/lib/social";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ tag: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const key = ELIGIBILITY_SLUGS[tag];
  if (!key) return { title: "Eligibility" };
  const title = `${ELIGIBILITY_LABELS[key]} funding`;
  const description = `Grants, pitch competitions, and startup credits tagged ${ELIGIBILITY_LABELS[key].toLowerCase()}.`;
  return {
    title,
    description,
    alternates: { canonical: `/eligibility/${tag}` },
    ...socialTags(`${title} · ${siteName}`, description, `/eligibility/${tag}`),
  };
}

export default async function EligibilityPage({ params }: Props) {
  const { tag } = await params;
  const key = ELIGIBILITY_SLUGS[tag];
  if (!key) notFound();
  const programs = getPrograms().filter((program) => program.eligibility.includes(key));
  return (
    <div className="wrap landing">
      <p className="eyebrow">Eligibility</p>
      <h1>{ELIGIBILITY_LABELS[key]}</h1>
      <p className="lede">
        These tags are a starting filter, not a determination that you qualify. Read each organizer&apos;s
        rules before applying. Paused, closed, and retired programs stay visible here and are labeled by status.
      </p>
      <ProgramList programs={programs} />
    </div>
  );
}
