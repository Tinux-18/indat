import { expect, test } from "@playwright/test"
import { LOCALES, openHome } from "./helpers"

const HEADINGS = {
  en: { impressum: "Legal notice", privacy: "Privacy policy" },
  de: { impressum: "Impressum", privacy: "Datenschutzerklärung" },
  ro: { impressum: "Informații legale", privacy: "Politica de confidențialitate" },
} as const

const FOOTER_LINKS = {
  en: { impressum: "Legal notice", privacy: "Privacy policy" },
  de: { impressum: "Impressum", privacy: "Datenschutz" },
  ro: { impressum: "Informații legale", privacy: "Confidențialitate" },
} as const

// The legal notice and privacy policy must be reachable from the footer, in the visitor's language.
for (const locale of LOCALES) {
  for (const page of ["impressum", "privacy"] as const) {
    test(`the footer leads to the ${page} page (${locale})`, async ({ page: browser }, testInfo) => {
      test.skip(testInfo.project.name !== "desktop-light", "Navigation doesn't depend on viewport or theme")
      await openHome(browser, locale)
      await browser.getByRole("contentinfo").getByRole("link", { name: FOOTER_LINKS[locale][page] }).click()
      await expect(browser).toHaveURL(new RegExp(`/${locale}/${page}$`))
      await expect(browser.getByRole("heading", { level: 1 })).toHaveText(HEADINGS[locale][page])
    })
  }
}

test("the legal notice names the company and its registration", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-light", "Content doesn't depend on viewport or theme")
  await page.goto("/en/impressum")
  const main = page.getByRole("main")
  for (const detail of ["INDAT MCV INVEST SRL", "J2022002037293", "RO46490482", "Strada Câmpului 2"]) {
    await expect(main).toContainText(detail)
  }
})

// Long words ("Datenschutzerklärung") must wrap at 320 CSS px (WCAG 1.4.10). The page clips
// sideways overflow, so a page-level scroll check would miss text cut off at the edge.
test("legal pages reflow at 320px without cutting off text", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-light", "One reflow check is enough")
  await page.setViewportSize({ width: 320, height: 640 })
  for (const locale of LOCALES) {
    for (const path of ["impressum", "privacy"]) {
      await page.goto(`/${locale}/${path}`)
      const cutOff = await page
        .locator("article :is(h1, h2, dt, dd, p, li)")
        .evaluateAll((elements) =>
          elements.filter((element) => element.scrollWidth > element.clientWidth + 1).map((e) => e.textContent)
        )
      expect(cutOff, `text wider than its box on /${locale}/${path}`).toEqual([])
    }
  }
})
