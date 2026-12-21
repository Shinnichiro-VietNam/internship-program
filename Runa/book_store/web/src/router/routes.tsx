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
import { AdminBooksPage } from '../pages/admin/AdminBooksPage';
import { BookEditPage } from '../pages/admin/BookEditPage';
import { DashboardPage } from '../pages/admin/DashboardPage';
import { BookCreatePage } from '../pages/admin/BookCreatePage';
import { AdminLoginPage } from '../pages/admin/AdminLoginPage';
import { AdminOrdersPage } from '../pages/admin/AdminOrdersPage';
import { AdminOrderPage } from '../pages/admin/AdminOrderPage';
import { CheckoutPage } from '../pages/checkout/CheckoutPage';
import { OrderPage } from '../pages/orders/OrderPage';
import { OrdersPage } from '../pages/orders/OrdersPage';

export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'books/:id', element: <BookDetailPage /> },
      {
        element: <RequireAuth />,
        children: [
          { path: 'account', element: <AccountPage /> },
          { path: 'checkout', element: <CheckoutPage /> },
          { path: 'orders', element: <OrdersPage /> },
          { path: 'orders/:id', element: <OrderPage /> },
        ],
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
    path: '/admin/login',
    element: (
      <GuestOnly>
        <AdminLoginPage />
      </GuestOnly>
    ),
  },
  {
    element: <RequireAuth redirectTo="/admin/login" requireAdmin />,
    children: [
      {
        path: 'admin',
        element: <AdminLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'books', element: <AdminBooksPage /> },
          { path: 'books/new', element: <BookCreatePage /> },
          { path: 'books/:id/edit', element: <BookEditPage /> },
          { path: 'orders', element: <AdminOrdersPage /> },
          { path: 'orders/:id', element: <AdminOrderPage /> },
        ],
      },
    ],
  },
  { path: '/dev/ui', element: <UiPreviewPage /> },
];
