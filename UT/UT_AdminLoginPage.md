# AdminLoginPage 画面テスト（UT）

## 画面情報

| 項目 | 内容 |
| ---- | ---- |
| 画面名 | AdminLoginPage |
| component | `AdminLoginPage` |
| source | `Runa/book_store/web/src/pages/admin/AdminLoginPage.tsx` |
| route | `/admin/login` |

## 事前条件（共通）

- API と Web が起動していること。
- 管理者: `admin@example.com` / `password`
- 一般ユーザー: `test@example.com` / `password`
- 各ケース開始時は、特記がなければログアウト状態であること。

## 確認が必要な事項

- `Back to dashboard` のリンク先は `/`（顧客ホーム）である。管理者ダッシュボードではない。
- ログイン済み（一般ユーザー含む）で `/admin/login` を開くと `/` へ戻される。

## テストケース

| TestDefinitionCode | TestSpec | Category | Steps | ExpectedResult | Priority |
| ------------------ | -------- | -------- | ----- | -------------- | -------- |
| AdminLoginPage-UT-001 | 管理者ログイン画面の初期表示 | Initial Display | 1. ログアウト状態で `http://localhost:5173/admin/login` を開く。<br>2. 画面全体を見る。 | 1. 見出し `Sign in` が表示される。<br>2. `Enter your email and password to sign in!` が表示される。<br>3. `Email` と `Password` が空である。<br>4. ボタン文言は `Sign in` である。<br>5. `Customer? Log in here` が表示される。<br>6. 顧客サイトのヘッダー（検索欄など）は表示されない。 | High |
| AdminLoginPage-UT-002 | メール未入力エラー | Validation | 1. `/admin/login` を開く。<br>2. Email を空のまま Password に `password` を入力する。<br>3. `Sign in` をクリックする。 | `Email is required.` が表示される。画面は `/admin/login` のまま。 | High |
| AdminLoginPage-UT-003 | パスワード未入力エラー | Validation | 1. `/admin/login` を開く。<br>2. Email に `admin@example.com` を入力し、Password を空のままにする。<br>3. `Sign in` をクリックする。 | `Password is required.` が表示される。 | High |
| AdminLoginPage-UT-004 | メール形式不正エラー | Validation | 1. `/admin/login` を開く。<br>2. Email に `abc` を入力する。<br>3. Email 欄からフォーカスを外す。 | `Enter a valid email.` が表示される。 | High |
| AdminLoginPage-UT-005 | パスワード7文字エラー | Boundary | 1. `/admin/login` を開く。<br>2. Password に `1234567` を入力する。<br>3. Password 欄からフォーカスを外す。 | `Password must be at least 8 characters.` が表示される。 | High |
| AdminLoginPage-UT-006 | 正しい管理者でログインできる | Positive | 1. `/admin/login` を開く。<br>2. Email に `admin@example.com` を入力する。<br>3. Password に `password` を入力する。<br>4. `Sign in` をクリックする。 | `/admin` に遷移し、Dashboard 画面が表示される。 | High |
| AdminLoginPage-UT-007 | 誤ったパスワードではログインできない | Negative | 1. `/admin/login` を開く。<br>2. Email に `admin@example.com`、Password に `wrongpass` を入力する。<br>3. `Sign in` をクリックする。 | 画面は `/admin/login` のまま。`Email or password is incorrect.` が表示される。 | High |
| AdminLoginPage-UT-008 | 一般ユーザーは管理者ログインできない | Permission | 1. `/admin/login` を開く。<br>2. Email に `test@example.com`、Password に `password` を入力する。<br>3. `Sign in` をクリックする。 | 画面は `/admin/login` のまま。`This account cannot sign in here.` が表示される。Dashboard は開かない。 | High |
| AdminLoginPage-UT-009 | Log in here で顧客ログインへ遷移する | Navigation | 1. `/admin/login` を開く。<br>2. `Log in here` をクリックする。 | `/login` が開く。 | Medium |
| AdminLoginPage-UT-010 | Back to dashboard で顧客ホームへ遷移する | Navigation | 1. `/admin/login` を開く。<br>2. `Back to dashboard` をクリックする。 | `/` が開く。 | Medium |
| AdminLoginPage-UT-011 | ログイン済みで /admin/login を開くとホームへ戻される | Permission | 1. `admin@example.com` で管理者ログインする。<br>2. `http://localhost:5173/admin/login` を開く。 | `/` に遷移する。Sign in フォームは表示されない。 | High |
| AdminLoginPage-UT-012 | 送信中はボタン文言が変わる | UI Display | 1. ネットワークを遅くする。<br>2. `/admin/login` を開く。<br>3. `admin@example.com` / `password` を入力する。<br>4. `Sign in` をクリックした直後を見る。 | ボタン文言が `Signing in...` になり、ボタンは押せない。 | Medium |
| AdminLoginPage-UT-013 | パスワード表示切替 | UI Display | 1. `/admin/login` を開く。<br>2. Password に `password` を入力する。<br>3. 目のアイコンをクリックする。 | 入力した `password` が見える。 | Low |
| AdminLoginPage-UT-014 | API停止時はログインできない | Error Handling | 1. API を停止する。<br>2. `/admin/login` を開く。<br>3. `admin@example.com` / `password` を入力して `Sign in` をクリックする。 | 画面は `/admin/login` のまま。エラーメッセージが表示される。Dashboard へは遷移しない。 | High |
| AdminLoginPage-UT-015 | 広い画面では右側に Bookory の案内が出る | UI Display | 1. ブラウザ幅をデスクトップ相当にする。<br>2. `/admin/login` を開く。<br>3. 画面右側を見る。 | Bookory ロゴと `Manage books and orders for the Bookory store.` が表示される。 | Low |
