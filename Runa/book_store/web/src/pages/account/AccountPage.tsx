import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Auth } from '../../models/Auth';
import { useAuthStore } from '../../stores/authStore';
import { paths } from '../../constants/paths';

export function AccountPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  // useEffect(() => {
  //   if (user) return;
  //   Auth.me()
  //     .then((res) => useAuthStore.getState().setUser(res.data))
  //     .catch(() => {});
  // }, [user]);

  useEffect(() => {
    if (user) return;

    const fetchUser = async () => {
      try {
        const res = await Auth.me();
        useAuthStore.getState().setUser(res.data);
      } catch {
        console.error('Failed to fetch user');
      }
    };

    fetchUser();
  }, [user]);

  const handleLogout = async () => {
    try {
      await Auth.logout();
    } finally {
      useAuthStore.getState().setToken(null);
      useAuthStore.getState().setUser(null);
      navigate(paths.login);
    }
  };

  return (
    <div className="page-container py-16">
      <div className="max-w-md space-y-4">
        <h1 className="text-2xl font-bold">Account</h1>
        <p>Name: {user?.name}</p>
        <p>Email: {user?.email}</p>
        <Link to={paths.orders} className="inline-block text-accent no-underline">
          View orders
        </Link>
        <Button type="button" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </div>
  );
}
