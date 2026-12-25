# CheckoutPage 画面テスト（UT）

## 画面情報

| 項目 | 内容 |
| ---- | ---- |
| 画面名 | CheckoutPage |
| component | `CheckoutPage` |
| source | `Runa/book_store/web/src/pages/checkout/CheckoutPage.tsx` |
| route | `/checkout` |

## 事前条件（共通）

- API と Web が起動していること。
- 一般ユーザー: `test@example.com` / `password`
- チェックアウトはログイン必須。

## 確認が必要な事項

- 支払い方法・住所入力欄は画面にない。
- 在庫不足時のメッセージは API の `Not enough stock for {title}.` がそのまま表示される。

## テストケース

| TestDefinitionCode | TestSpec | Category | Steps | ExpectedResult | Priority |
| ------------------ | -------- | -------- | ----- | -------------- | -------- |
| CheckoutPage-UT-001 | 未ログインで /checkout を開くとログインへ送られる | Permission | 1. ログアウトする。<br>2. `http://localhost:5173/checkout` を開く。 | `/login` に遷移する。 | High |
| CheckoutPage-UT-002 | ログイン済み・カート空の初期表示 | Initial Display | 1. `test@example.com` でログインする。<br>2. カートを空にする。<br>3. `/checkout` を開く。 | `Your cart is empty` と `Back to the store` が表示される。`Place order` は表示されない。 | High |
| CheckoutPage-UT-003 | Back to the store でホームへ戻れる | Navigation | 1. ログイン済み・空カートで `/checkout` を開く。<br>2. `Back to the store` をクリックする。 | `/` が開く。 | Medium |
| CheckoutPage-UT-004 | カート内容があるときの表示 | UI Display | 1. `test@example.com` でログインする。<br>2. `The Art of Readable Code` を数量2でカートに入れる。<br>3. `/checkout` を開く。 | 1. 左にタイトル `The Art of Readable Code` と `Qty 2`、行金額 `¥6,400` が表示される。<br>2. 右に `Order total` と `¥6,400` が表示される。<br>3. `Place order` ボタンが表示される。<br>4. 数量の増減ボタンはない。 | High |
| CheckoutPage-UT-005 | Place order で注文が作成され注文詳細へ遷移する | Positive | 1. `test@example.com` でログインする。<br>2. 在庫のある書籍をカートに入れる。<br>3. `/checkout` を開く。<br>4. `Place order` をクリックする。 | 1. `/orders/{注文ID}` に遷移する。<br>2. 注文詳細に、カートにあった書籍と合計が表示される。 | High |
| CheckoutPage-UT-006 | 注文後カートが空になる | Data Integrity | 1. `test@example.com` でログインする。<br>2. 在庫のある書籍を数量1でカートに入れる。<br>3. `/checkout` を開く。<br>4. `Place order` をクリックする。<br>5. 注文詳細へ遷移したあと、ヘッダーのカートアイコンをクリックする。<br>6. `/cart` を開く。 | カートバッジは消える。カート画面は `Your cart is currently empty.` になる。 | High |
| CheckoutPage-UT-007 | 注文後に書籍の在庫が減る | Data Integrity | 1. 対象書籍の詳細で Stock を控える（Details タブ）。<br>2. その書籍を数量1で注文する。<br>3. 同じ書籍の詳細を再度開き、Details タブの Stock を見る。 | Stock が注文前より 1 減っている。 | High |
| CheckoutPage-UT-008 | 送信中は Place order が押せない | UI Display | 1. ネットワークを遅くする。<br>2. ログイン済みで商品がある `/checkout` を開く。<br>3. `Place order` をクリックした直後のボタンを見る。 | `Place order` ボタンが押せない状態になる。 | Medium |
| CheckoutPage-UT-009 | 在庫不足のときエラーが出て注文されない | Negative | 1. 対象書籍を数量1でカートに入れる。<br>2. 管理画面でその書籍の Stock を `0` にする。<br>3. `test@example.com` でログインし `/checkout` を開く。<br>4. `Place order` をクリックする。 | 1. `/checkout` に留まる。<br>2. `Not enough stock for {書籍タイトル}.` が表示される。<br>3. カート内容は残る。 | High |
| CheckoutPage-UT-010 | API停止時に注文できない | Error Handling | 1. ログイン済みで商品がある `/checkout` を開く。<br>2. API を停止する。<br>3. `Place order` をクリックする。 | `/checkout` に留まる。エラーメッセージが表示される。カートは空にならない。 | High |
| CheckoutPage-UT-011 | 複数商品の Order total が合計と一致する | Business Logic | 1. `test@example.com` でログインする。<br>2. `The Art of Readable Code` を数量1でカートに入れる。<br>3. `The Pragmatic Programmer` を数量1でカートに入れる。<br>4. `/checkout` を開く。 | Order total が `¥7,000` である。 | High |
| CheckoutPage-UT-012 | 注文後に Orders 一覧へその注文が出る | Data Integrity | 1. `test@example.com` でログインする。<br>2. 在庫のある書籍をカートに入れる。<br>3. `/checkout` を開き `Place order` をクリックする。<br>4. 遷移先の注文詳細で見出しの注文番号を控える。<br>5. ナビの `Orders` をクリックする。 | 一覧に、控えた注文番号の行が表示される。 | High |
| CheckoutPage-UT-013 | 管理者でもチェックアウトできる | Permission | 1. `/login` で `admin@example.com` / `password` でログインする。<br>2. 商品をカートに入れる。<br>3. `/checkout` を開き `Place order` をクリックする。 | 注文詳細画面へ遷移する。 | Medium |
