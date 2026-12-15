import type { ReactNode } from 'react';

type PageHeaderProps = {
  title: string;
  description?: string;
  action?: ReactNode;
};

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="flex">
      <div>
        <h1 className="m-0 text-2xl font-semibold">{title}</h1>
        {description ? (
          <p className="mt-1 text-sm opacity-70">{description}</p>
        ) : null}
      </div>
      {action ? <div className="ml-auto">{action}</div> : null}
    </div>
  );
}
