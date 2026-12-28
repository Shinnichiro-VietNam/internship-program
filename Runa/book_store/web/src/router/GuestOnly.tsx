import { useState, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { paths } from '../constants/paths';

export function GuestOnly({ children }: { children: ReactNode }) {
  const token = useAuthStore((s) => s.token);
  const [alreadyLoggedIn] = useState(() => Boolean(token));

  if (alreadyLoggedIn && token) {
    return <Navigate to={paths.home} replace />;
  }

  return children;
}
