"use client"
import { useTranslations } from "next-intl"
import React from "react"
import { FaLinkedinIn } from "react-icons/fa"
import { FaXing } from "react-icons/fa"
import { FaInstagram } from "react-icons/fa6"
import { LuCalendarPlus2 } from "react-icons/lu"
import { MdMailOutline } from "react-icons/md"
import { ExternalLink } from "components/ExternalLink/ExternalLink"
import { Link } from "i18n/routing"
import { CALENDAR_URL, COMPANY } from "lib/company"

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
  // Rounded focus ring in the brand purple, matching the round buttons.
  const focusRing =
    "rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#762dca] dark:focus-visible:outline-[#a970ff]"

  return (
    // id + tabIndex={-1}: the header's contact link moves focus here, not just the scroll position.
    <footer id="contact" tabIndex={-1} className="mt-16 mb-3 w-full focus:outline-none">
      {/* Three columns on wider screens: an empty spacer, the call to action in the middle, and the
          acknowledgements in the bottom-right corner. */}
      <div className="flex flex-col items-center md:flex-row md:items-end">
        <div className="hidden md:block md:w-1/3" />
        <div className="w-full p-4 text-center md:w-1/3">
          {/* The heading contains the link, not the other way round: a heading inside a link
              hides it from heading navigation in some screen readers. */}
          <h2 className="pink-fade text-4xl font-semibold md:text-5xl">
            <ExternalLink href={CALENDAR_URL} className={focusRing}>
              {translate("title")}
            </ExternalLink>
          </h2>
          {/* Icon-only links: the icon is hidden from screen readers and the name is visually
              hidden text, which (unlike aria-label) still lets ExternalLink add its new-tab note. */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 [&>a]:flex [&>a]:size-12 [&>a]:items-center [&>a]:justify-center [&>a]:rounded-full [&>a]:bg-slate-100 [&>a]:text-slate-700 [&>a]:transition-colors [&>a]:hover:text-[#762dca] dark:[&>a]:bg-white/5 dark:[&>a]:text-slate-200 dark:[&>a]:hover:text-[#a970ff] [&>a>svg]:size-6">
            <ExternalLink href={CALENDAR_URL} className={focusRing}>
              <LuCalendarPlus2 aria-hidden />
              <span className="sr-only">{linkName("calendar")}</span>
            </ExternalLink>
            <ExternalLink href="https://www.linkedin.com/company/indat-mcv" className={focusRing}>
              <FaLinkedinIn aria-hidden />
              <span className="sr-only">{linkName("linkedin")}</span>
            </ExternalLink>
            <ExternalLink href="https://www.xing.com/profile/Constantin_Rigu" className={focusRing}>
              <FaXing aria-hidden />
              <span className="sr-only">{linkName("xing")}</span>
            </ExternalLink>
            <a href={`mailto:${COMPANY.email}`} className={focusRing}>
              <MdMailOutline aria-hidden />
              <span className="sr-only">{linkName("email")}</span>
            </a>
            <ExternalLink href="https://www.instagram.com/indat.tech/" className={focusRing}>
              <FaInstagram aria-hidden />
              <span className="sr-only">{linkName("instagram")}</span>
            </ExternalLink>
          </div>
        </div>
        <div className="w-full p-4 text-sm text-slate-600 md:w-1/3 dark:text-slate-400">
          <p className="text-right">
            <span className="font-bold">{translate("acknowledgements.title")}</span>
            <br />
            {translate("acknowledgements.photography")}{" "}
            <ExternalLink href="https://oanacostea.de/" className={textLink}>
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
      {/* Legal notice and privacy policy: on every page, one click away (Law 365/2002, GDPR). */}
      <nav aria-label={linkName("legal")} className="mt-2 text-center text-sm">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <li>
            <Link href="/impressum" className={textLink}>
              {linkName("impressum")}
            </Link>
          </li>
          <li>
            <Link href="/privacy" className={textLink}>
              {linkName("privacy")}
            </Link>
          </li>
        </ul>
      </nav>
    </footer>
  )
}
