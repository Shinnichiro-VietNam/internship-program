# AdminBooksPage 画面テスト（UT）

## 画面情報

| 項目 | 内容 |
| ---- | ---- |
| 画面名 | AdminBooksPage |
| component | `AdminBooksPage` |
| source | `Runa/book_store/web/src/pages/admin/AdminBooksPage.tsx` |
| route | `/admin/books` |

## 事前条件（共通）

- API と Web が起動していること。
- 管理者でログインしていること（`admin@example.com` / `password`）。
- 一覧は 1 ページあたり 7 件。シーダー書籍は 8 件なので、初期状態で 2 ページある。

## テストケース

| TestDefinitionCode | TestSpec | Category | Steps | ExpectedResult | Priority |
| ------------------ | -------- | -------- | ----- | -------------- | -------- |
| AdminBooksPage-UT-001 | 未ログインでは管理者ログインへ送られる | Permission | 1. ログアウトする。<br>2. `http://localhost:5173/admin/books` を開く。 | `/admin/login` に遷移する。 | High |
| AdminBooksPage-UT-002 | 一般ユーザーは書籍一覧を開けない | Permission | 1. `test@example.com` でログインする。<br>2. `/admin/books` を開く。 | `/` に遷移する。 | High |
| AdminBooksPage-UT-003 | 書籍一覧の初期表示 | Initial Display | 1. 管理者でログインする。<br>2. `/admin/books` を開く。 | 1. 見出し `Books` とパンくず `Home › Books` が表示される。<br>2. `All books in the store` が表示される。<br>3. `+ Add book` が表示される。<br>4. 検索欄プレースホルダーが `Search by title...` である。<br>5. `Search` と `Clear` が表示される。<br>6. 列表見出しが `ID` `Title` `Price` `Stock` `Published` `Actions` である。 | High |
| AdminBooksPage-UT-004 | 1ページ目に最大7件表示される | Pagination | 1. シーダー直後の状態で管理者ログインする。<br>2. `/admin/books` を開く。<br>3. 表の行数を数える。 | 行は 7 件。`Showing 1 to 7 of 8` が表示される。 | High |
| AdminBooksPage-UT-005 | 2ページ目に残りの書籍が出る | Pagination | 1. シーダー直後で `/admin/books` を開く。<br>2. ページ番号 `2` または次ページボタンをクリックする。 | URL に `page=2` が付く。`Showing 8 to 8 of 8` となり、残り 1 件が表示される。 | High |
| AdminBooksPage-UT-006 | 行にタイトル・著者・価格・在庫が出る | UI Display | 1. `/admin/books` を開く。<br>2. `The Art of Readable Code` の行を見る。 | タイトル `The Art of Readable Code`、著者 `Dustin Boswell`、価格 `¥3,200`、Stock に `In stock` と `30`、Published `2018` が表示される。 | High |
| AdminBooksPage-UT-007 | 在庫0の行は Out of stock になる | UI Display | 1. `/admin/books` を開く。<br>2. 必要なら 2 ページ目へ進む。<br>3. `Unpublished Prototype Notes` の行を見る。 | Stock に `Out of stock` と `0` が表示される。 | Medium |
| AdminBooksPage-UT-008 | タイトル検索で一致行だけ出る | Search | 1. `/admin/books` を開く。<br>2. 検索欄に `Clean` と入力する。<br>3. `Search` をクリックする。 | URL に `title=Clean` が付く。`Clean Code` の行だけが表示される。 | High |
| AdminBooksPage-UT-009 | 検索0件のとき No books yet が出る | Search | 1. `/admin/books` を開く。<br>2. 検索欄に `zzzz-no-book` と入力する。<br>3. `Search` をクリックする。 | `No books yet` と `+ Add book` が表示される。 | High |
| AdminBooksPage-UT-010 | Clear で検索条件が消える | Search | 1. `/admin/books?title=Clean` を開く。<br>2. `Clear` をクリックする。 | URL から `title` が消える。全件の1ページ目が表示される。検索欄も空になる。 | High |
| AdminBooksPage-UT-011 | 検索時にページが1に戻る | Search | 1. `/admin/books?page=2` を開く。<br>2. 検索欄に `Clean` と入力する。<br>3. `Search` をクリックする。 | URL から `page` が消え、検索結果の1ページ目が表示される。 | Medium |
| AdminBooksPage-UT-012 | + Add book で追加画面へ遷移する | Navigation | 1. `/admin/books` を開く。<br>2. 右上の `+ Add book` をクリックする。 | `/admin/books/new` が開く。 | High |
| AdminBooksPage-UT-013 | Edit で編集画面へ遷移する | Navigation | 1. `/admin/books` を開く。<br>2. `The Art of Readable Code` の行の `Edit` をクリックする。 | `/admin/books/{そのID}/edit` が開く。 | High |
| AdminBooksPage-UT-014 | Delete の確認でキャンセルすると削除されない | Delete | 1. `/admin/books` を開く。<br>2. 任意の行の `Delete` をクリックする。<br>3. 確認ダイアログでキャンセルする。 | 確認文は `Delete {書籍タイトル}?` である。キャンセル後もその行は残る。 | High |
| AdminBooksPage-UT-015 | Delete を確定すると行が消える | Delete | 1. 削除用の書籍を1件追加する（例: タイトル `Delete Me Book`）。<br>2. `/admin/books` でその行の `Delete` をクリックする。<br>3. 確認ダイアログで OK する。 | その行が一覧から消える。再読み込みしても戻らない。 | High |
| AdminBooksPage-UT-016 | 読み込み中はスケルトン行が出る | UI Display | 1. ネットワークを遅くする。<br>2. `/admin/books` を開く。 | 表の中に灰色のプレースホルダー行が表示される。 | Medium |
| AdminBooksPage-UT-017 | API停止時にエラーと Retry が出る | Error Handling | 1. 管理者でログインする。<br>2. API を停止する。<br>3. `/admin/books` を開く。 | エラーメッセージと `Retry` が表示される。 | High |
| AdminBooksPage-UT-018 | Retry で一覧を再取得できる | Error Handling | 1. API 停止中に `/admin/books` でエラーを出す。<br>2. API を再起動する。<br>3. `Retry` をクリックする。 | エラーが消え、書籍行が表示される。 | High |
| AdminBooksPage-UT-019 | パンくずの Home で Dashboard へ戻れる | Navigation | 1. `/admin/books` を開く。<br>2. パンくずの `Home` をクリックする。 | `/admin` が開く。 | Medium |
| AdminBooksPage-UT-020 | 出版年がない行は — と表示される | UI Display | 1. 出版年を空にした書籍を用意する。<br>2. `/admin/books` でその行を見る。 | Published 列が `—` である。 | Low |
| AdminBooksPage-UT-021 | 検索語の前後空白は除去される | Boundary | 1. `/admin/books` を開く。<br>2. 検索欄に `  Clean  ` と入力する。<br>3. `Search` をクリックする。 | `Clean Code` が表示される。 | Medium |
| AdminBooksPage-UT-022 | 書籍が0件のとき空表示になる | UI Display | 1. すべての書籍を削除する。<br>2. `/admin/books` を開く。 | `No books yet` と `+ Add book` が表示される。 | Medium |
| AdminBooksPage-UT-023 | 空表示の + Add book で追加画面へ遷移する | Navigation | 1. 書籍0件の `/admin/books` を開く。<br>2. 空表示内の `+ Add book` をクリックする。 | `/admin/books/new` が開く。 | Medium |
| AdminBooksPage-UT-024 | 検索後に再読み込みしても条件が残る | Search | 1. `/admin/books` で `Clean` を検索する。<br>2. ブラウザを再読み込みする。 | 検索欄に `Clean` が残り、`Clean Code` が表示される。 | Medium |
