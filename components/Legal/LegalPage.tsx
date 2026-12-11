import { useTranslations } from "next-intl"
import type { ReactNode } from "react"
import { Footer } from "components/Home/Footer"
import { Header } from "components/Home/Header"
import { SkipLink } from "components/SkipLink/SkipLink"
import { Link } from "i18n/routing"

/**
 * Frame for the legal notice and privacy policy: the site's header and footer around a single
 * column of long-form text. The content components bring plain elements (h1, h2, p, ul, dl, a);
 * the styles for them live here, so each language's text stays free of class names.
 */
export function LegalPage({ children }: { children: ReactNode }) {
  const translate = useTranslations("Legal")
  return (
    <div className="relative isolate cursor-default overflow-x-clip pb-3 dark:bg-gray-900">
      <SkipLink />
      <Header />
      {/* tabIndex={-1}: focusable by the skip link, but not a Tab stop of its own. */}
      <main id="main" tabIndex={-1} className="mx-auto max-w-3xl px-4 pt-8 focus:outline-none sm:px-8">
        <Link
          href="/"
          className="text-sm text-blue-700 underline hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
        >
          {translate("backHome")}
        </Link>
        <article className="mt-6 text-slate-800 dark:text-slate-200 [&_a]:wrap-break-word [&_a]:text-blue-700 [&_a]:underline dark:[&_a]:text-blue-400 [&_dd]:mb-3 [&_dl]:mt-6 [&_dt]:font-semibold [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:wrap-break-word [&_h1]:hyphens-auto sm:[&_h1]:text-4xl [&_h2]:mt-10 [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:mt-1 [&_p]:mt-3 [&_p]:leading-relaxed [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </article>
      </main>
      <Footer />
    </div>
  )
}
