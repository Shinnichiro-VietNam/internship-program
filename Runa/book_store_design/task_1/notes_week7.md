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
