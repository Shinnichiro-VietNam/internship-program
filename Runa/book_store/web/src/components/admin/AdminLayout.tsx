import { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { Auth } from '../../models/Auth';
import { useAuthStore } from '../../stores/authStore';
import { SidebarLink } from './SidebarLink';
import authLogo from '../../assets/icons/auth-logo.svg';
import { paths } from '../../constants/paths';

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLogout = async () => {
    try {
      await Auth.logout();
    } finally {
      useAuthStore.getState().setToken(null);
      useAuthStore.getState().setUser(null);
      navigate(paths.adminLogin);
    }
  };

  return (
    <div className="admin-shell min-h-screen bg-[#243044] font-['Sora',Helvetica,sans-serif] text-white">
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
        className={`fixed top-0 left-0 z-50 flex h-full w-64 flex-col border-r border-white/10 bg-[#1c2434] text-white transition-transform duration-300 md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Admin"
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-4">
          <Link to={paths.admin} className="no-underline" onClick={closeSidebar}>
            <img src={authLogo} alt="TailAdmin" className="h-8 w-auto" />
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

        <p className="px-5 pt-5 text-xs font-medium tracking-[0.08em] text-white/40">
          MENU
        </p>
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
          <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/35">
            <span aria-hidden="true">▤</span>
            <span>Orders</span>
            <span className="text-xs">Later</span>
          </div>
        </nav>
      </aside>

      {/* Main column */}
      <div className="flex min-h-screen flex-col md:pl-64">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-[#1c2434] px-4">
          <button
            type="button"
            className="rounded-lg px-2 py-1 text-white md:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>

          <div className="relative ml-auto" ref={menuRef}>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm text-white"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#465fff] text-sm font-semibold">
                {user?.name?.charAt(0) ?? 'A'}
              </span>
              <span>{user?.name}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className={`text-white/70 transition-transform ${menuOpen ? 'rotate-180' : ''}`}
              >
                <path
                  d="M5 7.5 10 12.5 15 7.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute top-full right-0 z-50 mt-3 w-72 rounded-2xl border border-white/10 bg-[#1c2434] p-3 shadow-xl"
              >
                <div className="px-3 py-2">
                  <p className="m-0 text-sm font-medium text-white/90">
                    {user?.name}
                  </p>
                  <p className="m-0 mt-1 text-sm text-white/45">{user?.email}</p>
                </div>
                <div className="my-2 h-px bg-white/10" />
                <MenuRow icon="user" label="Edit profile" />
                <MenuRow icon="settings" label="Account settings" />
                <MenuRow icon="support" label="Support" />
                <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/80">
                  <MenuIcon name="language" />
                  <span className="flex-1">Language</span>
                  <span className="rounded-lg bg-white/10 px-2 py-1 text-xs text-white/70">
                    EN-US
                  </span>
                </div>
                <div className="my-2 h-px bg-white/10" />
                <Link
                  to={paths.home}
                  role="menuitem"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/80 no-underline hover:bg-white/5"
                  onClick={() => setMenuOpen(false)}
                >
                  <MenuIcon name="store" />
                  View store
                </Link>
                <button
                  type="button"
                  role="menuitem"
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-[#f97066]"
                  onClick={handleLogout}
                >
                  <MenuIcon name="signout" />
                  Sign out
                </button>
              </div>
            )}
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

function MenuRow({
  icon,
  label,
}: {
  icon: 'user' | 'settings' | 'support';
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/80">
      <MenuIcon name={icon} />
      {label}
    </div>
  );
}

function MenuIcon({
  name,
}: {
  name: 'user' | 'settings' | 'support' | 'language' | 'store' | 'signout';
}) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  if (name === 'user') {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.5 19.2c1.4-2.8 3.6-4.2 6.5-4.2s5.1 1.4 6.5 4.2" />
      </svg>
    );
  }

  if (name === 'settings') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6.1 6.1l1.6 1.6M16.3 16.3l1.6 1.6M17.9 6.1l-1.6 1.6M7.7 16.3l-1.6 1.6" />
      </svg>
    );
  }

  if (name === 'support') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 11v5" />
        <circle cx="12" cy="8" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === 'language') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h16M12 4c2.2 2.4 3.3 5.1 3.3 8S14.2 17.6 12 20c-2.2-2.4-3.3-5.1-3.3-8S9.8 6.4 12 4z" />
      </svg>
    );
  }

  if (name === 'store') {
    return (
      <svg {...common}>
        <path d="M4 10h16v9H4z" />
        <path d="M3 10 5 5h14l2 5M9 19v-5h6v5" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M10 7V5H5v14h5v-2" />
      <path d="M10 12h9M16 9l3 3-3 3" />
    </svg>
  );
}
