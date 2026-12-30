# UiPreviewPage 画面テスト（UT）

## 画面情報

| 項目      | 内容                                              |
| --------- | ------------------------------------------------- |
| 画面名    | UiPreviewPage                                     |
| component | `UiPreviewPage`                                   |
| source    | `Runa/book_store/web/src/pages/UiPreviewPage.tsx` |
| route     | `/dev/ui`                                         |

## 事前条件（共通）

- Web が起動していること。
- Health 表示の確認には API も起動していること。
- この画面は開発用プレビューであり、顧客ヘッダーや管理者サイドバーは付かない。

## 確認が必要な事項

- この画面の BookForm は送信してもコンソールに値を出すだけで、書籍は保存されない。
- Pagination のプレビュー書籍は 2 件、1 ページ 4 件のため、ページ送りは出ない。
- Quantity のプレビューは最小 1、最大 3。

## テストケース

| TestDefinitionCode   | TestSpec                                      | Category        | Steps                                                                                                                                                                      | ExpectedResult                                                                                                                                | Priority |
| -------------------- | --------------------------------------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| UiPreviewPage-UT-001 | プレビュー画面の初期表示                      | Initial Display | 1. `http://localhost:5173/dev/ui` を開く。 2. 画面上部を見る。                                                                                                             | 見出し `UI Check` が表示される。`Primary` `Secondary` `Disabled` ボタンがある。`Name` 入力欄にエラー `This field is required.` が表示される。 | Medium✅️ |
| UiPreviewPage-UT-002 | Disabled ボタンは押せない                     | UI Display      | 1. `/dev/ui` を開く。 2. `Disabled` ボタンをクリックしようとする。                                                                                                         | ボタンは押せない状態である。                                                                                                                  | Low✅️    |
| UiPreviewPage-UT-003 | Name 欄に文字を入力できる                     | Positive        | 1. `/dev/ui` を開く。 2. `Name` 欄に `Preview Name` と入力する。                                                                                                           | 入力欄に `Preview Name` が表示される。                                                                                                        | Low✅️    |
| UiPreviewPage-UT-004 | Choice の初期値は Option A                    | Initial Display | 1. `/dev/ui` を開く。 2. `Choice` を見る。                                                                                                                                 | `Option A` が選ばれている。                                                                                                                   | Low✅️    |
| UiPreviewPage-UT-005 | Choice を Option B に変えられる               | Positive        | 1. `/dev/ui` を開く。 2. `Choice` で `Option B` を選ぶ。                                                                                                                   | 選択値が `Option B` になる。                                                                                                                  | Low✅️    |
| UiPreviewPage-UT-006 | Date 欄に日付を入れられる                     | Positive        | 1. `/dev/ui` を開く。 2. `Date` 欄に日付を入力する。                                                                                                                       | 入力した日付が欄に表示される。                                                                                                                | Low✅️    |
| UiPreviewPage-UT-007 | API起動中は Health が OK になる               | Positive        | 1. API を起動する。 2. `/dev/ui` を開く。 3. `Health:` の行を見る。                                                                                                        | `Health: OK` と表示される。                                                                                                                   | Medium✅️ |
| UiPreviewPage-UT-008 | API停止中は Health にエラーが出る             | Error Handling  | 1. API を停止する。 2. `/dev/ui` を開く。 3. `Health:` の行を見る。                                                                                                        | `Health:` の後ろにエラーメッセージ（例: `Something wrong.`）が表示される。                                                                    | Medium✅️ |
| UiPreviewPage-UT-009 | Grid states の Loading が表示される           | UI Display      | 1. `/dev/ui` を開く。 2. `Grid states` の `Loading` を見る。                                                                                                               | 書籍カードのスケルトンが表示される。                                                                                                          | Low✅️    |
| UiPreviewPage-UT-010 | Grid states の Empty が表示される             | UI Display      | 1. `/dev/ui` を開く。 2. `Empty` を見る。                                                                                                                                  | `No books found.` が表示される。                                                                                                              | Low✅️    |
| UiPreviewPage-UT-011 | Grid states の Error が表示される             | UI Display      | 1. `/dev/ui` を開く。 2. `Error` を見る。                                                                                                                                  | `Could not load books.` と `Retry` が表示される。                                                                                             | Low✅️    |
| UiPreviewPage-UT-012 | Grid states の Ready にプレビュー書籍が出る   | UI Display      | 1. `/dev/ui` を開く。 2. `Ready` を見る。                                                                                                                                  | `Preview Book One` と `Preview Book Two` が表示される。                                                                                       | Low✅️    |
| UiPreviewPage-UT-013 | Quantity control の初期値は 1                 | Initial Display | 1. `/dev/ui` を開く。 2. `Quantity control` を見る。                                                                                                                       | 数量が `1` で、`−` は押せない。                                                                                                               | Low✅️    |
| UiPreviewPage-UT-014 | Quantity control は 3 で止まる                | Boundary        | 1. `/dev/ui` を開く。 2. Quantity control の `+` を繰り返しクリックする。                                                                                                  | 数量は `3` で止まり、`+` は押せなくなる。                                                                                                     | Low✅️    |
| UiPreviewPage-UT-015 | StockBadge の In stock と Out of stock が出る | UI Display      | 1. `/dev/ui` を開く。 2. `Book detail pieces` を見る。                                                                                                                     | `In stock` と `Out of stock` の両方のバッジが表示される。                                                                                     | Low      |
| UiPreviewPage-UT-016 | Admin プレビューに StatCard と表が出る        | UI Display      | 1. `/dev/ui` を開く。 2. 画面下部の `Admin` を見る。                                                                                                                       | `Books` `42`、`Out of stock` `3`、`Orders` `—` が表示される。表に `Preview Book One` がある。                                                 | Low✅️    |
| UiPreviewPage-UT-017 | プレビューの Create book は保存しない         | Business Logic  | 1. `/dev/ui` を開く。 2. Admin 欄の BookForm に Title `Preview Only` などを入力する。 3. `Create book` をクリックする。 4. `/admin/books` を開く（管理者ログインが必要）。 | プレビュー画面に留まる。書籍一覧に `Preview Only` は追加されない。                                                                            | Medium✅️ |
| UiPreviewPage-UT-018 | 未ログインでも /dev/ui を開ける               | Permission      | 1. ログアウトする。 2. `/dev/ui` を開く。                                                                                                                                  | ログイン画面へ飛ばされず、`UI Check` が表示される。                                                                                           | Medium✅️ |
