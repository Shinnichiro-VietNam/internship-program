import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Order } from '../../models/Order';
import type { ApiSuccess } from '../../types/api';
import type { InvoiceRow, OrderListData, OrderStatus } from '../../types/order';
import { DataTable } from '../../components/admin/DataTable';
import { PageHeader } from '../../components/admin/PageHeader';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState';
import { Pagination } from '../../components/ui/Pagination';
import { formatPrice } from '../../helper/format';
import { parseApiError } from '../../helper/errors';
import { STATUS, type Status } from '../../constants/status';

const PER_PAGE = 15;

const columns = [
  { key: 'id', header: 'ID' },
  { key: 'date', header: 'Date' },
  { key: 'customer', header: 'Customer' },
  { key: 'status', header: 'Status' },
  { key: 'total', header: 'Total', align: 'right' as const },
];

const pillClass: Record<OrderStatus, string> = {
  pending: 'bg-[#f5b942]/20 text-[#f5b942]',
  paid: 'bg-[#3dd68c]/20 text-[#3dd68c]',
  cancelled: 'bg-[#ff6b6b]/20 text-[#ff6b6b]',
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
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const [status, setStatus] = useState<Status>(STATUS.LOADING);
  const [orders, setOrders] = useState<InvoiceRow[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const load = async () => {
      setStatus(STATUS.LOADING);
      try {
        const response = await Order.index<ApiSuccess<OrderListData>>({
          page,
          per_page: PER_PAGE,
        });
        const items = response.data.items;
        setOrders(items);
        setLastPage(response.data.last_page);
        setTotal(response.data.total);
        setStatus(items.length === 0 ? STATUS.EMPTY : STATUS.READY);
      } catch (error) {
        setErrorMessage(parseApiError(error).message);
        setStatus(STATUS.ERROR);
      }
    };

    load();
  }, [page, retryCount]);

  function changePage(nextPage: number) {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
  }

  const from = total === 0 ? 0 : (page - 1) * PER_PAGE + 1;
  const to = Math.min(page * PER_PAGE, total);

  return (
    <div>
      <PageHeader title="Invoices" description="Orders placed in the store" />
      <section className="mt-6 rounded-2xl border border-white/10 bg-[#1c2434] p-5 md:p-6">
        <DataTable columns={columns}>
          {status === STATUS.LOADING &&
            Array.from({ length: 5 }).map((_, index) => (
              <tr key={index}>
                <td colSpan={5} className="px-4 py-3">
                  <div className="h-4 animate-pulse rounded bg-white/10" />
                </td>
              </tr>
            ))}

          {status === STATUS.EMPTY && (
            <tr>
              <td colSpan={5} className="px-4 py-6">
                <EmptyState className="text-white/80" message="No orders yet" />
              </td>
            </tr>
          )}

          {status === STATUS.ERROR && (
            <tr>
              <td colSpan={5} className="px-4 py-6">
                <ErrorState
                  message={errorMessage}
                  onRetry={() => setRetryCount((count) => count + 1)}
                />
              </td>
            </tr>
          )}

          {status === STATUS.READY &&
            orders.map((order) => (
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
            ))}
        </DataTable>

        {total > 0 && (status === STATUS.READY || status === STATUS.EMPTY) && (
          <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="m-0 text-sm text-white/50">
              Showing {from} to {to} of {total}
            </p>
            <Pagination
              variant="pages"
              currentPage={page}
              lastPage={lastPage}
              onChange={changePage}
            />
          </div>
        )}
      </section>
    </div>
  );
}
