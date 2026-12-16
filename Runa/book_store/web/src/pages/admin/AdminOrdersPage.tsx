import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DataTable } from '../../components/admin/DataTable';
import { PageHeader } from '../../components/admin/PageHeader';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState';
import { formatPrice } from '../../helper/format';

type OrderStatus = 'pending' | 'paid' | 'cancelled';

type InvoiceRow = {
  id: number;
  created_at: string;
  status: OrderStatus;
  total: number;
  user: { id: number; name: string; email: string };
};

const SAMPLE_ORDERS: InvoiceRow[] = [
  {
    id: 1,
    created_at: '2026-12-01T09:30:00',
    status: 'paid',
    total: 3200,
    user: { id: 2, name: 'Hana Oka', email: 'hanako@example.com' },
  },
  {
    id: 2,
    created_at: '2026-12-08T14:15:00',
    status: 'pending',
    total: 1500,
    user: { id: 3, name: 'Ken Sato', email: 'ken@example.com' },
  },
  {
    id: 3,
    created_at: '2026-12-12T18:45:00',
    status: 'cancelled',
    total: 980,
    user: { id: 4, name: 'Emma Fujiwara', email: 'emma@example.com' },
  },
];
const columns = [
  { key: 'id', header: 'ID' },
  { key: 'date', header: 'Date' },
  { key: 'customer', header: 'Customer' },
  { key: 'status', header: 'Status' },
  { key: 'total', header: 'Total', align: 'right' as const },
];
const pillClass: Record<OrderStatus, string> = {
  pending: 'bg-white/10 text-white/70',
  paid: 'bg-[rgba(130,209,117,0.2)] text-[#82D175]',
  cancelled: 'bg-[rgba(255,77,79,0.2)] text-[#FF4D4F]',
};
function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(iso));
}
export function AdminOrdersPage() {
  const navigate = useNavigate();
  const [orders] = useState(SAMPLE_ORDERS);
  const [status, setStatus] = useState<'loading' | 'empty' | 'error' | 'ready'>(
    'ready',
  );
  const [errorMessage] = useState('Could not load orders.');
  return (
    <div>
      <PageHeader title="Invoices" description="Orders placed in the store" />
      <section className="mt-6 rounded-2xl border border-white/10 bg-[#1c2434] p-5 md:p-6">
        <DataTable columns={columns}>
          {status === 'loading'
            ? Array.from({ length: 5 }).map((_, index) => (
                <tr key={index}>
                  <td colSpan={5} className="px-4 py-3">
                    <div className="h-4 animate-pulse rounded bg-white/10" />
                  </td>
                </tr>
              ))
            : null}
          {status === 'empty' ? (
            <tr>
              <td colSpan={5} className="px-4 py-6">
                <EmptyState message="No orders yet" />
              </td>
            </tr>
          ) : null}
          {status === 'error' ? (
            <tr>
              <td colSpan={5} className="px-4 py-6">
                <ErrorState
                  message={errorMessage}
                  onRetry={() => setStatus('ready')}
                />
              </td>
            </tr>
          ) : null}
          {status === 'ready'
            ? orders.map((order) => (
                <tr
                  key={order.id}
                  className="cursor-pointer"
                  onClick={() => navigate(`/admin/orders/${order.id}`)}
                >
                  <td className="px-4 py-3 text-white/50">{order.id}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {formatDate(order.created_at)}
                  </td>
                  <td className="px-4 py-3">{order.user.name}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs capitalize ${pillClass[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    {formatPrice(order.total)}
                  </td>
                </tr>
              ))
            : null}
        </DataTable>
      </section>
    </div>
  );
}
