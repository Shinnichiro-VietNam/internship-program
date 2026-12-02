# Book Store Design Tasks 9 — Week 9: Invoice and checkout

**Duration:** ~25 hours · **Prerequisite:** `tasks_8.md` complete. Only an admin opens `/admin`. The cart lives in `localStorage`. “Proceed to checkout” is still disabled.

This week a logged-in customer checks out the cart. An admin sees those orders as invoices. The API is written before the screens call it.

Continue in `../../book_store/`. Write `../task_1/notes_week9.md`.

**UI reference:** The admin frame from week 7. The cart page from week 6. No Bookory admin, and no copied invoice template.

```text
/cart → Checkout → POST /api/orders → clear cart → /orders/:id
/admin/orders → GET /api/orders → table
/admin/orders/:id → GET /api/orders/{order} → lines and total
```

The bookstore has `users`, not the `customers` table in `laravel/task_1`. An order belongs to `users.id`. A line belongs to `books.id`.

---

## Blocks overview

| Block | Exercise | Task | ~Hours |
| ----- | -------- | ---- | ------ |
| A | 1–2 | UI Invoice | 7 |
| B | 3–4 | Create API Invoice + checkout item | 10 |
| C | 5–6 | Integrate API | 8 |

---

## Rules (this week)

- Follow `../../book_store/README_api.md` and `README_web.md`. Pages call `Order`. They do not import Axios.
- Prices are copied onto the line when the order is created. A later book price change does not change the invoice.
- Stock drops by the quantity sold. Not enough stock is 400, and nothing is saved.
- One order in one database transaction.

---

## Exercise 1: Invoice list (Block A)

Enable the sidebar item “Orders”. It links to `/admin/orders`. Remove the “Later” label.

`pages/admin/AdminOrdersPage.tsx`

- `PageHeader` “Invoices” with description “Orders placed in the store”
- `DataTable` columns: ID, Date, Customer, Status, Total. Total is `formatPrice`, right aligned
- Status is a small pill: `pending` gray, `paid` green, `cancelled` red
- Row click goes to `/admin/orders/:id`
- Skeleton rows, `EmptyState` “No orders yet”, `ErrorState` with Retry

This block renders three inline orders so the table can be checked before the API. Exercise 5 removes the array.

---

## Exercise 2: Invoice detail and checkout screen (Block A)

### 2.1 `pages/admin/AdminOrderPage.tsx`

`/admin/orders/:id`

- `PageHeader` “Invoice #<id>”. Description is the date and the customer name
- A white card: email, status, total
- `DataTable` of lines: title, price, quantity, line total
- Unknown id: `EmptyState` “Invoice not found” with a link to `/admin/orders`

Use one inline order here. Exercise 6 loads `Order.show`.

### 2.2 `pages/checkout/CheckoutPage.tsx`

`/checkout`, inside `AppLayout` and `RequireAuth`. A guest goes to `/login`.

| Area | Content |
| ---- | ------- |
| Left | The cart lines: cover, title, quantity, line total. Read-only. No quantity buttons |
| Right | “Order total” card and a `Button` “Place order” |
| Empty cart | `EmptyState` “Your cart is empty” with a link to `/` |

Submit logs the line ids and quantities. No request yet.

On `/cart`, “Proceed to checkout” is a link to `/checkout` for a logged-in user, and “Log in to checkout” for a guest. Remove the disabled state from week 6.

---

## Exercise 3: Order tables (Block B)

| Table | Columns |
| ----- | ------- |
| `orders` | `id`, `user_id`, `status` (`pending`, `paid`, `cancelled`, default `pending`), `created_at` |
| `order_items` | `id`, `order_id`, `book_id`, `quantity`, `unit_price` |

`unit_price` is `decimal(10,2)`, copied from `books.price`.

`order_items.book_id` references `books.id`. `orders.user_id` references `users.id`.

---

## Exercise 4: Order API (Block B)

