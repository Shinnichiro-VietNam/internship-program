# LoginPage 画面テスト（UT）

## 画面情報

| 項目 | 内容 |
| ---- | ---- |
| 画面名 | LoginPage |
| component | `LoginPage` |
| source | `Runa/book_store/web/src/pages/login/LoginPage.tsx` |
| route | `/login` |

## 事前条件（共通）

- API と Web が起動していること。
- 一般ユーザー: `test@example.com` / `password`
- 管理者: `admin@example.com` / `password`
- 各ケース開始時は、特記がなければログアウト状態であること。

## 確認が必要な事項

- `Lost your password?` は `href="#"` であり、パスワード再設定画面は存在しない。
- ログイン成功後の遷移先はソース上 `/`（ホーム）である。Week 10 メモでは登録後 `/` でも可とある。

## テストケース

| TestDefinitionCode | TestSpec | Category | Steps | ExpectedResult | Priority |
| ------------------ | -------- | -------- | ----- | -------------- | -------- |
| LoginPage-UT-001 | ログイン画面の初期表示 | Initial Display | 1. ログアウト状態で `http://localhost:5173/login` を開く。<br>2. 画面全体を見る。 | 1. 上部見出しが `Login` である。<br>2. パンくずに `Home → Login` がある。<br>3. フォーム見出しが `Login` である。<br>4. `Email address` と `Password` が空である。<br>5. `Remember me` は未チェックである。<br>6. ボタン文言は `Log in` である。<br>7. `No account yet? Register` が表示される。 | High |
| LoginPage-UT-002 | メール未入力で送信すると必須エラー | Validation | 1. `/login` を開く。<br>2. Email を空のままにする。<br>3. Password に `password` と入力する。<br>4. `Log in` をクリックする。 | Email 欄の下に `Email is required.` が表示される。画面は `/login` のまま。 | High |
| LoginPage-UT-003 | パスワード未入力で送信すると必須エラー | Validation | 1. `/login` を開く。<br>2. Email に `test@example.com` と入力する。<br>3. Password を空のままにする。<br>4. `Log in` をクリックする。 | Password 欄の下に `Password is required.` が表示される。画面は `/login` のまま。 | High |
| LoginPage-UT-004 | 両方空で送信すると両方の必須エラー | Validation | 1. `/login` を開く。<br>2. 何も入力せず `Log in` をクリックする。 | `Email is required.` と `Password is required.` の両方が表示される。 | High |
| LoginPage-UT-005 | メール形式が不正だとエラー | Validation | 1. `/login` を開く。<br>2. Email に `abc` と入力する。<br>3. Password に `password` と入力する。<br>4. Email 欄からフォーカスを外す。 | `Enter a valid email.` が表示される。 | High |
| LoginPage-UT-006 | パスワードが7文字だとエラー | Boundary | 1. `/login` を開く。<br>2. Email に `test@example.com` と入力する。<br>3. Password に `1234567`（7文字）と入力する。<br>4. Password 欄からフォーカスを外す。 | `Password must be at least 8 characters.` が表示される。 | High |
| LoginPage-UT-007 | パスワードが8文字なら形式エラーは出ない | Boundary | 1. `/login` を開く。<br>2. Email に `test@example.com` と入力する。<br>3. Password に `12345678`（8文字）と入力する。<br>4. Password 欄からフォーカスを外す。 | `Password must be at least 8 characters.` は表示されない。 | Medium |
| LoginPage-UT-008 | 正しい一般ユーザーでログインできる | Positive | 1. `/login` を開く。<br>2. Email に `test@example.com` と入力する。<br>3. Password に `password` と入力する。<br>4. `Log in` をクリックする。 | 1. ホーム `/` に遷移する。<br>2. ヘッダーに `Test User` が表示される。 | High |
| LoginPage-UT-009 | 誤ったパスワードではログインできない | Negative | 1. `/login` を開く。<br>2. Email に `test@example.com` と入力する。<br>3. Password に `wrongpass` と入力する。<br>4. `Log in` をクリックする。 | 1. 画面は `/login` のまま。<br>2. フォーム上部に `Email or password is incorrect.` が表示される。<br>3. ヘッダーはログイン前の人型アイコンのまま。 | High |
| LoginPage-UT-010 | 存在しないメールではログインできない | Negative | 1. `/login` を開く。<br>2. Email に `nobody@example.com` と入力する。<br>3. Password に `password` と入力する。<br>4. `Log in` をクリックする。 | 画面は `/login` のまま。フォーム上部に `Email or password is incorrect.` が表示される。 | High |
| LoginPage-UT-011 | パスワード表示切替ができる | UI Display | 1. `/login` を開く。<br>2. Password に `password` と入力する。<br>3. Password 欄右の目のアイコン（Show password）をクリックする。<br>4. もう一度クリックする。 | 1. 1回目のクリック後、入力文字 `password` が見える。<br>2. 2回目のクリック後、文字が隠れる。 | Medium |
| LoginPage-UT-012 | Remember me 未チェックでログイン後、タブを閉じると再ログインが必要 | Business Logic | 1. `/login` を開く。<br>2. `Remember me` をチェックしない。<br>3. `test@example.com` / `password` でログインする。<br>4. ブラウザの開発者ツール Application で sessionStorage に `token` があることを確認する。<br>5. そのタブを閉じ、同じサイトを新しいタブで開く。 | 新しいタブでは未ログイン状態（ヘッダーが人型アイコン）になる。 | Medium |
| LoginPage-UT-013 | Remember me チェックでログインすると再読み込み後もログインが残る | Business Logic | 1. `/login` を開く。<br>2. `Remember me` をチェックする。<br>3. `test@example.com` / `password` でログインする。<br>4. ブラウザを再読み込みする。 | 再読み込み後もヘッダーに `Test User` が表示される。localStorage に `token` がある。 | High |
| LoginPage-UT-014 | Register リンクで登録画面へ遷移する | Navigation | 1. `/login` を開く。<br>2. `Register` をクリックする。 | `/register` が開き、Register 画面が表示される。 | Medium |
| LoginPage-UT-015 | パンくずの Home でホームへ戻れる | Navigation | 1. `/login` を開く。<br>2. パンくずの `Home` をクリックする。 | `/` が開く。 | Low |
| LoginPage-UT-016 | ログイン済みで /login を開くとホームへ戻される | Permission | 1. `test@example.com` でログインする。<br>2. アドレスバーに `http://localhost:5173/login` を入力して開く。 | `/` に遷移し、Login フォームは表示されない。 | High |
| LoginPage-UT-017 | 送信中はボタンが押せなくなる | UI Display | 1. ネットワークを遅くする。<br>2. `/login` を開く。<br>3. `test@example.com` / `password` を入力する。<br>4. `Log in` をクリックした直後のボタンを見る。 | ボタン文言が `Logging in…` になり、ボタンは押せない。 | Medium |
| LoginPage-UT-018 | Email 欄からフォーカスを外すと未入力エラーが出る | Validation | 1. `/login` を開く。<br>2. Email 欄をクリックする。<br>3. 何も入力せず、Password 欄をクリックする。 | Email 欄の下に `Email is required.` が表示される。 | Medium |
| LoginPage-UT-019 | 管理者アカウントでも顧客ログイン画面からログインできる | Positive | 1. `/login` を開く。<br>2. Email に `admin@example.com` と入力する。<br>3. Password に `password` と入力する。<br>4. `Log in` をクリックする。 | ホーム `/` に遷移する。ヘッダーにユーザー名 `Admin` と `Admin` リンクが表示される。 | Medium |
| LoginPage-UT-020 | API停止時にログインできない | Error Handling | 1. API サーバーを停止する。<br>2. `/login` を開く。<br>3. `test@example.com` / `password` を入力する。<br>4. `Log in` をクリックする。 | 画面は `/login` のまま。フォーム上部にエラー（`Could not continue. Try again.` または `Something wrong.`）が表示される。ホームへは遷移しない。 | High |
