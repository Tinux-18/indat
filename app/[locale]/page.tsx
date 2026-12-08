import { Metadata } from "next"
import { useTranslations } from "next-intl"
import { Background } from "components/Home/Background"
import { Footer } from "components/Home/Footer"
import { Header } from "components/Home/Header"
import { Intro } from "components/Home/Intro"
import { Projects } from "components/Home/Projects"
import { Studies } from "components/Home/Studies"

export const metadata: Metadata = {
  title: "InDat",
  description: "Innovation through Data",
  authors: [{ name: "Constantin Rigu", url: "https://github.com/Tinux-18" }],
}

export default function Home() {
  const translate = useTranslations("A11y")
  return (
    <div className="cursor-default pb-3 dark:bg-gray-900">
      {/* Hidden until focused: the first Tab stop lets keyboard users jump past the header. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg dark:focus:bg-gray-800"
      >
        {translate("skipToContent")}
      </a>
      <Header></Header>
      {/* tabIndex={-1}: focusable by the skip link, but not a Tab stop of its own. */}
      <main id="main" tabIndex={-1} className="flex flex-col items-center justify-center focus:outline-none">
        <Intro></Intro>
        <Projects></Projects>
        <Background></Background>
        <Studies></Studies>
      </main>
      <Footer></Footer>
    </div>
  )
}
