import type { Metadata } from 'next'
import './globals.css'
import AuthProvider from '@/components/providers/AuthProvider'
import NavigationWrapper from '@/components/providers/NavigationWrapper'

export const metadata: Metadata = {
  title: 'LEXIFY - Smart Legal Help. Trusted Professionals.',
  description: 'Book verified lawyers and professionals for your legal needs. AI-powered legal assistance.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
        <NavigationWrapper />
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}

