import { useEffect, useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/forms/Input';
import { Select } from '../components/forms/Select';
import { DateInput } from '../components/forms/DateInput';
import api from '../plugins/axios';
import { parseApiError } from '../helper/errors';
import { BookGrid } from '../components/books/BookGrid';
import { Pagination } from '../components/ui/Pagination';
import { QuantityInput } from '../components/forms/QuantityInput';
import { BookDetailSkeleton } from '../components/books/BookDetailSkeleton';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { StockBadge } from '../components/ui/StockBadge';
import type { Book } from '../types/book';
import { PageHeader } from '../components/admin/PageHeader';
import { StatCard } from '../components/admin/StatCard';
import { DataTable } from '../components/admin/DataTable';
import { BookForm } from './admin/BookForm';

const previewBooks: Book[] = [
  {
    id: 1,
    title: 'Preview Book One',
    author: 'Author A',
    price: 150000,
    stock_qty: 5,
    published_year: 2020,
  },
  {
    id: 2,
    title: 'Preview Book Two',
    author: 'Author B',
    price: 200000,
    stock_qty: 0,
    published_year: 2021,
  },
];

export function UiPreviewPage() {
  const [text, setText] = useState<string>('');
  const [selectValue, setSelectValue] = useState<string>('a');
  const [date, setDate] = useState<string>('');
  const [health, setHealth] = useState<string>('Loading...');
  const [page, setPage] = useState(1);
  const perPage = 4;
  const lastPage = Math.ceil(previewBooks.length / perPage);
  const visibleBooks = previewBooks.slice((page - 1) * perPage, page * perPage);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    api
      .get('/health')
      .then((res) => {
        setHealth(res.data.status ?? 'OK');
      })
      .catch((err) => {
        setHealth(parseApiError(err).message);
      });
  }, []);

  return (
    <>
      <div className="max-w-md space-y-6 p-8">
        <h1 className="text-2xl font-bold">UI Check</h1>

        <div className="flex gap-2">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>

        <Input
          label="Name"
          name="name"
          value={text}
          onChange={(e) => setText(e.target.value)}
          error="This field is required."
        />

        <Select
          label="Choice"
          value={selectValue}
          onChange={(e) => setSelectValue(e.target.value)}
          options={[
            { value: 'a', label: 'Option A' },
            { value: 'b', label: 'Option B' },
          ]}
        />

        <DateInput
          label="Date"
          name="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <p>Health: {health}</p>
      </div>

      <section className="mx-auto max-w-6xl space-y-10 p-8">
        <h2 className="text-2xl font-bold">Grid states</h2>

        <div>
          <h3 className="mb-4 font-semibold">Loading</h3>
          <BookGrid
            books={previewBooks}
            status="loading"
            errorMessage=""
            onRetry={() => {}}
          />
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Empty</h3>
          <BookGrid
            books={[]}
            status="empty"
            errorMessage=""
            onRetry={() => {}}
          />
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Error</h3>
          <BookGrid
            books={[]}
            status="error"
            errorMessage="Could not load books."
            onRetry={() => {}}
          />
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Ready</h3>
          <BookGrid
            books={visibleBooks}
            status="ready"
            errorMessage=""
            onRetry={() => {}}
          />
          <Pagination
            currentPage={page}
            lastPage={lastPage}
            onChange={setPage}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-4 p-8">
        <h2 className="text-2xl font-bold">Quantity control</h2>
        <QuantityInput value={qty} min={1} max={3} onChange={setQty} />
      </section>

      <section className="mx-auto max-w-6xl space-y-4 p-8">
        <h2 className="text-2xl font-bold">Book detail</h2>
        <BookDetailSkeleton />
      </section>

      <section className="mx-auto max-w-6xl space-y-6 p-8">
        <h2 className="text-2xl font-bold">Book detail pieces</h2>
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: 'Books', to: '/' },
            { label: 'Sample title' },
          ]}
        />
        <div className="flex gap-3">
          <StockBadge stockQty={5} />
          <StockBadge stockQty={0} />
        </div>
        <BookDetailSkeleton />
      </section>

      <section className="mx-auto max-w-6xl space-y-6 p-8">
        <h2 className="text-2xl font-bold">Admin</h2>

        <PageHeader
          title="Books"
          description="All books in the store"
          action={<Button variant="secondary">Add book</Button>}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Books" value="42" />
          <StatCard label="Out of stock" value="3" />
          <StatCard label="Orders" value="—" hint="Week 9" />
        </div>

        <DataTable
          columns={[
            { key: 'id', header: 'ID' },
            { key: 'title', header: 'Title' },
            { key: 'price', header: 'Price', align: 'right' },
          ]}
        >
          <tr>
            <td className="px-4 py-3">1</td>
            <td className="px-4 py-3">Preview Book One</td>
            <td className="px-4 py-3 text-right">150000</td>
          </tr>
          <tr>
            <td className="px-4 py-3">2</td>
            <td className="px-4 py-3">Preview Book Two</td>
            <td className="px-4 py-3 text-right">200000</td>
          </tr>
        </DataTable>

        <BookForm
          initialValues={{
            title: '',
            author: '',
            price: '',
            stock_qty: '',
            published_year: '',
          }}
          submitLabel="Create book"
          onSubmit={(values) => {
            console.log(values);
          }}
        />
      </section>
    </>
  );
}
