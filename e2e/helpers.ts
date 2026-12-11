import AxeBuilder from "@axe-core/playwright"
import { expect, type Page, type TestInfo } from "@playwright/test"

export const LOCALES = ["en", "de", "ro"] as const

/** WCAG 2.2 A and AA, plus axe's best-practice rules (landmarks, heading order, ...). */
const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa", "best-practice"]

/** Every page of the site, as paths after the locale. */
export const PAGES = ["", "/impressum", "/privacy"] as const

/** Open the home page and wait until it looks the way a visitor would see it. */
export async function openHome(page: Page, locale: string = "en") {
  await openPage(page, locale, "")
}

/** Open a page (a path from PAGES) and wait until it looks the way a visitor would see it. */
export async function openPage(page: Page, locale: string, path: string) {
  await page.goto(`/${locale}${path}`)
  // The theme class is set on <html> during hydration; wait for the one this project emulates.
  const scheme = await page.evaluate(() => (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"))
  await expect(page.locator("html")).toHaveClass(new RegExp(`\\b${scheme}\\b`))
  // Lazy images (the logo) must be decoded before a screenshot.
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete))
}

/**
 * Run axe on the page and fail with a readable list of violations.
 *
 * axe also reports "incomplete" results: checks it could not decide, such as text contrast on
 * gradients or images. Those need a human (or a screenshot), so they are attached to the report
 * instead of failing the test.
 */
export async function expectNoAxeViolations(page: Page, testInfo: TestInfo) {
  const results = await new AxeBuilder({ page })
    .withTags(AXE_TAGS)
    // Third-party iframe content (Vimeo's player) is not ours to fix. The <iframe> element
    // itself, and its title, is still checked.
    .options({ iframes: false })
    .analyze()

  if (results.incomplete.length > 0) {
    await testInfo.attach("axe-needs-review.txt", {
      body: results.incomplete
        .map(
          (rule) => `${rule.id}: ${rule.help}\n${rule.nodes.map((node) => `  - ${node.target.join(" ")}`).join("\n")}`
        )
        .join("\n\n"),
      contentType: "text/plain",
    })
  }

  const readable = results.violations.map(
    (rule) =>
      `${rule.id} (${rule.impact}): ${rule.help}\n  ${rule.helpUrl}\n` +
      rule.nodes
        .map((node) => `  - ${node.target.join(" ")}\n    ${node.failureSummary?.split("\n")[1]?.trim()}`)
        .join("\n")
  )
  expect(readable, "axe found accessibility violations").toEqual([])
}
