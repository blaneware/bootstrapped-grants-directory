"use client";

import { useMemo, useState } from "react";
import { ProgramCard } from "./ProgramCard";
import {
  ELIGIBILITY_LABELS,
  STATUS_LABELS,
  TYPE_LABELS,
  VALUE_LABELS,
} from "@/lib/labels";
import type { EligibilityTag, ProgramType, ResolvedProgram, ValueTier } from "@/lib/types";

const TYPES = Object.keys(TYPE_LABELS) as ProgramType[];
const ELIGIBILITY = Object.keys(ELIGIBILITY_LABELS) as EligibilityTag[];
const VALUES = Object.keys(VALUE_LABELS) as ValueTier[];

type DeadlineFilter = "all" | "week" | "month" | "rolling" | "verified";

export function Directory({ programs }: { programs: ResolvedProgram[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<ProgramType | "all">("all");
  const [eligibility, setEligibility] = useState<EligibilityTag | "all">("all");
  const [value, setValue] = useState<ValueTier | "all">("all");
  const [deadline, setDeadline] = useState<DeadlineFilter>("all");
  const [showInactive, setShowInactive] = useState(false);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return programs.filter((program) => {
      const inactive = program.status === "closed" || program.status === "retired" || program.status === "paused";
      if (!showInactive && inactive && deadline === "all" && !needle) return false;
      if (type !== "all" && program.type !== type) return false;
      if (eligibility !== "all" && !program.eligibility.includes(eligibility)) return false;
      if (value !== "all" && program.valueTier !== value) return false;
      if (deadline === "week" && !program.closingThisWeek) return false;
      if (deadline === "month" && !program.closingThisMonth) return false;
      if (deadline === "rolling" && program.status !== "rolling" && program.deadlineKind !== "rolling") return false;
      if (deadline === "verified" && program.lastVerified < "2026-12-01") return false;
      if (!needle) return true;
      const haystack = [
        program.name,
        program.organizer,
        program.summary,
        program.awardLabel,
        program.eligibilitySummary,
        TYPE_LABELS[program.type],
        STATUS_LABELS[program.status],
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [programs, query, type, eligibility, value, deadline, showInactive]);

  return (
    <section className="directory" aria-labelledby="directory-title">
      <div className="directory-toolbar">
        <div>
          <div className="section-kicker">Directory</div>
          <h2 id="directory-title">Search and filter</h2>
        </div>
        <p className="result-count" aria-live="polite">
          {results.length} {results.length === 1 ? "program" : "programs"}
        </p>
      </div>

      <label className="search-label">
        <span>Search programs</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="AWS, women-owned, SBIR, Los Angeles…"
          autoComplete="off"
        />
      </label>

      <div className="filters">
        <fieldset>
          <legend>Program type</legend>
          <FilterChip active={type === "all"} onClick={() => setType("all")} label="All types" />
          {TYPES.map((item) => (
            <FilterChip
              key={item}
              active={type === item}
              onClick={() => setType(item)}
              label={TYPE_LABELS[item]}
            />
          ))}
        </fieldset>
        <fieldset>
          <legend>Eligibility</legend>
          <FilterChip active={eligibility === "all"} onClick={() => setEligibility("all")} label="Any eligibility" />
          {ELIGIBILITY.map((item) => (
            <FilterChip
              key={item}
              active={eligibility === item}
              onClick={() => setEligibility(item)}
              label={ELIGIBILITY_LABELS[item]}
            />
          ))}
        </fieldset>
        <fieldset>
          <legend>Award or credit value</legend>
          <FilterChip active={value === "all"} onClick={() => setValue("all")} label="Any amount" />
          {VALUES.map((item) => (
            <FilterChip
              key={item}
              active={value === item}
              onClick={() => setValue(item)}
              label={VALUE_LABELS[item]}
            />
          ))}
        </fieldset>
        <fieldset>
          <legend>Deadline status</legend>
          <FilterChip active={deadline === "all"} onClick={() => setDeadline("all")} label="All statuses" />
          <FilterChip active={deadline === "week"} onClick={() => setDeadline("week")} label="Closing this week" />
          <FilterChip active={deadline === "month"} onClick={() => setDeadline("month")} label="Closing this month" />
          <FilterChip active={deadline === "rolling"} onClick={() => setDeadline("rolling")} label="Rolling" />
          <FilterChip
            active={deadline === "verified"}
            onClick={() => setDeadline("verified")}
            label="Verified this month"
          />
        </fieldset>
      </div>

      <label className="inactive-toggle">
        <input
          type="checkbox"
          checked={showInactive}
          onChange={(event) => setShowInactive(event.target.checked)}
        />
        Include paused, closed, and retired programs
      </label>

      {results.length === 0 ? (
        <p className="empty">No programs match those filters.</p>
      ) : (
        <div className="program-grid">
          {results.map((program) => (
            <ProgramCard key={program.slug} program={program} />
          ))}
        </div>
      )}
    </section>
  );
}

function FilterChip({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button type="button" className={active ? "chip chip-active" : "chip"} onClick={onClick} aria-pressed={active}>
      {label}
    </button>
  );
}
