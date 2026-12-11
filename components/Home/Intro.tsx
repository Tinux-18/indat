"use client"
import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import { useSyncExternalStore } from "react"

const VIDEO_ID = 1065153174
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
  const translate = useTranslations("Intro")
  // Extract language from path.
  const pathname = usePathname()
  const pathLanguage = pathname?.split("/")[1] || "en" // Default to 'en' if not found
  const language = pathLanguage == "ro" ? "en" : pathLanguage

  // Disable autoplay in development environment.
  const isProduction = process.env.NODE_ENV === "production"
  // Visitors who asked their OS to reduce motion get no autoplay. Changing the iframe's src later
  // would reload the player, so it waits until the preference is known (null on the server).
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => matchMedia(REDUCED_MOTION).matches,
    () => null
  )

  // Player options as URL parameters: no title, byline or portrait overlay, no speed or
  // picture-in-picture controls, no tracking cookies (dnt), captions in the page's language.
  const params = new URLSearchParams({
    title: "0",
    byline: "0",
    portrait: "0",
    speed: "0",
    pip: "0",
    dnt: "1",
    texttrack: language,
  })
  if (isProduction && !prefersReducedMotion) params.set("autoplay", "1")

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
            // Our own iframe rather than Vimeo's embed code: that code allows "web-share", which
            // browsers without the Web Share API (desktop Chrome on Linux) log as an unrecognized
            // feature. The referrer must reach Vimeo: the video only plays on allowed domains.
            <iframe
              src={`https://player.vimeo.com/video/${VIDEO_ID}?${params}`}
              title={translate("video")}
              allow="autoplay; fullscreen; clipboard-write; encrypted-media"
              referrerPolicy="strict-origin-when-cross-origin"
              className="block size-full"
            />
          )}
        </div>
      </div>
    </section>
  )
}
