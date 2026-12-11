import { useTranslations } from "next-intl"

/** Hidden until focused: the first Tab stop lets keyboard users jump past the header. */
export function SkipLink() {
  const translate = useTranslations("A11y")
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg dark:focus:bg-gray-800"
    >
      {translate("skipToContent")}
    </a>
  )
}
