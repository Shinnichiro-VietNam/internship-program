import { Link } from 'react-router-dom';
import { formatPrice } from '../../helper/format';
import type { Book } from '../../types/book';
import { BookActions } from './BookActions';
import { BookCover } from './BookCover';
import { BookStars } from '../icons/BookStars';
import { getBookCover } from '../../helper/bookCover';
import { paths } from '../../constants/paths';

type BookCardProps = {
  book: Book & { cover?: string; rating?: number };
};

export function BookCard({ book }: BookCardProps) {
  const src = book.cover ?? getBookCover(book.id);
  const price = formatPrice(book.price);

  return (
    <article className="book-card">
      <div className="group relative">
        <Link to={paths.book(book.id)} aria-label={book.title}>
          <BookCover src={src} />
        </Link>
        <BookActions />
      </div>
      <h3 className="mt-3.5 text-sm font-semibold leading-[1.4]">
        <Link
          to={paths.book(book.id)}
          className="block truncate text-ink no-underline hover:text-accent"
        >
          {book.title}
        </Link>
      </h3>
      <BookStars rating={book.rating ?? 5} />
      <p className="mt-1 text-[13px] font-normal leading-[1.4] text-lighter">
        {book.author}
      </p>
      <p className="mt-1.5 text-accent font-semibold leading-[1.3]">{price}</p>
    </article>
  );
}
