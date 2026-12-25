# OrderPage 画面テスト（UT）

## 画面情報

| 項目 | 内容 |
| ---- | ---- |
| 画面名 | OrderPage |
| component | `OrderPage` |
| source | `Runa/book_store/web/src/pages/orders/OrderPage.tsx` |
| route | `/orders/:id` |

## 事前条件（共通）

- API と Web が起動していること。
- 一般ユーザー: `test@example.com` / `password`
- 実施前に対象ユーザーで注文を1件作り、注文IDを控える。

## 確認が必要な事項

- 存在しない注文、他人の注文、不正な ID は、いずれも画面上 `Order not found` になる。
- API 停止など 403/404 以外の失敗も、ソース上は同じ `Order not found` 表示になる。Retry ボタンはない。

## テストケース

| TestDefinitionCode | TestSpec | Category | Steps | ExpectedResult | Priority |
| ------------------ | -------- | -------- | ----- | -------------- | -------- |
| OrderPage-UT-001 | 未ログインで注文詳細を開くとログインへ送られる | Permission | 1. ログアウトする。<br>2. `http://localhost:5173/orders/1` を開く。 | `/login` に遷移する。 | High |
| OrderPage-UT-002 | 自分の注文詳細の初期表示 | Initial Display | 1. `test@example.com` でログインする。<br>2. `The Art of Readable Code` を数量1で注文し、遷移先の注文IDを控える。<br>3. 表示内容を見る。 | 1. 見出しが `Order #{注文ID}` である。<br>2. パンくずが `Home → Orders → Order #{注文ID}` である。<br>3. 顧客名 `Test User`、日付、ステータス `pending`、合計 `¥3,200` が表示される。<br>4. 表に Title `The Art of Readable Code`、Price `¥3,200`、Quantity `1`、Line Total `¥3,200` が表示される。<br>5. `Back to orders` が表示される。 | High |
| OrderPage-UT-003 | 読み込み中に Loading... が出る | UI Display | 1. ネットワークを遅くする。<br>2. ログイン済みで自分の注文詳細 URL を開く。 | `Loading...` が表示される。 | Medium |
| OrderPage-UT-004 | 存在しない注文IDは Order not found | Error Handling | 1. ログインする。<br>2. `http://localhost:5173/orders/99999` を開く。 | `Order not found` と `Back to orders` が表示される。 | High |
| OrderPage-UT-005 | 他人の注文は Order not found | Permission | 1. ユーザーAで注文を作り、注文IDを控える。<br>2. ログアウトし、ユーザーBでログインする。<br>3. `/orders/{ユーザーAの注文ID}` を開く。 | `Order not found` が表示される。注文の明細は見えない。 | High |
| OrderPage-UT-006 | 数値でない ID は Order not found | Negative | 1. ログインする。<br>2. `http://localhost:5173/orders/abc` を開く。 | `Order not found` と `Back to orders` が表示される。 | Medium |
| OrderPage-UT-007 | Back to orders で一覧へ戻れる | Navigation | 1. 自分の注文詳細を開く。<br>2. `Back to orders` をクリックする。 | `/orders` が開く。 | High |
| OrderPage-UT-008 | 見つからない画面の Back to orders で一覧へ戻れる | Navigation | 1. `/orders/99999` を開く。<br>2. `Back to orders` をクリックする。 | `/orders` が開く。 | Medium |
| OrderPage-UT-009 | パンくずの Orders で一覧へ戻れる | Navigation | 1. 自分の注文詳細を開く。<br>2. パンくずの `Orders` をクリックする。 | `/orders` が開く。 | Medium |
| OrderPage-UT-010 | パンくずの Home でホームへ戻れる | Navigation | 1. 自分の注文詳細を開く。<br>2. パンくずの `Home` をクリックする。 | `/` が開く。 | Low |
| OrderPage-UT-011 | 複数明細の行合計と注文合計が一致する | Business Logic | 1. 2冊をカートに入れて注文する。<br>2. 注文詳細の各 Line Total と画面上部の合計を見る。 | 各 Line Total は Price × Quantity である。画面上部の合計は各 Line Total の合計と一致する。 | High |
| OrderPage-UT-012 | 注文後に書籍価格を変えても注文詳細の単価は変わらない | Data Integrity | 1. ある書籍を注文し、注文詳細の Price を控える。<br>2. 管理画面でその書籍の Price を変更する。<br>3. 同じ注文詳細を再度開く。 | 注文詳細の Price は注文時点の金額のままである。 | High |
| OrderPage-UT-013 | チェックアウト直後の明細がカート内容と一致する | Data Integrity | 1. カートに入れた書籍名・数量・合計を控える。<br>2. Place order する。<br>3. 遷移先の注文詳細を見る。 | 書籍名、数量、合計がカート時点と一致する。 | High |
