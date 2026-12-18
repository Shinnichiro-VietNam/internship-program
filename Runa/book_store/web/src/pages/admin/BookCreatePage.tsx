import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { FormikHelpers } from 'formik';
import { parseApiError } from '../../helper/errors';
import { Book } from '../../models/Book';
import { BookForm, type BookFormValues } from './BookForm';
import axios from 'axios';
import { paths } from '../../constants/paths';

const emptyValues: BookFormValues = {
  title: '',
  author: '',
  price: '',
  stock_qty: '',
  published_year: '',
};

export function BookCreatePage() {
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleSubmit = async (
    values: BookFormValues,
    helpers: FormikHelpers<BookFormValues>,
  ) => {
    setFormError(null);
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
      await Book.store(payload);
      navigate(paths.adminBooks);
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

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h1 className="m-0 text-2xl font-semibold text-white">Add book</h1>
        <p className="m-0 text-sm text-white/50">
          <Link to={paths.admin} className="text-white/50 no-underline hover:text-white">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            ›
          </span>
          <Link to={paths.adminBooks} className="text-white/50 no-underline hover:text-white">
            Books
          </Link>
          <span className="mx-2" aria-hidden="true">
            ›
          </span>
          Add
        </p>
      </div>

      <div>
        <BookForm
          initialValues={emptyValues}
          submitLabel="Create book"
          submitting={submitting}
          formError={formError}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
