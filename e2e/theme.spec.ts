import { expect, test } from "@playwright/test"
import { expectNoAxeViolations, openHome } from "./helpers"

// Each project starts in its system color scheme; the toggle then picks the opposite theme.
// That combination (system dark, site light) once left the dark page background behind light-theme
// text, a contrast failure the scheme-only scans never saw.
test("theme toggle repaints the page and stays accessible", async ({ page }, testInfo) => {
  await openHome(page)
  const html = page.locator("html")
  const isDark = await html.evaluate((element) => element.classList.contains("dark"))
  // The colour a visitor sees behind the content, below the last section.
  const canvas = () => html.evaluate((element) => getComputedStyle(element).backgroundColor)
  const before = await canvas()

  await page.getByRole("button", { name: isDark ? "Switch to light theme" : "Switch to dark theme" }).click()

  await expect(html).toHaveClass(new RegExp(`\\b${isDark ? "light" : "dark"}\\b`))
  expect(await canvas()).not.toBe(before)
  await expectNoAxeViolations(page, testInfo)
})
