import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Order } from '../../models/Order';
import type { ApiSuccess } from '../../types/api';
import type { InvoiceDetail } from '../../types/order';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatPrice } from '../../helper/format';
import { paths } from '../../constants/paths';
import { STATUS, type Status } from '../../constants/status';
import axios from 'axios';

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
    <div className="mx-auto max-w-370 px-6 py-16">
      <h1 className="m-0 text-2xl font-semibold text-ink">Order #{order.id}</h1>
      <p className="mt-2 text-neutral-500">{order.user.name}</p>
      <p className="mt-4 text-lg font-semibold">{formatPrice(order.total)}</p>
      <table className="mt-8 w-full border-collapse">
        <thead>
          <tr className="border-b border-neutral-200 text-left">
            <th className="py-3">Title</th>
            <th className="py-3 text-right">Price</th>
            <th className="py-3 text-right">Quantity</th>
            <th className="py-3 text-right">Line Total</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => (
            <tr key={item.book_id} className="border-b border-neutral-200">
              <td className="py-3">{item.title}</td>
              <td className="py-3 text-right">
                {formatPrice(item.unit_price)}
              </td>
              <td className="py-3 text-right">{item.quantity}</td>
              <td className="py-3 text-right">
                {formatPrice(item.line_total)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
