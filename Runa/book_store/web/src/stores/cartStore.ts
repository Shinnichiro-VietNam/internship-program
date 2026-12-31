import { create } from 'zustand';
import type { Book } from '../types/book';
import { Book as BookModel } from '../models/Book';
import type { ApiSuccess } from '../types/api';
import { isNotFoundError } from '../helper/errors';

export type CartLine = {
  bookId: number;
  title: string;
  author: string;
  price: number;
  stockQty: number;
  quantity: number;
  coverUrl: string | null;
};

type CartState = {
  lines: CartLine[];
  isDrawerOpen: boolean;
  add: (book: Book, quantity: number) => void;
  setQuantity: (bookId: number, quantity: number) => void;
  remove: (bookId: number) => void;
  clear: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  sync: () => Promise<void>;
  notice: string;
};

function readCart(): CartLine[] {
  try {
    const raw = localStorage.getItem('cart');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCart(lines: CartLine[]) {
  localStorage.setItem('cart', JSON.stringify(lines));
}

export const useCartStore = create<CartState>((set, get) => ({
  lines: readCart(),
  isDrawerOpen: false,
  notice: '',

  add: (book, quantity) => {
    const lines = [...get().lines];
    const index = lines.findIndex((line) => line.bookId === book.id);

    if (index >= 0) {
      const line = lines[index];
      const nextQty = Math.min(line.quantity + quantity, line.stockQty);
      lines[index] = {
        ...line,
        quantity: nextQty,
        coverUrl: book.cover_url ?? null,
      };
    } else {
      const stockQty = book.stock_qty;
      if (stockQty <= 0) return;
      lines.push({
        bookId: book.id,
        title: book.title,
        author: book.author,
        price: book.price,
        stockQty,
        quantity: Math.min(quantity, stockQty),
        coverUrl: book.cover_url ?? null,
      });
    }
    writeCart(lines);
    set({ lines });
  },
  setQuantity: (bookId, quantity) => {
    const lines = get().lines.map((line) => {
      if (line.bookId !== bookId) return line;
      const next = Math.min(Math.max(quantity, 1), line.stockQty);
      return { ...line, quantity: next };
    });
    writeCart(lines);
    set({ lines });
  },
  remove: (bookId) => {
    const lines = get().lines.filter((line) => line.bookId !== bookId);
    writeCart(lines);
    set({ lines });
  },
  clear: () => {
    writeCart([]);
    set({ lines: [] });
  },

  openDrawer: () => set({ isDrawerOpen: true }),
  closeDrawer: () => set({ isDrawerOpen: false }),
  sync: async () => {
    const current = get().lines;
    if (current.length === 0) {
      set({ notice: '' });
      return;
    }

    const nextLines: CartLine[] = [];
    let removed = false;
    for (const line of current) {
      try {
        const response = await BookModel.show<ApiSuccess<Book>>(line.bookId);
        const book = response.data;
        if (book.stock_qty <= 0) {
          removed = true;
          continue;
        }
        nextLines.push({
          bookId: book.id,
          title: book.title,
          author: book.author,
          price: book.price,
          stockQty: book.stock_qty,
          quantity: Math.min(line.quantity, book.stock_qty),
          coverUrl: book.cover_url ?? null,
        });
      } catch (error) {
        if (isNotFoundError(error)) {
          removed = true;
          continue;
        }
        // API is down don't remove cart
        return;
      }
    }

    writeCart(nextLines);
    set({
      lines: nextLines,
      notice: removed
        ? 'Some books are no longer available and were removed from your cart.'
        : '',
    });
  },
}));

export function lineCount(lines: CartLine[]) {
  return lines.length;
}

export function itemCount(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export function subtotal(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
}
