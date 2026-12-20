import catalog from "../../data/programs.json";
import partnersFile from "../../data/partners.json";
import { resolveProgram, sortByDeadline } from "./deadlines";
import type { Partner, Program, ResolvedProgram } from "./types";

const programs = (catalog.programs as Program[]).filter((program) => program.listed);

export const catalogUpdated = catalog.updated;

export function getPartners(): { disclosure: string; partners: Partner[] } {
  return partnersFile;
}

export function getPrograms(now = new Date()): ResolvedProgram[] {
  return sortByDeadline(programs.map((program) => resolveProgram(program, now)));
}

export function getProgram(slug: string, now = new Date()): ResolvedProgram | undefined {
  const program = programs.find((item) => item.slug === slug);
  return program ? resolveProgram(program, now) : undefined;
}

export function getProgramSlugs() {
  return programs.map((program) => program.slug);
}
