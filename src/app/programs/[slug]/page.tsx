import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FounderStack } from "@/components/FounderStack";
import { countdownLabel } from "@/lib/deadlines";
import { ELIGIBILITY_LABELS, STATUS_LABELS, TYPE_LABELS, TYPE_PATHS } from "@/lib/labels";
import { getProgram } from "@/lib/programs";
import { siteName, siteUrl } from "@/lib/site";
import { socialTags } from "@/lib/social";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) return { title: "Program not found" };
  const title = `${program.name} deadline, award, and eligibility`;
  const description = `${program.awardLabel}. ${program.deadlineLabel}. ${program.eligibilitySummary}`;
  return {
    title,
    description,
    alternates: { canonical: `/programs/${program.slug}` },
    ...socialTags(`${title} · ${siteName}`, description, `/programs/${program.slug}`),
  };
}

export default async function ProgramPage({ params }: Props) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: program.name,
    description: program.summary,
    url: `${siteUrl()}/programs/${program.slug}`,
    dateModified: program.lastVerified,
    publisher: { "@type": "Organization", name: program.organizer },
  };

  return (
    <div className="wrap detail-layout">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="detail">
        <p className="eyebrow">
          <Link href={`/type/${TYPE_PATHS[program.type]}`}>{TYPE_LABELS[program.type]}</Link>
          <span className={`status status-${program.status}`}>{STATUS_LABELS[program.status]}</span>
        </p>
        <h1>{program.name}</h1>
        <p className="lede">{program.summary}</p>
        <dl className="detail-facts">
          <div>
            <dt>Organizer</dt>
            <dd>{program.organizer}</dd>
          </div>
          <div>
            <dt>Award or credit</dt>
            <dd>{program.awardLabel}</dd>
          </div>
          <div>
            <dt>Deadline or cycle</dt>
            <dd>
              {program.deadlineDisplay}
              {countdownLabel(program) ? <span className="countdown">{countdownLabel(program)}</span> : null}
            </dd>
          </div>
          <div>
            <dt>Last verified</dt>
            <dd>{program.lastVerified}</dd>
          </div>
        </dl>
        <section>
          <h2>Eligibility</h2>
          <p>{program.eligibilitySummary}</p>
          <ul className="tag-row">
            {program.eligibility.map((tag) => (
              <li key={tag}>
                <Link href={`/eligibility/${tag}`}>{ELIGIBILITY_LABELS[tag]}</Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Cycle notes</h2>
          <p>{program.cycle}</p>
          <p className="muted">{program.sourceNote}</p>
        </section>
        <p className="detail-actions">
          <a className="button" href={program.officialUrl} rel="noopener noreferrer" target="_blank">
            Open the official page
          </a>
          {program.rulesUrl ? (
            <a href={program.rulesUrl} rel="noopener noreferrer" target="_blank">
              Read the official rules
            </a>
          ) : null}
        </p>
        <p className="muted">
          Confirm the deadline on the organizer&apos;s page before you apply. Programs change windows
          without notice.
        </p>
      </article>
      <FounderStack />
    </div>
  );
}
