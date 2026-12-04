import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageHeader } from '../../components/admin/PageHeader';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState';
import { isNotFoundError, parseApiError } from '../../helper/errors';
import { Book } from '../../models/Book';
import type { ApiSuccess } from '../../types/api';
import type { Book as BookType } from '../../types/book';
import { BookForm, type BookFormValues } from './BookForm';

export function BookEditPage() {
  const { id } = useParams();
  const [book, setBook] = useState<BookType | null>(null);
  const [status, setStatus] = useState<
    'loading' | 'error' | 'notfound' | 'ready'
  >('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      setStatus('loading');
      try {
        const response = await Book.show<ApiSuccess<BookType>>(id);
        setBook(response.data);
        setStatus('ready');
      } catch (error) {
        if (isNotFoundError(error)) {
          setStatus('notfound');
          return;
        }
        setErrorMessage(parseApiError(error).message);
        setStatus('error');
      }
    };

    load();
  }, [id, retryCount]);

  const handleSubmit = (values: BookFormValues) => {
    // Exercise 5 only: log
    const payload = {
      ...values,
      published_year:
        values.published_year === '' ? null : values.published_year,
    };
    console.log(payload);
  };

  if (status === 'loading') {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-48 rounded bg-neutral-200" />
        <div className="h-4 w-64 rounded bg-neutral-200" />
        <div className="h-40 rounded bg-neutral-200" />
      </div>
    );
  }

  if (status === 'notfound') {
    return (
      <EmptyState
        message="Book not found"
        action={
          <Link to="/admin/books">
            <Button type="button" variant="secondary">
              Back to books
            </Button>
          </Link>
        }
      />
    );
  }

  if (status === 'error') {
    return (
      <ErrorState
        message={errorMessage}
        onRetry={() => setRetryCount((count) => count + 1)}
      />
    );
  }

  if (!book) return null;

  const initialValues: BookFormValues = {
    title: book.title,
    author: book.author,
    price: book.price,
    stock_qty: book.stock_qty,
    published_year: book.published_year ?? '',
  };

  return (
    <div>
      <PageHeader title="Edit book" description={`Books / ${book.title}`} />

      <div className="mt-6">
        <BookForm
          initialValues={initialValues}
          submitLabel="Save changes"
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
