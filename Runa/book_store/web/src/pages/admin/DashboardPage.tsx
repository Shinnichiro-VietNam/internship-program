import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Book } from '../../models/Book';
import type { ApiSuccess } from '../../types/api';
import type { BookListData } from '../../types/book';
import { PageHeader } from '../../components/admin/PageHeader';
import { StatCard } from '../../components/admin/StatCard';
import { paths } from '../../constants/paths';
import { Order } from '../../models/Order';
import type { OrderListData } from '../../types/order';

export function DashboardPage() {
  const [bookTotal, setBookTotal] = useState<string>('—');
  const [outOfStock, setOutOfStock] = useState<string>('—');
  const [orderTotal, setOrderTotal] = useState<string>('—');

  useEffect(() => {
    const load = async () => {
      try {
        const totalRes = await Book.index<ApiSuccess<BookListData>>({
          per_page: 1,
        });
        setBookTotal(String(totalRes.data.total));

        const stockRes = await Book.index<ApiSuccess<BookListData>>({
          per_page: 50,
        });
        const count = stockRes.data.items.filter(
          (book) => book.stock_qty === 0,
        ).length;
        setOutOfStock(String(count));

        const orderRes = await Order.index<ApiSuccess<OrderListData>>({
          per_page: 1,
        });
        setOrderTotal(String(orderRes.data.total));
      } catch {
        // leave "—" on error
      }
    };

    load();
  }, []);

  return (
    <div>
      <PageHeader title="Dashboard" description="Overview of your store" />

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Books" value={bookTotal} />
        <StatCard
          label="Out of stock"
          value={outOfStock}
          hint="Partial count (first 50)"
        />
        <StatCard label="Orders" value={orderTotal} />
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-[#1c2434] p-5">
        <h2 className="m-0 text-base font-semibold text-white">Quick links</h2>
        <ul className="mt-3 list-none space-y-2 p-0">
          <li>
            <Link
              to={paths.adminBookNew}
              className="text-[#9cb9ff] no-underline hover:underline"
            >
              Add a book
            </Link>
          </li>
          <li>
            <Link
              to={paths.adminBooks}
              className="text-[#9cb9ff] no-underline hover:underline"
            >
              Manage books
            </Link>
          </li>
          <li>
            <Link
              to={paths.home}
              className="text-[#9cb9ff] no-underline hover:underline"
            >
              View store
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
