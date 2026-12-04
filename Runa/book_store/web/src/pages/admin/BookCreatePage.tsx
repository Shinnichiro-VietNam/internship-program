import { PageHeader } from '../../components/admin/PageHeader';
import { BookForm, type BookFormValues } from './BookForm';

const emptyValues: BookFormValues = {
  title: '',
  author: '',
  price: '',
  stock_qty: '',
  published_year: '',
};

export function BookCreatePage() {
  const handleSubmit = (values: BookFormValues) => {
    console.log(values);
  };

  return (
    <div>
      <PageHeader title="Add book" description="Books / Add book" />

      <div className="mt-6">
        <BookForm
          initialValues={emptyValues}
          submitLabel="Create book"
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
