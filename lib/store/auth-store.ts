import { create } from 'zustand';
import Cookies from 'js-cookie';
import { authApi, AuthResponse } from '../api/auth';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'USER' | 'WORKER' | 'ADMIN';
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  setAuth: (authData: AuthResponse) => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,

      setAuth: (authData: AuthResponse) => {
        const { accessToken, refreshToken, user } = authData;
        
        // Store in state
        set({
          user,
          accessToken,
          refreshToken,
          isAuthenticated: true,
        });

        // Store in localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('accessToken', accessToken);
          if (refreshToken) {
            localStorage.setItem('refreshToken', refreshToken);
          }
          Cookies.set('accessToken', accessToken);
          if (refreshToken) {
            Cookies.set('refreshToken', refreshToken);
          }
        }
      },

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          const authData = await authApi.login({ email, password });
          get().setAuth(authData);
        } catch (error: any) {
          set({ isLoading: false });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      register: async (data: any) => {
        set({ isLoading: true });
        try {
          const authData = await authApi.register(data);
          get().setAuth(authData);
        } catch (error: any) {
          set({ isLoading: false });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        try {
          const { refreshToken } = get();
          if (refreshToken) {
            await authApi.logout(refreshToken);
          }
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          // Clear state
          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
          });

          // Clear storage
          if (typeof window !== 'undefined') {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            Cookies.remove('accessToken');
            Cookies.remove('refreshToken');
          }
        }
      },

      checkAuth: () => {
        if (typeof window !== 'undefined') {
          const accessToken = localStorage.getItem('accessToken');
          const refreshToken = localStorage.getItem('refreshToken');
          
          if (accessToken && refreshToken) {
            // Token exists, but we need to verify it's valid
            // For now, just set authenticated state
            // In production, you might want to verify token with backend
            set({
              accessToken,
              refreshToken,
              isAuthenticated: !!accessToken,
            });
          }
        }
      },
    })
);

