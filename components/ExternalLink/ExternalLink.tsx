import { useTranslations } from "next-intl"
import type { ComponentPropsWithoutRef } from "react"

/**
 * A link that opens in a new tab and says so to screen reader users, who otherwise get no
 * warning that "Back" stopped working (WCAG technique G201).
 *
 * The note is part of the link's text, so don't also give the link an aria-label: that would
 * replace the text, note included. For an icon-only link, put its name in a visually hidden
 * span among the children instead.
 */
export function ExternalLink({ children, ...props }: Omit<ComponentPropsWithoutRef<"a">, "target" | "rel">) {
  const translate = useTranslations("A11y")
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {translate("opensInNewTab")}</span>
    </a>
  )
}
