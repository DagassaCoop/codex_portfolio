# COPY_LOG.md — Codex Portfolio: copy work

> **What this file is.** The running record of work on the site's copy: the positioning, the facts the author confirmed, what was rewritten and where, and what is still to do. Read it before changing any copy.
>
> **What it is not.** Not the copy itself (`messages/{en,fr}.json`) and not the content map (`SITEMAP.md`: where each string lives). Code and design work is logged in `PROGRESS.md`.
>
> **How to write entries.** Newest first, dates `YYYY-MM-DD`. When a TODO is done, move it to the work log entry that did it and delete it from §4.

---

## 1. Positioning

- **Reader:** recruiters and engineering managers in Toronto / the GTA and in remote Canadian teams, deciding in 10–20 seconds whether to call.
- **Title:** Frontend developer (sentence case in copy) / Frontend Developer (title case: `<title>`). No seniority word. Changed from "Full-stack developer" on 2026-12-15 (the author's decision), following the résumé `CareerNavigator/cv/frontend-cv-038.md`. Job titles in the timeline stay as they were (Full-Stack Developer at Fitofan and Innopharma).
- **Source for experience, biography and skills:** the résumé `frontend-cv-038.md` (2026-12-15): design and code as one job, research with users, accessible UI kits, data-dense dashboards.
- **Not "Engineer"** as the author's own title: protected in Ontario (PEO) without a P.Eng licence.
- **Looking for:** full-time roles; on-site, hybrid or remote.
- **AI:** AI-assisted delivery only (Claude Code, context files, subagents, MCP; a step-by-step plan, git flow, automated tests at every stage, the author's own review). **No AI features shipped in a product yet**: never claim RAG, embeddings, streaming, tool calling or evals until the AI pet project exists.
- **Concept rule** (PROJECT_OVERVIEW.md §5): no brands in the hero or in the illustration callouts.

## 2. Conventions

- **American English** (the author's decision, 2026-11-29): color, center, optimize, analyze, behavior. `-ise` forms are wrong in every case.
- **Résumé**, not CV, in visible copy; the file stays `public/cv.pdf`.
- Time zone **ET**, not UTC offsets.
- Tech names in their official spelling: TypeScript, Node.js, NestJS, Next.js, PostgreSQL, OAuth 2.0, Tailwind CSS, GitLab CI/CD.
- Typography as in `messages`: ’ “ ”, spaced em dash " — ", "·" in labels.
- Decor (Italian marginalia, folios, "Tav." numbering) is not touched.

## 3. Facts confirmed by the author

Use only these (and the data files) in copy; anything else is a `TODO(content)`.

| Topic | Fact | Confirmed |
| --- | --- | --- |
| Work authorization | Open work permit (Canada) | 2026-11-29 |
| Availability | Left BrightIT in October 2026; available now, full-time | 2026-11-29 |
| French | Does not speak French; the FR site stays, with a working-language note on About | 2026-11-29 |
| Commercial experience | "4+ yrs" (the author's choice; the dates add up to about 48 months) | 2026-11-29 |
| Canadian experience | Fitofan (Mississauga) Aug 2025 + BrightIT (Toronto) to Oct 2026: "1+ yr" | 2026-11-29 |
| Server side | API routes, controllers, every path from the route to the database; Express before, NestJS now | 2026-11-29 |
| Databases | MongoDB, Supabase, Firebase, PostgreSQL | 2026-11-29 |
| Cloud | AWS: S3, CloudFront | 2026-11-29 |
| Testing | Client only: Vitest, React Testing Library, Playwright | 2026-11-29 |
| GraphQL, Prisma | Real, on personal projects | 2026-11-29 |
| MCP | Uses MCP servers to connect agents to other systems; has not built one | 2026-11-29 |
| BrightIT (contractor for Soft2Bet, no NDA) | At least 2 redesigns and 1 new brand; ~40–50 unique components per redesign for a team of 5, plus widgets and decorative elements; seasonal campaigns (Halloween, New Year, summer) for 3 brands: main banner, promo sections, custom modals; code review daily, sometimes several times a day; production 1–2× a week, dev and test daily, up to 3 deploys a day to different domains; AI for routine tasks and codebase analysis | 2026-11-29 |
| BrightIT, from the earlier résumé | Soft2Bet: an iGaming operator running multiple consumer brands across regulated North American and European markets. Owned deployments to test and production for all 5 brands; customized GitLab CI/CD pipelines, resolved recurring pipeline failures; integrated client features with backend APIs; worked with backend, design, QA and business teams in Scrum; "lead code reviews" on quality, maintainability, performance; cross-department estimation sessions | 2026-11-29 |
| Fitofan | Next.js client, NestJS server, PostgreSQL; built the data flow between the database and the client, with validation, assembled into new contracts | 2026-11-29 |
| Fitofan, from the earlier résumé | Sports platform startup: tournaments, clubs, athlete profiles. Sole frontend developer; Next.js, TypeScript, Tailwind CSS, shadcn/ui, Zustand, React Hook Form + Zod, Firebase; NestJS endpoints; worked with the designer, backend developers and product owner from concept to release. **No OAuth gateway at Fitofan, no Redis by the author** (the résumé was wrong on both) | 2026-11-29 |
| Code review at BrightIT | On equal terms with the team, not led: "Reviewed", never "Led" | 2026-11-29 |
| Company lines | Innopharma: a medical / pharma-technology company that builds lab granulation equipment and the software that controls and automates the process. Goracio: a full-cycle web design studio, from agreeing the project to the design and the site. Distributed Lab: a blockchain startup building its own blockchain platforms | 2026-11-29 |
| Innopharma | Own OAuth 2.0 server (built to Google's guide, not by the author); the author integrated it with the client. 27% = rendering speed. "3×" = team feedback only, not measured: not used | 2026-11-29 |
| Goracio | 31 = **Lighthouse points**, before vs after | 2026-11-29 |
| Distributed Lab | First student internship (Research Intern): researched new technologies for blockchain products, read the docs, analyzed them, wrote reports for the technical team, which decided on integration | 2026-11-29 |
| Gaps in the timeline | Not explained on the site (recommendation accepted by default; About's map shows the moves) | 2026-11-29 |
| Where each tool was used | AWS, MongoDB: freelance (no freelance entry on the site, the author's decision); Supabase, testing (Vitest, RTL, Playwright): Fitofan; Express: Innopharma; Tailwind CSS: Fitofan + freelance. **No technology lists attached to jobs** (reads like LinkedIn copy-paste, the author's decision) | 2026-11-29 |
| Innopharma, more | Biggest feature: the dashboard that configures the automated granulation process (many stages, fine settings per stage, other logic). Server side: new API endpoints only (Express). Docker: running the server locally. Jenkins: frontend deploys. The author implemented the permissions | 2026-11-29 |
| Goracio | The CMS was WordPress | 2026-11-29 |
| Team size at BrightIT | Changed over time: no fixed number in copy | 2026-11-29 |
| New brand at BrightIT | One of the 5 production brands | 2026-11-29 |
| Innopharma wording | "Pharma-technology company" (confirmed) | 2026-11-29 |
| Timeline conventions | Jobs outside Canada show the country only; Canadian jobs the city. Employment type shown only for contracts. Titles "Full-Stack Developer" | 2026-11-29 |
| Résumé `frontend-cv-038.md` (the author's) | All its experience points, its summary and its skills. New against the rows above: **BrightIT:** shared core library consumed as npm packages, SCSS design tokens, 5 breakpoints; a new brand's UI built from scratch from Figma; accessibility in the UI kit (semantic markup, ARIA, keyboard, focus in modals); REST APIs and an in-house CMS; an AI subagent (Claude Code / Cursor) that turned a 25-minute manual version update into ~3 minutes. **Fitofan:** Next.js App Router, shadcn/ui with cva variants, TanStack Query, Vercel; 10 core features; a multi-step form system the team adopted (Zustand, IndexedDB); Storybook, ESLint, Prettier; NestJS backend for user and team registration with DTO validation, TypeORM, JWT via **Supabase Auth** (not Firebase), Swagger. **Innopharma:** interviews and observation of the chemists; owned the drag-and-drop process editor from discovery to launch (designed it, tested mockups); real-time Chart.js dashboards; prototypes; Vue 3 + Vite build; role-based permissions; Mongoose and slow MongoDB queries; Python Selenium E2E tests in CI. **Goracio:** Redux, MUI, e-commerce catalogs and product pages, worked with the studio's designers | 2026-12-15 |

---

## 4. TODO

### Home (follow-ups of the 2026-11-29 rewrite)

- [ ] Fitofan: a testing point is still missing (testing was done there). Draft: "Wrote unit, component and end-to-end tests for the client." Confirm the kinds of tests before adding it.
- [ ] BrightIT "Contract, full-time": keep "full-time" or show only "Contract"? (The rule: employment type only for contracts.)
- [ ] **Badges:** "Available now · full-time" follows `siteConfig.available`; switch it to `false` once hired. Keep the work permit's expiry date ready for recruiters (not on the site). Check that three badges wrap cleanly at 768 and 360.
- [ ] **AI pet project** (the author will build it): then revisit `home.hero.lead`, the `aiDelivery` direction, and the Rota's AI labels (`home.hero.rota.ring.{bottom,left}` "CONTEXT · EMBEDDINGS", "PROMPT · STREAM"; `parts.ai.tags` "MODELS · CONTEXT · AGENTS"). Until then they hint at experience the author does not have.
- [ ] Hero marginalia "— ogni marca, una sola macchina." (`MARGINALIA` in `Hero.tsx`) is about brands and no longer matches the hero. Decor: the author decides.
- [ ] Check the layout: the stack strip is now 6 + 13 badges (was 5 + 6); BrightIT has 6 points and Innopharma 6; the spec label "Lighthouse score, WordPress site" is longer (may wrap); the timeline has no badges now.
- [ ] BrightIT "at least 2 features per person": per what period (not used).
- [ ] Fitofan bullet 1 lists 10 technologies (from the résumé, 2026-12-15); BrightIT now has 7 points, Fitofan 6, Innopharma 9. Check the Home timeline and the city files for length; shorten for the site if they read as a wall of text.
- [ ] The company line (`experience.<id>.about`) is shown on Home only. About's city files (`RoleSection.tsx`) could show it too: the main session decides. Check its look (italic, `--ink-2`, 14px, between the meta line and the points) against DESIGN.md.

### Other pages and global elements

- [ ] **Title everywhere** (now "Frontend developer", 2026-12-15): `projectsPage.notebook.titlePage.signature` is still "Frontend / Fullstack" (the stashed projects work sets it to "Full-stack developer": make it "Frontend developer" when it is restored).
- [ ] **Frontend positioning vs Home:** What I do (`home.services`) still leads with "Full-stack features", and the Rota drawing in the hero is Client / Server / Database / AI. Reorder or rewrite the directions for a frontend developer; the Rota is decor, the author decides.
- [ ] **CV → Résumé:** `aboutPage.intro.cv` ("CV · PDF" → "Résumé · PDF"; the rail and the contact section already say "Résumé").
- [ ] **About:** add the working language ("Working language: English", e.g. as a fact in `aboutPage.intro.facts`; needs the author's languages and a code change). Core stack shows 6 items from `siteConfig.stack.main` (now TypeScript, React, Next.js, Vue, Tailwind CSS, Node.js).
- [ ] **American spelling:** `projects.life-focus-tree.challenge` "neighbours"; `projects.studio-sites.contribution` "optimised"; `projects.studio-sites.stack` "Optimisation".
- [ ] **Projects** (placeholders, to be gone through with the author):
  - `projects.sports-platform.*` describes an OAuth gateway and an API layer: wrong (see §3, Fitofan); `projects.ts` stack too.
  - `projects.innopharma-migration.{summary,impact}`: "+27% performance, 3× faster" → 27% faster rendering, drop "3×".
  - `projects.studio-sites.impact` and `projectsPage.intro.body` "31% faster" → "+31 Lighthouse points" (a WordPress site); the body's "27% faster" → rendering.
  - `projects.soft2bet-platform.role` "team of 3 + tech lead": the team size changed over time, no fixed number.
  - Home card Tav. III (`projects.innopharma-migration.summary`) still says "+27% performance, 3× faster debugging", in conflict with the Home timeline: the first thing to fix in the projects pass.
  - Tav. I card "UI Kit": the generic term is "UI kit".
  - Live links; the AI pet project as a new tavola.
- [ ] **Labels "Fullstack"** in `projects.*.label` and `projectsPage.intro.legend.directions.fullstack.title` → "Full-stack" (with the projects pass).

### FR (draft, to update after EN is final)

- [ ] EN changed, FR still old: `home.hero.{available,location,downloadCv}`; `home.services.dimension` ("1 INGÉNIEUR"); `home.services.directions.aiDelivery.text` (now a noun phrase); `home.experience.spec.rows.{projects,performance}`, `rows.countries.note`; `layout.rail.{cv,cvTip}`; `contact.links.cv`; `experience.distributed-lab.about`.
- [ ] Written as a first FR draft on 2026-12-15 (from the résumé): `meta.{title,description}`; `home.hero.{role,lead}`; `layout.footer.roleValue`; `aboutPage.intro.{dimension,lead,body}`; `aboutPage.path.cities.{dublin,toronto}.summary`; `aboutPage.toolbox.kinds.{state,design}`; `experience.*.{about,role,points}`.
- [ ] Written as a first FR draft (keys renamed or added): `home.hero.workPermit`; `home.services.directions.{fullstack,frontend,aiDelivery}`; `home.experience.spec.rows.canada`.

### Context files (main session)

- [ ] `SITEMAP.md` §3 G4: role value "Full-stack developer". §4 Experience: no stack badges on the timeline; `about` line; location = city in Canada, country elsewhere. §4 Hero (role, lead without the ⚠, badges incl. `workPermit`, "Download résumé"); What I do (keys `fullstack`, `frontend`, `aiDelivery`, order in `Services.tsx`); Experience (row `canada` instead of `brands`, both note rows; the ⚠ about brands goes); the namespace table if needed.
- [ ] `CLAUDE.md`: add this file to the "Context files" table and to "Which file for which task" (copy work).
- [ ] `PROGRESS.md` §3: a work log entry for the Home copy rewrite (code: `Hero.tsx`, `Direction.tsx`, `Services.tsx`, `SpecTable.tsx`; data: `experience.ts`, `site.ts`).

---

## 5. Work log

### 2026-12-15 — Frontend positioning; experience, biography and skills from the résumé
- **Status:** [done]. `typecheck`, `lint`, `lint:css`, `lint:fsd`, `format:check`, `build` pass; no visual check yet.
- **What:**
  - Title "Frontend developer" (§1): `meta.{title,description}`, `home.hero.{role,lead}`, `layout.footer.roleValue`, `aboutPage.intro.dimension`.
  - Experience: every job's points from `frontend-cv-038.md` (BrightIT 7, Fitofan 6, Innopharma 9, Goracio 2, Distributed Lab 1); BrightIT's company line without the capitalized "IGaming".
  - About: lead and both paragraphs rewritten (the past BrightIT job is no longer "today"); Dublin and Toronto city summaries.
  - Toolbox: the résumé's skills in 9 drawers (A–I): two new kinds, `state` "State | Forms" and `design` "Design | Quality". The old list named this site's own tools (Base UI, Pothos, GraphQL Yoga, Better Auth, Steiger, …).
  - Core stack (`siteConfig.stack.main`): Tailwind CSS in, NestJS moved to "Also used".
  - FR: a first draft of every value above.
  - `public/cv.pdf` replaced by the PDF of `frontend-cv-038.md` (`Job Search/Резюме/Отклики/frontend-cv-038.pdf`, the same text). The old PDF's Fitofan OAuth gateway, Redis and "Lead code reviews" are gone with it. The PDF's own title is "Frontend Engineer" (the site says "Frontend developer", §1) and it shows the phone number.
- **Where:** `messages/{en,fr}.json`; `src/pages/about/model/toolbox.ts`; `src/shared/config/site.ts`; `public/cv.pdf`.
- **Follow-ups:** §4 (title on the projects notebook, What I do vs the new title, points length).

### 2026-11-29 — Home re-audit applied
- **Status:** [done], verification pending (`typecheck`, `lint`, `lint:css`, `build`, a visual check)
- **What:**
  - Same-page conflicts fixed: footer role "Full-stack developer"; "Résumé" in the rail (`Download résumé, PDF`, tip `Résumé · PDF`) and the contact links; "1 DEVELOPER" in the What I do dimension.
  - Hero lead names Next.js: "…in TypeScript — React, Next.js and Node.js — from the UI…".
  - AI direction rewritten as a noun phrase like the other two: "Claude Code, context files and subagents, run from a step-by-step plan: …, a personal review of the key paths."
  - BrightIT: 6 short points, one idea each; no fixed team size. Fitofan: points 2 and 3 merged (3 points). Innopharma: the granulation dashboard, new Express endpoints + Jenkins deploys, the chemist point without Docker / Jenkins (6 points). Goracio: WordPress. Distributed Lab: "Startup building its own blockchain platforms."
  - Titles "Full-Stack Developer" (Fitofan, Innopharma).
  - Spec sheet: "Lighthouse score, WordPress site"; the countries note "Ukraine · Ireland · Canada".
  - Timeline: stack badges removed (`ExperienceEntry.tsx` and its CSS); locations outside Canada are countries (`experience.ts`: Ireland, Ukraine). Employment type was already shown only for contracts: nothing to remove.
  - Stack: Tailwind CSS added to "Also used".
- **Where:** `messages/en.json`; `src/entities/experience/model/{experience,types}.ts`; `src/pages/home/ui/experience/components/timeline/components/experience-entry/ExperienceEntry.{tsx,module.css}`; `src/shared/config/site.ts`.
- **Not touched:** project cards (a separate pass), FR values (listed in §4).

### 2026-11-29 — A line about each company; Fitofan and BrightIT corrected
- **Status:** [done], verification pending (`typecheck`, `lint`, `lint:css`, `build`, a visual check)
- **What:**
  - New key `experience.<id>.about` (EN and a FR draft), one line per company; empty for KhPI. Shown on the Home timeline between the meta line and the points (`.about`: 14px, italic, `--ink-2`), hidden when empty.
  - BrightIT: "Led daily code reviews" → "Reviewed code daily" (reviews were on equal terms with the team).
  - Fitofan: Redis removed from the points and from the data (not the author's work); no OAuth gateway (confirmed).
- **Where:** `messages/{en,fr}.json` (`experience.*.about`, `experience.{brightit,fitofan}.points`); `src/pages/home/ui/experience/components/timeline/components/experience-entry/ExperienceEntry.{tsx,module.css}`; `src/entities/experience/model/experience.ts`.
- **Follow-ups:** §4 (Innopharma wording, the line in About's city files, the résumé PDF); `SITEMAP.md` §4 Experience row "Role, what was done" gains `about`.

### 2026-11-29 — BrightIT and Fitofan merged with the earlier résumé
- **Status:** [done], verification pending (`typecheck`, `lint`, `build`, a visual check)
- **What:** the earlier résumé points (§3) merged into `experience.{brightit,fitofan}.points`, past tense.
  - BrightIT, 5 points: features across 5 brands in the monorepo + backend API integration; 2 redesigns, 1 new brand, seasonal campaigns; owned deployments + GitLab CI/CD; led code reviews + estimates in Scrum; AI tools. Dropped: "up to 3 deploys a day", "widgets and decorative elements" (room), the separate Scrum point (merged into the reviews point).
  - Fitofan, 4 points: the web app as the sole frontend developer with its stack; NestJS endpoints to PostgreSQL with Redis; validation and API contracts; concept to release with the designer, backend and product owner. Not used: "Designed" (reads as UI design next to "the designer"), the OAuth gateway (conflict, §4).
  - Data: Fitofan's stack is now Next.js, TypeScript, Tailwind CSS, NestJS, PostgreSQL, Redis, Firebase.
- **Where:** `messages/en.json` (`experience.brightit.points`, `experience.fitofan.points`); `src/entities/experience/model/experience.ts`.
- **Follow-ups:** §4 (OAuth conflict, "Led", the company line, the length of Fitofan's first point).

### 2026-11-29 — Home copy rewritten for the Canadian market
- **Status:** [done], verification pending (`typecheck`, `lint`, `build`, a visual check)
- **What:** the Home page repositioned from "Frontend & Fullstack, multi-brand" to "Full-stack developer, TypeScript, AI-assisted delivery", from the author's answers (§3).
  - Meta: title "Dmytro Bondar — Full-Stack Developer", a new description.
  - Hero: role "Full-stack developer"; lead "I build web apps in TypeScript — React and Node.js — from the UI to the database, with AI coding agents and tests at every step."; badges "Available now · full-time", "Toronto, ON · ET", new "Open work permit"; "Download résumé"; "center" in the Rota's accessible name.
  - What I do: three new directions in this order: Full-stack features (`fullstack`), Frontend & UI systems (`frontend`, replaces `architecture` + `product`), AI-assisted delivery (`aiDelivery`). Stack: main TypeScript, React, Next.js, Vue, Node.js, NestJS; others PostgreSQL, MongoDB, Supabase, Firebase, Express, GraphQL, Prisma, AWS, Vitest, Playwright, Docker, GitLab CI/CD (AngularJS and Jenkins dropped from Home).
  - Spec sheet: "Canadian experience · 1+ yr" (note "Toronto · Mississauga") replaces "Production brands, one codebase · 5"; "React projects shipped · 10+"; "Lighthouse score, CMS site · +31 pts".
  - Jobs: BrightIT with the counted figures; Fitofan corrected (NestJS + PostgreSQL, no OAuth); Innopharma "rendering 27% faster", no "3×", the OAuth 2.0 integration; Goracio "+31 Lighthouse points"; Distributed Lab "Research Intern" with two points.
- **Where:** `messages/en.json` (`meta`, `home.hero`, `home.services.directions`, `home.experience.spec.rows`, `experience.*`); `messages/fr.json` (renamed or new keys only, §4 FR); `src/pages/home/ui/hero/Hero.tsx` (third badge), `src/pages/home/ui/services/{Services.tsx,components/direction/Direction.tsx}` (direction keys), `src/pages/home/ui/experience/components/spec-table/SpecTable.tsx` (row `canada`, notes per row); `src/entities/experience/model/experience.ts` (BrightIT ends 2026-10, Fitofan stack), `src/shared/config/site.ts` (stack).
- **Follow-ups:** §4.
