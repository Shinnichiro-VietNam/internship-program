# AdminOrderPage 画面テスト（UT）

## 画面情報

| 項目      | 内容                                                     |
| --------- | -------------------------------------------------------- |
| 画面名    | AdminOrderPage                                           |
| component | `AdminOrderPage`                                         |
| source    | `Runa/book_store/web/src/pages/admin/AdminOrderPage.tsx` |
| route     | `/admin/orders/:id`                                      |

## 事前条件（共通）

- API と Web が起動していること。
- 管理者でログインしていること。
- 実施前に顧客注文を1件作り、注文IDを控える。

## 確認が必要な事項

- 存在しない ID、数値でない ID、API 失敗は、いずれも `Invoice not found` になる。Retry ボタンはない。
- ステータス変更機能は画面にない。

## テストケース

| TestDefinitionCode    | TestSpec                                         | Category        | Steps                                                                                                                                                | ExpectedResult                                                                                                                                                                                                                                                                       | Priority |
| --------------------- | ------------------------------------------------ | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| AdminOrderPage-UT-001 | 未ログインでは管理者ログインへ送られる           | Permission      | 1. ログアウトする。 2. `http://localhost:5173/admin/orders/1` を開く。                                                                               | `/admin/login` に遷移する。                                                                                                                                                                                                                                                          | High✅️   |
| AdminOrderPage-UT-002 | 一般ユーザーは請求詳細を開けない                 | Permission      | 1. `test@example.com` でログインする。 2. `/admin/orders/1` を開く。                                                                                 | `/` に遷移する。                                                                                                                                                                                                                                                                     | High✅️   |
| AdminOrderPage-UT-003 | 存在する請求の初期表示                           | Initial Display | 1. `test@example.com` で `The Art of Readable Code` を数量1で注文し、注文IDを控える。 2. 管理者でログインする。 3. `/admin/orders/{そのID}` を開く。 | 1. 見出しが `Invoice #{注文ID}` である。 2. 説明に日付と `Test User` が含まれる。 3. `test@example.com` が表示される。 4. Status が `pending`、合計が `¥3,200` である。 5. 明細に Title `The Art of Readable Code`、Price `¥3,200`、Quantity `1`、Line Total `¥3,200` が表示される。 | High✅️   |
| AdminOrderPage-UT-004 | 読み込み中に Loading... が出る                   | UI Display      | 1. ネットワークを遅くする。 2. 管理者で存在する請求詳細を開く。                                                                                      | `Loading...` が表示される。                                                                                                                                                                                                                                                          | Medium✅️ |
| AdminOrderPage-UT-005 | 存在しない ID は Invoice not found               | Error Handling  | 1. 管理者で `http://localhost:5173/admin/orders/99999` を開く。                                                                                      | `Invoice not found` と `Back to invoices` が表示される。                                                                                                                                                                                                                             | High✅️   |
| AdminOrderPage-UT-006 | Back to invoices で一覧へ戻れる                  | Navigation      | 1. `/admin/orders/99999` を開く。 2. `Back to invoices` をクリックする。                                                                             | `/admin/orders` が開く。                                                                                                                                                                                                                                                             | Medium✅️ |
| AdminOrderPage-UT-007 | 数値でない ID は Invoice not found               | Negative        | 1. 管理者で `http://localhost:5173/admin/orders/abc` を開く。                                                                                        | `Invoice not found` が表示される。                                                                                                                                                                                                                                                   | Medium✅️ |
| AdminOrderPage-UT-008 | 管理者は他ユーザーの注文詳細を見られる           | Permission      | 1. 一般ユーザーで注文を作る。 2. 管理者でその注文の `/admin/orders/{ID}` を開く。                                                                    | 顧客名、メール、明細、合計が表示される。                                                                                                                                                                                                                                             | High✅️   |
| AdminOrderPage-UT-009 | 複数明細の行合計と請求合計が一致する             | Business Logic  | 1. 2冊をカートに入れて注文する。 2. 管理者でその請求詳細を開く。                                                                                     | 各 Line Total は Price × Quantity である。画面の合計は各 Line Total の合計と一致する。                                                                                                                                                                                               | High✅️   |
| AdminOrderPage-UT-010 | 注文後に書籍価格を変えても請求の単価は変わらない | Data Integrity  | 1. ある書籍を注文する。 2. 管理画面でその書籍の Price を変更する。 3. 同じ請求詳細を開く。                                                           | 明細の Price は注文時点の金額のままである。                                                                                                                                                                                                                                          | High✅️   |
| AdminOrderPage-UT-011 | 顧客画面の注文内容と請求詳細が一致する           | Data Integrity  | 1. 顧客で注文し、顧客の注文詳細の書籍・数量・合計を控える。 2. 管理者で同じ ID の請求詳細を開く。                                                    | 書籍名、数量、合計が顧客画面と一致する。                                                                                                                                                                                                                                             | High✅️   |
| AdminOrderPage-UT-012 | API停止時は Invoice not found になる             | Error Handling  | 1. 管理者でログインする。 2. API を停止する。 3. 存在する請求詳細 URL を開く。                                                                       | `Invoice not found` と `Back to invoices` が表示される。                                                                                                                                                                                                                             | Medium✅️ |
