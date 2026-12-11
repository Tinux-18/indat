import { type APIRequestContext, expect, type Page, test } from "@playwright/test"
import { LOCALES, openPage, PAGES } from "./helpers"

// Links are the same at every viewport and theme: check them once.
test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-light", "links don't depend on viewport or theme")
})

const hrefs = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""))

test("in-page links point at an element that exists", async ({ page }) => {
  for (const locale of LOCALES) {
    for (const path of PAGES) {
      await openPage(page, locale, path)
      const targets = await hrefs(page, 'a[href^="#"]')
      expect(targets.length, `in-page links on /${locale}${path}`).toBeGreaterThan(0)
      for (const target of targets) {
        await expect(page.locator(`[id="${target.slice(1)}"]`), `${target} on /${locale}${path}`).toHaveCount(1)
      }
    }
  }
})

test("email links are well formed", async ({ page }) => {
  for (const path of PAGES) {
    await openPage(page, "en", path)
    for (const href of await hrefs(page, 'a[href^="mailto:"]')) {
      expect(href).toMatch(/^mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}$/)
    }
  }
})

type Verdict = { url: string; status: number | string; outcome: "ok" | "dead" | "unverified" }

// Only answers that mean "this page is gone" fail the check. Many sites refuse automated
// requests (LinkedIn answers 999, others 403 or 429) even though the page exists for people:
// those are reported as unverified, so the check doesn't cry wolf.
const GONE = new Set([404, 410])

async function check(request: APIRequestContext, url: string): Promise<Verdict> {
  let last: number | string = "no response"
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await request.get(url, { maxRedirects: 10, timeout: 20_000, failOnStatusCode: false })
      last = response.status()
      if (last < 400) return { url, status: last, outcome: "ok" }
      if (GONE.has(last)) return { url, status: last, outcome: "dead" }
      if (last < 500) return { url, status: last, outcome: "unverified" }
      // 5xx: maybe a hiccup, try once more.
    } catch (error) {
      // DNS failure, refused connection, TLS error or timeout.
      last = (error as Error).message.split("\n")[0] ?? "request failed"
    }
  }
  return { url, status: last, outcome: "dead" }
}

// Depends on other people's servers, so it is opt-in: `yarn test:links` (also weekly in CI).
test("external links are alive", async ({ page, request }, testInfo) => {
  test.skip(!process.env.CHECK_LINKS, "set CHECK_LINKS=1, or run `yarn test:links`")
  test.setTimeout(180_000)

  const urls = new Set<string>()
  for (const locale of LOCALES) {
    for (const path of PAGES) {
      await openPage(page, locale, path)
      for (const href of await hrefs(page, 'a[href^="http"]')) urls.add(href)
    }
  }
  expect(urls.size, "external links found").toBeGreaterThan(0)

  const verdicts = await Promise.all([...urls].map((url) => check(request, url)))
  const line = (verdict: Verdict) => `${verdict.outcome.padEnd(10)} ${String(verdict.status).padEnd(4)} ${verdict.url}`
  const report = verdicts.map(line).join("\n")
  console.log(report)
  await testInfo.attach("links.txt", { body: report, contentType: "text/plain" })
  for (const verdict of verdicts.filter((verdict) => verdict.outcome === "unverified")) {
    testInfo.annotations.push({ type: "unverified link", description: `${verdict.status} ${verdict.url}` })
  }

  expect(verdicts.filter((verdict) => verdict.outcome === "dead").map(line), "dead links").toEqual([])
})
