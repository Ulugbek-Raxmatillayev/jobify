'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Button from '../ui/Button'
import { Scale, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const authToken = localStorage.getItem('accessToken')
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/workers', label: 'Find Lawyers' },
    { href: '/laws', label: 'Laws' },
    { href: '/ai-tutor', label: 'AI Assistant' },
  ]

  const isActive = (href: string) => pathname === href

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-40 glass border-b border-glass-border"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <Link href="/" className="flex items-center space-x-2 group">
            <Scale className="w-6 h-6 sm:w-8 sm:h-8 text-accent transition-transform group-hover:scale-110" />
            <span className="text-xl sm:text-2xl font-bold font-display tracking-tight">LEXIFY</span>
          </Link>

          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-all duration-300 relative ${isActive(item.href)
                  ? 'text-accent'
                  : 'text-text-secondary hover:text-white'
                  }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full" />
                )}
              </Link>
            ))}
          </nav>
          {!authToken ? 
            (<div className="hidden lg:flex items-center space-x-3">
              <Link href="/login">
                <Button variant="ghost" size="sm" className="text-sm">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm" className="text-sm">
                  Get Started
                </Button>
              </Link>
            </div>)
            : 'Profile'}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 glass rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:hidden border-t border-glass-border glass"
        >
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 px-3 rounded-lg text-sm font-medium transition-colors ${isActive(item.href)
                  ? 'text-accent bg-accent/10'
                  : 'text-text-secondary hover:text-white hover:bg-white/5'
                  }`}
              >
                {item.label}
              </Link>
            ))}
            {!authToken ? (<div className="pt-3 space-y-2 border-t border-glass-border">
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" size="sm" className="w-full justify-center">
                  Login
                </Button>
              </Link>
              <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" size="sm" className="w-full justify-center">
                  Get Started
                </Button>
              </Link>
            </div>) : 'Profile'}
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}

