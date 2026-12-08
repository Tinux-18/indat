"use client"

import clsx from "clsx"
import { useParams } from "next/navigation"
import { ChangeEvent, ReactNode, useTransition } from "react"
import { Locale, usePathname, useRouter } from "../../i18n/routing"
type Props = {
  children: ReactNode
  defaultValue: string
  label: string
}

export default function LocaleSwitcherSelect({ children, defaultValue, label }: Props) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const pathname = usePathname()
  const params = useParams()

  function onSelectChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextLocale = event.target.value as Locale
    startTransition(() => {
      router.replace(
        // @ts-expect-error -- TypeScript will validate that only known `params`
        // are used in combination with a given `pathname`. Since the two will
        // always match for the current route, we can skip runtime checks.
        { pathname, params },
        { locale: nextLocale }
      )
    })
  }

  return (
    <label className={clsx("relative text-gray-400", isPending && "opacity-30 transition-opacity")}>
      {/* A <label> may only contain inline content: a <span>, not a <p>. */}
      <span className="sr-only">{label}</span>
      <select
        id="locale-switcher"
        className="inline-flex appearance-none rounded-md border-none bg-transparent py-3 pr-6 pl-2 text-lg dark:bg-gray-900 dark:text-gray-300"
        defaultValue={defaultValue}
        disabled={isPending}
        onChange={onSelectChange}
      >
        {children}
      </select>
    </label>
  )
}
