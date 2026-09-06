import type { Metadata } from 'next'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: {
    default: 'ActorAI — Your AI Acting Coach',
    template: '%s | ActorAI',
  },
  description: 'The ultimate AI-powered platform for actors. Script breakdown, character preparation, AI scene partner, and rehearsal tracking.',
  keywords: ['acting', 'theater', 'character preparation', 'script breakdown', 'AI acting coach'],
  openGraph: {
    title: 'ActorAI — Your AI Acting Coach',
    description: 'The ultimate AI-powered platform for actors.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&family=Cairo:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-obsidian text-ivory antialiased">
        {children}
      </body>
    </html>
  )
}
