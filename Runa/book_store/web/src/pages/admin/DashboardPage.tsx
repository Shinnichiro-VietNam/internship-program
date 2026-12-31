import { useEffect, useState } from 'react';
import { Book } from '../../models/Book';
import type { ApiSuccess } from '../../types/api';
import type { BookListData } from '../../types/book';
import { PageHeader } from '../../components/admin/PageHeader';
import { StatCard } from '../../components/admin/StatCard';
import { Order } from '../../models/Order';
import type { OrderListData } from '../../types/order';

export function DashboardPage() {
  const [bookTotal, setBookTotal] = useState<string>('—');
  const [outOfStock, setOutOfStock] = useState<string>('—');
  const [orderTotal, setOrderTotal] = useState<string>('—');

  useEffect(() => {
    const load = async () => {
      try {
        const totalRes = await Book.adminIndex<ApiSuccess<BookListData>>({
          per_page: 1,
        });
        setBookTotal(String(totalRes.data.total));

        const stockRes = await Book.adminIndex<ApiSuccess<BookListData>>({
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
    </div>
  );
}
