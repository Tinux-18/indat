import { expect, test } from "@playwright/test"
import { openHome } from "./helpers"

// Screenshot comparisons, tagged @visual: run locally with `yarn test:visual` (CI skips them,
// see playwright.config.ts). After an intended visual change, review the new screenshots and
// accept them with `yarn test:visual:update`.

const videoMask = (page: import("@playwright/test").Page) => [page.locator("iframe")]

test("home @visual", async ({ page }) => {
  await openHome(page)
  await expect(page).toHaveScreenshot("home.png", { fullPage: true, mask: videoMask(page) })
})

/**
 * Windows' high-contrast themes ("forced colors") replace the site's colors with the user's
 * own. Content must stay visible: gradient text and background-image icons are classic failures.
 */
test("home in forced-colors mode @visual", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-dark", "One forced-colors screenshot is enough")
  await page.emulateMedia({ forcedColors: "active" })
  await openHome(page)
  // Viewport screenshots, not fullPage: in this Playwright version a full-page capture drops the
  // forced-colors emulation and shows the normal theme.
  await expect(page).toHaveScreenshot("home-forced-colors-top.png", { mask: videoMask(page) })
  await page.getByRole("contentinfo").scrollIntoViewIfNeeded()
  await expect(page).toHaveScreenshot("home-forced-colors-footer.png", { mask: videoMask(page) })
})

/** Zoomed to 200% (WCAG 1.4.4) and reflowed at 320 CSS px (WCAG 1.4.10): nothing cut off. */
test("home at 320px width without horizontal scrolling @visual", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-light", "One reflow check is enough")
  await page.setViewportSize({ width: 320, height: 640 })
  await openHome(page)
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  )
  expect(overflow, "page scrolls horizontally at 320px").toBeLessThanOrEqual(0)
  await expect(page).toHaveScreenshot("home-320.png", { fullPage: true, mask: videoMask(page) })
})
