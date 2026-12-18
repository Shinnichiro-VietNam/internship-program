## Test checklist (`notes_week9.md`)

| #   | Check                                     | Expect                                             | OK? |
| --- | ----------------------------------------- | -------------------------------------------------- | --- |
| 1   | `/admin/orders` before the API is called  | three sample rows, then real rows after Exercise 5 | ✅️  |
| 2   | Guest opens `/checkout`                   | `/login`                                           | ✅️  |
| 3   | Empty cart, `/checkout`                   | empty state, no “Place order” request              | ✅️  |
| 4   | Place an order for 1 copy                 | 201, cart empty, stock down by 1                   | ✅️  |
| 5   | Quantity above stock                      | 400, cart unchanged, stock unchanged               | ✅️  |
| 6   | Reader `GET /api/orders`                  | only that reader’s orders                          | ✅️  |
| 7   | Admin invoice list                        | every order, total matches the lines               | ✅️  |
| 8   | Reader opens another user’s `/orders/:id` | “Order not found”                                  | ✅️  |
| 9   | `/cart` “Proceed to checkout”             | `/checkout` when logged in                         | ✅️  |
| 10  | Dashboard “Orders”                        | the order count, not “—”                           | ✅️  |
