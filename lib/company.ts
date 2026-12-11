/**
 * The company behind the site, as registered with the Romanian Trade Register. The legal notice
 * and the privacy policy both read from here, so they can't drift apart.
 */
export const COMPANY = {
  name: "INDAT MCV INVEST SRL",
  street: "Strada Câmpului",
  houseNumber: "2",
  postcode: "107046",
  locality: "Izești",
  tradeRegisterNumber: "J29/2037/2022",
  // CUI with the RO prefix: the company is registered for VAT, so this is also its VAT ID.
  vatId: "RO46490482",
  // TODO: confirm the share capital against the articles of association.
  shareCapital: "200 lei",
  administrator: "Viorel Rigu",
  email: "constantin@indat.tech",
} as const

/** Street and number, written the way each language writes addresses ("nr. 2" in Romanian). */
export function streetLine(locale: string) {
  return `${COMPANY.street} ${locale === "ro" ? "nr. " : ""}${COMPANY.houseNumber}`
}

export const CALENDAR_URL = "https://calendar.app.google/ousBZpi9mFogSm5b7"
