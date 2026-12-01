import type { RouteObject } from 'react-router-dom';
import { UiPreviewPage } from '../pages/UiPreviewPage';
import { LoginPage } from '../pages/login/LoginPage';
import { RegisterPage } from '../pages/register/RegisterPage';
import { AccountPage } from '../pages/account/AccountPage';
import { RequireAuth } from './RequireAuth';
import { GuestOnly } from './GuestOnly';
import { AppLayout } from '../components/layout/AppLayout';
import { HomePage } from '../pages/home/HomePage';
import { BookDetailPage } from '../pages/books/BookDetailPage';
import { CartPage } from '../pages/cart/CartPage';
import { AdminLayout } from '../components/admin/AdminLayout';
import { DashboardPage } from '../components/admin/DashboardPage';
import { AdminBooksPage } from '../components/admin/AdminBooksPage';
import { BookEditPage } from '../components/admin/BookEditPage';
import { BookCreatePage } from '../components/admin/BookCreatePage';

export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'books/:id', element: <BookDetailPage /> },
      {
        element: <RequireAuth />,
        children: [{ path: 'account', element: <AccountPage /> }],
      },
      {
        path: 'login',
        element: (
          <GuestOnly>
            <LoginPage />
          </GuestOnly>
        ),
      },
      {
        path: 'register',
        element: (
          <GuestOnly>
            <RegisterPage />
          </GuestOnly>
        ),
      },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        path: 'admin',
        element: <AdminLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'books', element: <AdminBooksPage /> },
          { path: 'books/new', element: <BookCreatePage /> },
          { path: 'books/:id/edit', element: <BookEditPage /> },
        ],
      },
    ],
  },
  { path: '/dev/ui', element: <UiPreviewPage /> },
];
