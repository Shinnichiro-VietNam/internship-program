import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { paths } from '../constants/paths';

export function RequireAuth() {
  const token = useAuthStore((s) => s.token);

  if (!token) {
    return <Navigate to={paths.login} replace />;
  }

  return <Outlet />;
}
