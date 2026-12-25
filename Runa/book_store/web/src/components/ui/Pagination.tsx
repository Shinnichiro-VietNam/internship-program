import { Button } from './Button';

type PaginationProps = {
  currentPage: number;
  lastPage: number;
  onChange: (page: number) => void;
  variant?: 'simple' | 'pages';
};

export function Pagination({
  currentPage,
  lastPage,
  onChange,
  variant = 'simple',
}: PaginationProps) {
  if (variant === 'pages') {
    if (lastPage <= 1) return null;

    const pages = Array.from({ length: lastPage }, (_, index) => index + 1);

    return (
      <nav className="admin-pager flex items-center gap-2" aria-label="Pagination">
        <button
          type="button"
          className="admin-page-button"
          aria-label="Previous page"
          disabled={currentPage <= 1}
          onClick={() => onChange(currentPage - 1)}
        >
          <PagerChevron direction="left" />
        </button>
        {pages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            className={`admin-page-button${pageNumber === currentPage ? ' is-current' : ''}`}
            aria-label={`Page ${pageNumber}`}
            aria-current={pageNumber === currentPage ? 'page' : undefined}
            onClick={() => onChange(pageNumber)}
          >
            {pageNumber}
          </button>
        ))}
        <button
          type="button"
          className="admin-page-button"
          aria-label="Next page"
          disabled={currentPage >= lastPage}
          onClick={() => onChange(currentPage + 1)}
        >
          <PagerChevron direction="right" />
        </button>
      </nav>
    );
  }

  if (lastPage <= 1) return null;

  return (
    <nav className="mt-8 flex justify-center gap-4">
      <Button
        type="button"
        variant="secondary"
        className="border border-border"
        disabled={currentPage <= 1}
        onClick={() => onChange(currentPage - 1)}
      >
        Previous
      </Button>
      <p>
        Page {currentPage} of {lastPage}
      </p>

      <Button
        type="button"
        variant="secondary"
        className="border border-border"
        disabled={currentPage >= lastPage}
        onClick={() => onChange(currentPage + 1)}
      >
        Next
      </Button>
    </nav>
  );
}

function PagerChevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={direction === 'left' ? 'M10 3.5 5.5 8 10 12.5' : 'M6 3.5 10.5 8 6 12.5'}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
