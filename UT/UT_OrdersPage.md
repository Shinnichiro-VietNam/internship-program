# OrdersPage 画面テスト（UT）

## 画面情報

| 項目      | 内容                                                  |
| --------- | ----------------------------------------------------- |
| 画面名    | OrdersPage                                            |
| component | `OrdersPage`                                          |
| source    | `Runa/book_store/web/src/pages/orders/OrdersPage.tsx` |
| route     | `/orders`                                             |

## 事前条件（共通）

- API と Web が起動していること。
- 一般ユーザー: `test@example.com` / `password`
- 一覧は 1 ページあたり 10 件。

## テストケース

| TestDefinitionCode | TestSpec                                        | Category        | Steps                                                                                               | ExpectedResult                                                                                                                                                                             | Priority |
| ------------------ | ----------------------------------------------- | --------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| OrdersPage-UT-001  | 未ログインで /orders を開くとログインへ送られる | Permission      | 1. ログアウトする。 2. `http://localhost:5173/orders` を開く。                                      | `/login` に遷移する。                                                                                                                                                                      | High✅️   |
| OrdersPage-UT-002  | 注文0件の初期表示                               | Initial Display | 1. 注文が1件もない一般ユーザーでログインする（新規登録直後など）。 2. `/orders` を開く。            | 1. 見出し `Orders` が表示される。 2. パンくずが `Home → Orders` である。 3. `You have no orders yet` と `Return to shop` が表示される。                                                    | High✅️   |
| OrdersPage-UT-003  | Return to shop でホームへ戻れる                 | Navigation      | 1. 注文0件のユーザーで `/orders` を開く。 2. `Return to shop` をクリックする。                      | `/` が開く。                                                                                                                                                                               | Medium✅️ |
| OrdersPage-UT-004  | 読み込み中に Loading... が出る                  | UI Display      | 1. ネットワークを遅くする。 2. ログイン済みで `/orders` を開く。                                    | `Loading...` が表示される。                                                                                                                                                                | Medium✅️ |
| OrdersPage-UT-005  | 注文があるときのテーブル表示                    | UI Display      | 1. `test@example.com` でログインし、注文を1件以上作る。 2. `/orders` を開く。                       | 1. 列見出し `Order` `Date` `Items` `Status` `Total` が表示される。 2. 行に `#注文ID`、日付、`書籍名 × 数量`、ステータス、合計金額が表示される。 3. 新規注文の Status は `pending` である。 | High✅️   |
| OrdersPage-UT-006  | 行クリックで注文詳細へ遷移する                  | Navigation      | 1. 注文がある `/orders` を開く。 2. 先頭行をクリックする。                                          | `/orders/{その注文ID}` が開く。                                                                                                                                                            | High✅️   |
| OrdersPage-UT-007  | 自分の注文だけが表示される                      | Permission      | 1. ユーザーAで注文を作る。 2. ログアウトし、別の一般ユーザーBでログインする。 3. `/orders` を開く。 | ユーザーAの注文は表示されない。Bに注文がなければ空表示になる。                                                                                                                             | High✅️   |
| OrdersPage-UT-008  | 11件以上あるとページ送りが出る                  | Pagination      | 1. 同じユーザーで注文を11件作る。 2. `/orders` を開く。                                             | 1. 1ページ目に10件表示される。 2. `Showing 1 to 10 of 11` が表示される。 3. `Page 1 of 2` が表示される。                                                                                   | High✅️   |
| OrdersPage-UT-009  | 2ページ目に残りの注文が出る                     | Pagination      | 1. 注文が11件ある状態で `/orders` を開く。 2. `Next` をクリックする。                               | URL が `/orders?page=2` になる。`Showing 11 to 11 of 11` となり、残り1件が表示される。                                                                                                     | High✅️   |
| OrdersPage-UT-010  | API停止時にエラーと Retry が出る                | Error Handling  | 1. ログインする。 2. API を停止する。 3. `/orders` を開く。                                         | エラーメッセージと `Retry` が表示される。                                                                                                                                                  | High✅️   |
| OrdersPage-UT-011  | Retry で一覧を再取得できる                      | Error Handling  | 1. API 停止中に `/orders` でエラーを出す。 2. API を再起動する。 3. `Retry` をクリックする。        | エラーが消え、注文一覧または空表示が出る。                                                                                                                                                 | High✅️   |
| OrdersPage-UT-012  | パンくずの Home でホームへ戻れる                | Navigation      | 1. ログイン済みで `/orders` を開く。 2. パンくずの `Home` をクリックする。                          | `/` が開く。                                                                                                                                                                               | Low✅️    |
| OrdersPage-UT-013  | 日付が英語の短い形式で表示される                | UI Display      | 1. 注文がある `/orders` を開く。 2. Date 列を見る。                                                 | `Dec 24, 2026` のように、月の略称・日・年で表示される。                                                                                                                                    | Low✅️    |
| OrdersPage-UT-014  | 再読み込み後も同じページの一覧が出る            | Data Integrity  | 1. 注文が11件ある状態で `/orders?page=2` を開く。 2. ブラウザを再読み込みする。                     | 2ページ目の一覧が再表示される。                                                                                                                                                            | Medium✅️ |
