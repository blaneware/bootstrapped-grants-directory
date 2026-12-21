import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgramList } from "@/components/ProgramList";
import { TYPE_LABELS, TYPE_SLUGS } from "@/lib/labels";
import { getPrograms } from "@/lib/programs";
import { siteName } from "@/lib/site";
import { socialTags } from "@/lib/social";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ type: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type } = await params;
  const key = TYPE_SLUGS[type];
  if (!key) return { title: "Program type" };
  const title = `${TYPE_LABELS[key]} programs`;
  const description = `Deadline-sorted ${TYPE_LABELS[key].toLowerCase()} listings for bootstrapped founders and small businesses.`;
  return {
    title,
    description,
    alternates: { canonical: `/type/${type}` },
    ...socialTags(`${title} · ${siteName}`, description, `/type/${type}`),
  };
}

export default async function TypePage({ params }: Props) {
  const { type } = await params;
  const key = TYPE_SLUGS[type];
  if (!key) notFound();
  const programs = getPrograms().filter((program) => program.type === key);
  return (
    <div className="wrap landing">
      <p className="eyebrow">Program type</p>
      <h1>{TYPE_LABELS[key]}</h1>
      <p className="lede">
        {programs.length} listings in this category, ordered with the nearest verified deadlines first.
        Paused, closed, and retired programs stay visible here and are labeled by status.
      </p>
      <ProgramList programs={programs} />
    </div>
  );
}
