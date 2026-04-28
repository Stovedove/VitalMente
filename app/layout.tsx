import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'VitalMente | Sueroterapia IV - Revitaliza tu mente y cuerpo',
  description: 'Tratamientos de sueroterapia intravenosa personalizados. Vitaminas, minerales y nutrientes con 100% de absorción. Hidratación, energía, inmunidad, belleza y más.',
  keywords: [
    'sueroterapia',
    'IV therapy',
    'terapia intravenosa',
    'vitaminas',
    'minerales',
    'hidratación',
    'energía',
    'inmunidad',
    'bienestar',
    'salud',
    'clínica wellness',
    'VitalMente',
  ],
  authors: [{ name: 'VitalMente Clinic' }],
  creator: 'VitalMente Clinic',
  publisher: 'VitalMente Clinic',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    alternateLocale: ['en_US', 'ru_RU'],
    url: 'https://vitalmenteclinic.com',
    siteName: 'VitalMente Clinic',
    title: 'VitalMente | Sueroterapia IV - Revitaliza tu mente y cuerpo',
    description: 'Tratamientos de sueroterapia intravenosa personalizados. Vitaminas, minerales y nutrientes con 100% de absorción.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'VitalMente - Sueroterapia IV',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VitalMente | Sueroterapia IV',
    description: 'Revitaliza tu mente y cuerpo con tratamientos IV personalizados',
    images: ['/og-image.jpg'],
  },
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
  themeColor: '#0A84FF',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} bg-background`}>
      <head>
        <link rel="canonical" href="https://vitalmenteclinic.com" />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
