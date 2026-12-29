import type { Program, ResolvedProgram } from "./types";

const DISPLAY_ZONE = "America/New_York";

function zonedParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const read = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? "0");
  return {
    year: read("year"),
    month: read("month"),
    day: read("day"),
    hour: read("hour"),
    minute: read("minute"),
    second: read("second"),
  };
}

function zonedTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  second: number,
  timeZone: string,
) {
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute, second);
  const shown = zonedParts(new Date(utcGuess), timeZone);
  const shownAsUtc = Date.UTC(shown.year, shown.month - 1, shown.day, shown.hour, shown.minute, shown.second);
  return new Date(utcGuess - (shownAsUtc - utcGuess));
}

function endOfMonth(year: number, month: number) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function dateOnlyUtc(isoDate: string, endOfDay: boolean) {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (endOfDay) return new Date(Date.UTC(year, month - 1, day, 23, 59, 59));
  return new Date(Date.UTC(year, month - 1, day, 0, 0, 0));
}

function fixedDeadline(program: Program) {
  if (!program.deadline) return null;
  if (program.deadlineTime && program.deadlineTimezone) {
    const [year, month, day] = program.deadline.split("-").map(Number);
    const [hour, minute] = program.deadlineTime.split(":").map(Number);
    return zonedTimeToUtc(year, month, day, hour, minute, 0, program.deadlineTimezone);
  }
  return dateOnlyUtc(program.deadline, true);
}

function monthlyDeadline(now: Date) {
  const parts = zonedParts(now, "America/New_York");
  const lastDay = endOfMonth(parts.year, parts.month);
  let deadline = zonedTimeToUtc(parts.year, parts.month, lastDay, 23, 59, 59, "America/New_York");
  if (deadline.getTime() < now.getTime()) {
    const nextMonth = parts.month === 12 ? 1 : parts.month + 1;
    const nextYear = parts.month === 12 ? parts.year + 1 : parts.year;
    const nextLast = endOfMonth(nextYear, nextMonth);
    deadline = zonedTimeToUtc(nextYear, nextMonth, nextLast, 23, 59, 59, "America/New_York");
  }
  return deadline;
}

function quarterlyDeadline(now: Date) {
  const parts = zonedParts(now, DISPLAY_ZONE);
  const quarterEndMonth = Math.ceil(parts.month / 3) * 3;
  const lastDay = endOfMonth(parts.year, quarterEndMonth);
  let deadline = dateOnlyUtc(
    `${parts.year}-${String(quarterEndMonth).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`,
    true,
  );
  if (deadline.getTime() < now.getTime()) {
    const nextMonth = quarterEndMonth === 12 ? 3 : quarterEndMonth + 3;
    const nextYear = quarterEndMonth === 12 ? parts.year + 1 : parts.year;
    const nextLast = endOfMonth(nextYear, nextMonth);
    deadline = dateOnlyUtc(
      `${nextYear}-${String(nextMonth).padStart(2, "0")}-${String(nextLast).padStart(2, "0")}`,
      true,
    );
  }
  return deadline;
}

function daysBetween(now: Date, deadline: Date) {
  const start = zonedParts(now, DISPLAY_ZONE);
  const end = zonedParts(deadline, DISPLAY_ZONE);
  const startUtc = Date.UTC(start.year, start.month - 1, start.day);
  const endUtc = Date.UTC(end.year, end.month - 1, end.day);
  return Math.round((endUtc - startUtc) / 86_400_000);
}

function formatDeadline(deadline: Date, program: Program) {
  if (program.deadlineKind === "monthly") {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(deadline);
  }
  if (program.deadline && !program.deadlineTime) {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "UTC",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(dateOnlyUtc(program.deadline, false));
  }
  return new Intl.DateTimeFormat("en-US", {
    timeZone: program.deadlineTimezone ?? "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(deadline);
}

export function resolveProgram(program: Program, now = new Date()): ResolvedProgram {
  let deadline: Date | null = null;
  if (program.status === "open" || program.status === "rolling") {
    if (program.deadlineKind === "fixed") deadline = fixedDeadline(program);
    if (program.deadlineKind === "monthly") deadline = monthlyDeadline(now);
    if (program.deadlineKind === "quarterly") deadline = quarterlyDeadline(now);
  }

  const daysLeft = deadline ? daysBetween(now, deadline) : null;
  const stillOpen = daysLeft !== null && daysLeft >= 0 && deadline !== null && deadline.getTime() >= now.getTime() - 60_000;
  const monthNow = zonedParts(now, DISPLAY_ZONE);
  const monthDeadline = deadline ? zonedParts(deadline, DISPLAY_ZONE) : null;
  const fixedDeadlinePassed =
    program.status === "open" &&
    program.deadlineKind === "fixed" &&
    deadline !== null &&
    deadline.getTime() < now.getTime() - 60_000;
  const status = fixedDeadlinePassed ? "closed" : program.status;

  return {
    ...program,
    status,
    nextDeadline: deadline ? deadline.toISOString() : null,
    daysLeft: stillOpen ? daysLeft : null,
    deadlineDisplay:
      program.deadlineKind === "quarterly" && stillOpen
        ? program.deadlineLabel
        : deadline && stillOpen
          ? formatDeadline(deadline, program)
          : program.deadlineLabel,
    closingThisWeek: Boolean(stillOpen && daysLeft !== null && daysLeft <= 7),
    closingThisMonth: Boolean(
      stillOpen &&
        monthDeadline &&
        monthDeadline.year === monthNow.year &&
        monthDeadline.month === monthNow.month,
    ),
  };
}

export function countdownLabel(program: ResolvedProgram) {
  if (program.daysLeft === null) return null;
  if (program.daysLeft === 0) return "Closes today";
  if (program.daysLeft === 1) return "Closes tomorrow";
  return `${program.daysLeft} days left`;
}

export function sortByDeadline(programs: ResolvedProgram[]) {
  return [...programs].sort((a, b) => {
    const rank = (program: ResolvedProgram) => {
      if (program.daysLeft !== null) return 0;
      if (program.status === "rolling") return 1;
      if (program.status === "confirm") return 2;
      if (program.status === "upcoming") return 3;
      if (program.status === "paused") return 4;
      if (program.status === "closed") return 5;
      return 6;
    };
    const rankDiff = rank(a) - rank(b);
    if (rankDiff !== 0) return rankDiff;
    if (a.daysLeft !== null && b.daysLeft !== null && a.daysLeft !== b.daysLeft) {
      return a.daysLeft - b.daysLeft;
    }
    return a.name.localeCompare(b.name);
  });
}
