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

| Script                                       | What it does                                                                                                       |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `dev`                                        | Dev server (Turbopack)                                                                                             |
| `build` / `start`                            | Production build / serve it                                                                                        |
| `lint` / `fix`                               | ESLint (`eslint.config.mjs`); `fix` applies auto-fixes                                                             |
| `prettier` / `prettier:fix`                  | Prettier check / write for JS and TS files                                                                         |
| `format`                                     | Prettier write for TS and Markdown files                                                                           |
| `typecheck`                                  | `tsc --noEmit`                                                                                                     |
| `test`                                       | Jest (jsdom)                                                                                                       |
| `deps:check`                                 | [knip](https://knip.dev): unused or undeclared dependencies (`knip.jsonc`)                                         |
| `analyze`                                    | Production build with the bundle analyzer                                                                          |
| `tonight:migrate`, `tonight:backfill-images` | See above                                                                                                          |
| `coupling-graph`                             | Writes `graph.svg`, a [Madge](https://github.com/pahen/madge) diagram of how internal modules depend on each other |

## Project structure

```
app/[locale]/         Routes (App Router; next-intl locale segment: en/de/ro)
app/api/              API routes, including app/api/tonight/*
components/           One folder per area (Home/, Timeline/, Tonight/, Locale/, ThemeToggle/)
lib/tonight/          Tonight's server-side logic: db.ts, auth.ts, pexels.ts, suggest.ts
models/               Shared TypeScript types
i18n/messages/        en.json / de.json / ro.json
db/tonight/           Schema and migration/backfill scripts
proxy.tsx             Next.js middleware: locale routing and Tonight's passcode gate
```

## Tonight architecture

A private, self-contained feature inside the main site:

- **Data model** (`db/tonight/schema.sql`): `tonight_activities` is the editable list (each item is a category such as "Watch a film", not a specific title). `tonight_picks` has one row per calendar day: picking again on the same day updates that day's row instead of adding one (`recordPick` in `lib/tonight/db.ts`).
- **Auth** (`lib/tonight/auth.ts` and `proxy.tsx`): one shared passcode, stored as a SHA-256 hash in an httpOnly cookie. `proxy.tsx` gates both the `/tonight` pages and `/api/tonight/*`, so the API is protected on its own, not only hidden behind a client-side redirect.
- **Photos** (`lib/tonight/pexels.ts`): new activities get a photo from Pexels. Asking for a new photo picks randomly from 10 candidates, excluding the current one; a plain repeat search would return the same top result every time.
- **AI suggestions** (`lib/tonight/suggest.ts`, `app/api/tonight/suggest/route.ts`): calls Claude (`claude-opus-5`) with a fixed brief (an activity for two, tonight 9–11pm, at most 2 hours, within a 10-minute trip from home) and structured JSON output. Each request excludes ideas already suggested, so "Try another idea" doesn't repeat itself.
- **Stats** (`app/api/tonight/stats/route.ts`): counts per activity for a week, month or year, with an `offset` parameter to step back through earlier periods.

## Checks

```bash
yarn deps:check && yarn lint && yarn typecheck && yarn test && yarn build
```

CI (`.github/workflows/ci.yml`) runs the first four on every pull request and push to `main`. The build is checked by Vercel's preview deployment. Prettier is not in CI; the repo is Prettier-clean, and `yarn prettier` checks it.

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
