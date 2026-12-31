export type Book = {
  id: number;
  title: string;
  author: string;
  price: number;
  stock_qty: number;
  published_year: number | null;
  rating?: number;
  cover_url?: string | null;
  is_active: boolean;
};
export type BookListData = {
  items: Book[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
};
