"use client"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { FaPlay } from "react-icons/fa"

const VIDEO_ID = 1065153174

/**
 * Display embedded intro video, explaining who I am and what I can do.
 *
 * Click to load: until the visitor presses play, the page shows a still frame served from our own
 * domain. Vimeo's player loads only after that click, because loading the iframe already sends the
 * visitor's IP address to Vimeo, whether or not the video ever plays.
 */
export function Intro() {
  const translate = useTranslations("Intro")
  const [isPlaying, setIsPlaying] = useState(false)
  // Extract language from path.
  const pathname = usePathname()
  const pathLanguage = pathname?.split("/")[1] || "en" // Default to 'en' if not found
  const language = pathLanguage == "ro" ? "en" : pathLanguage

  // Player options as URL parameters: no title, byline or portrait overlay, no speed or
  // picture-in-picture controls, no tracking cookies (dnt), captions in the page's language.
  // Autoplay: the visitor just pressed play, so the video starts without a second click.
  const params = new URLSearchParams({
    title: "0",
    byline: "0",
    portrait: "0",
    speed: "0",
    pip: "0",
    dnt: "1",
    autoplay: "1",
    texttrack: language,
  })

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
          {isPlaying ? (
            // Our own iframe rather than Vimeo's embed code: that code allows "web-share", which
            // browsers without the Web Share API (desktop Chrome on Linux) log as an unrecognized
            // feature. The referrer must reach Vimeo: the video only plays on allowed domains.
            // The callback ref moves keyboard focus into the player, which replaced the button.
            <iframe
              ref={(iframe) => iframe?.focus()}
              src={`https://player.vimeo.com/video/${VIDEO_ID}?${params}`}
              title={translate("video")}
              allow="autoplay; fullscreen; clipboard-write; encrypted-media"
              referrerPolicy="strict-origin-when-cross-origin"
              className="block size-full"
            />
          ) : (
            // The button's name comes from its text (the visually hidden label plus the Vimeo
            // note), so speech-input users can say what they see. The focus outline sits inside
            // the frame: the rounded container clips anything drawn outside it.
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              className="group relative block size-full cursor-pointer focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#762dca] dark:focus-visible:outline-[#a970ff]"
            >
              {/* The video's own first frame, so the placeholder looks like the paused player.
                  Above the fold and the largest image on the page, so it loads eagerly. */}
              <Image
                src="/media/intro-poster.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 72rem, (min-width: 768px) 64rem, 100vw"
                loading="eager"
                fetchPriority="high"
                className="object-cover"
              />
              <span className="sr-only">{translate("play")}</span>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-[#762dca]/90 text-white shadow-lg transition-transform group-hover:scale-110 md:size-20">
                  {/* Nudged right: a triangle's visual centre is left of its box's centre. */}
                  <FaPlay aria-hidden className="ml-1 size-6 md:size-8" />
                </span>
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-4 pt-6 pb-2 text-left text-xs text-white md:text-sm">
                {translate("vimeoNotice")}
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
