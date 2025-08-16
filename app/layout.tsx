import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Solid Profile Viewer',
  description: 'A modern, beautiful profile viewer for Solid WebIDs',
  keywords: ['Solid', 'WebID', 'Profile', 'RDF', 'Semantic Web'],
  authors: [{ name: 'Solid Profile Viewer Team' }],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-solid-50 to-solid-100">
          {children}
        </div>
      </body>
    </html>
  )
}
