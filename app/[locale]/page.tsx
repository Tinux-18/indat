import { Metadata } from "next"
import { Background } from "components/Home/Background"
import { Footer } from "components/Home/Footer"
import { Header } from "components/Home/Header"
import { Intro } from "components/Home/Intro"
import { Projects } from "components/Home/Projects"
import { Studies } from "components/Home/Studies"
import { SkipLink } from "components/SkipLink/SkipLink"

export const metadata: Metadata = {
  title: "InDat",
  description: "Innovation through Data",
  authors: [{ name: "Constantin Rigu", url: "https://github.com/Tinux-18" }],
}

export default function Home() {
  return (
    <div className="relative isolate cursor-default overflow-x-clip pb-3 dark:bg-gray-900">
      {/* isolate: the glow sits behind the content but in front of this background.
          overflow-x-clip: the glow must not cause sideways scrolling on narrow screens. */}
      {/* Decorative purple glow behind the header and video. Faint enough that the text over it keeps
          its contrast (the tagline stays above 3:1 at its lightest point). */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-192 bg-[radial-gradient(60%_50%_at_50%_0%,rgb(118_45_202/0.10),transparent_70%)] dark:bg-[radial-gradient(60%_50%_at_50%_0%,rgb(169_112_255/0.08),transparent_70%)]"
      />
      <SkipLink />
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
