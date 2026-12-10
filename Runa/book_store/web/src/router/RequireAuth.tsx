import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

type RequireAuthProps = {
  redirectTo?: string;
};

export function RequireAuth({ redirectTo = '/login' }: RequireAuthProps) {
  const token = useAuthStore((s) => s.token);

  if (!token) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
}
