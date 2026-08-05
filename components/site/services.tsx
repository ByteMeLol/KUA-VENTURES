'use client'

import {
  Rocket,
  Code2,
  PenTool,
  LineChart,
  Lightbulb,
  Brain,
  Cloud,
  Repeat,
} from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from './reveal'

const services = [
  {
    icon: Rocket,
    title: 'Startup Incubation',
    description: 'Helping innovators validate and grow business ideas.',
  },
  {
    icon: Code2,
    title: 'Software Development',
    description: 'Building websites, mobile apps, and enterprise systems.',
  },
  {
    icon: PenTool,
    title: 'Product Design',
    description: 'UI/UX, branding, and MVP development.',
  },
  {
    icon: LineChart,
    title: 'Business Strategy',
    description: 'Business planning and market validation.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Consulting',
    description: 'Helping institutions build innovation ecosystems.',
  },
  {
    icon: Brain,
    title: 'AI Solutions',
    description: 'Building AI-powered applications.',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Modern cloud infrastructure.',
  },
  {
    icon: Repeat,
    title: 'Digital Transformation',
    description: 'Helping businesses embrace technology.',
  },
]

export function Services() {
  return (
    <section id="services" className="bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
            Our Services
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
            Everything you need to build and scale
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            From the first spark of an idea to a fully-fledged product, our team supports you at
            every step of the journey.
          </p>
        </Reveal>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <div className="group h-full rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-premium">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-brand-blue transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                  <service.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
