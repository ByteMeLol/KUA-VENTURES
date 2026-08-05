'use client'

import { ArrowRight } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from './reveal'

const roadmap = ['Idea', 'Validation', 'Prototype', 'MVP', 'Funding', 'Growth']

export function InnovationHub() {
  return (
    <section id="innovation" className="relative overflow-hidden bg-secondary py-24 md:py-32">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-brand-blue/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-brand-light/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
            Innovation Hub
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl lg:text-5xl">
            Your Idea Deserves More Than Just Inspiration.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            We turn raw concepts into market-ready businesses with a proven, guided journey — from
            first idea to sustainable growth.
          </p>
        </Reveal>

        <Stagger
          className="mt-16 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:justify-center"
          stagger={0.1}
        >
          {roadmap.map((step, i) => (
            <StaggerItem key={step} className="flex items-center gap-4 lg:flex-col">
              <div className="flex w-full min-w-[9rem] flex-1 items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-premium lg:flex-col lg:gap-2 lg:text-center">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-gradient text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="font-display font-bold text-navy">{step}</span>
              </div>
              {i < roadmap.length - 1 && (
                <ArrowRight className="h-5 w-5 shrink-0 rotate-90 text-brand-blue lg:rotate-0" />
              )}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
