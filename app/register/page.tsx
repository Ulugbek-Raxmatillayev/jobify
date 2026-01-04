'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/layout/Header'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { Scale, User, Briefcase, AlertCircle } from 'lucide-react'
import { useAuthStore } from '@/lib/store/auth-store'
import { useApi } from '@/hooks/useApi'

export default function RegisterPage() {
  const router = useRouter()
  const { register } = useAuthStore()
  const { loading, error, execute } = useApi()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    role: '' as 'USER' | 'WORKER' | '',
    profession: '' as 'LAWYER' | 'DEVELOPER' | 'DESIGNER' | 'SMM' | '',
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    specialization: '',
    bio: '',
  })
  const [localError, setLocalError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLocalError(null)

    if (step === 1) {
      if (!formData.role) {
        setLocalError('Please select a role')
        return
      }
      if (formData.role === 'WORKER' && !formData.profession) {
        setLocalError('Please select a profession')
        return
      }
      setStep(2)
    } else {
      // Validate passwords match
      if (formData.password !== formData.confirmPassword) {
        setLocalError('Passwords do not match')
        return
      }

      if (formData.password.length < 8) {
        setLocalError('Password must be at least 8 characters')
        return
      }

      try {
        const registerData: any = {
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          role: formData.role,
          phone: formData.phone || undefined,
        }

        if (formData.role === 'WORKER') {
          registerData.profession = formData.profession
          registerData.specialization = formData.specialization || undefined
          registerData.bio = formData.bio || undefined
        }

        await execute(
          () => register(registerData),
          {
            onSuccess: () => {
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
                err.response?.data?.message || 'Registration failed. Please try again.'
              )
            },
          }
        )
      } catch (err) {
        // Error handled in onError callback
      }
    }
  }

  const professionOptions = [
    { value: 'LAWYER', label: 'Lawyer' },
    { value: 'DEVELOPER', label: 'Developer' },
    { value: 'DESIGNER', label: 'Designer' },
    { value: 'SMM', label: 'SMM Specialist' },
  ]

  return (
    <div className="min-h-screen">
      <main className=" min-h-screen flex items-center justify-center px-4 ">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card>
            <button onClick={() => {router.push('/')}} className="absolute left-5 px-2 border hover:border-blue-600 hover:text-blue-600 rounded-md">Back </button>

            <div className="flex justify-center mb-6">
              <div className="p-4 glass rounded-full">
                <Scale className="w-12 h-12 text-accent" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-2 text-center font-display">Create Account</h1>
            <p className="text-text-secondary mb-8 text-center">
              Join LEXIFY and get started
            </p>

            {/* Progress indicator */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step >= 1 ? 'bg-accent text-white' : 'glass text-text-secondary'
                }`}>
                  1
                </div>
                <div className={`w-16 h-1 ${step >= 2 ? 'bg-accent' : 'bg-glass-border'}`} />
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step >= 2 ? 'bg-accent text-white' : 'glass text-text-secondary'
                }`}>
                  2
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {(error || localError) && (
                <div className="p-4 glass rounded-lg border border-danger/50 bg-danger/10 flex items-center gap-2 text-danger">
                  <AlertCircle className="w-5 h-5" />
                  <span className="text-sm">{localError || error}</span>
                </div>
              )}

              {step === 1 ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      I want to register as
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, role: 'USER' })}
                        className={`p-4 glass rounded-lg text-center transition-all ${
                          formData.role === 'USER'
                            ? 'border-2 border-accent bg-accent/20'
                            : 'hover:bg-white/5'
                        }`}
                      >
                        <User className="w-6 h-6 mx-auto mb-2" />
                        <span className="font-medium">User</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, role: 'WORKER' })}
                        className={`p-4 glass rounded-lg text-center transition-all ${
                          formData.role === 'WORKER'
                            ? 'border-2 border-accent bg-accent/20'
                            : 'hover:bg-white/5'
                        }`}
                      >
                        <Briefcase className="w-6 h-6 mx-auto mb-2" />
                        <span className="font-medium">Worker</span>
                      </button>
                    </div>
                  </div>

                  {formData.role === 'WORKER' && (
                    <Select
                      label="Profession"
                      options={professionOptions}
                      value={formData.profession}
                      onChange={(e) => setFormData({ ...formData, profession: e.target.value as any })}
                      required
                    />
                  )}
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      required
                    />
                    <Input
                      label="Last Name"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      required
                    />
                  </div>

                  <Input
                    type="email"
                    label="Email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />

                  <Input
                    type="password"
                    label="Password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    disabled={loading}
                  />

                  <Input
                    type="password"
                    label="Confirm Password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                    disabled={loading}
                  />

                  {formData.role === 'WORKER' && (
                    <>
                      <Input
                        label="Specialization (Optional)"
                        placeholder="e.g., Contract Law"
                        value={formData.specialization}
                        onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                        disabled={loading}
                      />
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">
                          Bio (Optional)
                        </label>
                        <textarea
                          className="w-full px-4 py-3 glass rounded-lg text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all min-h-[100px]"
                          placeholder="Tell us about yourself..."
                          value={formData.bio}
                          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                          disabled={loading}
                        />
                      </div>
                    </>
                  )}
                </>
              )}

              <div className="flex gap-4">
                {step === 2 && (
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => setStep(1)}
                    disabled={loading}
                  >
                    Back
                  </Button>
                )}
                <Button
                  type="submit"
                  variant="primary"
                  className={step === 2 ? 'flex-1' : 'w-full'}
                  size="lg"
                  disabled={loading}
                >
                  {loading
                    ? 'Processing...'
                    : step === 1
                    ? 'Continue'
                    : 'Create Account'}
                </Button>
              </div>
            </form>

            <div className="mt-6 pt-6 border-t border-glass-border">
              <p className="text-text-secondary text-center">
                Already have an account?{' '}
                <Link href="/login" className="text-accent hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}

