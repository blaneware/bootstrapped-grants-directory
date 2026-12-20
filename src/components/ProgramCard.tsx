import Link from "next/link";
import { countdownLabel } from "@/lib/deadlines";
import { STATUS_LABELS, TYPE_LABELS } from "@/lib/labels";
import type { ResolvedProgram } from "@/lib/types";

export function ProgramCard({ program }: { program: ResolvedProgram }) {
  return (
    <article className="program-card">
      <div className="card-meta">
        <span>{TYPE_LABELS[program.type]}</span>
        <span className={`status status-${program.status}`}>{STATUS_LABELS[program.status]}</span>
      </div>
      <h3>
        <Link href={`/programs/${program.slug}`}>{program.name}</Link>
      </h3>
      <p className="organizer">{program.organizer}</p>
      <p className="award">{program.awardLabel}</p>
      <p className="summary">{program.summary}</p>
      <dl className="card-facts">
        <div>
          <dt>Deadline</dt>
          <dd>{program.deadlineDisplay}</dd>
        </div>
        {countdownLabel(program) ? (
          <div>
            <dt>Countdown</dt>
            <dd>{countdownLabel(program)}</dd>
          </div>
        ) : null}
        <div>
          <dt>Last verified</dt>
          <dd>{program.lastVerified}</dd>
        </div>
      </dl>
    </article>
  );
}
