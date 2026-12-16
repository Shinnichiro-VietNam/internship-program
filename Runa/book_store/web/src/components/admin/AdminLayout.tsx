import { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { Auth } from '../../models/Auth';
import { useAuthStore } from '../../stores/authStore';
import { Button } from '../ui/Button';
import { SidebarLink } from './SidebarLink';
import { paths } from '../../constants/paths';

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const user = useAuthStore((s) => s.user);
  const token = useAuthStore((s) => s.token);
  const navigate = useNavigate();

  const closeSidebar = () => setSidebarOpen(false);

  useEffect(() => {
    const loadUser = async () => {
      if (!token || user) return;
      const res = await Auth.me();
      useAuthStore.getState().setUser(res.data);
    };
    loadUser();
  }, [token, user]);

  useEffect(() => {
    if (!sidebarOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSidebar();
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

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
    <div className="min-h-screen bg-mist">
      {/* Overlay — mobile only */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity md:hidden ${
          sidebarOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={closeSidebar}
        aria-hidden={!sidebarOpen}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 flex h-full w-64 flex-col bg-dark text-white transition-transform duration-300 md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Admin"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <Link
            to={paths.admin}
            className="font-semibold text-white no-underline"
            onClick={closeSidebar}
          >
            Bookstore
          </Link>
          <button
            type="button"
            className="text-white md:hidden"
            onClick={closeSidebar}
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        <nav className="flex flex-col gap-1 p-3">
          <SidebarLink
            to={paths.admin}
            label="Dashboard"
            icon={<span aria-hidden="true">▣</span>}
            onNavigate={closeSidebar}
          />
          <SidebarLink
            to={paths.adminBooks}
            label="Books"
            icon={<span aria-hidden="true">☰</span>}
            onNavigate={closeSidebar}
          />
          {/* Orders: disabled row, not a link */}
          <div className="flex items-center gap-2 px-3 py-2 text-sm text-neutral-500">
            <span aria-hidden="true">▤</span>
            <span>Orders</span>
            <span className="text-xs">Later</span>
          </div>
        </nav>
      </aside>

      {/* Main column */}
      <div className="flex min-h-screen flex-col md:pl-64">
        <header className="flex items-center justify-between border-b border-border bg-background px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              ☰
            </button>
            <h1 className="m-0 text-lg font-semibold text-ink">Admin</h1>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <Link
              to={paths.home}
              className="text-ink no-underline hover:text-accent"
            >
              View store
            </Link>
            <span className="text-text">{user?.name}</span>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
