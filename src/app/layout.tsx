import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mariplex - Professionelle Immobilien-Tools',
  description: 'Vermietertools, Mietertools und Objektverwaltung für Vermieter und Mieter',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}