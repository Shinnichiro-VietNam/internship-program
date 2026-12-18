export const paths = {
  home: '/',
  login: '/login',
  register: '/register',
  account: '/account',
  cart: '/cart',
  admin: '/admin',
  adminLogin: '/admin/login',
  adminBooks: '/admin/books',
  adminBookNew: '/admin/books/new',
  adminBookEdit: (id: number) => `/admin/books/${id}/edit`,
  book: (id: number) => `/books/${id}`,
  checkout: '/checkout',
} as const;
