import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import axios from 'axios';
import { Auth } from '../models/Auth';
import { useAuthStore } from '../stores/authStore';
import { paths } from '../constants/paths';
import { ROLE } from '../constants/roles';
import { ErrorState } from '../components/ui/ErrorState';
import { parseApiError } from '../helper/errors';
import { AdminLayout } from '../components/admin/AdminLayout';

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
  const [userLoadError, setUserLoadError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!needsUser) return;

    let cancelled = false;

    const loadUser = async () => {
      try {
        const res = await Auth.me();
        if (!cancelled) {
          useAuthStore.getState().setUser(res.data);
          setUserLoadError(null);
        }
      } catch (error) {
        if (cancelled) return;

        const unauthorized =
          axios.isAxiosError(error) && error.response?.status === 401;

        if (unauthorized) {
          useAuthStore.getState().setToken(null);
          useAuthStore.getState().setUser(null);
          return;
        }

        setUserLoadError(parseApiError(error).message);
      }
    };

    loadUser();

    return () => {
      cancelled = true;
    };
  }, [needsUser, retryCount]);

  if (!token) {
    return <Navigate to={redirectTo} replace />;
  }

  if (requireAdmin) {
    if (user?.role === ROLE.ADMIN) {
      return <Outlet />;
    }

    if (userLoadError) {
      return (
        <AdminLayout>
          <ErrorState
            message={userLoadError}
            onRetry={() => setRetryCount((count) => count + 1)}
          />
        </AdminLayout>
      );
    }

    if (needsUser) {
      return null;
    }

    return <Navigate to={paths.home} replace />;
  }

  return <Outlet />;
}
