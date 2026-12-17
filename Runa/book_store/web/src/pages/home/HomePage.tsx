import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookGrid } from '../../components/books/BookGrid';
import { Pagination } from '../../components/ui/Pagination';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Hero } from './Components/Hero';
import { Featured } from './Components/Featured';
import { Publishers } from './Components/Publishers';
import { Testimonials } from './Components/Testimonials';
import { Book as BookModel } from '../../models/Book';
import type { ApiSuccess } from '../../types/api';
import type { Book, BookListData } from '../../types/book';
import { parseApiError } from '../../helper/errors';
import { STATUS, type Status } from '../../constants/status';
import { paths } from '../../constants/paths';

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const title = searchParams.get('title') ?? '';
  const page = Number(searchParams.get('page')) || 1;

  const [books, setBooks] = useState<Book[]>([]);
  const [status, setStatus] = useState<Status>(STATUS.LOADING);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [lastPage, setLastPage] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [retryCount, setRetryCount] = useState<number>(0);

  useEffect(() => {
    const load = async () => {
      setStatus(STATUS.LOADING);
      try {
        const response = await BookModel.index<ApiSuccess<BookListData>>({
          page,
          per_page: 4,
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

  const changePage = (nextPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <Hero />
      <section className="pt-17.5 pb-20">
        <div className="mx-auto max-w-370 px-3.75">
          <SectionHeader
            title={title ? `${total} results for “${title}”` : 'Popular Books'}
            action={
              title ? (
                <Link to={paths.home} className="ml-6 text-accent no-underline">
                  Clear
                </Link>
              ) : undefined
            }
          />
          <BookGrid
            books={books}
            status={status}
            errorMessage={errorMessage}
            onRetry={() => setRetryCount((count) => count + 1)}
            emptyMessage={
              title ? `No books match “${title}”` : 'No books found.'
            }
            emptyAction={
              title ? undefined : (
                <Link to={paths.home} className="text-accent no-underline">
                  Home
                </Link>
              )
            }
          />
          <Pagination
            currentPage={page}
            lastPage={lastPage}
            onChange={changePage}
          />
        </div>
      </section>
      <Featured />
      <Testimonials />
      <Publishers />
    </>
  );
}
