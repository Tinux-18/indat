# indat

Personal site and portfolio of Constantin Rigu: **[indat.tech](https://www.indat.tech)**.

A Next.js App Router site (work experience, studies, projects, in three languages) plus **Tonight**, a small full-stack side feature for picking an evening activity, with its own Postgres database and AI suggestions.

## Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack) on [React 19](https://react.dev/) and TypeScript 6, running on Node 26
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) and [flowbite-react](https://flowbite-react.com/)
- **i18n**: [next-intl](https://next-intl.dev/): English, German, Romanian
- **Animation**: [Motion](https://motion.dev/)
- **Database**: [Neon](https://neon.tech/) (serverless Postgres) for Tonight
- **AI**: the [Claude API](https://platform.claude.com/) for Tonight's suggestions
- **Testing**: Jest, and [Playwright](https://playwright.dev/) with [axe](https://github.com/dequelabs/axe-core) for accessibility and screenshot checks (WCAG 2.2 AA, see [DEVELOPMENT.md](./DEVELOPMENT.md#testing-accessibility-and-visuals))
- **Observability**: OpenTelemetry via [@vercel/otel](https://vercel.com/docs/observability/otel-overview), Vercel Analytics and Speed Insights
- **Deployment**: [Vercel](https://vercel.com/)
- **Package manager**: Yarn 4, with a 7-day minimum package age

## Tonight

Open `/tonight` on your phone: swipe through an editable, photo-backed list of evening activities, pick one (one per day; picking again replaces that day's pick), and browse history and stats by week, month or year. Out of ideas? A ✨ card asks Claude for a suggestion that fits the time and place, illustrated with a matching Pexels photo.

It's behind a shared passcode (a private tool for two people, not a public feature) and lives in the same codebase and deployment. See [`DEVELOPMENT.md`](./DEVELOPMENT.md#tonight-architecture) for how it's built.

## Getting started

```bash
yarn install --immutable
yarn dev
```

Open [http://localhost:3000](http://localhost:3000). For environment variables, the database, scripts and everything else needed to run Tonight locally, see **[DEVELOPMENT.md](./DEVELOPMENT.md)**.
