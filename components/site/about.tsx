'use client'

import { ArrowRight, Briefcase, Compass, ShieldCheck, Sparkles } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from './reveal'
import { Counter } from './counter'

const values = [
  {
    icon: Compass,
    title: 'Focused Direction',
    description: 'We help teams find clarity, validate product-market fit, and move with confidence.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Partnership',
    description: 'Long-term support with transparent process, measurable outcomes, and shared ownership.',
  },
  {
    icon: Sparkles,
    title: 'Creative Execution',
    description: 'We translate ideas into polished digital experiences and strong business growth.',
  },
]

const approach = [
  'Discover and validate the opportunity',
  'Design user-first products and brands',
  'Build robust digital solutions',
  'Launch with traction-focused growth',
]

const stats = [
  { value: 1, suffix: '', label: 'Ideas Supported' },
  { value: 1, suffix: '', label: 'Projects Built' },
  { value: 2, suffix: '', label: 'Partners' },
  { value: 0, suffix: '', label: 'Innovation Programs' },
]

export function About() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
            About KUA Ventures
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl lg:text-6xl">
            Partnering with founders to create African businesses that matter.
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
            We support startups, creatives, and organizations with product strategy, digital
            experiences, and innovation programming that unlock lasting growth.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.25fr_0.85fr] lg:items-start">
          <Reveal>
            <div className="rounded-[2rem] border border-border bg-white p-8 shadow-premium sm:p-12">
              <div className="flex items-center gap-3 text-brand-blue">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue">
                  <Briefcase className="h-6 w-6" />
                </div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em]">What we do</p>
              </div>
              <h2 className="mt-6 font-display text-3xl font-extrabold text-navy sm:text-4xl">
                We turn ambition into strategy, design, and scalable products.
              </h2>
              <p className="mt-6 text-base leading-7 text-muted-foreground">
                Our service model combines business insight, technical delivery, and mentorship
                — all designed for startups and organizations that want to move faster with less risk.
              </p>
              <div className="mt-8 space-y-4">
                {values.map((value) => (
                  <div key={value.title} className="rounded-3xl border border-border bg-secondary/70 p-5">
                    <div className="flex items-center gap-4">
                      <value.icon className="h-6 w-6 text-brand-blue" />
                      <div>
                        <h3 className="font-display text-lg font-semibold text-navy">{value.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="rounded-[2rem] border border-border bg-brand-gradient/10 p-8 shadow-premium sm:p-12">
            <div className="rounded-[1.5rem] bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
                Our approach
              </p>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-navy">
                A disciplined process built for growth.
              </h2>
              <ol className="mt-8 space-y-4 text-sm leading-7 text-muted-foreground">
                {approach.map((step, index) => (
                  <li key={step} className="flex gap-4 rounded-3xl border border-border bg-secondary/80 p-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-blue text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-20 rounded-[2rem] border border-border bg-white p-8 shadow-premium sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
                Impact
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-navy sm:text-4xl">
                We measure success by the businesses we help launch.
              </h2>
              <p className="mt-6 text-base leading-7 text-muted-foreground">
                From early-stage validation to product launch and growth, we work with founders
                to create business-ready solutions that investors and customers love.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-border bg-secondary/70 p-6">
                  <p className="text-4xl font-display font-extrabold text-navy">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-3 text-sm uppercase tracking-[0.2em] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-20 rounded-[2rem] border border-border bg-secondary/40 p-8 shadow-premium sm:p-12">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="space-y-6">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
                Leadership
              </span>
              <h2 className="font-display text-3xl font-extrabold text-navy">
                Built by experienced operators who understand the startup journey.
              </h2>
              <p className="text-base leading-7 text-muted-foreground">
                Our leadership team combines product, design, technology, and startup expertise to guide founders from first concept to market success.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">Founder</p>
              <p className="mt-4 text-xl font-semibold text-navy">Madam Irene Ngugo</p>
              <p className="mt-2 text-sm text-muted-foreground">
                A seasoned innovation leader with a track record of launching products and building thriving communities.
              </p>
            </div>
            <div className="rounded-3xl border border-border bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">Partners</p>
              <p className="mt-4 text-xl font-semibold text-navy">Nelson & Agustine</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Strategic partners focused on growth, product delivery, and building strong founder ecosystems.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
