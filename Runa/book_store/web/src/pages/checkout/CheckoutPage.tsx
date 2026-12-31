import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookCover } from '../../components/books/BookCover';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatPrice } from '../../helper/format';
import { paths } from '../../constants/paths';
import { getBookCover } from '../../helper/bookCover';
import { subtotal, useCartStore } from '../../stores/cartStore';
import { Order } from '../../models/Order';
import type { ApiSuccess } from '../../types/api';
import type { InvoiceDetail } from '../../types/order';
import { parseApiError } from '../../helper/errors';

export function CheckoutPage() {
  const lines = useCartStore((s) => s.lines);
  const total = subtotal(lines);
  const navigate = useNavigate();
  const clear = useCartStore((s) => s.clear);
  const notice = useCartStore((s) => s.notice);
  const sync = useCartStore((s) => s.sync);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    void sync();
  }, [sync]);

  if (lines.length === 0) {
    return (
      <div className="page-container py-16">
        {notice && (
          <div className="mb-6 flex justify-center">
            <p
              className="w-fit max-w-full rounded-lg bg-[#fff4e5] px-4 py-3 text-center text-sm leading-6 text-ink"
              role="status"
            >
              {notice}
            </p>
          </div>
        )}
        <EmptyState
          message="Your cart is empty"
          action={
            <Link to={paths.home} className="text-accent no-underline">
              Back to the store
            </Link>
          }
        />
      </div>
    );
  }

  async function handlePlaceOrder() {
    const items = lines.map((line) => ({
      book_id: line.bookId,
      quantity: line.quantity,
    }));

    setSubmitting(true);
    setErrorMessage('');

    try {
      const response = await Order.create<ApiSuccess<InvoiceDetail>>({ items });
      clear();
      navigate(paths.order(response.data.id));
    } catch (error) {
      const parsed = parseApiError(error);
      setErrorMessage(parsed.fields?.items?.[0] ?? parsed.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page-container grid gap-8 py-16 lg:grid-cols-[1fr_20rem]">
      {notice && (
        <div className="mb-6 flex justify-center lg:col-span-2">
          <p
            className="w-fit max-w-full rounded-lg bg-[#fff4e5] px-4 py-3 text-center text-sm leading-6 text-ink"
            role="status"
          >
            {notice}
          </p>
        </div>
      )}
      <ul className="m-0 list-none p-0">
        {lines.map((line) => (
          <li
            key={line.bookId}
            className="flex items-center gap-4 border-b border-neutral-200 py-4"
          >
            <div className="w-16 shrink-0">
              <BookCover src={line.coverUrl ?? getBookCover(line.bookId)} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="m-0 font-semibold text-ink">{line.title}</p>
              <p className="m-0 mt-1 text-sm text-neutral-500">
                Qty {line.quantity}
              </p>
            </div>
            <p className="m-0 font-semibold">
              {formatPrice(line.price * line.quantity)}
            </p>
          </li>
        ))}
      </ul>
      <section className="h-fit rounded-2xl border border-neutral-200 bg-white p-6">
        <h2 className="m-0 text-xl font-semibold text-ink">Order total</h2>
        <p className="mt-4 text-lg font-semibold">{formatPrice(total)}</p>
        {errorMessage && (
          <p className="mt-4 mb-0 text-sm text-red-600">{errorMessage}</p>
        )}
        <Button
          type="button"
          variant="primary"
          fullWidth
          className="mt-6"
          disabled={submitting}
          onClick={handlePlaceOrder}
        >
          Place order
        </Button>
      </section>
    </div>
  );
}
