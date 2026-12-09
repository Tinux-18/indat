"use client"
import { useTranslations } from "next-intl"
import React from "react"
import { TimelineItem } from "models/timeline"
import { Timeline } from "../Timeline/Timeline"

/**
 * Display my work experience.
 */
export function Background() {
  const translate = useTranslations("Background")
  const events = translate.raw("items") as TimelineItem[]
  return (
    <section aria-labelledby="work-experience-heading" className="page-section">
      <h2 id="work-experience-heading" className="section-heading">
        {translate("header")}
      </h2>
      <Timeline events={events}></Timeline>
    </section>
  )
}
