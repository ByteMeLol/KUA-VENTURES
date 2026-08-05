'use client'

import { GraduationCap, TrendingUp, Code, Users, Stethoscope, Sparkles } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from './reveal'

const programs = [
  { icon: GraduationCap, title: 'Innovation Bootcamp', description: 'Intensive training to shape ideas into viable ventures.' },
  { icon: TrendingUp, title: 'Startup Accelerator', description: 'Structured growth support to help startups scale fast.' },
  { icon: Code, title: 'Hackathons', description: 'Fast-paced build events that spark breakthrough solutions.' },
  { icon: Users, title: 'Tech Mentorship', description: 'One-on-one guidance from experienced industry mentors.' },
  { icon: Stethoscope, title: 'Business Clinics', description: 'Expert sessions solving real business challenges.' },
  { icon: Sparkles, title: 'Youth Innovation Program', description: 'Empowering the next generation of young creators.' },
]

export function Programs() {
  return (
    <section id="programs" className="py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
            Programs
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
            Pathways designed for every stage
          </h2>
        </Reveal>

        <Stagger className="relative mt-16" stagger={0.1}>
          <div className="absolute left-5 top-2 bottom-2 w-px bg-border md:left-1/2 md:-translate-x-1/2" />
          {programs.map((program, i) => (
            <StaggerItem key={program.title}>
              <div
                className={`relative mb-8 flex items-start gap-6 pl-14 md:w-1/2 md:pl-0 ${
                  i % 2 === 0 ? 'md:mr-auto md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'
                }`}
              >
                <span
                  className={`absolute left-2 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow md:left-auto ${
                    i % 2 === 0 ? 'md:-right-4' : 'md:-left-4'
                  }`}
                >
                  <program.icon className="h-4 w-4" />
                </span>
                <div className="rounded-2xl border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-premium">
                  <h3 className="font-display text-lg font-bold text-navy">{program.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {program.description}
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
