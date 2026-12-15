import type { ReactNode } from 'react';

type Column = {
  key: string;
  header: string;
  align?: 'left' | 'center' | 'right';
};

type DataTableProps = {
  columns: Column[];
  children: ReactNode;
};

const alignmentClasses = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

export function DataTable({ columns, children }: DataTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[980px] border-collapse">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`border-b border-white/10 px-4 py-3 text-xs font-medium uppercase tracking-wide text-white/50 ${
                  alignmentClasses[col.align ?? 'left']
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&>tr>td]:border-b [&>tr>td]:border-white/10 [&>tr:hover]:bg-white/[0.04] [&>tr>td]:text-white/90">
          {children}
        </tbody>
      </table>
    </div>
  );
}
