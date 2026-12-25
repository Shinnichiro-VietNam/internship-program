# BookCreatePage 画面テスト（UT）

## 画面情報

| 項目 | 内容 |
| ---- | ---- |
| 画面名 | BookCreatePage |
| component | `BookCreatePage` |
| source | `Runa/book_store/web/src/pages/admin/BookCreatePage.tsx` |
| route | `/admin/books/new` |

関連フォーム: `Runa/book_store/web/src/pages/admin/BookForm.tsx`

## 事前条件（共通）

- API と Web が起動していること。
- 管理者でログインしていること。
- 今年の西暦を控える（例: 2026）。

## 確認が必要な事項

- カバー画像は任意。画面には `JPG, PNG, or WEBP (max 5MB)` とあるが、形式・サイズのチェックは送信後に API 側で行われる。
- クライアントの Title / Author は必須かつ最大 255 文字。

## テストケース

| TestDefinitionCode | TestSpec | Category | Steps | ExpectedResult | Priority |
| ------------------ | -------- | -------- | ----- | -------------- | -------- |
| BookCreatePage-UT-001 | 未ログインでは管理者ログインへ送られる | Permission | 1. ログアウトする。<br>2. `http://localhost:5173/admin/books/new` を開く。 | `/admin/login` に遷移する。 | High |
| BookCreatePage-UT-002 | 一般ユーザーは追加画面を開けない | Permission | 1. `test@example.com` でログインする。<br>2. `/admin/books/new` を開く。 | `/` に遷移する。 | High |
| BookCreatePage-UT-003 | 追加画面の初期表示 | Initial Display | 1. 管理者でログインする。<br>2. `/admin/books/new` を開く。 | 1. 見出し `Add book`、パンくず `Home › Books › Add` が表示される。<br>2. `Title` `Author` `Published year` `Price` `Stock` が空である。<br>3. カバー欄に `Click to upload or drag and drop` と `JPG, PNG, or WEBP (max 5MB)` が表示される。<br>4. `Cancel` と `Create book` が表示される。 | High |
| BookCreatePage-UT-004 | 必須項目が空だと Required が出る | Validation | 1. `/admin/books/new` を開く。<br>2. Title 欄をクリックし、何も入力せず Author 欄をクリックする。<br>3. Author 欄から Price 欄をクリックする。<br>4. Price 欄から Stock 欄をクリックする。<br>5. Stock 欄から Title 欄をクリックする。<br>6. `Create book` をクリックする。 | Title、Author、Price、Stock の下にそれぞれ `Required` が表示される。画面は追加画面のまま。一覧へは遷移しない。 | High |
| BookCreatePage-UT-005 | Title が空だと Required | Validation | 1. `/admin/books/new` を開く。<br>2. Title を空のまま Author に `Author A`、Price に `1000`、Stock に `1` を入力する。<br>3. Title 欄からフォーカスを外す。 | Title の下に `Required` が表示される。 | High |
| BookCreatePage-UT-006 | Title が256文字だとエラー | Boundary | 1. `/admin/books/new` を開く。<br>2. Title に `a` を 256 文字入力する。<br>3. Title 欄からフォーカスを外す。 | `Max 255 characters` が表示される。 | High |
| BookCreatePage-UT-007 | Title が255文字なら文字数エラーは出ない | Boundary | 1. `/admin/books/new` を開く。<br>2. Title に `a` を 255 文字入力する。<br>3. Title 欄からフォーカスを外す。 | `Max 255 characters` は表示されない。 | Medium |
| BookCreatePage-UT-008 | Price が 0 だとエラー | Boundary | 1. `/admin/books/new` を開く。<br>2. Price に `0` を入力する。<br>3. Price 欄からフォーカスを外す。 | `Must be greater than 0` が表示される。 | High |
| BookCreatePage-UT-009 | Price が負数だとエラー | Boundary | 1. `/admin/books/new` を開く。<br>2. Price に `-1` を入力する。<br>3. Price 欄からフォーカスを外す。 | `Must be greater than 0` が表示される。 | Medium |
| BookCreatePage-UT-010 | Stock が -1 だとエラー | Boundary | 1. `/admin/books/new` を開く。<br>2. Stock に `-1` を入力する。<br>3. Stock 欄からフォーカスを外す。 | `Must be 0 or more` が表示される。 | High |
| BookCreatePage-UT-011 | Stock が小数だとエラー | Validation | 1. `/admin/books/new` を開く。<br>2. Stock に `1.5` を入力する。<br>3. Stock 欄からフォーカスを外す。 | `Enter a whole number` が表示される。 | Medium |
| BookCreatePage-UT-012 | Published year が 999 だとエラー | Boundary | 1. `/admin/books/new` を開く。<br>2. Published year に `999` を入力する。<br>3. 欄からフォーカスを外す。 | `Must be 1000 or later` が表示される。 | Medium |
| BookCreatePage-UT-013 | Published year が来年だとエラー | Boundary | 1. `/admin/books/new` を開く。<br>2. Published year に「今年 + 1」を入力する。<br>3. 欄からフォーカスを外す。 | `Must be {今年} or earlier` が表示される。 | Medium |
| BookCreatePage-UT-014 | Published year が今年ならエラーにならない | Boundary | 1. `/admin/books/new` を開く。<br>2. Published year に今年の西暦を入力する。<br>3. 欄からフォーカスを外す。 | 出版年のエラーは表示されない。 | Medium |
| BookCreatePage-UT-015 | 必須項目を入れて書籍を作成できる | Create | 1. `/admin/books/new` を開く。<br>2. Title に `UT Create Book` を入力する。<br>3. Author に `UT Author` を入力する。<br>4. Price に `1500` を入力する。<br>5. Stock に `3` を入力する。<br>6. Published year は空のままにする。<br>7. `Create book` をクリックする。 | `/admin/books` に遷移する。一覧（必要なら検索）に `UT Create Book` が表示される。 | High |
| BookCreatePage-UT-016 | Stock 0 でも作成できる | Boundary | 1. `/admin/books/new` を開く。<br>2. Title `UT Zero Stock`、Author `UT Author`、Price `1000`、Stock `0` を入力する。<br>3. `Create book` をクリックする。 | 一覧に戻り、`UT Zero Stock` の Stock が `Out of stock` と `0` である。 | High |
| BookCreatePage-UT-017 | カバー画像を付けて作成できる | Create | 1. `/admin/books/new` を開く。<br>2. Title `UT Cover Book`、Author `UT Author`、Price `1200`、Stock `2` を入力する。<br>3. カバー欄をクリックし、5MB以下の JPG または PNG を選ぶ。<br>4. プレビューが出ることを確認する。<br>5. `Create book` をクリックする。 | 一覧に戻る。顧客の書籍詳細で、選んだ画像がカバーとして表示される。 | High |
| BookCreatePage-UT-018 | カバー選択後にプレビューが出る | UI Display | 1. `/admin/books/new` を開く。<br>2. カバー欄から JPG 画像を選ぶ。 | 選んだ画像のプレビューと `Click or drop a new image to replace` が表示される。 | Medium |
| BookCreatePage-UT-019 | Cancel で一覧へ戻り保存されない | Navigation | 1. `/admin/books/new` を開く。<br>2. Title に `Should Not Save` を入力する。<br>3. `Cancel` をクリックする。<br>4. 一覧で `Should Not Save` を検索する。 | `/admin/books` に戻る。`Should Not Save` は一覧にない。 | High |
| BookCreatePage-UT-020 | パンくずの Books で一覧へ戻れる | Navigation | 1. `/admin/books/new` を開く。<br>2. パンくずの `Books` をクリックする。 | `/admin/books` が開く。 | Low |
| BookCreatePage-UT-021 | 作成した書籍が顧客ホームに出る | Data Integrity | 1. 管理者で `/admin/books/new` を開く。<br>2. Title に `UT Home Visible`、Author に `UT Author`、Price に `1100`、Stock に `4` を入力する。<br>3. `Create book` をクリックする。<br>4. 顧客ホーム `http://localhost:5173/` を開く。<br>5. 検索欄に `UT Home Visible` と入力する。<br>6. 虫眼鏡ボタンをクリックする。 | 検索結果に `UT Home Visible` が表示される。 | High |
| BookCreatePage-UT-022 | Author が256文字だとエラー | Boundary | 1. `/admin/books/new` を開く。<br>2. Author に `b` を 256 文字入力する。<br>3. Author 欄からフォーカスを外す。 | `Max 255 characters` が表示される。 | Medium |
| BookCreatePage-UT-023 | API停止時は作成できない | Error Handling | 1. `/admin/books/new` を開く。<br>2. Title に `UT Api Down`、Author に `UT Author`、Price に `1000`、Stock に `1` を入力する。<br>3. API を停止する。<br>4. `Create book` をクリックする。 | 追加画面に留まる。エラーメッセージが表示される。一覧に `UT Api Down` は増えない。 | High |
| BookCreatePage-UT-024 | 5MBを超える画像は保存できない | Negative | 1. `/admin/books/new` を開く。<br>2. Title に `UT Big Cover`、Author に `UT Author`、Price に `1000`、Stock に `1` を入力する。<br>3. 5MBを超える JPG をカバーに選ぶ。<br>4. `Create book` をクリックする。 | 追加画面に留まる。エラーが表示される。書籍は作成されない。 | Medium |
