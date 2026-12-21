import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProgramList } from "@/components/ProgramList";
import { DEADLINE_VIEWS } from "@/lib/labels";
import { getPrograms } from "@/lib/programs";
import { siteName } from "@/lib/site";
import { socialTags } from "@/lib/social";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ status: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { status } = await params;
  const view = DEADLINE_VIEWS[status as keyof typeof DEADLINE_VIEWS];
  if (!view) return { title: "Deadlines" };
  return {
    title: view.title,
    description: view.description,
    alternates: { canonical: `/deadlines/${status}` },
    ...socialTags(`${view.title} · ${siteName}`, view.description, `/deadlines/${status}`),
  };
}

export default async function DeadlinePage({ params }: Props) {
  const { status } = await params;
  const view = DEADLINE_VIEWS[status as keyof typeof DEADLINE_VIEWS];
  if (!view) notFound();
  const programs = getPrograms().filter((program) => {
    if (status === "closing-this-week") return program.closingThisWeek;
    if (status === "closing-this-month") return program.closingThisMonth;
    return program.status === "rolling" || program.deadlineKind === "rolling";
  });
  return (
    <div className="wrap landing">
      <p className="eyebrow">Deadline status</p>
      <h1>{view.title}</h1>
      <p className="lede">{view.description}</p>
      {programs.length === 0 ? (
        <p className="empty">
          No verified deadlines fall in this window.{" "}
          <Link href="/deadlines/closing-this-month">See programs closing this month</Link>
          {" · "}
          <Link href="/deadlines/rolling">See rolling programs</Link>
        </p>
      ) : (
        <ProgramList programs={programs} />
      )}
    </div>
  );
}
