  'use client'

  import { useEffect, ReactNode } from 'react';
  import { useAuthStore } from '@/lib/store/auth-store';

  interface AuthProviderProps {
    children: ReactNode;
  }

  export default function AuthProvider({ children }: AuthProviderProps) {
    const { checkAuth } = useAuthStore();

    useEffect(() => {
      checkAuth();
    }, [checkAuth]);

    return <>{children}</>;
  }

