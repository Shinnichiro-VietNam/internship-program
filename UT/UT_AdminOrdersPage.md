# AdminOrdersPage 画面テスト（UT）

## 画面情報

| 項目      | 内容                                                      |
| --------- | --------------------------------------------------------- |
| 画面名    | AdminOrdersPage                                           |
| component | `AdminOrdersPage`                                         |
| source    | `Runa/book_store/web/src/pages/admin/AdminOrdersPage.tsx` |
| route     | `/admin/orders`                                           |

## 事前条件（共通）

- API と Web が起動していること。
- 管理者でログインしていること。
- 一覧は 1 ページあたり 15 件。
- 管理者は全ユーザーの注文を見られる。

## テストケース

| TestDefinitionCode     | TestSpec                               | Category        | Steps                                                                                                          | ExpectedResult                                                                                                                           | Priority |
| ---------------------- | -------------------------------------- | --------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| AdminOrdersPage-UT-001 | 未ログインでは管理者ログインへ送られる | Permission      | 1. ログアウトする。 2. `http://localhost:5173/admin/orders` を開く。                                           | `/admin/login` に遷移する。                                                                                                              | High✅️   |
| AdminOrdersPage-UT-002 | 一般ユーザーは請求一覧を開けない       | Permission      | 1. `test@example.com` でログインする。 2. `/admin/orders` を開く。                                             | `/` に遷移する。                                                                                                                         | High✅️   |
| AdminOrdersPage-UT-003 | 請求一覧の初期表示                     | Initial Display | 1. 管理者でログインする。 2. `/admin/orders` を開く。                                                          | 1. 見出し `Invoices` と説明 `Orders placed in the store` が表示される。 2. 列表見出しが `ID` `Date` `Customer` `Status` `Total` である。 | High✅️   |
| AdminOrdersPage-UT-004 | 注文0件のとき No orders yet            | UI Display      | 1. 注文が1件もないデータベースで管理者ログインする。 2. `/admin/orders` を開く。                               | `No orders yet` が表示される。                                                                                                           | Medium✅️ |
| AdminOrdersPage-UT-005 | 顧客が作った注文が一覧に出る           | Data Integrity  | 1. `test@example.com` で注文を1件作る。 2. 管理者で `/admin/orders` を開く。                                   | その注文の ID、日付、Customer `Test User`、Status `pending`、合計金額が表示される。                                                      | High✅️   |
| AdminOrdersPage-UT-006 | 行クリックで請求詳細へ遷移する         | Navigation      | 1. 注文がある `/admin/orders` を開く。 2. 先頭行をクリックする。                                               | `/admin/orders/{そのID}` が開く。                                                                                                        | High✅️   |
| AdminOrdersPage-UT-007 | 読み込み中はスケルトン行が出る         | UI Display      | 1. ネットワークを遅くする。 2. 管理者で `/admin/orders` を開く。                                               | 表の中に灰色のプレースホルダー行が表示される。                                                                                           | Medium✅️ |
| AdminOrdersPage-UT-008 | API停止時にエラーと Retry が出る       | Error Handling  | 1. 管理者でログインする。 2. API を停止する。 3. `/admin/orders` を開く。                                      | エラーメッセージと `Retry` が表示される。                                                                                                | High✅️   |
| AdminOrdersPage-UT-009 | Retry で一覧を再取得できる             | Error Handling  | 1. API 停止中に `/admin/orders` でエラーを出す。 2. API を再起動する。 3. `Retry` をクリックする。             | エラーが消え、一覧または `No orders yet` が表示される。                                                                                  | High✅️   |
| AdminOrdersPage-UT-010 | 16件以上あるとページ送りが出る         | Pagination      | 1. 注文を16件用意する。 2. 管理者で `/admin/orders` を開く。                                                   | 1ページ目に15件表示される。`Showing 1 to 15 of 16` が表示される。                                                                        | High✅️   |
| AdminOrdersPage-UT-011 | 2ページ目に残りの注文が出る            | Pagination      | 1. 注文が16件ある状態で `/admin/orders` を開く。 2. ページ番号 `2` をクリックする。                            | URL に `page=2` が付く。`Showing 16 to 16 of 16` となり、残り1件が表示される。                                                           | High✅️   |
| AdminOrdersPage-UT-012 | 新しい注文が先頭に出る                 | Business Logic  | 1. 管理者で一覧の先頭 ID を控える。 2. 顧客で新しい注文を作る。 3. 管理者で `/admin/orders` を再読み込みする。 | 先頭行が、今作った新しい注文である。                                                                                                     | Medium✅️ |
| AdminOrdersPage-UT-013 | 合計が日本円で表示される               | UI Display      | 1. 合計が分かる注文を1件作る。 2. 管理者一覧の Total 列を見る。                                                | `¥3,200` のように円記号付きで表示される。                                                                                                | Low✅️    |
| AdminOrdersPage-UT-014 | 再読み込み後も同じページが残る         | Data Integrity  | 1. 注文が16件ある状態で `/admin/orders?page=2` を開く。 2. ブラウザを再読み込みする。                          | 2ページ目の一覧が再表示される。                                                                                                          | Medium✅️ |
