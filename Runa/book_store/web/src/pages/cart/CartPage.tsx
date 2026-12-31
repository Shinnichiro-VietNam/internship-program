import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { Button } from '../../components/ui/Button';
import { CartLine } from '../../components/cart/CartLine';
import { CartTotals } from '../../components/cart/CartTotals';
import { useCartStore } from '../../stores/cartStore';
import { EmptyCartIcon } from '../../components/icons/EmptyCartIcon';
import { paths } from '../../constants/paths';

export function CartPage() {
  const lines = useCartStore((s) => s.lines);
  const notice = useCartStore((s) => s.notice);
  const sync = useCartStore((s) => s.sync);

  useEffect(() => {
    void sync();
  }, [sync]);

  return (
    <div>
      <div className="w-full bg-mist">
        <section className="page-container flex w-full flex-col items-start justify-center py-8 text-left lg:h-50 lg:flex-row lg:items-center lg:justify-between lg:py-0">
          <h1 className="mb-2.5 text-[40px] font-semibold text-ink lg:mb-0 lg:text-[64px]">
            Cart
          </h1>
          <Breadcrumb
            items={[{ label: 'Home', to: paths.home }, { label: 'Cart' }]}
          />
        </section>
      </div>

      <div className="page-container mt-15 mb-10">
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
        {lines.length === 0 ? (
          <div className="py-16 text-center">
            <div className="mb-7.5 pb-4.5 pt-5.75 px-7.5">
              <EmptyCartIcon />
              <p className="text-ink text-[18px]">
                Your cart is currently empty.
              </p>
            </div>
            <Link to={paths.home} className="inline-block no-underline">
              <Button variant="primary" size="lg">
                Return to shop
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
            <div>
              <div className="overflow-x-auto">
                <table className="shop-table w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-neutral-200 text-xs tracking-wide text-neutral-500 uppercase">
                      <th className="px-2 py-3 font-normal" />
                      <th className="px-2 py-3 font-normal text-center">
                        Product
                      </th>
                      <th className="px-2 py-3 font-normal text-center">
                        Price
                      </th>
                      <th className="px-2 py-3 font-normal text-center">
                        Quantity
                      </th>
                      <th className="px-2 py-3 font-normal text-center">
                        Subtotal
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {lines.map((line) => (
                      <CartLine key={line.bookId} line={line} />
                    ))}
                  </tbody>
                </table>
              </div>
              <Link
                to={paths.home}
                className="mt-6 inline-block text-accent no-underline hover:underline"
              >
                Continue shopping
              </Link>
            </div>
            <CartTotals />
          </div>
        )}
      </div>
    </div>
  );
}
