# Development guide

Technical reference for working on this repo, written as much for picking it back up after months away as for anyone else.

## Prerequisites

- **Node 26** (pinned in `.nvmrc`; `package.json` declares `engines.node: 26.x`). With [fnm](https://github.com/Schniz/fnm) or nvm, `cd`-ing into the repo switches automatically.
- **Yarn 4**, committed to the repo in `.yarn/releases/` and selected by `.yarnrc.yml`. Any global `yarn` (even Yarn 1) hands off to it, so no separate install is needed.
- `preinstall` refuses to install with anything other than Yarn. This is intentional.

## Setup

```bash
yarn install --immutable
```

**Package age gate:** `.yarnrc.yml` sets `npmMinimalAgeGate: 7d`, so Yarn refuses any package version published less than 7 days ago, including transitive ones. It is a guard against compromised releases, which are usually caught and pulled within days. If `yarn add` or `yarn up` says no version matches, the version you want is probably just too new: wait, or pick an older one.

### Environment variables

Copy these into `.env.local`. They are validated at build and run time by `env.mjs` ([T3 Env](https://env.t3.gg/)). Everything is optional in the schema, so the main site builds without them; only the Tonight routes need them.

| Variable                                 | Used for                           | Where to get it                                           |
| ---------------------------------------- | ---------------------------------- | --------------------------------------------------------- |
| `DATABASE_URL` / `DATABASE_URL_UNPOOLED` | Tonight's Neon Postgres connection | Vercel dashboard → Storage → the Neon integration         |
| `TONIGHT_PASSCODE`                       | Shared passcode gating `/tonight`  | Pick your own (at least 4 characters)                     |
| `PEXELS_API_KEY`                         | Auto-fetched activity photos       | Free key at [pexels.com/api](https://www.pexels.com/api/) |
| `CLAUDE_API_KEY`                         | The "suggest an idea" feature      | [Claude Console](https://platform.claude.com/)            |
| `ANALYZE`                                | Bundle analyzer (`yarn analyze`)   | Not needed day to day                                     |

The Neon integration also adds many `DATABASE_PG*` / `DATABASE_POSTGRES_*` variables. The app reads only `DATABASE_URL` and `DATABASE_URL_UNPOOLED`; the rest are unused aliases.

### Database (Tonight only)

```bash
yarn tonight:migrate            # idempotent: creates tables, seeds 3 default activities
yarn tonight:backfill-images    # one-off: fetches Pexels photos for activities without one
```

`db/tonight/schema.sql` is the source of truth; `migrate.mjs` runs it against `DATABASE_URL_UNPOOLED` (falling back to `DATABASE_URL`). Re-running is always safe.

## Scripts

| Script                                       | What it does                                                                                                              |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `dev`                                        | Dev server (Turbopack)                                                                                                    |
| `build` / `start`                            | Production build / serve it                                                                                               |
| `lint` / `fix`                               | ESLint (`eslint.config.mjs`); `fix` applies auto-fixes                                                                    |
| `prettier` / `prettier:fix`                  | Prettier check / write for JS and TS files                                                                                |
| `format`                                     | Prettier write for TS and Markdown files                                                                                  |
| `typecheck`                                  | `tsc --noEmit`                                                                                                            |
| `test`                                       | Jest (jsdom)                                                                                                              |
| `test:e2e`                                   | Playwright on a production build: axe, keyboard, theme-toggle and accessibility-tree checks, plus screenshots (see below) |
| `test:visual` / `test:visual:update`         | Only the screenshot comparisons / accept new screenshots after reviewing them                                             |
| `test:links`                                 | Fetches every external link on the home page (all locales) and fails on dead ones (see below)                             |
| `deps:check`                                 | [knip](https://knip.dev): unused or undeclared dependencies (`knip.jsonc`)                                                |
| `analyze`                                    | Production build with the bundle analyzer                                                                                 |
| `tonight:migrate`, `tonight:backfill-images` | See above                                                                                                                 |
| `coupling-graph`                             | Writes `graph.svg`, a [Madge](https://github.com/pahen/madge) diagram of how internal modules depend on each other        |

## Project structure

```
app/[locale]/         Routes (App Router; next-intl locale segment: en/de/ro)
app/api/              API routes, including app/api/tonight/*
components/           One folder per area (Home/, Timeline/, Tonight/, Locale/, ThemeToggle/)
lib/tonight/          Tonight's server-side logic: db.ts, auth.ts, pexels.ts, suggest.ts
lib/company.ts        Company details shown in the legal notice and privacy policy
models/               Shared TypeScript types
i18n/messages/        en.json / de.json / ro.json
db/tonight/           Schema and migration/backfill scripts
proxy.tsx             Next.js middleware: locale routing and Tonight's passcode gate
```

## Legal pages

`/[locale]/impressum` (legal notice) and `/[locale]/privacy` (privacy policy) are linked from the footer on every page. Romanian law requires the first (Law 31/1990 art. 74, Law 365/2002 art. 5); the GDPR requires the second. Both read the company's details from `lib/company.ts`.

The privacy policy (`components/Legal/Privacy.tsx`) describes what the site actually does, in three languages. **When you add a third-party script, embed, font, form or cookie, add it there too**, and update the date at the top. The intro video stays click to load for the same reason: `e2e/video.spec.ts` fails if anything reaches Vimeo before the visitor presses play.

## Tonight architecture

A private, self-contained feature inside the main site:

- **Data model** (`db/tonight/schema.sql`): `tonight_activities` is the editable list (each item is a category such as "Watch a film", not a specific title). `tonight_picks` has one row per calendar day: picking again on the same day updates that day's row instead of adding one (`recordPick` in `lib/tonight/db.ts`).
- **Auth** (`lib/tonight/auth.ts` and `proxy.tsx`): one shared passcode, stored as a SHA-256 hash in an httpOnly cookie. `proxy.tsx` gates both the `/tonight` pages and `/api/tonight/*`, so the API is protected on its own, not only hidden behind a client-side redirect.
- **Photos** (`lib/tonight/pexels.ts`): new activities get a photo from Pexels. Asking for a new photo picks randomly from 10 candidates, excluding the current one; a plain repeat search would return the same top result every time.
- **AI suggestions** (`lib/tonight/suggest.ts`, `app/api/tonight/suggest/route.ts`): calls Claude (`claude-opus-5`) with a fixed brief (an activity for two, tonight 9–11pm, at most 2 hours, within a 10-minute trip from home) and structured JSON output. Each request excludes ideas already suggested, so "Try another idea" doesn't repeat itself.
- **Stats** (`app/api/tonight/stats/route.ts`): counts per activity for a week, month or year, with an `offset` parameter to step back through earlier periods.

## Checks

```bash
yarn deps:check && yarn lint && yarn typecheck && yarn test && yarn test:e2e
```

CI (`.github/workflows/ci.yml`) runs all of them on every pull request and push to `main`, except the screenshot comparisons (see below). `test:e2e` builds the app itself; the build is also checked by Vercel's preview deployment. Prettier is not in CI; the repo is Prettier-clean, and `yarn prettier` checks it.

**External links** are checked by `yarn test:links`, not by `test:e2e`: the result depends on other people's servers. `.github/workflows/links.yml` runs it every Monday, on pull requests that change `i18n/messages/` or `components/`, and on demand from the Actions tab. A link fails only when it's gone (404 or 410, DNS or connection errors, or a server error twice in a row). Sites that refuse automated requests (LinkedIn answers 999, others 403 or 429) are listed as unverified in the log, not failed. A page that's gone but still answers 200 (a "soft 404") can't be detected this way.

## Testing accessibility and visuals

The home page aims at WCAG 2.2 AA. Tonight is a private tool and is not covered yet. Checks come in layers, because each one catches what the others can't:

| Layer              | Where                                                             | Catches                                                                                                                             |
| ------------------ | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Lint               | `eslint-plugin-jsx-a11y` recommended rules in `eslint.config.mjs` | Mistakes visible in JSX: missing `alt`, invalid ARIA, click handlers on non-interactive elements                                    |
| axe                | `e2e/a11y.spec.ts`, every locale × desktop/mobile × light/dark    | Rendered-page issues: contrast, missing accessible names, landmarks, duplicate IDs                                                  |
| Accessibility tree | `e2e/__snapshots__/a11y.spec.ts/*.aria.yml`                       | What a screen reader announces: roles, names, headings. Review its diff like code                                                   |
| Keyboard           | `e2e/keyboard.spec.ts`                                            | Skip link, focus moving to in-page targets, a visible focus indicator on every Tab stop                                             |
| Theme toggle       | `e2e/theme.spec.ts`                                               | Toggling to the theme opposite the system one: the page background follows, and axe passes in the toggled theme                     |
| Links              | `e2e/links.spec.ts`                                               | In-page links (`#main`, `#contact`) point at an element that exists; email links are well formed. External links: `yarn test:links` |
| Screenshots        | `e2e/visual.spec.ts` (`@visual`)                                  | Unintended visual changes; reflow at 320px without horizontal scrolling; forced-colors (high-contrast) rendering                    |
| By hand            | You                                                               | Everything else: a screen reader pass (Orca on Linux, VoiceOver on macOS), 200% zoom                                                |

First time: `yarn playwright install chromium` downloads the Chromium build pinned by `@playwright/test`. `yarn test:e2e` builds and starts the app on port 3100; with `yarn build && yarn start --port 3100` already running, it reuses that server. `yarn playwright show-report` opens the last run's HTML report, which shows screenshot diffs side by side.

**Screenshots are compared locally only.** Font rendering differs between machines, so baselines made here don't pixel-match CI's runner; CI skips tests tagged `@visual`. After an intended visual change: run `yarn test:visual`, look at the diffs in the report, then `yarn test:visual:update` and commit the new PNGs. For the accessibility tree, the same with `yarn test:e2e --update-snapshots`, then `yarn prettier --write e2e/__snapshots__`: Playwright writes the file with different indentation, and formatting it keeps the diff to the real changes.

Conventions in the code:

- Prefer native elements over ARIA (`<ol>`, `<h3>`, `<a href>`, `<button>`). An `aria-label` replaces an element's content as its name, so don't put one on something that already has text.
- Links go somewhere, buttons do something. In-page targets (`#main`, `#contact`) get `tabIndex={-1}`, so focus moves with the scroll.
- Icon-only controls: `aria-hidden` on the icon and a translated name. Use `components/ExternalLink` for `target="_blank"` links; it adds a visually hidden "(opens in a new tab)".
- Every visible or announced string goes in all three `i18n/messages/*.json` files. Text that stays English on other locales gets `lang="en"`.
- Text contrast: 4.5:1 for body text, 3:1 for large text (24px, or 18.5px bold). Check both themes: a color that passes on white often fails on `gray-900`. Gradient text is invisible to axe's contrast check, so check both ends of the gradient by hand.
- Motion respects `prefers-reduced-motion` (smooth scrolling and video autoplay).

## Deployment

Vercel deploys pushes to `main` to production and every other branch to a preview.

- **Node:** `engines.node: 26.x` in `package.json` decides the runtime. The project setting in Vercel still says 24.x, because Vercel's API doesn't offer 26.x as a setting yet; every build logs a notice that `engines` takes precedence. That notice is expected.
- **Yarn:** Vercel installs with the committed Yarn 4 (via `packageManager` and `ENABLE_EXPERIMENTAL_COREPACK=1`), so the age gate applies there too.
- **Environment variables** are set in the Vercel dashboard (project or team level), not read from `.env.local`. Each one is enabled per environment, so check that **Preview** is ticked as well as Production: a variable missing in previews makes Tonight reject every passcode there.

## Known quirks

- **`eslint.config.mjs` registers `@typescript-eslint` exactly once, on purpose.** `eslint-config-next`'s `next/typescript` preset and `typescript-eslint`'s recommended config each register their own copy of the plugin, which ESLint rejects as a duplicate. A small helper (`withoutTypescriptEslintPlugin`) strips it from both and registers it once at the top. The project's own rules block is limited to the same files as `eslint-config-next`, because the plugins those rules use are registered there.
- **ESLint and Prettier both sort Tailwind classes** (`eslint-plugin-tailwindcss` and `prettier-plugin-tailwindcss`). They agree on the order, so either tool's fix satisfies the other.
- **Root-relative imports** such as `lib/tonight/db` or `env.mjs` work through `paths: { "*": ["./*"] }` in `tsconfig.json`. TypeScript 6 no longer allows `baseUrl`, which is how this used to work.
- **Theming uses `@teispace/next-themes`, not the original `next-themes`.** The original is unmaintained (last release March 2025) and renders its anti-flash `<script>` as a React child; a client-inserted script never runs, and because `[locale]` is the outermost layout holding `<html>`, a language switch remounts the whole tree on the client (see [pacocoursey/next-themes#387](https://github.com/pacocoursey/next-themes/issues/387)). The fork injects its script with `useServerInsertedHTML` and can start from a theme the server already knows: `app/[locale]/layout.tsx` passes `getTheme()` as `initialTheme`. `getTheme()` reads the theme cookie the provider writes (storage mode `hybrid`, the default) and, for users on "system" with no cookie, the `Sec-CH-Prefers-Color-Scheme` client hint, which `proxy.tsx` asks browsers to send with an `Accept-CH` header. `styles/tailwind.css` also sets the `html` background from `prefers-color-scheme`, so a blank frame is never white in dark mode. The fork has a single maintainer; it has no install scripts and no dependencies, and the 7-day age gate applies to its updates.
- **Anthropic SDK 1.x** sends API version `2026-10-21`, which rejects `temperature`, `top_p` and `top_k`. Don't add them to `lib/tonight/suggest.ts`.
