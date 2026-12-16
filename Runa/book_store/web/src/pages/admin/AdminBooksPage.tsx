import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Book } from '../../models/Book';
import type { ApiSuccess } from '../../types/api';
import type { Book as BookType, BookListData } from '../../types/book';
import { PageHeader } from '../../components/admin/PageHeader';
import { DataTable } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/forms/Input';
import { Pagination } from '../../components/ui/Pagination';
import { StockBadge } from '../../components/ui/StockBadge';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState';
import { formatPrice } from '../../helper/format';
import { parseApiError } from '../../helper/errors';

const columns = [
  { key: 'id', header: 'ID' },
  { key: 'title', header: 'Title' },
  { key: 'price', header: 'Price', align: 'right' as const },
  { key: 'stock', header: 'Stock' },
  { key: 'published', header: 'Published' },
  { key: 'actions', header: 'Actions' },
];

const STATUS = {
  LOADING: 'loading',
  EMPTY: 'empty',
  ERROR: 'error',
  READY: 'ready',
} as const;

type Status = (typeof STATUS)[keyof typeof STATUS];

const PER_PAGE = 15;

export function AdminBooksPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const title = searchParams.get('title') ?? '';
  const page = Number(searchParams.get('page')) || 1;
  const [status, setStatus] = useState<Status>(STATUS.LOADING);
  const [books, setBooks] = useState<BookType[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [lastPage, setLastPage] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [retryCount, setRetryCount] = useState<number>(0);

  useEffect(() => {
    const load = async () => {
      setStatus(STATUS.LOADING);
      try {
        const response = await Book.index<ApiSuccess<BookListData>>({
          page,
          per_page: PER_PAGE,
          ...(title ? { title } : {}),
        });
        const items = response.data.items;
        setBooks(items);
        setLastPage(response.data.last_page);
        setTotal(response.data.total);
        setStatus(items.length === 0 ? STATUS.EMPTY : STATUS.READY);
      } catch (error) {
        setErrorMessage(parseApiError(error).message);
        setStatus(STATUS.ERROR);
      }
    };

    load();
  }, [title, page, retryCount]);

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = String(form.get('title') ?? '').trim();
    const next = new URLSearchParams(searchParams);
    if (value) next.set('title', value);
    else next.delete('title');
    next.delete('page');
    setSearchParams(next);
  }

  function handleClear() {
    const next = new URLSearchParams(searchParams);
    next.delete('title');
    next.delete('page');
    setSearchParams(next);
  }

  function changePage(nextPage: number) {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
  }

  const from = total === 0 ? 0 : (page - 1) * PER_PAGE + 1;
  const to = Math.min(page * PER_PAGE, total);

  return (
    <div>
      <PageHeader
        title="Books"
        description="All books in the store"
        action={
          <Link to="/admin/books/new">
            <Button type="button" variant="secondary">
              Add book
            </Button>
          </Link>
        }
      />

      <form
        className="mt-6 flex flex-wrap items-end gap-3"
        onSubmit={handleSearch}
      >
        <Input
          key={title}
          name="title"
          placeholder="Search by title..."
          defaultValue={title}
        />
        <Button type="submit" variant="secondary">
          Search
        </Button>
        <Button type="button" variant="secondary" onClick={handleClear}>
          Clear
        </Button>
      </form>

      <div className="mt-4">
        <DataTable columns={columns}>
          {status === STATUS.LOADING &&
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={i}>
                <td colSpan={6} className="px-4 py-3">
                  <div className="h-4 animate-pulse rounded bg-neutral-200" />
                </td>
              </tr>
            ))}

          {status === STATUS.EMPTY && (
            <tr>
              <td colSpan={6} className="px-4 py-6">
                <EmptyState
                  message="No books yet"
                  action={
                    <Link to="/admin/books/new">
                      <Button type="button" variant="secondary">
                        Add book
                      </Button>
                    </Link>
                  }
                />
              </td>
            </tr>
          )}

          {status === STATUS.ERROR && (
            <tr>
              <td colSpan={6} className="px-4 py-6">
                <ErrorState
                  message={errorMessage}
                  onRetry={() => setRetryCount((c) => c + 1)}
                />
              </td>
            </tr>
          )}

          {status === STATUS.READY &&
            books.map((book) => (
              <tr key={book.id}>
                <td className="px-4 py-3 text-neutral-500">{book.id}</td>
                <td className="px-4 py-3">
                  <div className="font-semibold">{book.title}</div>
                  <div className="text-sm text-neutral-500">{book.author}</div>
                </td>
                <td className="px-4 py-3 text-right">
                  {formatPrice(book.price)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <StockBadge stockQty={book.stock_qty} />
                    <span>{book.stock_qty}</span>
                  </div>
                </td>
                <td className="px-4 py-3">{book.published_year ?? '—'}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Link to={`/admin/books/${book.id}/edit`}>
                      <Button type="button" variant="secondary" size="sm">
                        Edit
                      </Button>
                    </Link>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      disabled
                      title="Week 8"
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
        </DataTable>
      </div>

      {(status === STATUS.READY || status === STATUS.EMPTY) && (
        <div className="mt-4 flex flex-col items-center gap-2">
          <p className="text-sm text-neutral-500">
            Showing {from}–{to} of {total}
          </p>
          <Pagination
            currentPage={page}
            lastPage={lastPage}
            onChange={changePage}
          />
        </div>
      )}
    </div>
  );
}
