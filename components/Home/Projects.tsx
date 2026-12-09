"use client"
import { useTranslations } from "next-intl"
import React from "react"
import { TimelineItem } from "models/timeline"
import { Timeline } from "../Timeline/Timeline"

/**
 * Display projects I worked on and client testimonials.
 *
 * MLS
 * DCB
 * GP
 * StarIn
 * Your Project
 */
export function Projects() {
  const translate = useTranslations("Projects")
  const events = translate.raw("items") as TimelineItem[]

  return (
    <section aria-labelledby="projects-heading" className="my-8 flex w-full flex-col items-center">
      <h2 id="projects-heading" className="pink-fade mb-5 text-3xl">
        {translate("header")}
      </h2>
      <Timeline events={events}></Timeline>
    </section>
  )
}
