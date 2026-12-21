import { useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { Auth } from '../models/Auth';
import { useAuthStore } from '../stores/authStore';
import { paths } from '../constants/paths';
import { ROLE } from '../constants/roles';

type RequireAuthProps = {
  redirectTo?: string;
  requireAdmin?: boolean;
};

export function RequireAuth({
  redirectTo = paths.login,
  requireAdmin = false,
}: RequireAuthProps) {
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const needsUser = requireAdmin && !!token && !user;

  useEffect(() => {
    if (!needsUser) return;

    let cancelled = false;

    const loadUser = async () => {
      try {
        const res = await Auth.me();
        if (!cancelled) {
          useAuthStore.getState().setUser(res.data);
        }
      } catch {
        if (!cancelled) {
          useAuthStore.getState().setToken(null);
          useAuthStore.getState().setUser(null);
        }
      }
    };

    loadUser();

    return () => {
      cancelled = true;
    };
  }, [needsUser]);

  if (!token) {
    return <Navigate to={redirectTo} replace />;
  }

  if (requireAdmin) {
    if (needsUser) {
      return null;
    }

    if (!user || user.role !== ROLE.ADMIN) {
      return <Navigate to={paths.home} replace />;
    }
  }

  return <Outlet />;
}
