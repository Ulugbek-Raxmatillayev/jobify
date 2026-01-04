'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import {
  LayoutDashboard,
  Users,
  Briefcase,
  BookOpen,
  Bot,
  User,
  Video,
  FileText,
  Settings,
  LogOut,
  X,
  Menu,
} from 'lucide-react'

interface SidebarProps {
  role?: 'user' | 'worker' | 'admin'
}

export default function Sidebar({ role = 'user' }: SidebarProps) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const userNavItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/workers', label: 'Find Lawyers', icon: Users },
    { href: '/laws', label: 'Laws', icon: BookOpen },
    { href: '/ai-tutor', label: 'AI Assistant', icon: Bot },
    { href: '/profile', label: 'Profile', icon: User },
  ]

  const workerNavItems = [
    { href: '/worker/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/worker/requests', label: 'Requests', icon: FileText },
    { href: '/worker/videos', label: 'Videos', icon: Video },
    { href: '/worker/profile', label: 'Profile', icon: User },
  ]

  const adminNavItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/users', label: 'Users', icon: Users },
    { href: '/admin/workers', label: 'Workers', icon: Briefcase },
    { href: '/admin/requests', label: 'Job Requests', icon: FileText },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
  ]

  const navItems =
    role === 'admin'
      ? adminNavItems
      : role === 'worker'
      ? workerNavItems
      : userNavItems

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [mobileOpen])

  const sidebarContent = (
    <nav className="p-3 sm:p-4 space-y-2">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href

        return (
          <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
            <motion.div
              whileHover={{ x: 4 }}
              className={`flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-accent/20 text-accent border-l-4 border-accent shadow-lg shadow-accent/20'
                  : 'text-text-secondary hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span className="font-medium text-sm sm:text-base">{item.label}</span>
            </motion.div>
          </Link>
        )
      })}

      <div className="pt-6 sm:pt-8 border-t border-glass-border mt-6 sm:mt-8">
        <button className="flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg text-text-secondary hover:text-danger hover:bg-danger/10 transition-colors w-full">
          <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="font-medium text-sm sm:text-base">Logout</span>
        </button>
      </div>
    </nav>
  )

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-40 p-4 glass rounded-full shadow-lg hover:bg-white/10 transition-all"
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed left-0 top-14 sm:top-16 bottom-0 w-56 xl:w-64 glass border-r border-glass-border overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-72 max-w-[85vw] glass border-r border-glass-border overflow-y-auto z-50"
            >
              <div className="flex items-center justify-between p-4 border-b border-glass-border">
                <h2 className="text-lg font-bold font-display">Menu</h2>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

