"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { HighlightEmbed } from "@/components/ui/highlight-embed"
import { highlights } from "@/lib/data"

export function HighlightsSection() {
  return (
    <section
      id="highlights"
      className="py-20 mt-12 lg:py-24 lg:pl-[220px]"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading title="HIGHLIGHTS" />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-muted-foreground max-w-2xl mb-12 md:text-xl"
        >
          Communities I&apos;ve led, competitions I&apos;ve won, and the startup I&apos;m building.
        </motion.p>

        {/* Single stack on mobile, two columns on tablets, three on wide screens */}
        <div className="columns-1 md:columns-2 xl:columns-3 gap-6">
          {highlights.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: (index % 2) * 0.12,
              }}
              className="mb-6 break-inside-avoid rounded-2xl bg-card p-5 shadow-lg"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    {item.label}
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-card-foreground">
                    {item.title}
                  </h3>
                </div>
              </div>

              <HighlightEmbed item={item} />

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <ExternalLink className="h-4 w-4" />
                View original
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
