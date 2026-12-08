import { defineConfig, devices } from "@playwright/test"

const PORT = 3100
const isCI = !!process.env.CI

/**
 * End-to-end checks in a real browser: accessibility (axe, keyboard, accessibility tree)
 * and visual regression (screenshots). See DEVELOPMENT.md#testing-accessibility-and-visuals.
 */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI ? [["github"], ["html", { open: "never" }]] : [["list"], ["html", { open: "never" }]],
  // Screenshots depend on the OS's font rendering, so baselines made on one machine don't
  // pixel-match another. They are checked locally only (`yarn test:visual`); CI runs the rest.
  grepInvert: isCI ? /@visual/ : undefined,
  snapshotPathTemplate: "{testDir}/__snapshots__/{testFilePath}/{arg}-{projectName}{ext}",
  // Strict on purpose. No allowance for a share of differing pixels: a contrast fix on a heading
  // changes a few thousand pixels of a full page, which a ratio would hide. And a low per-pixel
  // color tolerance (default 0.2): at 0.2, a heading gradient going from #762dca to #a970ff
  // registered only on its first letter.
  expect: {
    toHaveScreenshot: { threshold: 0.05 },
  },
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop-light", use: { ...devices["Desktop Chrome"], colorScheme: "light" } },
    { name: "desktop-dark", use: { ...devices["Desktop Chrome"], colorScheme: "dark" } },
    { name: "mobile-light", use: { ...devices["Pixel 7"], colorScheme: "light" } },
    { name: "mobile-dark", use: { ...devices["Pixel 7"], colorScheme: "dark" } },
  ],
  // A production build: what ships, without the dev-mode overlay in every screenshot.
  webServer: {
    command: `yarn build && yarn start --port ${PORT}`,
    url: `http://localhost:${PORT}/en`,
    reuseExistingServer: !isCI,
    timeout: 240_000,
  },
})
