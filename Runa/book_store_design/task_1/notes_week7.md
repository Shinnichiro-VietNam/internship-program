# Week 7 notes

## Admin Book list - request count

Steps:

1. Open `/admin/books`
2. Search once
3. Go to page 2

Expected: exactly

| Step      | Request                                       |
| --------- | --------------------------------------------- |
| Open page | `Get /api/books?page=1&per_page=15`           |
| Search    | `Get /api/books?title=the&page=1&per_page=15` |
| Page2     | `Get /api/books?title=the&page=2&per_page=15` |

---

## Dashboard - out of stock count

Why it is not exact:

- We call `Book.index({ per_page: 50 })` and count `stock_qty === 0` only on that page.
- Books after the first 50 are ignored, so the number can be too low.

Api change that would make it exact:

- Add a filter like `?stock_qty=0` and use `total`
- Add a stats endpoint that returns `out_of_stock_count`

## published_year conversion

- API → form: `published_year: book.published_year ?? ''`
- form → submit: `published_year: values.published_year === '' ? null : values.published_year`

---

## Test checklist (`notes_week7.md`)

| #   | Check                                   | Expect                                                                   |     |
| --- | --------------------------------------- | ------------------------------------------------------------------------ | --- |
| 1   | Guest opens `/admin`                    | redirect to `/login`                                                     | ✅️  |
| 2   | Login, click “Admin” in the header      | `/admin`, dark sidebar, top bar with the name, no store header or footer | ✅️  |
| 3   | Dashboard cards                         | “Books” equals `total` from the API, “Orders” shows “—”                  | ✅️  |
| 4   | Sidebar at phone width                  | hidden, hamburger opens it, Escape closes it                             | ✅️  |
| 5   | `/admin/books`                          | skeleton rows, then 15 rows, “Showing 1–15 of N”                         | ✅️  |
| 6   | Search “the”                            | only matching rows, URL has `?title=the`                                 | ✅️  |
| 7   | Page 2, reload                          | still page 2                                                             | ✅️  |
| 8   | Stop the API, reload the table          | error and Retry                                                          | ✅️  |
| 9   | Open `/admin/books`, search, page 2     | exactly 3 requests                                                       | ✅️  |
| 10  | “Add book” with an empty title          | Yup error, no console log                                                | ✅️  |
| 11  | Valid “Add book”                        | 201, redirect to `/admin/books`, the new row is there                    | ✅️  |
| 12  | “Edit” on a row, change the price, save | form was prefilled, 200, green “Saved”, table shows the new price        | ✅️  |
| 13  | `/admin/books/999999/edit`              | “Book not found”                                                         | ✅️  |
| 14  | “Delete” button                         | disabled                                                                 | ✅️  |
| 15  | “View store”                            | `/` with the header, cart drawer still works                             | ✅️  |
| 16  | `/dev/ui`                               | admin section and `BookForm` render                                      | ✅️  |

---
