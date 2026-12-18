import { Link, useParams } from 'react-router-dom';
import { DataTable } from '../../components/admin/DataTable';
import { PageHeader } from '../../components/admin/PageHeader';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatPrice } from '../../helper/format';

type OrderStatus = 'pending' | 'paid' | 'cancelled';

type InvoiceLine = {
  title: string;
  unit_price: number;
  quantity: number;
};

type InvoiceDetail = {
  id: number;
  created_at: string;
  status: OrderStatus;
  total: number;
  user: { id: number; name: string; email: string };
  items: InvoiceLine[];
};

const SAMPLE_INVOICE: InvoiceDetail = {
  id: 1,
  created_at: '2026-12-01T10:10:10',
  status: 'paid',
  total: 3000,
  user: { id: 1, name: 'Hana Oka', email: 'hana@example.com' },
  items: [
    { title: 'The Great Gatsby', unit_price: 1000, quantity: 1 },
    { title: '1984', unit_price: 1000, quantity: 1 },
    { title: 'To kill a Mockingbird', unit_price: 1000, quantity: 1 },
  ],
};

const columns = [
  { key: 'title', header: 'Title' },
  { key: 'price', header: 'Price', align: 'right' as const },
  { key: 'quantity', header: 'Quantity', align: 'right' as const },
  { key: 'line_total', header: 'Line Total', align: 'right' as const },
];

const pillClass: Record<OrderStatus, string> = {
  pending: 'bg-neutral-200 text-neutral-600',
  paid: 'bg-[rgba(130,209,117,0.2)] text-[#2f7d46]',
  cancelled: 'bg-[rgba(255,77,79,0.15)] text-[#c4383b]',
};

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(iso));
}

export function AdminOrderPage() {
  const { id } = useParams();
  const order = Number(id) === SAMPLE_INVOICE.id ? SAMPLE_INVOICE : null;

  if (!order) {
    return (
      <EmptyState
        className="bg-[#1c2434]"
        message="Invoice not found"
        action={
          <Link to="/admin/orders" className="text-accent no-underline">
            Back to invoices
          </Link>
        }
      />
    );
  }

  return (
    <div>
      <PageHeader
        title={`Invoice #${order.id}`}
        description={`${formatDate(order.created_at)} . ${order.user.name}`}
      />

      <section className="mt-6 rounded-2xl bg-[#1c2434] p-5">
        <p className="m-0">{order.user.email}</p>
        <p className="mt-3 mb-0">
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-xs capitalize ${pillClass[order.status]}`}
          >
            {order.status}
          </span>
        </p>
        <p className="mt-3 mb-0 text-lg font-semibold">
          {formatPrice(order.total)}
        </p>
      </section>

      <section className="mt-6 rounded-2xl border border-white/10 bg-[#1c2434] p-5 md:p-6">
        <DataTable columns={columns}>
          {order.items.map((item) => (
            <tr key={item.title}>
              <td className="px-4 py-3">{item.title}</td>
              <td className="px-4 py-3 text-right whitespace-nowrap">
                {formatPrice(item.unit_price)}
              </td>
              <td className="px-4 py-3 text-right">{item.quantity}</td>
              <td className="px-4 py-3 text-right whitespace-nowrap">
                {formatPrice(item.unit_price * item.quantity)}
              </td>
            </tr>
          ))}
        </DataTable>
      </section>
    </div>
  );
}
