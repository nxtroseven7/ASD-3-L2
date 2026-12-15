# Plan: DSA3 exercises website

**Status: Complete.** This document records the current website scope, repository locations,
important content decisions, and the checks to run when maintaining the site.

## Goal

Maintain a bilingual English/French Astro Starlight website for the TD exercise series and TP labs
in this repository. Each series or lab has an overview page and individual exercise pages. Exercise
questions appear before their solutions, which readers can reveal when ready.

The site is local/static and built with Bun. Do not add a deployment workflow, hosting adapter, or
an Astro `site` URL unless requested.

## Current repository inventory

| Section | Subject PDF | Solutions |
| :--- | :--- | :--- |
| TD Series 0 — Basics | `TD Exercices/ASD-3-Serie-0/Series 0_revision-2027.pdf` | `Exo1.algo`–`Exo4.algo` |
| TD Series 1 — Complexity | `TD Exercices/Complexity/Series 1_Complexity-2027.pdf` | `Exo6.algo`–`Exo10.algo`; written analyses for Ex 1–5 are on the exercise pages |
| TD Series 2 — Linked Lists | `TD Exercices/Linked Lists/Series 2 DynamicStructures-2027.pdf` | `Exo1.algo`–`Exo6.algo` |
| TD Series 3 — Stacks and Queues | `TD Exercices/Stack And Queues Algorithm/Series 3 Stacks-and-Queues2027.pdf` | `Exo1.algo`–`Exo9.algo` |
| TD Series 4 — Recursion | `TD Exercices/Recursion/Series 4 Recursion-2027.pdf` | `Exo1.algo`–`Exo9.algo` |
| TP Lab 2 — Linked Lists | `TP Exercices/TP Lab 2/Lab-2.pdf` | `main.c`, `main2.c`, `main3.c` |
| TP Lab 3 — Stacks and Queues | `TP Exercices/TP Lab 3/Lab-3.pdf` | `Lab2-1.c`–`Lab2-3.c`, `Lab3-1.c`–`Lab3-3.c` |
| TP Lab 4 — Recursion | `TP Exercices/TP Lab 4/Lab-4.pdf` | `Lab4-1.cpp`, `Lab4-2.cpp`, `Lab4-3.c`, `LibStackQueue.c` |

## Website locations

- English TD pages: `site/src/content/docs/td/`
- French TD pages: `site/src/content/docs/fr/td/`
- English TP pages: `site/src/content/docs/tp/`
- French TP pages: `site/src/content/docs/fr/tp/`
- English and French PDF download pages: `site/src/content/docs/downloads.mdx` and
  `site/src/content/docs/fr/downloads.mdx`
- Sidebar configuration: `site/astro.config.mjs`
- Homepage cards: `site/src/content/docs/index.mdx` and `site/src/content/docs/fr/index.mdx`
- PDF copy mapping: `site/scripts/copy-subjects.ts`
- Site contribution and page conventions: `site/AGENTS.md`

Each section directory contains an `index.mdx` overview and `exercise-N.mdx` pages. Series 1
complexity analysis answers are inside the single solution disclosure; those pages do not have a
second Complexity button. Complexity explanations elsewhere focus on time, not space.

## Content and implementation decisions

- Transcribe questions from the subject PDFs and preserve their numbering, formulas, and symbols.
- Import algorithm/C/C++ solutions with `<SolutionFile>` rather than copying source code into MDX.
- Keep written explanations and mathematical answers in the relevant exercise page.
- Show one exercise per page. Use `sidebar.order` to keep overviews first and exercises in numeric
  order.
- Localize navigation and exercise content in English and French.
- Copy source PDFs into `site/public/subjects/` before `dev` and `build`; this generated folder is
  not committed.
- Use Bun for installing, developing, previewing, and building. Do not use npm, pnpm, or yarn.
- Do not edit the subject PDFs. Do not commit or push unless requested.

## Verification

Run from `site/`:

```powershell
bun run build
```

The latest full build generated 116 HTML pages and copied all eight subject PDFs. Local links,
fragments, assets, and `SolutionFile` source paths were checked. `git diff --check` passed.

The expected existing build warning is that the sitemap integration is skipped because the Astro
`site` option is intentionally unset.

## Maintenance checklist

When adding or changing a series or lab:

1. Confirm its PDF and solution sources exist before creating pages.
2. Add the overview and one exercise page per prompt in both language trees.
3. Use `<Solution>` for the reveal control and `<SolutionFile>` for source code.
4. Add the PDF source-to-output mapping, sidebar group, and homepage cards.
5. Add its subject PDF to both download pages.
6. Run `bun run build` and confirm all new pages, imports, and PDF links resolve.
