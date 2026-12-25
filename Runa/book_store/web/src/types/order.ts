export type OrderStatus = 'pending' | 'paid' | 'cancelled';

export type InvoiceRow = {
  id: number;
  created_at: string;
  status: OrderStatus;
  total: number;
  user: { id: number; name: string; email: string };
};

export type InvoiceLine = {
  book_id: number;
  title: string;
  quantity: number;
  unit_price: number;
  line_total: number;
};

export type InvoiceDetail = {
  id: number;
  created_at: string;
  status: OrderStatus;
  total: number;
  user: { id: number; name: string; email: string };
  items: InvoiceLine[];
};

export type OrderListData = {
  items: InvoiceDetail[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
};
