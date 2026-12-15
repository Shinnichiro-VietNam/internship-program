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
import axios from 'axios';

export function BookEditPage() {
  const { id } = useParams();
  const [book, setBook] = useState<BookType | null>(null);
  const [status, setStatus] = useState<
    'loading' | 'error' | 'notfound' | 'ready'
  >('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);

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
      if (axios.isAxiosError(error) && error.response?.status === 403) {
        setFormError('You are not allowed to change books.');
        return;
      }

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

      {saved ? (
        <p className="mt-4 text-sm font-medium text-green-700">Saved</p>
      ) : null}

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
