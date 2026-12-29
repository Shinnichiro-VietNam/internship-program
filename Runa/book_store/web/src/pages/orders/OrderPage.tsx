import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Order } from '../../models/Order';
import type { ApiSuccess } from '../../types/api';
import type { InvoiceDetail, OrderStatus } from '../../types/order';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatPrice } from '../../helper/format';
import { paths } from '../../constants/paths';
import { STATUS, type Status } from '../../constants/status';
import axios from 'axios';

const pillClass: Record<OrderStatus, string> = {
  pending: 'bg-amber-100 text-amber-800',
  paid: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-700',
};

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(iso));
}

export function OrderPage() {
  const { id } = useParams();
  const [status, setStatus] = useState<Status>(STATUS.LOADING);
  const [order, setOrder] = useState<InvoiceDetail | null>(null);

  const orderId = Number(id);

  useEffect(() => {
    if (!orderId) return;

    const load = async () => {
      setStatus(STATUS.LOADING);
      try {
        const response = await Order.show<ApiSuccess<InvoiceDetail>>(orderId);
        setOrder(response.data);
        setStatus(STATUS.READY);
      } catch (error) {
        const code = axios.isAxiosError(error) ? error.response?.status : 0;
        setStatus(
          code === 403 || code === 404 ? STATUS.NOTFOUND : STATUS.ERROR,
        );
      }
    };

    load();
  }, [orderId]);

  if (!orderId || status === STATUS.NOTFOUND || status === STATUS.ERROR) {
    return (
      <div className="mx-auto max-w-370 px-6 py-16">
        <EmptyState
          message="Order not found"
          action={
            <Link to={paths.home} className="text-accent no-underline">
              Back to the store
            </Link>
          }
        />
      </div>
    );
  }

  if (status === STATUS.LOADING || !order) {
    return <p className="mx-auto max-w-370 px-6 py-16">Loading...</p>;
  }

  return (
    <div>
      <div className="w-full bg-mist">
        <section className="page-container flex w-full flex-col items-start justify-center py-8 text-left lg:h-50 lg:flex-row lg:items-center lg:justify-between lg:py-0">
          <h1 className="mb-2.5 text-[40px] font-semibold text-ink lg:mb-0 lg:text-[64px]">
            Order #{order.id}
          </h1>
          <Breadcrumb
            items={[
              { label: 'Home', to: paths.home },
              { label: 'Orders', to: paths.orders },
              { label: `Order #${order.id}` },
            ]}
          />
        </section>
      </div>

      <div className="page-container mt-15 mb-10">
        <p className="mt-0 mb-2 text-neutral-500">{order.user.name}</p>
        <p className="mt-0 mb-2 text-neutral-500">
          {formatDate(order.created_at)}
        </p>
        <p className="mt-0 mb-4">
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${pillClass[order.status]}`}
          >
            {order.status}
          </span>
        </p>
        <p className="mt-0 text-lg font-semibold">{formatPrice(order.total)}</p>
        <div className="mt-8 overflow-x-auto">
          <table className="shop-table w-full min-w-120 border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 text-left">
                <th className="py-3">Title</th>
                <th className="py-3 text-right whitespace-nowrap">Price</th>
                <th className="py-3 text-right whitespace-nowrap">Quantity</th>
                <th className="py-3 text-right whitespace-nowrap">
                  Line Total
                </th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.book_id} className="border-b border-neutral-200">
                  <td className="py-3">{item.title}</td>
                  <td className="py-3 text-right whitespace-nowrap">
                    {formatPrice(item.unit_price)}
                  </td>
                  <td className="py-3 text-right">{item.quantity}</td>
                  <td className="py-3 text-right whitespace-nowrap">
                    {formatPrice(item.line_total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link
          to={paths.orders}
          className="mt-8 inline-block text-accent no-underline hover:underline"
        >
          Back to orders
        </Link>
      </div>
    </div>
  );
}
