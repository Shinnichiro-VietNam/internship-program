# Week 6 Notes

## Detail page

### Detail API (404 vs network)

- `axios.isAxiosError(error)` && `error.response?.status === 404` -> notfound
- No response / another fail -> `parseApiError` message error

### Request count on first open

1. `GET /api/books/{id}`
2. `Get /api/books?author=...$per_page=5` (related), after show succeeds.

Total 2. StrictMode may run the effect twice in dev

---

## Test checklist (`notes_week6.md`)

| #   | Check                                   | Expect                                                                             | OK  |
| --- | --------------------------------------- | ---------------------------------------------------------------------------------- | --- |
| 1   | `GET /api/books/1`                      | 200, one book in `data`                                                            | ✅️  |
| 2   | `GET /api/books/999999`                 | 404, `NOT_FOUND`                                                                   | ✅️  |
| 3   | Open a card from `/`                    | skeleton, then title and price match the card                                      | ✅️  |
| 4   | `/books/999999`                         | “Book not found” and a link to `/`                                                 | ✅️  |
| 5   | Stop the API, open a detail page        | error and Retry                                                                    | ✅️  |
| 6   | Related books                           | same author, current book not among them, hidden when none                         | ✅️  |
| 7   | Add to cart, quantity 2                 | drawer slides in with the line “2 × price”, subtotal, header badge 2               | ✅️  |
| 8   | Click the header cart icon              | drawer opens. × and the overlay close it                                           | ✅️  |
| 9   | “View cart” in the drawer               | drawer closes, `/cart` opens with the same line                                    | ✅️  |
| 10  | Add the same book again                 | one line, quantity summed, capped at stock                                         | ✅️  |
| 11  | Change quantity on `/cart`              | line subtotal, totals card, drawer subtotal, badge all update                      | ✅️  |
| 12  | Remove the last line                    | “Return to shop” on `/cart`, “No products in the cart.” in the drawer              | ✅️  |
| 13  | Reload `/cart`                          | lines remain, drawer closed                                                        | ✅️  |
| 14  | Guest                                   | “Log in to checkout” in the drawer and in Cart totals. Logged in: disabled buttons | ✅️  |
| 15  | Phone width on detail, drawer, and cart | stacked layout, drawer covers the full width, nothing overflows                    | ✅️  |
| 16  | `/dev/ui`                               | breadcrumb, badges, detail skeleton render; `sampleBooks` no longer exists         | ✅️  |

---

## Bookory

### Drawer

| Part    | Bookory                                                                                | This week                                                                                 |
| ------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Opening | Slides in from the right over a dark overlay after Add to cart or the header cart icon | `CartDrawer`, same triggers                                                               |
| Header  | “Shopping cart” left, “CLOSE ×” right                                                  | Same                                                                                      |
| Empty   | “No products in the cart.”                                                             | Same                                                                                      |
| Line    | Small cover, title, vendor, “1 × $289.38”, ×                                           | Cover, title link, author, “2 × 150.000đ”, ×. No vendor                                   |
| Footer  | Subtotal, VIEW CART, CHECKOUT                                                          | View cart → `/cart`. Logged in: disabled Checkout. Guest: “Log in to checkout” → `/login` |
| Closing | × and overlay click                                                                    | Same, plus Escape. Body scroll is locked while open                                       |

### Cart page

| Part            | Bookory                                                                | This week                                                                     |
| --------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Title band      | Light gray, “Cart”, “HOME → CART”                                      | Same band as auth, `Breadcrumb` Home → Cart                                   |
| Empty           | Gray cart icon, “Your cart is currently empty.”, “Return to shop”      | Inline SVG, link to `/`                                                       |
| Table           | PRODUCT, PRICE, QUANTITY, SUBTOTAL. ×, thumbnail, title, vendor, stock | Cover, title link, author, `StockBadge`, `QuantityInput`. No vendor           |
| Under the table | Coupon, Apply coupon, Update cart                                      | Skipped. “Continue shopping” → `/`. Quantity saves immediately                |
| Totals          | Subtotal, Total, “Proceed to checkout”                                 | Same. Logged in: disabled, “Available next week”. Guest: “Log in to checkout” |
| Below           | “You may be interested in…”                                            | Skipped                                                                       |

## Cart store

Manual `localStorage`, same pattern as `authStore`. `persist` was not used because `isDrawerOpen` must not be saved. Lines are read on startup and written on `add`, `setQuantity`, `remove`, and `clear`. The key is `cart`.

## Edge cases

| Case                            | Result                                                                             |
| ------------------------------- | ---------------------------------------------------------------------------------- |
| Add the same book twice         | One line, quantities summed, capped at `stockQty`                                  |
| Quantity above stock            | `QuantityInput` stops at `stockQty`                                                |
| Remove the last line            | Empty cart page and “No products in the cart.” in the drawer                       |
| Reload `/cart`                  | Lines come back, drawer stays closed                                               |
| Logout with lines               | Lines stay. Checkout becomes “Log in to checkout” in the drawer and in Cart totals |
| `stock_qty` 0                   | Add to cart stays disabled                                                         |
| Escape while the drawer is open | Drawer closes and the page scrolls again                                           |
| Click a title in the drawer     | Drawer closes, `/books/:id` opens                                                  |
