# BookEditPage 画面テスト（UT）

## 画面情報

| 項目 | 内容 |
| ---- | ---- |
| 画面名 | BookEditPage |
| component | `BookEditPage` |
| source | `Runa/book_store/web/src/pages/admin/BookEditPage.tsx` |
| route | `/admin/books/:id/edit` |

関連フォーム: `Runa/book_store/web/src/pages/admin/BookForm.tsx`

## 事前条件（共通）

- API と Web が起動していること。
- 管理者でログインしていること。
- 編集対象の書籍 ID は、一覧の Edit から開いて控える。

## 確認が必要な事項

- 保存に成功したあとも編集画面に留まり、`Book updated successfully.` が表示される。一覧へは自動遷移しない。
- カバーを差し替えない場合、既存カバーは維持される。

## テストケース

| TestDefinitionCode | TestSpec | Category | Steps | ExpectedResult | Priority |
| ------------------ | -------- | -------- | ----- | -------------- | -------- |
| BookEditPage-UT-001 | 未ログインでは管理者ログインへ送られる | Permission | 1. ログアウトする。<br>2. `http://localhost:5173/admin/books/1/edit` を開く。 | `/admin/login` に遷移する。 | High |
| BookEditPage-UT-002 | 一般ユーザーは編集画面を開けない | Permission | 1. `test@example.com` でログインする。<br>2. `/admin/books/1/edit` を開く。 | `/` に遷移する。 | High |
| BookEditPage-UT-003 | 存在する書籍の初期表示 | Initial Display | 1. 管理者で `/admin/books` を開く。<br>2. `The Art of Readable Code` の `Edit` をクリックする。 | 1. 見出し `Edit book`、パンくず `Home › Books › Edit` が表示される。<br>2. Title が `The Art of Readable Code`、Author が `Dustin Boswell`、Price が `3200`、Stock が `30`、Published year が `2018` である。<br>3. `Cancel` と `Save changes` が表示される。<br>4. 成功メッセージはまだ出ない。 | High |
| BookEditPage-UT-004 | 読み込み中はスケルトンが出る | UI Display | 1. ネットワークを遅くする。<br>2. 存在する書籍の編集 URL を開く。 | 灰色のプレースホルダーが表示される。フォームはまだ出ない。 | Medium |
| BookEditPage-UT-005 | 存在しない ID では Book not found | Error Handling | 1. 管理者で `http://localhost:5173/admin/books/99999/edit` を開く。 | `Book not found` と `Back to books` が表示される。 | High |
| BookEditPage-UT-006 | Back to books で一覧へ戻れる | Navigation | 1. `/admin/books/99999/edit` を開く。<br>2. `Back to books` をクリックする。 | `/admin/books` が開く。 | Medium |
| BookEditPage-UT-007 | API停止時にエラーと Retry が出る | Error Handling | 1. 存在する編集 URL を控える。<br>2. API を停止する。<br>3. その URL を開く。 | エラーメッセージと `Retry` が表示される。 | High |
| BookEditPage-UT-008 | Retry で編集データを再取得できる | Error Handling | 1. API 停止中に編集画面でエラーを出す。<br>2. API を再起動する。<br>3. `Retry` をクリックする。 | 書籍の Title などがフォームに表示される。 | High |
| BookEditPage-UT-009 | Title を空にして保存すると Required | Validation | 1. 存在する書籍の編集画面を開く。<br>2. Title をすべて削除する。<br>3. Title 欄からフォーカスを外す。<br>4. `Save changes` をクリックする。 | Title の下に `Required` が表示される。成功メッセージは出ない。 | High |
| BookEditPage-UT-010 | Price を 0 にして保存できない | Boundary | 1. 編集画面を開く。<br>2. Price を `0` に変える。<br>3. Price 欄からフォーカスを外す。 | `Must be greater than 0` が表示される。 | High |
| BookEditPage-UT-011 | Stock を -1 にして保存できない | Boundary | 1. 編集画面を開く。<br>2. Stock を `-1` に変える。<br>3. Stock 欄からフォーカスを外す。 | `Must be 0 or more` が表示される。 | High |
| BookEditPage-UT-012 | 価格を変更して保存できる | Edit | 1. 編集用書籍（例: `UT Create Book`）の編集画面を開く。<br>2. Price を `1800` に変える。<br>3. `Save changes` をクリックする。 | 1. 編集画面に留まる。<br>2. `Book updated successfully.` が表示される。<br>3. Price 欄は `1800` のまま。 | High |
| BookEditPage-UT-013 | 保存後に一覧の価格が更新される | Data Integrity | 1. 管理者でログインする。<br>2. `/admin/books` を開く。<br>3. 対象書籍の `Edit` をクリックする。<br>4. Price を `1800` に変える。<br>5. `Save changes` をクリックする。<br>6. パンくずの `Books` をクリックする。<br>7. 対象書籍の行を見る。 | 一覧の Price が `¥1,800` になっている。 | High |
| BookEditPage-UT-014 | 保存後に顧客詳細の価格が更新される | Data Integrity | 1. 管理者で対象書籍の編集画面を開く。<br>2. Price を `1800` に変える。<br>3. `Save changes` をクリックする。<br>4. 顧客サイトでその書籍の詳細を開く。 | 詳細の価格が `¥1,800` になっている。 | High |
| BookEditPage-UT-015 | Stock を 0 にすると顧客詳細が Out of stock になる | Business Logic | 1. 在庫のある書籍の編集画面を開く。<br>2. Stock を `0` にして `Save changes` をクリックする。<br>3. 顧客サイトでその書籍の詳細を開く。 | バッジが `Out of stock` になり、`Add to cart` は押せない。 | High |
| BookEditPage-UT-016 | Cancel では変更が保存されない | Edit | 1. 編集画面を開く。<br>2. Title を `Should Not Update` に変える。<br>3. `Cancel` をクリックする。<br>4. 同じ書籍の編集画面を再度開く。 | `/admin/books` に戻る。Title は変更前のまま。 | High |
| BookEditPage-UT-017 | カバー画像を差し替えられる | Edit | 1. 編集画面を開く。<br>2. カバー欄から新しい JPG を選ぶ。<br>3. プレビューが新しい画像になることを確認する。<br>4. `Save changes` をクリックする。<br>5. 顧客サイトでその書籍の詳細を開く。 | `Book updated successfully.` が出る。詳細のカバーが新しい画像になる。 | High |
| BookEditPage-UT-018 | カバーを変えずに保存しても既存カバーが残る | Data Integrity | 1. カバーがある書籍の編集画面を開く。<br>2. カバーは触らず Title だけ変えて `Save changes` をクリックする。<br>3. 顧客詳細を開く。 | カバー画像は保存前と同じである。 | Medium |
| BookEditPage-UT-019 | Published year を空にして保存できる | Edit | 1. 出版年がある書籍の編集画面を開く。<br>2. Published year を空にする。<br>3. `Save changes` をクリックする。<br>4. 一覧に戻る。 | 成功メッセージが出る。一覧の Published が `—` になる。 | Medium |
| BookEditPage-UT-020 | Title 256文字は保存できない | Boundary | 1. 編集画面を開く。<br>2. Title を `a` 256 文字に変える。<br>3. Title 欄からフォーカスを外す。 | `Max 255 characters` が表示される。 | Medium |
| BookEditPage-UT-021 | パンくずの Home で Dashboard へ戻れる | Navigation | 1. 編集画面を開く。<br>2. パンくずの `Home` をクリックする。 | `/admin` が開く。 | Low |
| BookEditPage-UT-022 | 保存失敗後に再度保存できる | Error Handling | 1. 編集画面を開く。<br>2. Price を `1900` に変える。<br>3. API を停止する。<br>4. `Save changes` をクリックする。<br>5. エラーが出ることを確認する。<br>6. API を再起動する。<br>7. 再度 `Save changes` をクリックする。 | 2回目の保存で `Book updated successfully.` が表示される。Price 欄は `1900` のまま。 | Medium |
