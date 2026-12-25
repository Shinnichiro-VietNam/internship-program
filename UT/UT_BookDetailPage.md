# BookDetailPage 画面テスト（UT）

## 画面情報

| 項目 | 内容 |
| ---- | ---- |
| 画面名 | BookDetailPage |
| component | `BookDetailPage` |
| source | `Runa/book_store/web/src/pages/books/BookDetailPage.tsx` |
| route | `/books/:id` |

## 事前条件（共通）

- API と Web が起動していること。
- シーダー書籍があること。`The Art of Readable Code` の ID は通常 `1`。実施前にホームから該当書籍を開き、URL の ID を控える。
- 在庫0の書籍: `Unpublished Prototype Notes`
- 価格表示例: `¥3,200`

## 確認が必要な事項

- `Prev` / `Next`、SNSシェア、`Add to wishlist` はクリックしても画面上の業務データは変わらない。
- SKU / Category / Tags は固定文言である。
- 説明文は常に `No description yet.` である。

## テストケース

| TestDefinitionCode | TestSpec | Category | Steps | ExpectedResult | Priority |
| ------------------ | -------- | -------- | ----- | -------------- | -------- |
| BookDetailPage-UT-001 | 存在する書籍の初期表示 | Initial Display | 1. ホームで `The Art of Readable Code` を開き、URL の ID を控える。<br>2. その詳細画面を見る。 | 1. パンくずが `Home → The Art of Readable Code` である。<br>2. タイトル `The Art of Readable Code`、著者 `Dustin Boswell`、出版年 `2018`、価格 `¥3,200` が表示される。<br>3. 在庫バッジは `In stock` である。<br>4. Quantity の初期値は `1` である。<br>5. `Add to cart` ボタンが表示される。 | High |
| BookDetailPage-UT-002 | 読み込み中はスケルトンが表示される | UI Display | 1. ネットワークを遅くする。<br>2. 書籍詳細 URL を開く。<br>3. 読み込み完了前の画面を見る。 | 詳細用のスケルトン（灰色のプレースホルダー）が表示される。 | Medium |
| BookDetailPage-UT-003 | 存在しない ID では Book not found | Error Handling | 1. `http://localhost:5173/books/99999` を開く。 | `Book not found` と `Home` リンクが表示される。 | High |
| BookDetailPage-UT-004 | Book not found の Home でホームへ戻れる | Navigation | 1. `http://localhost:5173/books/99999` を開く。<br>2. `Home` をクリックする。 | `/` が開く。 | Medium |
| BookDetailPage-UT-005 | API停止時にエラーと Retry が出る | Error Handling | 1. 存在する書籍の詳細 URL を控える。<br>2. API を停止する。<br>3. その詳細 URL を開く。 | エラーメッセージと `Retry` ボタンが表示される。 | High |
| BookDetailPage-UT-006 | Retry で詳細を再取得できる | Error Handling | 1. API 停止中に詳細画面でエラーを出す。<br>2. API を再起動する。<br>3. `Retry` をクリックする。 | 書籍のタイトルと価格が表示される。 | High |
| BookDetailPage-UT-007 | パンくずの Home でホームへ戻れる | Navigation | 1. 書籍詳細を開く。<br>2. パンくずの `Home` をクリックする。 | `/` が開く。 | Medium |
| BookDetailPage-UT-008 | 在庫0の書籍は Out of stock で追加できない | Business Logic | 1. ホームで `Unpublished Prototype Notes` を開く（2ページ目にある）。 | 1. バッジが `Out of stock` である。<br>2. Quantity は `0` で、増減ボタンは押せない。<br>3. `Add to cart` は押せない。 | High |
| BookDetailPage-UT-009 | 数量を増やしてカートに追加できる | Positive | 1. カートを空にする。<br>2. `The Art of Readable Code` の詳細を開く。<br>3. Quantity の `+` を1回クリックする。<br>4. `Add to cart` をクリックする。 | 1. Quantity は `2` になる。<br>2. カートドロワーが開く。<br>3. ドロワーに `The Art of Readable Code` と `2 × ¥3,200` が表示される。<br>4. ヘッダーのカートバッジが `2` になる。 | High |
| BookDetailPage-UT-010 | 数量の最小は1で、それ以下にできない | Boundary | 1. 在庫のある書籍詳細を開く。<br>2. Quantity が `1` の状態で `−` を見る。 | `−` は押せない。数量は `1` のまま。 | High |
| BookDetailPage-UT-011 | 数量は在庫数を超えられない | Boundary | 1. 管理画面で対象書籍の Stock を `2` に変更する。<br>2. その書籍の詳細を開く。<br>3. Quantity の `+` を繰り返しクリックする。 | Quantity は `2` で止まり、`+` は押せなくなる。 | High |
| BookDetailPage-UT-012 | 同じ書籍を追加すると数量が加算される | Business Logic | 1. カートを空にする。<br>2. 在庫のある書籍詳細で Quantity `1` のまま `Add to cart` をクリックする。<br>3. ドロワーを閉じる。<br>4. 再度 `Add to cart` をクリックする。 | ドロワーの数量が `2` になる。ヘッダーバッジも `2` になる。 | High |
| BookDetailPage-UT-013 | カート内数量が在庫に達すると追加できない | Business Logic | 1. 対象書籍の Stock を `1` にする。<br>2. カートを空にする。<br>3. その書籍詳細で `Add to cart` をクリックする。<br>4. ドロワーを閉じ、詳細画面を見る。 | `Add to cart` は押せない。`Maximum in cart` が表示される。 | High |
| BookDetailPage-UT-014 | Description タブの初期表示 | UI Display | 1. 書籍詳細を開く。<br>2. 下部のタブを見る。 | `Description` が選択状態で、`No description yet.` が表示される。 | Medium |
| BookDetailPage-UT-015 | Details タブで著者・出版年・在庫が見える | UI Display | 1. 書籍詳細を開く。<br>2. `Details` をクリックする。 | 表に Author、Published year、Stock が表示され、値がその書籍と一致する。 | High |
| BookDetailPage-UT-016 | Description タブに戻せる | Positive | 1. 書籍詳細で `Details` をクリックする。<br>2. `Description` をクリックする。 | `No description yet.` が再表示される。 | Low |
| BookDetailPage-UT-017 | 同じ著者の関連書籍が表示される | UI Display | 1. 同じ author の書籍が2件以上ある状態にする。<br>2. そのうち1件の詳細を開く。<br>3. 画面下部を見る。 | `Related books` 見出しと、同じ著者の他の書籍カードが表示される。今開いている書籍自身は含まれない。最大4件。 | Medium |
| BookDetailPage-UT-018 | 関連書籍カードから別の詳細へ遷移できる | Navigation | 1. Related books が表示されている詳細画面を開く。<br>2. 関連書籍のタイトルをクリックする。 | クリックした書籍の詳細画面が開く。 | Medium |
| BookDetailPage-UT-019 | 出版年がない書籍は — と表示される | UI Display | 1. 管理画面で出版年を空にした書籍を用意する。<br>2. その書籍の詳細を開く。 | `Published:` の値が `—` である。Details タブの Published year も `—` である。 | Medium |
| BookDetailPage-UT-020 | ホームのカードと詳細のタイトル・価格が一致する | Data Integrity | 1. ホームで `The Pragmatic Programmer` の価格を控える。<br>2. そのカードをクリックする。 | 詳細のタイトルと価格が、ホームのカードと同じである。 | High |
| BookDetailPage-UT-021 | 未ログインでも詳細を閲覧しカート追加できる | Permission | 1. ログアウトする。<br>2. 在庫のある書籍詳細を開く。<br>3. `Add to cart` をクリックする。 | ログイン画面へ飛ばされず、カートドロワーが開く。 | High |
| BookDetailPage-UT-022 | 固定の SKU / Category / Tags が表示される | UI Display | 1. 任意の書籍詳細を開く。<br>2. 価格の下の情報を見る。 | `SKU: 15836496` が表示される。Category と Tags の固定文言が表示される。 | Low |
| BookDetailPage-UT-023 | Details タブの Stock が在庫数と一致する | Data Integrity | 1. `The Art of Readable Code` の詳細を開く。<br>2. `Details` をクリックする。 | Stock がシーダー値 `30`（または管理画面で変更後の値）と一致する。 | Medium |
