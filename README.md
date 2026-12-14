# Codex — portfolio of Dmytro Bondar

My personal portfolio site, and a design system built for it. The theme is **"Codex"**, a Renaissance engineer's notebook: every section is a folio, every project is a *tavola* drawn as an exploded view.

> **Status:** in progress. Home, Projects and About pages are built; email delivery for the contact form, the ⌘K command palette and the 404 page are next.

## What's inside

- **Design system first.** One set of CSS tokens (colour, type, spacing, layout) and a UI kit of ~35 components on [Base UI](https://base-ui.com), each with every state (hover, focus, disabled, invalid, loading), documented in Storybook.
- **Pages:** Home (hero, selected work, what I do, experience), Projects (a notebook with a spread per project, a slider and details dialog on tablets and phones), About (biography, a "My path" map Ukraine → Ireland → Canada, toolbox, education).
- **EN / FR** with `next-intl`: every piece of copy lives in `messages/`, data lives in typed TS files.
- **Contact form** with React Hook Form + Zod, a server action and spam checks.
- **Accessibility:** keyboard-first components, WCAG 2.2 AA as the target, axe checks in tests.

## Stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| UI | Base UI, CSS custom properties (tokens), one CSS file per component |
| Content | next-intl (EN / FR) |
| Forms | React Hook Form, Zod, server actions |
| Quality | Vitest, Testing Library, Storybook + addon-vitest, Playwright, axe-core, ESLint, Stylelint, Steiger (FSD linter), Prettier |
| Tooling | pnpm |

## Architecture

[Feature-Sliced Design](https://feature-sliced.design), checked by Steiger:

```
src/
├── app/        # layouts and providers
├── pages/      # home, projects, about
├── widgets/    # header, mobile menu, social rail, contact section, footer stamp, page intro
├── features/   # switch-locale
├── entities/   # project, experience (typed data)
└── shared/     # ui kit, styles (tokens), i18n, config, lib
```

Project decisions, the design contract and the content map are kept in [`context/`](./context): `PROJECT_OVERVIEW.md`, `DESIGN.md`, `SITEMAP.md`, `PROGRESS.md`.

## Running locally

Requires Node.js 22+ and pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev            # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `pnpm storybook` | UI kit in Storybook on port 6006 |
| `pnpm test` | unit tests (Vitest) |
| `pnpm test:stories` | component tests from stories |
| `pnpm test:e2e` | end-to-end tests (Playwright) |
| `pnpm typecheck` · `pnpm lint` · `pnpm lint:fsd` · `pnpm lint:css` | static checks |

---

Dmytro Bondar · Frontend / Fullstack Developer · Toronto · [LinkedIn](https://www.linkedin.com/in/dmytro-bondar/)
