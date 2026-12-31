import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Book } from '../../models/Book';
import type { ApiSuccess } from '../../types/api';
import type { Book as BookType, BookListData } from '../../types/book';
import { DataTable } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/forms/Input';
import { Pagination } from '../../components/ui/Pagination';
import { StockBadge } from '../../components/ui/StockBadge';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState';
import { formatPrice } from '../../helper/format';
import { parseApiError } from '../../helper/errors';
import axios from 'axios';
import { paths } from '../../constants/paths';
import { STATUS, type Status } from '../../constants/status';

const columns = [
  { key: 'id', header: 'ID' },
  { key: 'title', header: 'Title' },
  { key: 'price', header: 'Price' },
  { key: 'stock', header: 'Stock' },
  { key: 'published', header: 'Published' },
  { key: 'actions', header: 'Actions' },
];

const PER_PAGE = 7;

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
        const response = await Book.adminIndex<ApiSuccess<BookListData>>({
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

  async function handleToggleActive(book: BookType) {
    const nextActive = !book.is_active;
    const ok = window.confirm(
      nextActive
        ? `Resume selling ${book.title}?`
        : `Stop selling ${book.title}?`,
    );
    if (!ok) return;

    try {
      await Book.setActive(book.id, nextActive);
      setRetryCount((c) => c + 1);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 403) {
        setErrorMessage('You are not allowed to change books.');
      } else {
        setErrorMessage(parseApiError(error).message);
      }
      setStatus(STATUS.ERROR);
    }
  }

  async function handleDelete(book: BookType) {
    const ok = window.confirm(`Delete ${book.title}?`);
    if (!ok) return;

    try {
      await Book.destroy(book.id);
      setRetryCount((c) => c + 1);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 403) {
        setErrorMessage('You are not allowed to change books.');
      } else {
        setErrorMessage(parseApiError(error).message);
      }
      setStatus(STATUS.ERROR);
    }
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h1 className="m-0 text-2xl font-semibold text-white">Books</h1>
        <p className="m-0 text-sm text-white/50">
          <Link
            to={paths.admin}
            className="text-white/50 no-underline hover:text-white"
          >
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            ›
          </span>
          Books
        </p>
      </div>

      <section className="admin-book-list rounded-2xl border border-white/10 bg-[#1c2434] p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="m-0 text-lg font-semibold text-white">Books</h2>
            <p className="mt-1 text-sm text-white/50">All books in the store</p>
          </div>
          <Link to={paths.adminBookNew} className="no-underline">
            <Button type="button" className="admin-add-button">
              + Add book
            </Button>
          </Link>
        </div>

        <form
          className="mt-5 flex flex-wrap items-center gap-3"
          onSubmit={handleSearch}
        >
          <div className="min-w-55 flex-1">
            <Input
              key={title}
              name="title"
              placeholder="Search by title..."
              defaultValue={title}
            />
          </div>
          <Button
            type="submit"
            variant="secondary"
            className="admin-square-button"
          >
            Search
          </Button>
          <Button
            type="button"
            variant="secondary"
            className="admin-square-button"
            onClick={handleClear}
          >
            Clear
          </Button>
        </form>

        <div className="mt-4">
          <DataTable columns={columns}>
            {status === STATUS.LOADING &&
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={6} className="px-4 py-3">
                    <div className="h-4 animate-pulse rounded bg-white/10" />
                  </td>
                </tr>
              ))}

            {status === STATUS.EMPTY && (
              <tr>
                <td colSpan={6} className="px-4 py-6">
                  <EmptyState
                    className="text-white/80"
                    message="No books yet"
                    action={
                      <Link to={paths.adminBookNew} className="no-underline">
                        <Button type="button" className="admin-add-button">
                          + Add book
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
                  <td className="px-4 py-3 text-white/50">{book.id}</td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-white">{book.title}</div>
                    <div className="text-sm text-white/50">{book.author}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {formatPrice(book.price)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <StockBadge stockQty={book.stock_qty} />
                      <span>{book.stock_qty}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {book.published_year ?? '—'}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        to={paths.adminBookEdit(book.id)}
                        className="inline-flex h-8 items-center rounded-lg border border-white/16 px-3 text-sm text-white no-underline hover:bg-white/10"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        className="inline-flex h-8 items-center rounded-lg border border-[#f97066]/40 px-3 text-sm text-[#f97066] hover:bg-[#f97066]/10"
                        onClick={() => handleDelete(book)}
                      >
                        Delete
                      </button>
                      <button
                        type="button"
                        className={`inline-flex h-8 items-center rounded-lg border px-3 text-sm ${
                          book.is_active
                            ? 'border-[#fdb022]/40 text-[#fdb022] hover:bg-[#fdb022]/10'
                            : 'border-emerald-400/40 text-emerald-400 hover:bg-emerald-400/10'
                        }`}
                        onClick={() => handleToggleActive(book)}
                      >
                        {book.is_active ? 'Stop selling' : 'Resume selling'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </DataTable>
        </div>

        {total > 0 && (status === STATUS.READY || status === STATUS.EMPTY) && (
          <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="m-0 text-sm text-white/50">
              Showing {from} to {to} of {total}
            </p>
            <Pagination
              variant="pages"
              currentPage={page}
              lastPage={lastPage}
              onChange={changePage}
            />
          </div>
        )}
      </section>
    </div>
  );
}
