import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState';
import { Pagination } from '../../components/ui/Pagination';
import { Order } from '../../models/Order';
import type { ApiSuccess } from '../../types/api';
import type {
  InvoiceDetail,
  OrderListData,
  OrderStatus,
} from '../../types/order';
import { formatPrice } from '../../helper/format';
import { parseApiError } from '../../helper/errors';
import { STATUS, type Status } from '../../constants/status';
import { paths } from '../../constants/paths';

const PER_PAGE = 10;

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

function itemSummary(order: InvoiceDetail): string {
  return order.items
    .map((item) => `${item.title} × ${item.quantity}`)
    .join(', ');
}

export function OrdersPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const [status, setStatus] = useState<Status>(STATUS.LOADING);
  const [orders, setOrders] = useState<InvoiceDetail[]>([]);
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
    window.scrollTo({ top: 0 });
  }

  const from = total === 0 ? 0 : (page - 1) * PER_PAGE + 1;
  const to = Math.min(page * PER_PAGE, total);

  return (
    <div>
      <div className="w-full bg-mist">
        <section className="page-container flex w-full flex-col items-start justify-center py-8 text-left lg:h-50 lg:flex-row lg:items-center lg:justify-between lg:py-0">
          <h1 className="mb-2.5 text-[40px] font-semibold text-ink lg:mb-0 lg:text-[64px]">
            Orders
          </h1>
          <Breadcrumb
            items={[{ label: 'Home', to: paths.home }, { label: 'Orders' }]}
          />
        </section>
      </div>

      <div className="page-container mt-15 mb-10">
        {status === STATUS.LOADING && (
          <p className="py-16 text-center text-neutral-500">Loading...</p>
        )}

        {status === STATUS.EMPTY && (
          <div className="py-8">
            <EmptyState
              message="You have no orders yet"
              action={
                <Link to={paths.home} className="inline-block no-underline">
                  <Button variant="primary" size="lg">
                    Return to shop
                  </Button>
                </Link>
              }
            />
          </div>
        )}

        {status === STATUS.ERROR && (
          <ErrorState
            message={errorMessage}
            onRetry={() => setRetryCount((count) => count + 1)}
          />
        )}

        {status === STATUS.READY && (
          <>
            <div className="overflow-x-auto">
              <table className="shop-table w-full min-w-160 border-collapse text-left">
                <thead>
                  <tr className="border-b border-neutral-200 text-xs tracking-wide text-neutral-500 uppercase">
                    <th className="px-2 py-3 font-normal whitespace-nowrap">
                      Order
                    </th>
                    <th className="px-2 py-3 font-normal whitespace-nowrap">
                      Date
                    </th>
                    <th className="px-2 py-3 font-normal">Items</th>
                    <th className="px-2 py-3 font-normal whitespace-nowrap">
                      Status
                    </th>
                    <th className="px-2 py-3 text-right font-normal whitespace-nowrap">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr
                      key={order.id}
                      className="cursor-pointer border-b border-neutral-200 hover:bg-neutral-50"
                      onClick={() => navigate(paths.order(order.id))}
                    >
                      <td className="px-2 py-4 font-semibold whitespace-nowrap text-ink">
                        #{order.id}
                      </td>
                      <td className="px-2 py-4 whitespace-nowrap text-neutral-600">
                        {formatDate(order.created_at)}
                      </td>
                      <td className="min-w-48 px-2 py-4 text-ink">
                        {itemSummary(order)}
                      </td>
                      <td className="px-2 py-4 whitespace-nowrap">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${pillClass[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-2 py-4 text-right font-semibold whitespace-nowrap">
                        {formatPrice(order.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {total > 0 && (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="m-0 text-sm text-neutral-500">
                  Showing {from} to {to} of {total}
                </p>
                <Pagination
                  currentPage={page}
                  lastPage={lastPage}
                  onChange={changePage}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
