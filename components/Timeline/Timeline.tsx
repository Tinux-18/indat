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
      className="relative mx-5 w-4/5 space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:-translate-x-px before:bg-linear-to-b before:from-transparent before:via-slate-300 before:to-transparent md:before:mx-auto md:before:translate-x-0"
    >
      {events.map((event: TimelineItem, index: number) => {
        const IconComponent = iconMap[event.icon] ? iconMap[event.icon] : iconMap["studies"]
        return (
          <li className="group flex items-center md:odd:flex-row-reverse" key={index}>
            {/* Decorative: the text says everything the icon does. */}
            <div
              aria-hidden
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white bg-slate-300 text-slate-500 shadow md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"
            >
              {IconComponent && <IconComponent size={20} />}
            </div>
            <div className="w-[calc(100%-4rem)] rounded border border-slate-200 bg-white p-4 shadow md:w-[calc(50%-2.5rem)] dark:border-slate-700 dark:bg-slate-800">
              <div className="mb-1 flex justify-between space-x-2">
                <h3 className="font-bold text-slate-900 dark:text-white">{event.title}</h3>
                {/* Plain text: "2022 - present" is not a machine-readable <time> value. */}
                <p className="font-medium dark:text-slate-300">{event.date}</p>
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
