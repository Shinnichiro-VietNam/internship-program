# CartPage 画面テスト（UT）

## 画面情報

| 項目 | 内容 |
| ---- | ---- |
| 画面名 | CartPage |
| component | `CartPage` |
| source | `Runa/book_store/web/src/pages/cart/CartPage.tsx` |
| route | `/cart` |

## 事前条件（共通）

- API と Web が起動していること。
- カート操作の前に、対象書籍の詳細画面からカートへ追加すること。
- 価格表示例: `¥3,200`

## テストケース

| TestDefinitionCode | TestSpec | Category | Steps | ExpectedResult | Priority |
| ------------------ | -------- | -------- | ----- | -------------- | -------- |
| CartPage-UT-001 | 空カートの初期表示 | Initial Display | 1. カートを空にする。<br>2. `http://localhost:5173/cart` を開く。 | 1. 見出し `Cart` が表示される。<br>2. パンくずが `Home → Cart` である。<br>3. `Your cart is currently empty.` が表示される。<br>4. `Return to shop` ボタンが表示される。<br>5. 商品テーブルは表示されない。 | High |
| CartPage-UT-002 | Return to shop でホームへ戻れる | Navigation | 1. 空カートで `/cart` を開く。<br>2. `Return to shop` をクリックする。 | `/` が開く。 | Medium |
| CartPage-UT-003 | 商品があるときのテーブル表示 | UI Display | 1. `The Art of Readable Code` を数量1でカートに入れる。<br>2. `/cart` を開く。 | 1. 列見出し `Product` `Price` `Quantity` `Subtotal` が表示される。<br>2. 行にタイトル `The Art of Readable Code`、著者 `Dustin Boswell`、価格 `¥3,200`、数量 `1`、小計 `¥3,200` が表示される。<br>3. `In stock` バッジが表示される。<br>4. `Continue shopping` が表示される。<br>5. `Cart totals` に Subtotal と Total が表示される。 | High |
| CartPage-UT-004 | 数量を増やすと小計と合計が更新される | Positive | 1. `The Art of Readable Code` を数量1でカートに入れ、`/cart` を開く。<br>2. その行の Quantity の `+` を1回クリックする。 | 数量が `2`、行の Subtotal が `¥6,400`、Cart totals の Subtotal と Total も `¥6,400` になる。ヘッダーバッジも `2` になる。 | High |
| CartPage-UT-005 | 数量の最小は1 | Boundary | 1. 数量1の商品がある `/cart` を開く。<br>2. その行の `−` を見る。 | `−` は押せない。数量は `1` のまま。 | High |
| CartPage-UT-006 | 数量は在庫数を超えられない | Boundary | 1. 管理画面で対象書籍の Stock を `2` にする。<br>2. その書籍を数量1でカートに入れ、`/cart` を開く。<br>3. `+` を繰り返しクリックする。 | 数量は `2` で止まり、`+` は押せなくなる。 | High |
| CartPage-UT-007 | × で1行削除できる | Delete | 1. 商品が1件だけのカートで `/cart` を開く。<br>2. 行左の `×` をクリックする。 | 空カート表示 `Your cart is currently empty.` に切り替わる。ヘッダーバッジは消える。 | High |
| CartPage-UT-008 | 複数商品のうち1件だけ削除できる | Delete | 1. 異なる2冊をカートに入れる。<br>2. `/cart` を開く。<br>3. 1冊目の `×` をクリックする。 | 削除した書籍の行だけ消え、もう1冊は残る。合計は残った書籍の金額になる。 | High |
| CartPage-UT-009 | 商品タイトルから詳細画面へ遷移できる | Navigation | 1. 商品がある `/cart` を開く。<br>2. 商品タイトルをクリックする。 | その書籍の詳細画面が開く。 | Medium |
| CartPage-UT-010 | Continue shopping でホームへ戻れる | Navigation | 1. 商品がある `/cart` を開く。<br>2. `Continue shopping` をクリックする。 | `/` が開く。カート内容は残る。 | Medium |
| CartPage-UT-011 | 未ログインでは Log in to checkout が出る | Permission | 1. ログアウトする。<br>2. 商品をカートに入れる。<br>3. `/cart` を開く。 | Cart totals に `Log in to checkout` が表示される。`Proceed to checkout` は表示されない。 | High |
| CartPage-UT-012 | Log in to checkout でログイン画面へ遷移する | Navigation | 1. 未ログインで商品がある `/cart` を開く。<br>2. `Log in to checkout` をクリックする。 | `/login` が開く。 | High |
| CartPage-UT-013 | ログイン済みでは Proceed to checkout が出る | Permission | 1. `test@example.com` でログインする。<br>2. 商品をカートに入れる。<br>3. `/cart` を開く。 | `Proceed to checkout` が表示される。 | High |
| CartPage-UT-014 | Proceed to checkout でチェックアウト画面へ遷移する | Navigation | 1. ログイン済みで商品がある `/cart` を開く。<br>2. `Proceed to checkout` をクリックする。 | `/checkout` が開く。 | High |
| CartPage-UT-015 | 再読み込み後もカート内容が残る | Data Integrity | 1. 商品をカートに入れ `/cart` を開く。<br>2. ブラウザを再読み込みする。 | 同じ商品・数量・金額が表示される。 | High |
| CartPage-UT-016 | 2商品の合計が各行小計の和になる | Business Logic | 1. `The Art of Readable Code`（¥3,200）を数量1で入れる。<br>2. `The Pragmatic Programmer`（¥3,800）を数量1で入れる。<br>3. `/cart` を開く。 | Cart totals の Subtotal と Total が `¥7,000` である。 | High |
| CartPage-UT-017 | パンくずの Home でホームへ戻れる | Navigation | 1. `/cart` を開く。<br>2. パンくずの `Home` をクリックする。 | `/` が開く。 | Low |
| CartPage-UT-018 | 未ログインでもカート画面を開ける | Permission | 1. ログアウトする。<br>2. `/cart` を開く。 | ログイン画面へ飛ばされず、Cart 画面が表示される。 | High |
| CartPage-UT-019 | 在庫0の書籍はカートに追加できないため、カートに出ない | Business Logic | 1. カートを空にする。<br>2. `Unpublished Prototype Notes` の詳細を開く。<br>3. `Add to cart` が押せないことを確認する。<br>4. `/cart` を開く。 | カートは空のままである。 | Medium |
