import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { FormikHelpers } from 'formik';
import { PageHeader } from '../../components/admin/PageHeader';
import { parseApiError } from '../../helper/errors';
import { Book } from '../../models/Book';
import { BookForm, type BookFormValues } from './BookForm';
import axios from 'axios';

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
  const [submitting, setSubmitting] = useState(false);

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
      navigate('/admin/books');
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
      <PageHeader title="Add book" description="Books / Add book" />

      <div className="mt-6">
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
