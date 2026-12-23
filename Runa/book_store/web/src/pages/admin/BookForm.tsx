import { Formik, Form, type FormikHelpers } from 'formik';
import * as Yup from 'yup';
import { Link } from 'react-router-dom';
import { Input } from '../../components/forms/Input';
import { FormError } from '../../components/forms/FormError';
import { Button } from '../../components/ui/Button';
import { paths } from '../../constants/paths';

export type BookFormValues = {
  title: string;
  author: string;
  price: number | '';
  stock_qty: number | '';
  published_year: number | '' | null;
  cover: File | null;
};

type BookFormProps = {
  initialValues: BookFormValues;
  onSubmit: (
    values: BookFormValues,
    helpers: FormikHelpers<BookFormValues>,
  ) => void | Promise<void>;
  submitLabel: string;
  submitting?: boolean;
  formError?: string | null;
};

const currentYear = new Date().getFullYear();

const emptyToUndefined = (value: unknown, original: unknown) =>
  original === '' ? undefined : value;

const validationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required('Required')
    .max(255, 'Max 255 characters'),
  author: Yup.string()
    .trim()
    .required('Required')
    .max(255, 'Max 255 characters'),
  price: Yup.number()
    .transform(emptyToUndefined)
    .typeError('Enter a number')
    .required('Required')
    .moreThan(0, 'Must be greater than 0'),
  stock_qty: Yup.number()
    .transform(emptyToUndefined)
    .typeError('Enter a whole number')
    .integer('Enter a whole number')
    .required('Required')
    .min(0, 'Must be 0 or more'),
  published_year: Yup.number()
    .transform((value, original) => (original === '' ? null : value))
    .nullable()
    .typeError('Enter a year')
    .integer('Enter a whole number')
    .min(1000, 'Must be 1000 or later')
    .max(currentYear, `Must be ${currentYear} or earlier`),
});

export function BookForm({
  initialValues,
  onSubmit,
  submitLabel,
  submitting = false,
  formError = null,
}: BookFormProps) {
  const handleSubmit = async (
    values: BookFormValues,
    helpers: FormikHelpers<BookFormValues>,
  ) => {
    try {
      await onSubmit(values, helpers);
    } finally {
      helpers.setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        isSubmitting,
        setFieldValue,
      }) => (
        <Form noValidate className="admin-book-form space-y-5">
          {formError && <FormError messages={[formError]} />}

          <section className="rounded-2xl border border-white/10 bg-[#1c2434] p-5 md:p-6">
            <h2 className="m-0 text-base font-semibold text-white">
              Book details
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <Input
                label="Title"
                name="title"
                required
                value={values.title}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.title ? errors.title : undefined}
              />
              <Input
                label="Author"
                name="author"
                required
                value={values.author}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.author ? errors.author : undefined}
              />
              <Input
                label="Published year"
                name="published_year"
                type="number"
                value={values.published_year ?? ''}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  touched.published_year ? errors.published_year : undefined
                }
              />
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#1c2434] p-5 md:p-6">
            <h2 className="m-0 text-base font-semibold text-white">
              Pricing & availability
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <Input
                label="Price"
                name="price"
                type="number"
                required
                value={values.price}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.price ? errors.price : undefined}
              />
              <Input
                label="Stock"
                name="stock_qty"
                type="number"
                required
                value={values.stock_qty}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.stock_qty ? errors.stock_qty : undefined}
              />
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#1c2434] p-5 md:p-6">
            <h2 className="m-0 text-base font-semibold text-white">
              Cover image
            </h2>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => {
                const file = e.currentTarget.files?.[0] ?? null;
                setFieldValue('cover', file);
              }}
            ></input>
          </section>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Link to={paths.adminBooks}>
              <Button
                type="button"
                variant="secondary"
                className="admin-form-button admin-form-cancel"
              >
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              className="admin-form-button admin-form-submit"
              disabled={isSubmitting || submitting}
            >
              {submitLabel}
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
