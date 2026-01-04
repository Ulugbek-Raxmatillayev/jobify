'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Scale, AlertCircle } from 'lucide-react'
import { useAuthStore } from '@/lib/store/auth-store'
import { useApi } from '@/hooks/useApi'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuthStore()
  const { loading, error, execute } = useApi()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [localError, setLocalError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLocalError(null)

    try {
      await execute(
        () => login(formData.email, formData.password),
        {
          onSuccess: () => {
            // Redirect based on user role
            const user = useAuthStore.getState().user
            if (user?.role === 'ADMIN') {
              router.push('/admin/dashboard')
            } else if (user?.role === 'WORKER') {
              router.push('/worker/dashboard')
            } else {
              router.push('/dashboard')
            }
          },
          onError: (err: any) => {
            setLocalError(
              err.response?.data?.message || 'Invalid email or password'
            )
          },
        }
      )
    } catch (err) {
      // Error handled in onError callback
    }
  }

  return (
    <div className="min-h-screen">
      <main className=" min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="text-center">
            <button onClick={() => {router.push('/')}} className="absolute left-5 px-2 border hover:border-blue-600 hover:text-blue-600 rounded-md">Back </button>

            <div className="flex justify-center mb-6">
              <div className="p-4 glass rounded-full">
                <Scale className="w-12 h-12 text-accent" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-2 font-display">Welcome Back</h1>
            <p className="text-text-secondary mb-8">Sign in to your LEXIFY account</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {(error || localError) && (
                <div className="p-4 glass rounded-lg border border-danger/50 bg-danger/10 flex items-center gap-2 text-danger">
                  <AlertCircle className="w-5 h-5" />
                  <span className="text-sm">{localError || error}</span>
                </div>
              )}

              <Input
                type="email"
                label="Email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                disabled={loading}
              />

              <Input
                type="password"
                label="Password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                disabled={loading}
              />

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm text-text-secondary">Remember me</span>
                </label>
                <Link href="/forgot-password" className="text-sm text-accent hover:underline">
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                size="lg"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-glass-border">
              <p className="text-text-secondary">
                Don't have an account?{' '}
                <Link href="/register" className="text-accent hover:underline font-medium">
                  Sign up
                </Link>
              </p>
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}

