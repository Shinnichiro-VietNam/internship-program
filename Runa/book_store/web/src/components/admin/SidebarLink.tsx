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
          'flex items-center gap-2 border-l-2 px-3 py-2 text-sm no-underline transition-colors',
          isActive
            ? 'border-accent bg-white/10 text-white'
            : 'border-transparent text-neutral-300 hover:bg-white/5',
        ].join(' ')
      }
    >
      <span className="inline-flex shrink-0">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}
