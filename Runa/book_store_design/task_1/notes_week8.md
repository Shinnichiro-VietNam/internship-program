## Seeded admin

- email: `admin@example.com`
- password: `password`

## Test checklist (`notes_week8.md`)

| #   | Check list                            | Expect                                                  | OK? |
| --- | ------------------------------------- | ------------------------------------------------------- | --- |
| 1   | Guest opens `/admin`                  | `/admin/login`, title “Admin”                           | ✅️  |
| 2   | Empty submit                          | Yup errors, no request                                  | ✅️  |
| 3   | Customer email on the admin form      | 401, “This account is not an admin.”, still on the form | ✅️  |
| 4   | `admin@example.com`                   | `/admin`, name in the top bar                           | ✅️  |
| 5   | Reader logged in on the store, header | no “Admin” link                                         | ✅️  |
| 6   | Reader calls `POST /api/books`        | 403                                                     | ✅️  |
| 7   | Admin adds a book                     | row appears                                             | ✅️  |
| 8   | Admin deletes that book               | confirm, row is gone                                    | ✅️  |
| 9   | Customer `/login` and `/register`     | still work, new user is `reader`                        | ✅️  |
| 10  | Logout from the admin top bar         | `/admin/login`                                          | ✅️  |
