import { create } from 'zustand'
import { UserRole } from '@/types'

interface AuthState {
  user: {
    id: number | null
    email: string | null
    role: UserRole | null
    name: string | null
  } | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  setUser: (user: AuthState['user']) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: async (email: string, password: string) => {
    // TODO: Implement API call
    // const response = await fetch('/api/auth/login', { ... })
    // const user = await response.json()
    set({ user: { id: 1, email, role: 'user', name: 'User' }, isAuthenticated: true })
  },
  logout: () => {
    set({ user: null, isAuthenticated: false })
  },
  setUser: (user) => {
    set({ user, isAuthenticated: !!user })
  },
}))

