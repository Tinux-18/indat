"use client"
import { useTranslations } from "next-intl"
import React from "react"
import { FaLinkedinIn } from "react-icons/fa"
import { FaXing } from "react-icons/fa"
import { FaInstagram } from "react-icons/fa6"
import { LuCalendarPlus2 } from "react-icons/lu"
import { MdMailOutline } from "react-icons/md"
import { ExternalLink } from "components/ExternalLink/ExternalLink"

const CALENDAR_URL = "https://calendar.app.google/ousBZpi9mFogSm5b7"

/**
 * Display contact information and website footer.
 */
export function Footer() {
  const translate = useTranslations("Footer")
  const linkName = useTranslations("FooterLinks")
  // Contrast: blue-500 is 3.7:1 on white, under the 4.5:1 small text needs. blue-700 passes on
  // white (6.7:1) but not on the dark background (2.7:1), so dark mode keeps a lighter blue.
  const textLink =
    "text-blue-700 underline transition-colors hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"

  return (
    // id + tabIndex={-1}: the header's contact link moves focus here, not just the scroll position.
    <footer id="contact" tabIndex={-1} className="mx-auto my-5 focus:outline-none">
      <div className="flex flex-col items-center md:flex-row">
        {/* Left Column */}
        <div className="w-full p-4 md:w-1/3">{/* Content for left column */}</div>
        {/* Middle Column*/}
        <div className="w-full p-4 text-center md:w-1/3">
          {/* The heading contains the link, not the other way round: a heading inside a link
              hides it from heading navigation in some screen readers. */}
          <h2 className="text-4xl">
            <ExternalLink href={CALENDAR_URL}>{translate("title")}</ExternalLink>
          </h2>
          {/* Icon-only links: the icon is hidden from screen readers and the name is visually
              hidden text, which (unlike aria-label) still lets ExternalLink add its new-tab note. */}
          <div className="mt-4 flex justify-center space-x-4 [&>a>svg]:size-8">
            <ExternalLink href={CALENDAR_URL}>
              <LuCalendarPlus2 aria-hidden />
              <span className="sr-only">{linkName("calendar")}</span>
            </ExternalLink>
            <ExternalLink href="https://www.linkedin.com/company/indat-mcv">
              <FaLinkedinIn aria-hidden />
              <span className="sr-only">{linkName("linkedin")}</span>
            </ExternalLink>
            <ExternalLink href="https://www.xing.com/profile/Constantin_Rigu">
              <FaXing aria-hidden />
              <span className="sr-only">{linkName("xing")}</span>
            </ExternalLink>
            <a href="mailto:constantin@indat.tech">
              <MdMailOutline aria-hidden />
              <span className="sr-only">{linkName("email")}</span>
            </a>
            <ExternalLink href="https://www.instagram.com/indat.tech/">
              <FaInstagram aria-hidden />
              <span className="sr-only">{linkName("instagram")}</span>
            </ExternalLink>
          </div>
        </div>
        {/* Right Column */}
        <div className="w-full p-4 text-sm md:ml-auto md:w-1/3 md:self-end">
          <p className="text-right">
            <span className="font-bold">{translate("acknowledgements.title")}</span>
            <br />
            {translate("acknowledgements.photography")}{" "}
            <ExternalLink href="https://www.oanapopa.de" className={textLink}>
              Oana Popa-Costea
            </ExternalLink>
            ,
            <br />
            {translate("acknowledgements.logo")}{" "}
            <ExternalLink href="https://juliettepatissier.com/" className={textLink}>
              Juliette Patissier
            </ExternalLink>
            .
          </p>
        </div>
      </div>
    </footer>
  )
}
