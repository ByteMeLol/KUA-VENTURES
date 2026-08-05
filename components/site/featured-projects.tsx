'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from './reveal'

const projects = [
  {
    image: '/project-fintech.png',
    category: 'Fintech',
    title: 'BrightPay Wallet',
    description: 'A mobile-first payments platform enabling instant transfers for small businesses.',
  },
  {
    image: '/project-ai.png',
    category: 'AI SaaS',
    title: 'Pulse Analytics',
    description: 'An AI-powered analytics dashboard turning raw data into clear decisions.',
  },
  {
    image: '/project-ecommerce.png',
    category: 'E-commerce',
    title: 'GreenCart',
    description: 'A scalable online marketplace connecting local vendors with new customers.',
  },
]

export function FeaturedProjects() {
  return (
    <section className="bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
            Featured Projects
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
            Ideas we&apos;ve brought to life
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-3" stagger={0.1}>
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-premium">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image || '/placeholder.svg'}
                    alt={`${project.title} — ${project.category} project`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-blue">
                    {project.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-navy">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <a
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-navy"
                  >
                    View Case Study
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
