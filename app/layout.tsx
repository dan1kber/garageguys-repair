import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://garageguys.repair'),
  title: {
    template: '%s | Garage Guys',
    default: 'Garage Guys — Garage Door Repair LA & Orange County',
  },
  description:
    'Same-day garage door repair & installation in LA and Orange County. Licensed technicians available 24/7. Get a free estimate — we call you back in 1 hour.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    siteName: 'Garage Guys',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Garage Guys — Garage Door Repair in LA & Orange County',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
