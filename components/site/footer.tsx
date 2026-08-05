'use client'

import { useState } from 'react'
import { Logo } from './logo'
import { ArrowRight } from 'lucide-react'
import { LinkedinIcon, TwitterIcon, InstagramIcon } from './social-icons'

const quickLinks = [
  { label: 'About', href: '/about' },
  { label: 'Innovation Hub', href: '/innovation' },
  { label: 'Success Stories', href: '/stories' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

const serviceLinks = [
  'Startup Incubation',
  'Software Development',
  'Product Design',
  'AI Solutions',
  'Digital Transformation',
]

const programLinks = [
  'Innovation Bootcamp',
  'Startup Accelerator',
  'Hackathons',
  'Tech Mentorship',
  'Youth Innovation',
]

const socials = [
  { icon: LinkedinIcon, href: '#', label: 'LinkedIn' },
  { icon: TwitterIcon, href: '#', label: 'Twitter' },
  { icon: InstagramIcon, href: '#', label: 'Instagram' },
]

export function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer className="border-t border-brand-blue/20 bg-brand-blue text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm leading-relaxed text-white/80">
              Empowering young innovators, entrepreneurs, and startups to transform ideas into
              scalable businesses across Africa and beyond.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setEmail('')
              }}
              className="mt-6 flex max-w-sm items-center gap-2 rounded-xl border border-white/20 bg-white/10 p-1.5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email for newsletter"
                className="w-full rounded-xl border border-white/20 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-white/70"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-gradient text-white"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
          </div>

          <FooterCol title="Quick Links" items={quickLinks.map((l) => l.label)} hrefs={quickLinks.map((l) => l.href)} />
          <FooterCol title="Services" items={serviceLinks} />
          <FooterCol title="Programs" items={programLinks} />
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-brand-blue/20 pt-8 md:flex-row">
          <p className="text-sm text-white/80">
            © {new Date().getFullYear()} KUA Ventures. All rights reserved.
          </p>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white transition-colors hover:bg-white hover:text-brand-blue"
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  items,
  hrefs,
}: {
  title: string
  items: string[]
  hrefs?: string[]
}) {
  return (
    <div>
      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
        {title}
      </h3>
      <ul className="mt-4 space-y-3">
        {items.map((item, i) => (
          <li key={item}>
            <a
              href={hrefs?.[i] ?? '#'}
              className="text-sm text-white/80 transition-colors hover:text-white"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
