import type { Metadata } from "next";
import { ProgramList } from "@/components/ProgramList";
import { getPrograms } from "@/lib/programs";
import { siteName } from "@/lib/site";
import { socialTags } from "@/lib/social";
import type { ResolvedProgram } from "@/lib/types";

export const dynamic = "force-dynamic";

const title = "Deadlines: January–March 2027";
const description =
  "Verified Open Ledger deadlines from January 1 through March 31, 2027, sorted by date.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/deadlines/january-march-2027" },
  ...socialTags(`${title} · ${siteName}`, description, "/deadlines/january-march-2027"),
};

function deadlineDate(program: ResolvedProgram) {
  if (program.nextDeadline) return program.nextDeadline.slice(0, 10);
  return program.deadline;
}

function inWindow(program: ResolvedProgram) {
  if (program.status === "closed" || program.status === "retired" || program.status === "paused") {
    return false;
  }
  const date = deadlineDate(program);
  return Boolean(date && date >= "2027-01-01" && date <= "2027-03-31");
}

export default function JanuaryMarchDeadlinesPage() {
  const programs = getPrograms()
    .filter(inWindow)
    .sort((a, b) => {
      const dateDiff = (deadlineDate(a) ?? "").localeCompare(deadlineDate(b) ?? "");
      return dateDiff !== 0 ? dateDiff : a.name.localeCompare(b.name);
    });

  return (
    <div className="wrap landing">
      <p className="eyebrow">Deadline calendar</p>
      <h1>{title}</h1>
      <p className="lede">
        {programs.length} programs with a verified deadline from January 1 through March 31, 2027,
        sorted by date. Rolling programs are listed separately. Deadlines are never invented.
      </p>
      <ProgramList programs={programs} />
    </div>
  );
}
