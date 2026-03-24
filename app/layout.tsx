import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Timeline — What\'s Actually Happening',
  description: 'A live timeline of the most alarming AI developments people are posting about.',
  openGraph: {
    title: 'AI Timeline — What\'s Actually Happening',
    description: 'A live timeline of the most alarming AI developments people are posting about.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Timeline — What\'s Actually Happening',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black">
        {children}
      </body>
    </html>
  )
}
