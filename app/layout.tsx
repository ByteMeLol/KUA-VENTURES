import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Navbar } from '@/components/site/navbar'
import { ScrollProgress } from '@/components/site/scroll-progress'
import { Footer } from '@/components/site/footer'

export const metadata: Metadata = {
  title: 'KUA Ventures — Turning Great Ideas Into Real Businesses',
  description:
    'KUA Ventures is a technology company empowering young innovators, entrepreneurs, startups, and organizations across Africa. We transform ideas into scalable businesses through software development, product design, mentorship, AI solutions, and startup incubation.',
  keywords: [
    'technology company',
    'innovation hub',
    'startup incubator',
    'software development',
    'AI solutions',
    'youth innovation',
    'digital transformation',
    'African innovation',
    'entrepreneurship',
    'product design',
    'startup accelerator',
  ],
  authors: [{ name: 'KUA Ventures' }],
  openGraph: {
    title: 'KUA Ventures — Turning Great Ideas Into Real Businesses',
    description:
      'Empowering young innovators and startups to transform ideas into scalable businesses through technology, mentorship, and product development.',
    type: 'website',
    siteName: 'KUA Ventures',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KUA Ventures — Turning Great Ideas Into Real Businesses',
    description:
      'Empowering young innovators and startups to transform ideas into scalable businesses.',
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#168dff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
