'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from './reveal'

const featured = {
  image: '/blog-startup.png',
  category: 'Entrepreneurship',
  title: 'From Idea to MVP: A Founder&apos;s Guide to Getting Started',
  description:
    'Learn the practical steps to validate your idea, build a lean prototype, and reach your first users without wasting time or money.',
  date: 'Feb 2026',
  readTime: '6 min read',
}

const posts = [
  {
    image: '/blog-ai.png',
    category: 'AI',
    title: 'How African Startups Are Adopting AI to Scale',
    date: 'Jan 2026',
  },
  {
    image: '/blog-growth.png',
    category: 'Startups',
    title: 'Building a Growth Engine for Early-Stage Ventures',
    date: 'Jan 2026',
  },
]

export function Blog() {
  return (
    <section id="blog" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-blue">
            Blog
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy text-balance sm:text-4xl">
            Latest insights and ideas
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white transition-all duration-300 hover:shadow-premium">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={featured.image || '/placeholder.svg'}
                  alt="Featured article cover"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
                  <span className="rounded-full bg-accent px-3 py-1 font-semibold text-brand-blue">
                    {featured.category}
                  </span>
                  <span>{featured.date}</span>
                  <span>•</span>
                  <span>{featured.readTime}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-navy text-balance">
                  From Idea to MVP: A Founder&apos;s Guide to Getting Started
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                  {featured.description}
                </p>
                <a
                  href="/blog"
                  className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand-blue transition-colors hover:text-navy"
                >
                  Read article
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          </Reveal>

          <Stagger className="grid gap-6" stagger={0.1}>
            {posts.map((post) => (
              <StaggerItem key={post.title}>
                <article className="group flex gap-5 overflow-hidden rounded-3xl border border-border bg-white p-4 transition-all duration-300 hover:shadow-premium">
                  <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl sm:h-40 sm:w-48">
                    <Image
                      src={post.image || '/placeholder.svg'}
                      alt={`${post.title} cover`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="200px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center">
                    <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
                      <span className="rounded-full bg-accent px-3 py-1 font-semibold text-brand-blue">
                        {post.category}
                      </span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-navy text-balance">
                      {post.title}
                    </h3>
                    <a
                      href="/blog"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-navy"
                    >
                      Read more
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
