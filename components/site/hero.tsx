'use client'

import { motion } from 'motion/react'
import { ArrowRight, Sparkles } from 'lucide-react'

const stats = [
  { value: '100+', label: 'Ideas launched' },
  { value: '30+', label: 'Startups supported' },
  { value: '15+', label: 'Programs available' },
]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-background pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="pointer-events-none absolute -left-32 top-16 h-72 w-72 rounded-full bg-brand-light/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-brand-blue/10 blur-3xl" />

      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="overflow-hidden   p-8 sm:p-12">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-accent/95 px-4 py-2 text-sm font-semibold text-brand-blue"
          >
            <Sparkles className="h-4 w-4 text-brand-blue" />
            Africa&apos;s innovation partner
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-8 max-w-4xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-navy sm:text-6xl lg:text-7xl"
          >
            Turning great ideas into <span className="text-gradient">real businesses</span> with modern product strategy.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground"
          >
            We help startups, founders, and organizations move faster with clear product direction, elegant design, and reliable technology.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-8 py-4 text-base font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Launch Your Idea
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/programs"
              className="inline-flex items-center justify-center rounded-full border border-border bg-white px-8 py-4 text-base font-semibold text-navy transition-colors hover:bg-accent"
            >
              Explore Programs
            </a>
          </motion.div>


        </div>
      </div>
    </section>
  )
}
