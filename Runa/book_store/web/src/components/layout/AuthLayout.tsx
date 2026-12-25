import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '../../constants/paths';

type AuthLayoutProps = {
  title: string;
  children: ReactNode;
};

export function AuthLayout({ title, children }: AuthLayoutProps) {
  return (
    <div className="bg-background font-['Sora',Helvetica,sans-serif] text-[14px] leading-[1.714] font-light text-text">
      <div className="w-full bg-mist">
        <section className="page-container flex w-full flex-col items-start justify-center py-5 text-left md:py-7.5 lg:h-50 lg:flex-row lg:items-center lg:justify-between lg:py-0">
          <h1 className="mb-2.5 text-[40px] leading-[1.125] font-semibold text-ink md:text-[46px] lg:mb-0 lg:text-[64px]">
            {title}
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="text-[12px] leading-3.75 font-normal tracking-wide uppercase"
          >
            <Link
              to={paths.home}
              className="text-lighter transition-colors hover:text-text"
            >
              Home
            </Link>
            <span className="mx-2 text-lighter" aria-hidden="true">
              →
            </span>
            <span className="text-accent">{title}</span>
          </nav>
        </section>
      </div>

      <div className="page-container py-16">
        <div className="mx-auto w-110 max-w-full">{children}</div>
      </div>
    </div>
  );
}
