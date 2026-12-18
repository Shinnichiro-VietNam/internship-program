export type OrderStatus = 'pending' | 'paid' | 'cancelled';

export type InvoiceRow = {
  id: number;
  created_at: string;
  status: OrderStatus;
  total: number;
  user: { id: number; name: string; email: string };
};

export type OrderListData = {
  items: InvoiceRow[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
};
