"use client"
import Vimeo from "@u-wave/react-vimeo"
import { usePathname } from "next/navigation"
import { useSyncExternalStore } from "react"

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)"
const subscribeToReducedMotion = (onChange: () => void) => {
  const query = matchMedia(REDUCED_MOTION)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

/**
 * Display embedded intro video, explaining who I am and what I can do.
 */
export function Intro() {
  // Extract language from path.
  const pathname = usePathname()
  const pathLanguage = pathname?.split("/")[1] || "en" // Default to 'en' if not found
  const language = pathLanguage == "ro" ? "en" : pathLanguage

  // Disable autoplay in development environment.
  const isProduction = process.env.NODE_ENV === "production"
  // Visitors who asked their OS to reduce motion get no autoplay. The player reads `autoplay`
  // only when it mounts, so it waits until the preference is known (null on the server).
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => matchMedia(REDUCED_MOTION).matches,
    () => null
  )

  return (
    <section className="mx-4 w-full max-w-4xl sm:mx-8 md:mx-12 md:max-w-5xl lg:mx-16 lg:max-w-6xl">
      {/* One heading; the tagline is a paragraph, so it doesn't pose as a section heading. */}
      <hgroup className="mb-8 text-center">
        <h1 className="text-5xl font-bold tracking-widest md:text-6xl">InDat</h1>
        {/* lang="en": English on every locale, so screen readers pronounce it as English. */}
        <p lang="en" className="pink-fade text-2xl">
          Innovation through Data
        </p>
      </hgroup>
      <div className="relative w-full pb-[56.25%]">
        <div className="absolute inset-0 overflow-hidden rounded-2xl shadow-2xl ring-1 shadow-purple-900/25 ring-black/5 dark:shadow-black/50 dark:ring-white/10">
          {prefersReducedMotion !== null && (
            <Vimeo
              video={1065153174}
              autoplay={isProduction && !prefersReducedMotion}
              dnt={true}
              showTitle={false}
              showByline={false}
              showPortrait={false}
              textTrack={language}
              responsive
            />
          )}
        </div>
      </div>
    </section>
  )
}
