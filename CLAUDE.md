# andrelee.ai

Personal portfolio site: Vite, React, TypeScript, Tailwind v4, shadcn (`base-vega` on Base UI).

Commands: `npm run dev`, `npm run lint`, `npm run build`. Run lint and build after changes.

## Where things live

- `src/content.ts`: all the text on the page. Most additions only need this file.
- `src/App.tsx`: layout of the bento tiles.
- `src/index.css`: Emerald theme colors (primary `#112a12`) and fonts.
- `LaTeX Resume/`: the résumé source, and the reference for facts about work history.

## Adding to the site

When asked to add a job, skill, project or other detail:

1. Read the matching `.tex` file first: `experience.tex`, `education.tex`, `skills.tex` or `projects.tex`. `resume.tex` shows which sections are in the current résumé. `projects.tex` is not included in it, so ask before using anything from there. Skip commented-out entries.
2. Add it to the matching export in `src/content.ts`. Keep entries short: the site lists roles and skills, not résumé bullet points.
3. Tag it with one or more `areas` ids from the top of `content.ts`.
4. List experience newest first, and write date ranges with an en dash (`2023 – 2025`).

If the request and the résumé disagree (title, dates, employer), point it out and ask. `content.ts` may hold entries or wording that the résumé does not, so don't overwrite them to match.

Do not invent facts, metrics or descriptions. Ask, or leave a `[placeholder]`.

Ask before changing the `.tex` files. A request to add something to the site does not cover the résumé.

## Privacy and employer confidentiality

The site is public.

- Never put the phone number from `heading.tex` on the site or in any other tracked file.
- Do not copy employer details from the résumé onto the site (internal tools, vendor systems, portfolio sizes, asset classes, roadmaps) without asking first.
- Do not include investment performance figures.
