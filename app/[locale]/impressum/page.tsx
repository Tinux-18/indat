import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { Impressum } from "components/Legal/Impressum"
import { LegalPage } from "components/Legal/LegalPage"
import { type Locale, routing } from "i18n/routing"

type Props = { params: Promise<{ locale: string }> }

function asLocale(locale: string): Locale {
  if (!routing.locales.includes(locale as Locale)) notFound()
  return locale as Locale
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const locale = asLocale((await props.params).locale)
  const translate = await getTranslations({ locale, namespace: "Legal" })
  return { title: `${translate("impressumTitle")} · InDat` }
}

export default async function Page(props: Props) {
  const locale = asLocale((await props.params).locale)
  return (
    <LegalPage>
      <Impressum locale={locale} />
    </LegalPage>
  )
}
