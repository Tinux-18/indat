import { useLocale, useTranslations } from "next-intl"
import { routing } from "i18n/routing"
import LocaleSwitcherSelect from "./LocaleSwitcherSelect"

export default function LocaleSwitcher() {
  const t = useTranslations("LocaleSwitcher")
  const locale = useLocale()

  return (
    <LocaleSwitcherSelect defaultValue={locale} label={t("label")}>
      {routing.locales.map((cur) => (
        // lang: a screen reader reads "Deutsch" with a German voice, not an English one.
        <option key={cur} value={cur} lang={cur}>
          {t("locale", { locale: cur })}
        </option>
      ))}
    </LocaleSwitcherSelect>
  )
}
