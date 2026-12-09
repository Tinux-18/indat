import { expect, test } from "@playwright/test"
import { openHome } from "./helpers"

// Keyboard use only matters with a physical keyboard: run on the desktop projects.
test.beforeEach(({ isMobile }) => {
  test.skip(isMobile, "Keyboard navigation is tested on desktop")
})

test("the first Tab stop is a skip link that moves focus to the main content", async ({ page }) => {
  await openHome(page)
  await page.keyboard.press("Tab")
  const skipLink = page.getByRole("link", { name: "Skip to content" })
  await expect(skipLink).toBeFocused()
  await expect(skipLink).toBeInViewport()
  await page.keyboard.press("Enter")
  await expect(page.locator("main")).toBeFocused()
})

test("the contact link in the header moves focus to the footer", async ({ page }) => {
  await openHome(page)
  await page.getByRole("banner").getByRole("link", { name: "Contact" }).click()
  await expect(page.getByRole("contentinfo")).toBeFocused()
  await expect(page.getByRole("contentinfo")).toBeInViewport()
})

test("every Tab stop shows a visible focus indicator", async ({ page }) => {
  await openHome(page)
  let stops = 0
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press("Tab")
    const focused = await page.evaluate(() => {
      const element = document.activeElement
      if (!(element instanceof HTMLElement) || element === document.body) return null
      const wasVisited = element.dataset.tabVisited === "true"
      element.dataset.tabVisited = "true"
      const style = getComputedStyle(element)
      return {
        label: `${element.tagName.toLowerCase()} "${(element.getAttribute("aria-label") ?? element.textContent ?? "").trim().slice(0, 40)}"`,
        wasVisited,
        isIframe: element.tagName === "IFRAME",
        hasIndicator: style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0,
      }
    })
    if (!focused || focused.wasVisited) break // Tabbed past the last element, or wrapped around.
    if (focused.isIframe) continue // Focus is inside the Vimeo player: its controls are not ours.
    stops++
    expect(focused.hasIndicator, `no focus indicator on ${focused.label}`).toBe(true)
  }
  expect(stops).toBeGreaterThan(10)
})
