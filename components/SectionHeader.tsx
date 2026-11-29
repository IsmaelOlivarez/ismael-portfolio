'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

/**
 * Section header for the homepage. The hairline rule under the title draws
 * itself from left to right the first time the header scrolls into view — the
 * same thin line-work language as the background, brought into the content.
 * Reduced-motion safe: the rule is simply present at full width.
 */
export function SectionHeader({
  title,
  index,
  link,
}: {
  title: string
  index?: string
  link?: { href: string; label: string }
}) {
  const reduce = useReducedMotion() ?? false

  return (
    <div>
      <div className="flex items-end justify-between gap-6 pb-5">
        <div className="flex items-baseline gap-3 sm:gap-4">
          {index && (
            <span className="font-mono text-sm tabular-nums text-muted" aria-hidden>
              {index}
            </span>
          )}
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {title}
          </h2>
        </div>
        {link && (
          <Link
            href={link.href}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
          >
            {link.label}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        )}
      </div>
      <motion.div
        aria-hidden
        className="h-px w-full origin-left bg-line"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={reduce ? undefined : { scaleX: 1 }}
        viewport={{ once: true, margin: '0px 0px -20% 0px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}
