'use client'

import { ArrowRight } from 'lucide-react'
import { Reveal } from './reveal'

export function CTA() {
  return (
    <section className="bg-secondary/40 px-4 py-12 md:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white px-6 py-16 text-center shadow-premium md:px-12 md:py-24">
          <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-brand-blue/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 rounded-full bg-brand-light/10 blur-3xl" />

          <h2 className="relative font-display text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl lg:text-5xl">
            Ready to Build the Future?
          </h2>
          <p className="relative mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Whether you&apos;re an entrepreneur with an idea, a startup seeking growth, or an
            organization driving innovation, KUA Ventures is here to help.
          </p>
          <a
            href="/contact"
            className="group relative mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-8 py-4 text-base font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Start Your Journey
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </Reveal>
    </section>
  )
}
