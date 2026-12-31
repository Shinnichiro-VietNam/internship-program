import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { FormikHelpers } from 'formik';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState';
import { isNotFoundError, parseApiError } from '../../helper/errors';
import { Book } from '../../models/Book';
import type { ApiSuccess } from '../../types/api';
import type { Book as BookType } from '../../types/book';
import { BookForm, type BookFormValues } from './BookForm';
import axios from 'axios';
import { paths } from '../../constants/paths';
import { STATUS, type Status } from '../../constants/status';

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
        const response = await Book.adminShow<ApiSuccess<BookType>>(id);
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

    const formData = new FormData();
    formData.append('title', values.title);
    formData.append('author', values.author);
    formData.append('price', String(values.price));
    formData.append('stock_qty', String(values.stock_qty));
    formData.append(
      'published_year',
      values.published_year === '' || values.published_year === null
        ? ''
        : String(values.published_year),
    );

    if (values.cover) {
      formData.append('cover', values.cover);
    }

    try {
      const response = await Book.updateWithCover<ApiSuccess<BookType>>(
        id,
        formData,
      );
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
          <Link to={paths.adminBooks}>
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
    cover: null,
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h1 className="m-0 text-2xl font-semibold text-white">Edit book</h1>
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
          <Link
            to={paths.adminBooks}
            className="text-white/50 no-underline hover:text-white"
          >
            Books
          </Link>
          <span className="mx-2" aria-hidden="true">
            ›
          </span>
          Edit
        </p>
      </div>

      {saved && (
        <p className="mb-4 font-medium text-xl text-emerald-400">
          Book updated successfully.
        </p>
      )}

      <div>
        <BookForm
          initialValues={initialValues}
          submitLabel="Save changes"
          submitting={submitting}
          formError={formError}
          onSubmit={handleSubmit}
          currentCoverUrl={book.cover_url}
        />
      </div>
    </div>
  );
}
