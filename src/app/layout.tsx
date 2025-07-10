// app/layout.tsx
import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  metadataBase: new URL('https://sushi-demo.vercel.app'),
  title: '220 Sushi',
  description: '220 Sushi és un restaurant de sushi tradicional situat a Sant Feliu de Guíxols.',
  openGraph: {
    title: '220 Sushi',
    url: 'https://sushi-demo.vercel.app',
    type: 'website',
    description: '220 Sushi és un restaurant de sushi tradicional situat a Sant Feliu de Guíxols.',
    images: ['/logo.png'],
    siteName: '220 Sushi',
    locale: 'en_CA'
  },
  twitter: {
    card: 'summary_large_image'
  }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ca">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  )
}
