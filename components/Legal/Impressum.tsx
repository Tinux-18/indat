import { ExternalLink } from "components/ExternalLink/ExternalLink"
import { Link, type Locale } from "i18n/routing"
import { CALENDAR_URL, COMPANY, streetLine } from "lib/company"

/**
 * The legal notice: the details Romanian law requires on a company's website (Art. 74 of Law
 * 31/1990 on companies, Art. 5 of Law 365/2002 on electronic commerce). German readers look for
 * it under "Impressum", so that is its name on the German page.
 */
export function Impressum({ locale }: { locale: Locale }) {
  const text = TEXT[locale]
  const email = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
  return (
    <>
      <h1>{text.title}</h1>
      <p>{text.intro}</p>
      <dl>
        <dt>{text.company}</dt>
        <dd>{COMPANY.name}</dd>
        <dt>{text.legalForm}</dt>
        <dd>{text.legalFormValue}</dd>
        <dt>{text.office}</dt>
        <dd>
          {streetLine(locale)}
          <br />
          {COMPANY.postcode} {COMPANY.locality}
          <br />
          {text.county}, {text.country}
        </dd>
        <dt>{text.tradeRegister}</dt>
        <dd>{COMPANY.tradeRegisterNumber}</dd>
        <dt>{text.vatId}</dt>
        <dd>{COMPANY.vatId}</dd>
        <dt>{text.shareCapital}</dt>
        <dd>{COMPANY.shareCapital}</dd>
        <dt>{text.administrator}</dt>
        <dd>{COMPANY.administrator}</dd>
        <dt>{text.contact}</dt>
        <dd>
          {email}
          <br />
          <ExternalLink href={CALENDAR_URL}>{text.bookCall}</ExternalLink>
        </dd>
      </dl>
      <p>
        {text.privacyBefore}
        <Link href="/privacy">{text.privacyLink}</Link>
        {text.privacyAfter}
      </p>
    </>
  )
}

const TEXT: Record<Locale, Record<string, string>> = {
  en: {
    title: "Legal notice",
    intro:
      "Information under Art. 74 of Romanian Law 31/1990 on companies and Art. 5 of Law 365/2002 on electronic commerce.",
    company: "Company",
    legalForm: "Legal form",
    legalFormValue: "Limited liability company under Romanian law (societate cu răspundere limitată, SRL)",
    office: "Registered office",
    county: "Prahova County",
    country: "Romania",
    tradeRegister: "Trade Register number",
    vatId: "Tax identification number (CUI) and VAT ID",
    shareCapital: "Share capital",
    administrator: "Administrator",
    contact: "Contact",
    bookCall: "Book a call",
    privacyBefore: "How this site handles personal data is described in the ",
    privacyLink: "privacy policy",
    privacyAfter: ".",
  },
  de: {
    title: "Impressum",
    intro:
      "Angaben nach Art. 74 des rumänischen Gesellschaftsgesetzes Nr. 31/1990 und Art. 5 des Gesetzes Nr. 365/2002 über den elektronischen Geschäftsverkehr.",
    company: "Firma",
    legalForm: "Rechtsform",
    legalFormValue:
      "Gesellschaft mit beschränkter Haftung nach rumänischem Recht (societate cu răspundere limitată, SRL)",
    office: "Sitz",
    county: "Kreis Prahova",
    country: "Rumänien",
    tradeRegister: "Handelsregisternummer",
    vatId: "Steuernummer (CUI) und Umsatzsteuer-Identifikationsnummer",
    shareCapital: "Stammkapital",
    administrator: "Geschäftsführer (Administrator)",
    contact: "Kontakt",
    bookCall: "Termin buchen",
    privacyBefore: "Wie diese Website mit personenbezogenen Daten umgeht, steht in der ",
    privacyLink: "Datenschutzerklärung",
    privacyAfter: ".",
  },
  ro: {
    title: "Informații legale",
    intro:
      "Informații conform art. 74 din Legea nr. 31/1990 privind societățile și art. 5 din Legea nr. 365/2002 privind comerțul electronic.",
    company: "Denumire",
    legalForm: "Formă juridică",
    legalFormValue: "Societate cu răspundere limitată (SRL)",
    office: "Sediul social",
    county: "județul Prahova",
    country: "România",
    tradeRegister: "Număr de ordine în Registrul Comerțului",
    vatId: "Cod unic de înregistrare (CUI) și cod de TVA",
    shareCapital: "Capital social",
    administrator: "Administrator",
    contact: "Contact",
    bookCall: "Programează o discuție",
    privacyBefore: "Modul în care acest site prelucrează datele personale este descris în ",
    privacyLink: "politica de confidențialitate",
    privacyAfter: ".",
  },
}
