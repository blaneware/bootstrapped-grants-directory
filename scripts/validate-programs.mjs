import { readFile } from "node:fs/promises";

const catalog = JSON.parse(await readFile("data/programs.json", "utf8"));
const types = new Set(["grant", "pitch", "credits", "accelerator"]);
const statuses = new Set(["open", "rolling", "upcoming", "paused", "closed", "retired", "confirm"]);
const slugs = new Set();
let failed = false;

for (const program of catalog.programs) {
  const problems = [];
  if (!program.slug || slugs.has(program.slug)) problems.push("slug");
  slugs.add(program.slug);
  if (!types.has(program.type)) problems.push("type");
  if (!statuses.has(program.status)) problems.push("status");
  if (!/^https:\/\//.test(program.officialUrl)) problems.push("officialUrl");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(program.lastVerified)) problems.push("lastVerified");
  if (program.deadline && !/^\d{4}-\d{2}-\d{2}$/.test(program.deadline)) problems.push("deadline");
  if (program.status === "open" && program.deadlineKind === "fixed" && !program.deadline) {
    problems.push("open fixed program missing deadline");
  }
  if (problems.length) {
    failed = true;
    console.error(`${program.slug || "(missing slug)"}: ${problems.join(", ")}`);
  }
}

if (failed) process.exit(1);
console.log(`validate: ${catalog.programs.length} programs ok`);
