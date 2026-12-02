# Book Store Design Tasks 10 — Week 10: Self test

**Duration:** ~25 hours · **Prerequisite:** `tasks_9.md` complete. A customer can register, browse, cart, and check out. An admin can log in, manage books, and open invoices.

No new screen and no new endpoint this week. You run the store yourself, write down what fails, and fix it.

Continue in `../../book_store/`. Write `../task_1/notes_week10.md`.

---

## Blocks overview

| Block | Task | ~Hours |
| ----- | ---- | ------ |
| A | Self test | 25 |

Use the hours like this.

| Part | ~Hours |
| ---- | ------ |
| Run the checklist and write the notes | 8 |
| Fix what failed | 14 |
| Run the checklist again and record the second result | 3 |

---

## Rules (this week)

- Fix a bug in the code you already have. Do not add a feature that is not in weeks 1–9.
- A fix includes the case that failed. If a check cannot pass, write why in the notes and what you tried.
- Do not commit `.env`.

---

## Checklist

Run these in order. For each row write Pass or Fail, and one sentence if it failed.

### Customer

| # | Check | Expect |
| - | ----- | ------ |
| 1 | Register a new user | 201, then the account page |
| 2 | Log out, log in with that user | token saved, header shows the name |
| 3 | Wrong password | message on the form, no redirect |
| 4 | `/` | books from `GET /api/books`, not the sample list |
| 5 | Search, then page 2, then reload | same list |
| 6 | Open a book | title and price match the card |
| 7 | Add to cart | drawer opens, badge counts the quantity |
| 8 | Reload | the same lines are still in the cart |
| 9 | Checkout | order created, cart empty, stock reduced |
| 10 | Open that order | lines and total match what was in the cart |
| 11 | Guest opens `/checkout` and `/account` | `/login` |

### Admin

| # | Check | Expect |
| - | ----- | ------ |
| 12 | Customer opens `/admin` | not the dashboard |
| 13 | `/admin/login` with the admin user | `/admin` |
| 14 | Book list search and page 2 | rows from the API |
| 15 | Add a book, edit the price, delete it | table matches each step |
| 16 | Reader token on `POST /api/books` | 403 |
| 17 | Invoice list | includes the order from check 9 |
| 18 | Open that invoice | customer, lines, total |
| 19 | Logout in the admin bar | `/admin/login` |
| 20 | Customer store after the admin work | header, cart, and checkout still work |

### API

```bash
curl -s http://127.0.0.1:8000/api/health
curl -s "http://127.0.0.1:8000/api/books?page=1&per_page=8"
curl -s http://127.0.0.1:8000/api/books/1
```

Health is `{ "status": "OK" }`. The book list and the book detail use the `status` / `message` / `data` envelope.

---

## What to write in `notes_week10.md`

- The 20 rows, Pass or Fail, first run
- Each Fail: the URL, what you saw, the file you changed
- The 20 rows again after the fixes
- Anything you left failing, and why

---

## Submission

- [ ] `notes_week10.md` with both runs of the checklist
- [ ] Fixes for the rows that failed
- [ ] No new feature beyond weeks 1–9
- [ ] `.env` not committed
