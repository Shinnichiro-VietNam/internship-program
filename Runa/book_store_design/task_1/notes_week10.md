## First run

### Customer

| #   | Check                                  | Expect                                           | Result |
| --- | -------------------------------------- | ------------------------------------------------ | ------ |
| 1   | Register a new user                    | 201, then the account page                       | Pass✅️ |
| 2   | Log out, log in with that user         | token saved, header shows the name               | Pass✅️ |
| 3   | Wrong password                         | message on the form, no redirect                 | Fail❌️ |
| 4   | `/`                                    | books from `GET /api/books`, not the sample list | Pass✅️ |
| 5   | Search, then page 2, then reload       | same list                                        | Pass✅️ |
| 6   | Open a book                            | title and price match the card                   | Pass✅️ |
| 7   | Add to cart                            | drawer opens, badge counts the quantity          | Pass✅️ |
| 8   | Reload                                 | the same lines are still in the cart             | Pass✅️ |
| 9   | Checkout                               | order created, cart empty, stock reduced         | Pass✅️ |
| 10  | Open that order                        | lines and total match what was in the cart       | Pass✅️ |
| 11  | Guest opens `/checkout` and `/account` | `/login`                                         | Pass✅️ |

### Admin

| #   | Check                                 | Expect                                | Result |
| --- | ------------------------------------- | ------------------------------------- | ------ |
| 12  | Customer opens `/admin`               | not the dashboard                     | Pass✅️ |
| 13  | `/admin/login` with the admin user    | `/admin`                              | Pass✅️ |
| 14  | Book list search and page 2           | rows from the API                     | Pass✅️ |
| 15  | Add a book, edit the price, delete it | table matches each step               | Pass✅️ |
| 16  | Reader token on `POST /api/books`     | 403                                   | Pass✅️ |
| 17  | Invoice list                          | includes the order from check 9       | Pass✅️ |
| 18  | Open that invoice                     | customer, lines, total                | Pass✅️ |
| 19  | Logout in the admin bar               | `/admin/login`                        | Pass✅️ |
| 20  | Customer store after the admin work   | header, cart, and checkout still work | Pass✅️ |

### API

All commands pass✅️

---

Fail 3: On `/login`, a wrong password did not show a message above the form. The error appeared under the password field, and the page stayed on `/login`.
Cause: The wrong-password message was placed under the password field instead of above the form.
Changed `web/src/pages/login/LoginPage.tsx`.

Check 1: Mentor confirmed that register may open `/` instead of `/account`. No redirect change was required.

## Second run

### Customer

| #   | Check                                  | Expect                                           | Result |
| --- | -------------------------------------- | ------------------------------------------------ | ------ |
| 1   | Register a new user                    | 201, then the account page                       | Pass✅️ |
| 2   | Log out, log in with that user         | token saved, header shows the name               | Pass✅️ |
| 3   | Wrong password                         | message on the form, no redirect                 | Pass✅️ |
| 4   | `/`                                    | books from `GET /api/books`, not the sample list | Pass✅️ |
| 5   | Search, then page 2, then reload       | same list                                        | Pass✅️ |
| 6   | Open a book                            | title and price match the card                   | Pass✅️ |
| 7   | Add to cart                            | drawer opens, badge counts the quantity          | Pass✅️ |
| 8   | Reload                                 | the same lines are still in the cart             | Pass✅️ |
| 9   | Checkout                               | order created, cart empty, stock reduced         | Pass✅️ |
| 10  | Open that order                        | lines and total match what was in the cart       | Pass✅️ |
| 11  | Guest opens `/checkout` and `/account` | `/login`                                         | Pass✅️ |

### Admin

| #   | Check                                 | Expect                                | Result |
| --- | ------------------------------------- | ------------------------------------- | ------ |
| 12  | Customer opens `/admin`               | not the dashboard                     | Pass✅️ |
| 13  | `/admin/login` with the admin user    | `/admin`                              | Pass✅️ |
| 14  | Book list search and page 2           | rows from the API                     | Pass✅️ |
| 15  | Add a book, edit the price, delete it | table matches each step               | Pass✅️ |
| 16  | Reader token on `POST /api/books`     | 403                                   | Pass✅️ |
| 17  | Invoice list                          | includes the order from check 9       | Pass✅️ |
| 18  | Open that invoice                     | customer, lines, total                | Pass✅️ |
| 19  | Logout in the admin bar               | `/admin/login`                        | Pass✅️ |
| 20  | Customer store after the admin work   | header, cart, and checkout still work | Pass✅️ |

### API

All commands pass✅️

**No checks were left failing.**
