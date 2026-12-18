import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { paths } from '../../constants/paths';

type SidebarLinkProps = {
  to: string;
  icon: ReactNode;
  label: string;
  onNavigate?: () => void;
};

export function SidebarLink({ to, icon, label, onNavigate }: SidebarLinkProps) {
  return (
    <NavLink
      to={to}
      end={to === paths.admin}
      onClick={onNavigate}
      className={({ isActive }) =>
        [
          'flex items-center gap-2 rounded-lg px-3 py-2 text-sm no-underline transition-colors',
          isActive
            ? 'bg-[#465fff] text-white'
            : 'text-white/70 hover:bg-white/5 hover:text-white',
        ].join(' ')
      }
    >
      <span className="inline-flex shrink-0">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}
