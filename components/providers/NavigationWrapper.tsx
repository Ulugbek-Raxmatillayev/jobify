'use client'

import { usePathname } from 'next/navigation'
import Header from '../layout/Header'

export default function NavigationWrapper() {
  const pathname = usePathname()

  const hideOnRoutes = [
    '/login',
    '/register',
    '/admin',
  ]

  const shouldHide = hideOnRoutes.some(
    route => pathname === route || pathname.startsWith(route + '/')
  )

  if (shouldHide) return null

  return <Header />
}
