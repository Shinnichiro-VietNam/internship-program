import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/admin/PageHeader';
import { StatCard } from '../../components/admin/StatCard';

export function DashboardPage() {
  return (
    <div>
      <PageHeader title="Dashboard" description="Overview of your store" />

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Books" value="—" />
        <StatCard label="Out of stock" value="—" />
        <StatCard label="Orders" value="—" hint="Week 9" />
      </div>

      <div className="mt-6 rounded-xl border border-border bg-white p-4">
        <h2 className="m-0 text-base font-semibold">Quick links</h2>
        <ul className="mt-3 list-none space-y-2 p-0">
          <li>
            <Link
              to="/admin/books/new"
              className="text-accent no-underline hover:underline"
            >
              Add a book
            </Link>
          </li>
          <li>
            <Link
              to="/admin/books"
              className="text-accent no-underline hover:underline"
            >
              Manage books
            </Link>
          </li>
          <li>
            <Link to="/" className="text-accent no-underline hover:underline">
              View store
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
