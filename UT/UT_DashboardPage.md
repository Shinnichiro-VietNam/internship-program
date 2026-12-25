# DashboardPage 画面テスト（UT）

## 画面情報

| 項目 | 内容 |
| ---- | ---- |
| 画面名 | DashboardPage |
| component | `DashboardPage` |
| source | `Runa/book_store/web/src/pages/admin/DashboardPage.tsx` |
| route | `/admin` |

関連レイアウト: `AdminLayout`（サイドバー、Sign out、View store）。

## 事前条件（共通）

- API と Web が起動していること。
- 管理者: `admin@example.com` / `password`
- 一般ユーザー: `test@example.com` / `password`
- シーダー直後は書籍 8 件、うち在庫0が 1 件（`Unpublished Prototype Notes`）。

## 確認が必要な事項

- Out of stock は先頭 50 件だけを数える。ヒント文言は `Partial count (first 50)`。
- 集計取得に失敗しても、画面上の値は `—` のまま。エラーメッセージや Retry はない。

## テストケース

| TestDefinitionCode | TestSpec | Category | Steps | ExpectedResult | Priority |
| ------------------ | -------- | -------- | ----- | -------------- | -------- |
| DashboardPage-UT-001 | 未ログインで /admin を開くと管理者ログインへ送られる | Permission | 1. ログアウトする。<br>2. `http://localhost:5173/admin` を開く。 | `/admin/login` に遷移する。Dashboard は表示されない。 | High |
| DashboardPage-UT-002 | 一般ユーザーが /admin を開くとホームへ送られる | Permission | 1. `test@example.com` で顧客ログインする。<br>2. `http://localhost:5173/admin` を開く。 | `/` に遷移する。Dashboard は表示されない。 | High |
| DashboardPage-UT-003 | 管理者ログイン後の初期表示 | Initial Display | 1. `/admin/login` で `admin@example.com` / `password` でログインする。<br>2. Dashboard を見る。 | 1. 見出し `Dashboard` と説明 `Overview of your store` が表示される。<br>2. カード `Books` `Out of stock` `Orders` が表示される。<br>3. Out of stock カードに `Partial count (first 50)` が表示される。<br>4. 左サイドバーに `Dashboard` `Books` `Add a book` `Orders` がある。 | High |
| DashboardPage-UT-004 | Books 件数が実際の書籍数と一致する | Data Integrity | 1. 管理者で Dashboard を開く。<br>2. Books の数値を控える。<br>3. サイドバーの `Books` を開き、一覧の総件数（Showing の of の値）を見る。 | Dashboard の Books と、書籍一覧の総件数が一致する。シーダー直後なら `8`。 | High |
| DashboardPage-UT-005 | Out of stock が在庫0の件数と一致する | Data Integrity | 1. 書籍が 50 件以下の状態で Dashboard を開く。<br>2. Out of stock の数値を見る。 | シーダー直後なら `1`。在庫0の書籍を増やすと、その件数に合わせて増える。 | High |
| DashboardPage-UT-006 | Orders 件数が注文総数と一致する | Data Integrity | 1. 管理者で Dashboard を開く。<br>2. Orders の数値を控える。<br>3. サイドバーの `Orders` を開き、総件数を見る。 | Dashboard の Orders と、Invoices 一覧の総件数が一致する。 | High |
| DashboardPage-UT-007 | 読み込み前はカード値が — である | UI Display | 1. ネットワークを遅くする。<br>2. 管理者で `/admin` を開く。<br>3. 読み込み完了前のカード値を見る。 | Books / Out of stock / Orders の値が一時的に `—` である。 | Low |
| DashboardPage-UT-008 | API停止時もカード値は — のまま | Error Handling | 1. 管理者でログインする。<br>2. API を停止する。<br>3. `/admin` を開く。 | カード値は `—` のまま。エラーメッセージや Retry は表示されない。 | Medium |
| DashboardPage-UT-009 | サイドバーの Books で書籍一覧へ遷移する | Navigation | 1. 管理者で Dashboard を開く。<br>2. サイドバーの `Books` をクリックする。 | `/admin/books` が開く。 | High |
| DashboardPage-UT-010 | サイドバーの Add a book で追加画面へ遷移する | Navigation | 1. 管理者で Dashboard を開く。<br>2. サイドバーの `Add a book` をクリックする。 | `/admin/books/new` が開く。 | High |
| DashboardPage-UT-011 | サイドバーの Orders で請求一覧へ遷移する | Navigation | 1. 管理者で Dashboard を開く。<br>2. サイドバーの `Orders` をクリックする。 | `/admin/orders` が開き、見出し `Invoices` が表示される。 | High |
| DashboardPage-UT-012 | サイドバーのロゴで Dashboard に戻れる | Navigation | 1. 管理者で `/admin/books` を開く。<br>2. サイドバー上部の Bookory ロゴをクリックする。 | `/admin` が開く。 | Medium |
| DashboardPage-UT-013 | 右上メニューに管理者名とメールが出る | UI Display | 1. 管理者で Dashboard を開く。<br>2. 右上の `Admin` をクリックする。 | メニューに `Admin` と `admin@example.com`、`View store`、`Sign out` が表示される。 | Medium |
| DashboardPage-UT-014 | View store で顧客ホームへ遷移する | Navigation | 1. 管理者で Dashboard を開く。<br>2. 右上メニューを開く。<br>3. `View store` をクリックする。 | `/` が開く。 | Medium |
| DashboardPage-UT-015 | Sign out で管理者ログインへ戻る | Positive | 1. 管理者で Dashboard を開く。<br>2. 右上メニューを開く。<br>3. `Sign out` をクリックする。 | `/admin/login` に遷移する。 | High |
| DashboardPage-UT-016 | Sign out 後に /admin を開くとログインへ送られる | Permission | 1. Dashboard から Sign out する。<br>2. `http://localhost:5173/admin` を開く。 | `/admin/login` に遷移する。 | High |
| DashboardPage-UT-017 | 書籍追加後に Books 件数が増える | Data Integrity | 1. Dashboard の Books 件数を控える。<br>2. 書籍を1件追加する。<br>3. Dashboard に戻る。 | Books が控えた値より 1 大きい。 | High |
| DashboardPage-UT-018 | 狭い画面でメニューボタンからサイドバーを開ける | UI Display | 1. ブラウザ幅をスマートフォン相当にする。<br>2. 管理者で `/admin` を開く。<br>3. 左上の `☰`（Open menu）をクリックする。 | サイドバーが表示される。 | Low |