| Method | Path | Who | Success |
| ------ | ---- | --- | ------- |
| POST | `/api/orders` | logged-in user | 201 |
| GET | `/api/orders` | admin: all orders. reader: only their own | 200 |
| GET | `/api/orders/{order}` | admin, or the owner | 200 |

`POST` body:

```json
{ "items": [{ "book_id": 1, "quantity": 2 }] }
```

| Case | Result |
| ---- | ------ |
| `items` empty | 400 |
| Unknown `book_id` | 400, `errors.fields` |
| Quantity above `stock_qty` | 400, message names the title |
| Owner opens someone else’s order | 403 |
| Guest | 401 |

`OrderResource`: `id`, `status`, `created_at`, `total`, `user` (`id`, `name`, `email`), `items` (`book_id`, `title`, `quantity`, `unit_price`, `line_total`).

`total` is the sum of `unit_price * quantity`. Do not store `total` on the row.

`CreateOrderAction` writes the order, writes the lines, and decrements `stock_qty` in one transaction.

```bash
curl -s -X POST http://127.0.0.1:8000/api/orders \
  -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" \
  -d "{\"items\":[{\"book_id\":1,\"quantity\":1}]}"
curl -s http://127.0.0.1:8000/api/orders -H "Authorization: Bearer ADMIN_TOKEN"
```

---

## Exercise 5: Invoice list on the API (Block C)

`AdminOrdersPage` drops the inline array.

- `useSearchParams` for `page`. `per_page` 15
- `Order.index({ page, per_page: 15 })`
- Loading, empty, and error use the states from Exercise 1
- `Pagination` under the table
- Dashboard “Orders” card reads `total` from `Order.index({ per_page: 1 })`. Remove the “Week 9” hint

---

## Exercise 6: Checkout and invoice detail (Block C)

`Order.create({ items })` from `CheckoutPage`. Each item is `{ book_id, quantity }` from the cart store.

- Success: `clear()` the cart, go to `/orders/:id` on the customer site
- 400: the message above the button. The cart stays
- Button disabled while the request runs

`pages/orders/OrderPage.tsx` at `/orders/:id`, inside `RequireAuth` and `AppLayout`. Same line table as the admin invoice, without the admin frame. 403 or 404 → `EmptyState` “Order not found”.

`AdminOrderPage` calls `Order.show(id)` and removes the inline order.

---

## Test checklist (`notes_week9.md`)

| # | Check | Expect |
| - | ----- | ------ |
| 1 | `/admin/orders` before the API is called | three sample rows, then real rows after Exercise 5 |
| 2 | Guest opens `/checkout` | `/login` |
| 3 | Empty cart, `/checkout` | empty state, no “Place order” request |
| 4 | Place an order for 1 copy | 201, cart empty, stock down by 1 |
| 5 | Quantity above stock | 400, cart unchanged, stock unchanged |
| 6 | Reader `GET /api/orders` | only that reader’s orders |
| 7 | Admin invoice list | every order, total matches the lines |
| 8 | Reader opens another user’s `/orders/:id` | “Order not found” |
| 9 | `/cart` “Proceed to checkout” | `/checkout` when logged in |
| 10 | Dashboard “Orders” | the order count, not “—” |

---

## Docs

- [Laravel database transactions](https://laravel.com/docs/database#database-transactions)
- Layout: `../../book_store/README_api.md`, `../../book_store/README_web.md`
- Order idea, not the customer table: `../../laravel/task_1/`

---

## Submission

- [ ] Admin invoice list and detail, checkout page
- [ ] `orders`, `order_items`, `POST /api/orders`, `GET /api/orders`, `GET /api/orders/{order}`
- [ ] Checkout places the order, clears the cart, and the admin list shows it
- [ ] `notes_week9.md` with the checklist
- [ ] `.env` not committed

---

## Next

`tasks_10.md` — self test. No new feature.
