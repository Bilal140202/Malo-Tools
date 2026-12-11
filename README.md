# Malo-Tools

A single Next.js app that hosts a directory of small, self-contained browser tools: generators (invoice, QR code, barcode, ID card, certificate, name tag, SSH key pair), converters (temperature, units, kg to lb, km to miles, image formats, images to PDF), calculators (age, z-score, ANOVA, chi-square, summary stats, work hours), and utilities (JSON formatter, CSV to JSON, base64, word counter, kanban board, mind map, REST client, screen recorder, microphone test).

57 tools are listed on the index, and every one of them has its own page under `src/app/tools/`.

## What actually exists

- `new/` is the application. The repository root only holds a build plan.
- Each tool is a client component: forms and canvas work in the browser, nothing is uploaded.
- The index page (`new/src/app/page.tsx`) lists every tool with search and category filters.
- The site is a static export (`output: 'export'` in `next.config.ts`), deployed to Netlify from this repo: base directory `new`, build command `npm run build`, publish directory `out`.

## Known stubs, kept off the index

These pages still exist in `src/app/tools/` and are reachable by URL, but they are not listed on the index because they do not do what their name says:

- `port-scanner` simulates results with `Math.random`; a browser cannot scan ports.
- `sqlite-browser` has no SQLite engine; it fabricates query output.
- `latex-to-pdf-converter` never produces a PDF; its download button only raises an alert.
- `webhook-tester` points at a host that does not exist.

`base64-encoder`, `color-picker` and `random-generator` also exist as pages but are surfaced as cards on the index page instead of in the tool grid.

## Run it

```bash
cd new
npm install
npm run dev        # runs server.ts through tsx on top of Next
```

`npm run build` writes a static site to `new/out`; serve that folder with any static host. `npm start` (the custom `server.ts` with socket.io) is only needed for local development of the echo stub. The Prisma scripts (`db:push`, `db:migrate`) exist but there is no schema in use yet.

## What it does not do

- No accounts, no saved state between visits beyond the browser.
- No tests, no CI.
- The socket server is an echo stub, not a feature.
