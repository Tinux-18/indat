import { expect, test } from "@playwright/test"
import { openHome } from "./helpers"

// The intro video is click to load: loading Vimeo's player sends the visitor's IP address to
// Vimeo, so nothing may reach Vimeo until the visitor presses play.
test("the Vimeo player loads only after pressing play", async ({ page }) => {
  const vimeoRequests: string[] = []
  // Abort instead of letting them through: the test checks when requests start, not Vimeo itself.
  await page.route(/vimeo(cdn)?\.com/, (route) => {
    vimeoRequests.push(route.request().url())
    return route.abort()
  })

  await openHome(page)
  await expect(page.locator("iframe")).toHaveCount(0)
  expect(vimeoRequests, "requests to Vimeo before pressing play").toEqual([])

  await page.getByRole("button", { name: /^Play video/ }).click()

  const player = page.locator("iframe")
  await expect(player).toHaveAttribute("src", /^https:\/\/player\.vimeo\.com\/video\/\d+\?.*autoplay=1/)
  // Keyboard focus moves into the player that replaced the button, not back to the page start.
  await expect(player).toBeFocused()
  await expect.poll(() => vimeoRequests.length).toBeGreaterThan(0)
})
