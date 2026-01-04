'use client'

import Link from 'next/link'
import { Scale } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="glass border-t border-glass-border mt-12 sm:mt-16 lg:mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="col-span-1 sm:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-3 sm:mb-4">
              <Scale className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
              <span className="text-xl sm:text-2xl font-bold font-display">LEXIFY</span>
            </Link>
            <p className="text-sm sm:text-base text-text-secondary max-w-md leading-relaxed">
              Smart Legal Help. Trusted Professionals. Connect with verified lawyers and specialists for your legal needs.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-text-secondary">
              <li>
                <Link href="/workers" className="hover:text-white transition-colors">
                  Find Lawyers
                </Link>
              </li>
              <li>
                <Link href="/laws" className="hover:text-white transition-colors">
                  Laws
                </Link>
              </li>
              <li>
                <Link href="/ai-tutor" className="hover:text-white transition-colors">
                  AI Assistant
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-text-secondary">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-glass-border text-center text-text-secondary text-xs sm:text-sm">
          <p>&copy; {new Date().getFullYear()} LEXIFY. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

