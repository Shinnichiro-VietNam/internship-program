import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { FormikHelpers } from 'formik';
import { PageHeader } from '../../components/admin/PageHeader';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState';
import { isNotFoundError, parseApiError } from '../../helper/errors';
import { Book } from '../../models/Book';
import type { ApiSuccess } from '../../types/api';
import type { Book as BookType } from '../../types/book';
import { BookForm, type BookFormValues } from './BookForm';

const STATUS = {
  LOADING: 'loading',
  ERROR: 'error',
  NOTFOUND: 'notfound',
  READY: 'ready',
} as const;

type Status = (typeof STATUS)[keyof typeof STATUS];

export function BookEditPage() {
  const { id } = useParams();
  const [book, setBook] = useState<BookType | null>(null);
  const [status, setStatus] = useState<Status>(STATUS.LOADING);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [retryCount, setRetryCount] = useState<number>(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [saved, setSaved] = useState<boolean>(false);

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      setStatus(STATUS.LOADING);
      try {
        const response = await Book.show<ApiSuccess<BookType>>(id);
        setBook(response.data);
        setStatus(STATUS.READY);
      } catch (error) {
        if (isNotFoundError(error)) {
          setStatus(STATUS.NOTFOUND);
          return;
        }
        setErrorMessage(parseApiError(error).message);
        setStatus(STATUS.ERROR);
      }
    };

    load();
  }, [id, retryCount]);

  const handleSubmit = async (
    values: BookFormValues,
    helpers: FormikHelpers<BookFormValues>,
  ) => {
    if (!id) return;

    setFormError(null);
    setSaved(false);
    setSubmitting(true);

    const payload = {
      title: values.title,
      author: values.author,
      price: values.price,
      stock_qty: values.stock_qty,
      published_year:
        values.published_year === '' ? null : values.published_year,
    };

    try {
      const response = await Book.update<ApiSuccess<BookType>>(id, payload);
      setBook(response.data);
      setSaved(true);
    } catch (error) {
      const parsed = parseApiError(error);

      if (parsed.fields) {
        const fieldErrors: Record<string, string> = {};
        for (const [key, messages] of Object.entries(parsed.fields)) {
          fieldErrors[key] = messages[0];
        }
        helpers.setErrors(fieldErrors);
      } else {
        setFormError(parsed.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (status === STATUS.LOADING) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-48 rounded bg-neutral-200" />
        <div className="h-4 w-64 rounded bg-neutral-200" />
        <div className="h-40 rounded bg-neutral-200" />
      </div>
    );
  }

  if (status === STATUS.NOTFOUND) {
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

  if (status === STATUS.ERROR) {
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

      {saved && (
        <p className="mt-4 text-sm font-medium text-green-700">Saved</p>
      )}

      <div className="mt-6">
        <BookForm
          initialValues={initialValues}
          submitLabel="Save changes"
          submitting={submitting}
          formError={formError}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
