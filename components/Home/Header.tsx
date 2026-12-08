"use client"
import Image from "next/image"
import { useTranslations } from "next-intl"
import React from "react"
import { TbMailDown } from "react-icons/tb"

import LocaleSwitcher from "components/Locale/LocaleSwitcher"
import { ThemeToggle } from "components/ThemeToggle/ThemeToggle"

/**
 * Display top navbar and website header.
 */
export function Header() {
  const translate = useTranslations("Header")

  return (
    <header className="text-center">
      <div className="flex h-[70px] items-center justify-between pr-4 pl-1">
        <Image
          src="/media/logos/full-color.png"
          alt={translate("logo")}
          width={757}
          height={463}
          className="h-auto w-[70px] pt-3 md:w-25"
        />
        <div className="flex items-center gap-2 md:gap-4">
          <LocaleSwitcher />
          <ThemeToggle />
          {/* A link, not a button: it goes somewhere, and moves keyboard focus there too. */}
          <a href="#contact" aria-label={translate("contact")}>
            <TbMailDown aria-hidden className="size-8" />
          </a>
        </div>
      </div>
    </header>
  )
}
