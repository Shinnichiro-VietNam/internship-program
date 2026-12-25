import { Link } from 'react-router-dom';
import { QuantityInput } from '../forms/QuantityInput';
import { StockBadge } from '../ui/StockBadge';
import { formatPrice } from '../../helper/format';
import { getBookCover } from '../../helper/bookCover';
import { BookCover } from '../books/BookCover';
import { paths } from '../../constants/paths';
import {
  useCartStore,
  type CartLine as CartLineType,
} from '../../stores/cartStore';

type Props = {
  line: CartLineType;
};

export function CartLine({ line }: Props) {
  const remove = useCartStore((s) => s.remove);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const src = line.coverUrl ?? getBookCover(line.bookId);

  return (
    <tr className="border-b border-neutral-200">
      <td className="px-2 py-4 align-middle">
        <div className="flex h-full min-h-20 items-center justify-center">
          <button
            type="button"
            className="text-lighter hover:text-ink"
            aria-label={`Remove ${line.title}`}
            onClick={() => remove(line.bookId)}
          >
            ×
          </button>
        </div>
      </td>
      <td className="px-2 py-4 align-middle">
        <div className="flex items-center gap-3">
          <div className="h-31.5 w-22.5 shrink-0 pr-6">
            <BookCover src={src} className="rounded-none" />
          </div>
          <div className="min-w-0">
            <Link
              to={paths.book(line.bookId)}
              className="font-semibold text-ink no-underline hover:text-accent"
            >
              {line.title}
            </Link>
            <p className="m-0 mt-1 text-sm text-neutral-500">{line.author}</p>
            <div className="mt-2">
              <StockBadge stockQty={line.stockQty} />
            </div>
          </div>
        </div>
      </td>
      <td className="px-2 py-4 align-middle text-center">
        {' '}
        <div className="inline-flex h-full min-h-20 items-center justify-center">
          {formatPrice(line.price)}
        </div>
      </td>
      <td className="px-2 py-4 align-middle">
        <div className="inline-flex h-full min-h-20 items-center justify-center">
          <QuantityInput
            value={line.quantity}
            min={1}
            max={line.stockQty}
            onChange={(value) => setQuantity(line.bookId, value)}
          />
        </div>
      </td>
      <td className="px-2 py-4 align-middle font-semibold text-center">
        <div className="inline-flex h-full min-h-20 items-center justify-center">
          {formatPrice(line.price * line.quantity)}
        </div>
      </td>
    </tr>
  );
}
