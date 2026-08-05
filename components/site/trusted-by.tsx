'use client'

import { Reveal } from './reveal'

const brands = ['NovaLabs', 'BrightPay', 'TechHive', 'GreenCart', 'Zentro', 'Pulse AI']

export function TrustedBy() {
  return (
    <section className="border-y border-border bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          {/* <p className="text-center text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Trusted by innovators and organizations
          </p> */}
        </Reveal>
        <Reveal delay={0.1}>
          {/* <div className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {brands.map((brand) => (
              <span
                key={brand}
                className="cursor-default text-center font-display text-xl font-bold text-muted-foreground/50 grayscale transition-all duration-300 hover:text-brand-blue hover:grayscale-0"
              >
                {brand}
              </span>
            ))}
          </div> */}
        </Reveal>
      </div>
    </section>
  )
}
