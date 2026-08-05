'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Check } from 'lucide-react'
import { Reveal } from './reveal'
import { LinkedinIcon, TwitterIcon, InstagramIcon } from './social-icons'

const details = [
  { icon: Mail, label: 'Email', value: 'info@kuaventures.com' },
  { icon: MapPin, label: 'Office', value: 'Innovation Hub, Dar es Salaam, Tanzania' },
  { icon: Clock, label: 'Working Hours', value: 'Mon – Fri, 9:00 – 18:00' },
]

const socials = [
  { icon: LinkedinIcon, href: '#', label: 'LinkedIn' },
  { icon: TwitterIcon, href: '#', label: 'Twitter' },
  { icon: InstagramIcon, href: '#', label: 'Instagram' },
]

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
            Contact
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
            Let&apos;s build something great together
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-secondary p-8 text-navy shadow-premium md:p-10">
              <div>
                <h3 className="font-display text-2xl font-bold text-navy">Connect with our Dar es Salaam team</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Have an idea, partnership request, or question? Our local team is ready to support your growth.
                </p>
                <ul className="mt-8 space-y-5">
                  {details.map((d) => (
                    <li key={d.label} className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                        <d.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm text-muted-foreground">{d.label}</p>
                        <p className="font-medium text-navy">{d.value}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy shadow-sm transition-colors hover:bg-brand-gradient hover:text-white"
                  >
                    <s.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-border bg-white p-8 shadow-premium md:p-10"
            >
              <div className="grid gap-5">
                <Field id="name" label="Name" placeholder="Your full name" />
                <Field id="email" label="Email" type="email" placeholder="you@example.com" />
                <Field id="organization" label="Organization" placeholder="Company or organization" required={false} />
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-navy">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us about your idea or project..."
                    className="w-full resize-none rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand-blue focus:bg-white"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-base font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
                >
                  {submitted ? (
                    <>
                      <Check className="h-5 w-5" /> Message Sent
                    </>
                  ) : (
                    'Submit'
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  type = 'text',
  placeholder,
  required = true,
}: {
  id: string
  label: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-navy">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand-blue focus:bg-white"
      />
    </div>
  )
}
