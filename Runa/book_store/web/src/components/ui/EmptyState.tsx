import type { ReactNode } from 'react';

type EmptyStateProps = {
  message: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ message, action, className }: EmptyStateProps) {
  return (
    <div
      className={`rounded-2xl px-6 py-10 text-center ${className ?? 'bg-neutral-100'}`}
    >
      <p>{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
