import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/auth-store';

export function useAuth(requiredRole?: 'USER' | 'WORKER' | 'ADMIN') {
  const router = useRouter();
  const { user, isAuthenticated, checkAuth, logout } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (!isAuthenticated && requiredRole) {
      router.push('/login');
    } else if (isAuthenticated && requiredRole && user?.role !== requiredRole) {
      // Redirect based on role
      if (user?.role === 'ADMIN') {
        router.push('/admin/dashboard');
      } else if (user?.role === 'WORKER') {
        router.push('/worker/dashboard');
      } else {
        router.push('/dashboard');
      }
    }
  }, [isAuthenticated, user, requiredRole, router]);

  return {
    user,
    isAuthenticated,
    logout,
    isLoading: !user && isAuthenticated === false,
  };
}

