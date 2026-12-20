import { ProgramCard } from "./ProgramCard";
import type { ResolvedProgram } from "@/lib/types";

export function ProgramList({ programs }: { programs: ResolvedProgram[] }) {
  if (programs.length === 0) {
    return <p className="empty">No programs match this view.</p>;
  }
  return (
    <div className="program-grid">
      {programs.map((program) => (
        <ProgramCard key={program.slug} program={program} />
      ))}
    </div>
  );
}
