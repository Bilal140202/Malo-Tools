# Malo-Tools

A single Next.js app that hosts a directory of small, self-contained browser tools: generators (invoice, QR code, barcode, ID card, certificate, name tag, SSH key pair), converters (temperature, units, kg to lb, km to miles, image formats, images to PDF, LaTeX to PDF), calculators (age, ANOVA, chi-square, summary stats, work hours), and utilities (JSON formatter, CSV to JSON, base64, word counter, kanban board, mind map, REST client, SQLite browser, screen recorder, microphone test).

75 tools are listed on the index, and 65 of them have their own page under `src/app/tools/`.

## What actually exists

- `new/` is the application. The repository root only holds a build plan.
- Each tool is a client component: forms and canvas work in the browser, nothing is uploaded.
- The index page (`new/src/app/page.tsx`) lists every tool with search and category filters.
- A catch-all route (`tools/[...slug]`) covers listed tools that have no page of their own yet, so those entries open a placeholder rather than a 404.
- `new/src/lib/db.ts` and `new/src/lib/socket.ts` are scaffold: a Prisma client and a socket.io echo handler that replies "Echo: ..." to any message. No tool uses them yet.

## Run it

```bash
cd new
npm install
npm run dev        # runs server.ts through tsx on top of Next
```

`npm run build && npm start` for production. The Prisma scripts (`db:push`, `db:migrate`) exist but there is no schema in use yet.

## What it does not do

- No accounts, no saved state between visits beyond the browser.
- No tests, no CI.
- The socket server is an echo stub, not a feature.
