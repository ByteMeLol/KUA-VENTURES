'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { Reveal } from './reveal'

const testimonials = [
  {
    quote:
      'KUA Ventures took our rough concept and turned it into a real product our customers love. Their team felt like a true partner to our business.',
    name: 'Zawadi Mrema',
    role: 'Founder',
    company: 'Mirembo Finance',
    image: '/person-1.png',
  },
  {
    quote:
      'The mentorship and technical execution were world-class. We launched our MVP in weeks and secured our first round of funding.',
    name: 'Juma Mwakyusa',
    role: 'CEO',
    company: 'Boresha Labs',
    image: '/person-2.png',
  },
  {
    quote:
      'Partnering with KUA transformed how our organization approaches innovation. They built the ecosystem we needed to grow.',
    name: 'Amina Khamis',
    role: 'Director of Innovation',
    company: 'Tanzania GreenTech',
    image: '/person-3.png',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const active = testimonials[index]

  const go = (dir: number) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length)

  return (
    <section id="stories" className="bg-secondary/60 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <Reveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
            Success Stories
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
            Loved by founders and partners
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mt-14 overflow-hidden rounded-3xl border border-border bg-white p-8 shadow-premium md:p-12">
            <Quote className="h-10 w-10 text-brand-blue/30" />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
              >
                <p className="mt-4 font-display text-xl font-medium leading-relaxed text-navy text-pretty md:text-2xl">
                  {active.quote}
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <Image
                    src={active.image || '/placeholder-user.jpg'}
                    alt={active.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-navy">{active.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {active.role}, {active.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-brand-blue' : 'w-2 bg-border'
                      }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-navy transition-colors hover:bg-accent"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-navy transition-colors hover:bg-accent"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
