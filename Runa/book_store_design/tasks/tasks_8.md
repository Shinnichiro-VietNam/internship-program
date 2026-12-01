# Book Store Design Tasks 8 — Week 8: Admin login

**Duration:** ~25 hours · **Prerequisite:** `tasks_7.md` complete. `/admin` opens for any logged-in user. `POST` and `PUT /api/books` save. Delete is still disabled.

This week adds a login screen used only by admins, an API that rejects everyone else, and wires that screen to the API. After that, only an admin can open `/admin` or change a book.

Continue in `../../book_store/`. Write `../task_1/notes_week8.md`.

**UI reference:** Reuse the customer login layout from week 4 (`AuthLayout`, pill inputs, full-width accent button). The title is “Admin”. No new template.

```text
Guest opens /admin → /admin/login → POST /api/admin/login
        ↓ role is admin
useAuthStore saves the token → /admin
        ↓ role is not admin
401, stay on the form, “This account is not an admin.”
```

---

## Blocks overview

| Block | Exercise | Task | ~Hours |
| ----- | -------- | ---- | ------ |
| A | 1 | UI Login Admin | 7 |
| B | 2–3 | Create API Login Admin | 7 |
| C | 4–5 | Integrate API | 11 |

---

## Rules (this week)

- Follow `../../book_store/README_api.md` and `README_web.md`. The login page calls `Auth`. It does not import Axios.
- Customer `/login` and `/register` stay as they are. Register still creates `role` `reader`.
- Copy the role idea from `../../laravel/task_1/` (`users.role`, `User::isAdmin()`). Do not copy the customer table.
- One admin user in the seeder: `admin@example.com` / `password`. Write that in the notes. Do not commit `.env`.

---

## Exercise 1: UI Login Admin (Block A)

`web/src/pages/admin/AdminLoginPage.tsx`

Same column as `LoginPage`: email, password, Yup, red errors, full-width “Log in”.

| Piece | This week |
| ----- | --------- |
| Route | `/admin/login`, public. A user who already has a token and `role === "admin"` is sent to `/admin` |
| Layout | `AuthLayout` title “Admin”. Breadcrumb “Home → Admin” |
| Extra line | Under the button: “Customer? Log in here” linking to `/login` |
| Submit | Logs the values. No request yet. That is Exercise 4 |

`/admin` and every nested admin route stay behind a guard. Change the guest redirect from `/login` to `/admin/login`.

The customer header “Admin” link stays for now. Exercise 5 hides it unless `role` is `admin`.

---

## Exercise 2: `users.role` (Block B)

Migration `add_role_to_users_table`: `string role`, default `reader`.

| Role | Who |
| ---- | --- |
| `reader` | Anyone who registers on `/register` |
| `admin` | The seeded admin only |

`UserResource` adds `role`. `GET /api/user` returns it. `useAuthStore` keeps `role` next to `name` and `email`.

Existing users with no role become `reader` in the migration.

---

## Exercise 3: Admin login API (Block B)

`POST /api/admin/login`. Body: `email`, `password`. No auth header.

| Case | Result |
| ---- | ------ |
| Unknown email or wrong password | 401, message “Invalid credentials.” |
| Right password, `role` is not `admin` | 401, message “This account is not an admin.” |
| Right password, `role` is `admin` | 200, same token body as `POST /api/login`: `token`, `token_type` |

Use one Action, `Actions/Auth/LoginAdminAction`. It may call the same password check as customer login, then refuse a non-admin. Do not issue a token for a reader on this route.

`BookPolicy`: `create`, `update`, and `delete` require `isAdmin()`. `viewAny` and `view` stay public. A reader who calls `POST` or `PUT /api/books` gets 403.

`DELETE /api/books/{book}`: admin only, 204. Unknown id is 404.

```bash
curl -s -X POST http://127.0.0.1:8000/api/admin/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@example.com\",\"password\":\"password\"}"
curl -s -X POST http://127.0.0.1:8000/api/books \
  -H "Authorization: Bearer READER_TOKEN" -H "Content-Type: application/json" \
  -d "{\"title\":\"X\",\"author\":\"Y\",\"price\":1000,\"stock_qty\":1,\"published_year\":2020}"
```

The second call is 403.

---

## Exercise 4: Wire the admin login (Block C)

`Auth.adminLogin({ email, password })` → `POST /api/admin/login`.

- Success: save the token, `GET /api/user`, then go to `/admin`.
- 401: the message under the form. Fields stay filled. No redirect.
- Submit disabled while the request runs, same as the customer login.

---

## Exercise 5: Close the admin to readers (Block C)

| Place | Rule |
| ----- | ---- |
| Guard on `/admin` | No token → `/admin/login`. Token but `role` is not `admin` → `/` |
| Header “Admin” link | Render only when `role` is `admin` |
| `BookForm` 403 | Form-level box “You are not allowed to change books.” Stay on the page |
| Delete | Enable the button. Confirm dialog: “Delete <title>?”. Yes calls `Book.destroy(id)`, then reloads the table. 403 uses the same message |

A reader who types `/admin` in the address bar ends on `/`, not on the dashboard.

---

## Test checklist (`notes_week8.md`)

| # | Check | Expect |
| - | ----- | ------ |
| 1 | Guest opens `/admin` | `/admin/login`, title “Admin” |
| 2 | Empty submit | Yup errors, no request |
| 3 | Customer email on the admin form | 401, “This account is not an admin.”, still on the form |
| 4 | `admin@example.com` | `/admin`, name in the top bar |
| 5 | Reader logged in on the store, header | no “Admin” link |
| 6 | Reader calls `POST /api/books` | 403 |
| 7 | Admin adds a book | row appears |
| 8 | Admin deletes that book | confirm, row is gone |
| 9 | Customer `/login` and `/register` | still work, new user is `reader` |
| 10 | Logout from the admin top bar | `/admin/login` |

---

## Docs

- [Laravel Sanctum](https://laravel.com/docs/sanctum)
- [Laravel authorization](https://laravel.com/docs/authorization)
- Layout: `../../book_store/README_api.md`, `../../book_store/README_web.md`
- Role sample: `../../laravel/task_1/`

---

## Submission

- [ ] `/admin/login` screen
- [ ] `users.role`, `POST /api/admin/login`, `BookPolicy`, `DELETE /api/books/{book}`
- [ ] Screen calls the admin login. Readers cannot open `/admin` or change a book
- [ ] `notes_week8.md` with the seeded admin and the checklist
- [ ] `.env` not committed

---

## Next

`tasks_9.md` — invoice screens, order API, checkout from the cart.
