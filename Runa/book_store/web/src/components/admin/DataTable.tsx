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
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 font-normal uppercase tracking-wide text-neutral-500 ${
                  alignmentClasses[col.align ?? 'left']
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&>tr:nth-child(even)]:bg-neutral-50 [&>tr:hover]:bg-neutral-100">
          {children}
        </tbody>
      </table>
    </div>
  );
}
