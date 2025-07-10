// app/layout.tsx
import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  metadataBase: new URL('https://umi-sushi.com'),
  title: 'Umi Sushi | 海鮨',
  description: 'Umi Sushi is a Japanese traditional sushi restaurant in Vancouver.',
  openGraph: {
    title: 'Umi Sushi | 海鮨 -Japanese traditional sushi restaurant-',
    url: 'https://eastend-street.github.io/umi-sushi',
    type: 'website',
    description: 'Umi Sushi is a Japanese traditional sushi restaurant in Vancouver.',
    images: ['/ogp-image.png'],
    siteName: 'Umi Sushi | 海鮨 -Japanese traditional sushi restaurant-',
    locale: 'en_CA'
  },
  twitter: {
    card: 'summary_large_image'
  }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  )
}
