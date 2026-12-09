import { ExternalLink } from "components/ExternalLink/ExternalLink"
import { TimelineItem } from "models/timeline"
import { iconMap } from "./timeline-icons"

/**
 * A list of events, newest first. Plain HTML carries the meaning: an ordered list, a heading
 * per event (so screen reader users can jump between them), and text that names itself.
 * The surrounding section's heading labels the list, so it needs no aria-label of its own.
 */
export function Timeline({ events }: { events: TimelineItem[] }) {
  return (
    // role="list" looks redundant on an <ol>, but Safari's VoiceOver drops list semantics
    // from lists styled with `list-style: none` (Tailwind's reset does that) unless it's explicit.
    // eslint-disable-next-line jsx-a11y/no-redundant-roles
    <ol
      role="list"
      className="relative w-full max-w-5xl space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:-translate-x-px before:bg-linear-to-b before:from-transparent before:via-[#a970ff]/60 before:to-transparent md:before:mx-auto md:before:translate-x-0"
    >
      {events.map((event: TimelineItem, index: number) => {
        const IconComponent = iconMap[event.icon] ? iconMap[event.icon] : iconMap["studies"]
        return (
          <li className="group flex items-center md:odd:flex-row-reverse" key={index}>
            {/* Decorative: the text says everything the icon does. */}
            <div
              aria-hidden
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#762dca] to-[#8b45e0] text-white shadow-md ring-4 shadow-purple-900/20 ring-white md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 dark:from-[#5b21b6] dark:to-[#762dca] dark:ring-gray-900"
            >
              {IconComponent && <IconComponent size={20} />}
            </div>
            {/* The gradient strip along the top is a pseudo-element: decoration, invisible to screen
                readers. Keep the border: in forced-colors mode shadows disappear and it's the card's edge. */}
            <div className="relative w-[calc(100%-4rem)] overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 shadow-lg shadow-slate-900/5 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-linear-to-r before:from-[#762dca] before:to-[#a970ff] md:w-[calc(50%-2.5rem)] dark:border-white/10 dark:bg-slate-800 dark:shadow-black/30">
              <div className="mb-1 flex items-start justify-between gap-3">
                <h3 className="font-bold text-slate-900 dark:text-white">{event.title}</h3>
                {/* Plain text: "2022 - present" is not a machine-readable <time> value. */}
                <p className="shrink-0 rounded-full bg-purple-100 px-2.5 py-0.5 text-sm font-medium whitespace-nowrap text-purple-800 dark:bg-purple-950 dark:text-purple-200">
                  {event.date}
                </p>
              </div>
              {event.subtitleLink ? (
                <ExternalLink href={event.subtitleLink} className="text-slate-500 underline dark:text-slate-300">
                  {event.subtitle}
                </ExternalLink>
              ) : (
                <p className="text-slate-500 dark:text-slate-300">{event.subtitle}</p>
              )}
              <p className="whitespace-pre-line text-slate-700 dark:text-slate-200">{event.description}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
