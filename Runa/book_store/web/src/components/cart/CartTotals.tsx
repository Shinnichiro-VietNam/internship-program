import { Link } from 'react-router-dom';
import { formatPrice } from '../../helper/format';
import { useAuthStore } from '../../stores/authStore';
import { useCartStore, subtotal } from '../../stores/cartStore';
import { paths } from '../../constants/paths';

export function CartTotals() {
  const lines = useCartStore((s) => s.lines);
  const token = useAuthStore((s) => s.token);
  const total = subtotal(lines);

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white px-7.5 pb-10 pt-7.5">
      <h2 className="m-0 mb-3.75 text-xl font-semibold text-[28px]">
        Cart totals
      </h2>

      <div className="mb-3 flex items-center justify-between border-b border-neutral-200 pb-3">
        <span className="text-[18px] py-4.5">Subtotal</span>
        <span className="text-[18px] py-4.5">{formatPrice(total)}</span>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <span className="text-[18px] py-4.5">Total</span>
        <span className="text-[18px] py-4.5">{formatPrice(total)}</span>
      </div>

      {token ? (
        <Link
          to={paths.checkout}
          className="inline-flex h-10.5 w-full items-center justify-center rounded-full bg-accent text-[14px] font-semibold text-white no-underline"
        >
          Proceed to checkout
        </Link>
      ) : (
        <Link
          to={paths.login}
          className="block text-center text-accent no-underline"
        >
          Log in to checkout
        </Link>
      )}
    </div>
  );
}
