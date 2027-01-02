# Open Ledger

A minimalist public directory of bootstrapped grants, pitch competitions, and startup credits, sorted by deadline.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

Canonical tags, the sitemap, and robots.txt use `https://witty-heron-7449.apps.grok.bot`. Set `NEXT_PUBLIC_SITE_URL` only when you need a different public origin.

Local form submissions use PGlite and are stored in `.pglite/`. When `DATABASE_URL` is set, the same code writes to Postgres.

## Update the catalog

Program records live in `data/programs.json`. Partner links and the disclosure live in `data/partners.json`.

```bash
npm run validate:data
```

Rules for edits:

- Use the organizer's official page.
- Do not invent a deadline. If the page does not state one, mark the program rolling, paused, or unconfirmed.
- Record the date you checked the page in `lastVerified`.
- Keep retired programs only when the listing clearly says they are retired.

## Pages

- `/` directory with search and filters
- `/programs/[slug]` program detail
- `/type/[type]` program-type landing pages
- `/eligibility/[tag]` eligibility landing pages
- `/deadlines/closing-this-week`, `/deadlines/closing-this-month`, `/deadlines/rolling`, `/deadlines/january-march-2027`
- `/submit` and `/sponsor` forms, stored through `/api/inquiries`
- `/og-image.png` social preview used by Open Graph and X card tags
