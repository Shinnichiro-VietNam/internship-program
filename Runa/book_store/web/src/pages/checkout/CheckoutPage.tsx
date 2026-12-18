import { Link } from 'react-router-dom';
import { BookCover } from '../../components/books/BookCover';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatPrice } from '../../helper/format';
import { paths } from '../../constants/paths';
import { getBookCover } from '../../helper/bookCover';
import { subtotal, useCartStore } from '../../stores/cartStore';

export function CheckoutPage() {
  const lines = useCartStore((s) => s.lines);
  const total = subtotal(lines);

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-370 px-6 py-16">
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

  function handlePlaceOrder() {
    const items = lines.map((line) => ({
      book_id: line.bookId,
      quantity: line.quantity,
    }));
    console.log(items);
  }

  return (
    <div className="mx-auto grid max-w-370 gap-8 px-6 py-16 lg:grid-cols-[1fr_20rem]">
      <ul className="m-0 list-none p-0">
        {lines.map((line) => (
          <li
            key={line.bookId}
            className="flex items-center gap-4 border-b border-neutral-200 py-4"
          >
            <div className="w-16 shrink-0">
              <BookCover src={getBookCover(line.bookId)} />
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
        <Button
          type="button"
          variant="primary"
          fullWidth
          className="mt-6"
          onClick={handlePlaceOrder}
        >
          Place order
        </Button>
      </section>
    </div>
  );
}
