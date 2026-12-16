import { useParams } from 'react-router-dom';

const { id } = useParams();

type OrderStatus = 'pending' | 'paid' | 'cancelled';

type InvoiceRow = {
  id: number;
  created_at: string;
  status: OrderStatus;
  total: number;
  user: { id: number; name: string; email: string };
};

type InvoiceLine = {
  title: string;
  unit_price: number;
  quantity: number;
};

type InvoiceDetail = {
  id: number;
  created_at: string;
  status: OrderStatus;
  total: number;
  user: { id: number; name: string; email: string };
  items: InvoiceLine[];
};

const SAMPLE_INVOICE: InvoiceDetail = {
  id: 1,
  created_at: '2026-12-01T10:10:10',
  status: 'paid',
  total: 3000,
  user: { id: 2, name: 'Hana Oka', email: 'hana@example.com' },
  items: [
    { title: 'The Great Gatsby', unit_price: 1000, quantity: 1 },
    { title: '1984', unit_price: 1000, quantity: 1 },
    { title: 'To Kill a Mockingbird', unit_price: 1000, quantity: 1 },
  ],
};
