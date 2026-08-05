'use client'

import { Award, Zap, Target, Wallet, Users, HeartHandshake } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from './reveal'

const reasons = [
  { icon: Award, title: 'Experienced Team', description: 'Seasoned builders, designers, and strategists behind every project.' },
  { icon: Zap, title: 'Innovation First', description: 'We lead with creativity and emerging technology in everything we do.' },
  { icon: Target, title: 'Startup Focus', description: 'Purpose-built support tailored to early-stage founders.' },
  { icon: Wallet, title: 'Affordable Solutions', description: 'Premium quality that fits realistic startup budgets.' },
  { icon: Users, title: 'Mentorship', description: 'Hands-on guidance from people who have built and scaled ventures.' },
  { icon: HeartHandshake, title: 'Long-Term Partnership', description: 'We grow with you well beyond the first launch.' },
]

export function WhyChoose() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
            Why Choose KUA Ventures
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
            A partner invested in your success
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {reasons.map((reason) => (
            <StaggerItem key={reason.title}>
              <div className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-brand-blue transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                  <reason.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy">{reason.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
