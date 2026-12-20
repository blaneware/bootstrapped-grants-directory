import { sql } from "@/lib/db";

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const MAX_GLOBAL_PER_WINDOW = 40;
const hits = new Map<string, number[]>();
let globalHits: number[] = [];

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "local";
}

function rateLimited(key: string) {
  const now = Date.now();
  globalHits = globalHits.filter((time) => now - time < WINDOW_MS);
  if (globalHits.length >= MAX_GLOBAL_PER_WINDOW) return true;
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  globalHits.push(now);
  return false;
}

function clean(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (rateLimited(clientKey(request))) {
    return Response.json({ error: "Too many submissions. Try again later." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  if (clean(body.companyWebsite, 200)) {
    return Response.json({ ok: true });
  }

  const kind = clean(body.kind, 20);
  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const organization = clean(body.organization, 160);
  const programName = clean(body.programName, 160);
  const officialUrl = clean(body.officialUrl, 300);
  const message = clean(body.message, 2000);

  if (kind !== "submit" && kind !== "sponsor") {
    return Response.json({ error: "Unknown form." }, { status: 400 });
  }
  if (!name || !validEmail(email) || message.length < 12) {
    return Response.json({ error: "Add your name, a valid email, and a short note." }, { status: 400 });
  }
  if (kind === "submit" && (!programName || !validUrl(officialUrl))) {
    return Response.json({ error: "Include the program name and an official http or https URL." }, { status: 400 });
  }
  if (officialUrl && !validUrl(officialUrl)) {
    return Response.json({ error: "Use an official http or https URL." }, { status: 400 });
  }

  await sql(
    `insert into inquiries (kind, name, email, organization, program_name, official_url, message)
     values ($1, $2, $3, $4, $5, $6, $7)`,
    [kind, name, email, organization || null, programName || null, officialUrl || null, message],
  );

  return Response.json({ ok: true });
}
