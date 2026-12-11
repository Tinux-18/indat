import { expect, test } from "@playwright/test"
import { expectNoAxeViolations, LOCALES, openHome, openPage } from "./helpers"

for (const locale of LOCALES) {
  test(`home (${locale}) has no axe violations`, async ({ page }, testInfo) => {
    await openHome(page, locale)
    await expectNoAxeViolations(page, testInfo)
  })

  for (const path of ["/impressum", "/privacy"]) {
    test(`${path} (${locale}) has no axe violations`, async ({ page }, testInfo) => {
      await openPage(page, locale, path)
      await expectNoAxeViolations(page, testInfo)
    })
  }
}

/**
 * The accessibility tree is what a screen reader "sees": roles, names, headings, structure.
 * The snapshot file is readable YAML; review its diff like code whenever markup changes.
 * Update after an intended change with: yarn test:e2e --update-snapshots
 */
test("home accessibility tree", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-light", "The tree is the same in every project")
  await openHome(page, "en")
  await expect(page.locator("body")).toMatchAriaSnapshot({ name: "home-en.aria.yml" })
})
