# RegisterPage 画面テスト（UT）

## 画面情報

| 項目 | 内容 |
| ---- | ---- |
| 画面名 | RegisterPage |
| component | `RegisterPage` |
| source | `Runa/book_store/web/src/pages/register/RegisterPage.tsx` |
| route | `/register` |

## 事前条件（共通）

- API と Web が起動していること。
- 各ケース開始時は、特記がなければログアウト状態であること。
- 登録に使うメールは、既存の `test@example.com` / `admin@example.com` と重複しないこと。

## 確認が必要な事項

- 「I am a customer」「I am a vendor」は画面上で選択できるが、登録リクエストには含まれない。選択しても権限は変わらない。
- 登録成功後の遷移先はソース上 `/` である。Week 10 の初期期待は account だったが、メモで `/` でも可と記録されている。

## テストケース

| TestDefinitionCode | TestSpec | Category | Steps | ExpectedResult | Priority |
| ------------------ | -------- | -------- | ----- | -------------- | -------- |
| RegisterPage-UT-001 | 登録画面の初期表示 | Initial Display | 1. ログアウト状態で `http://localhost:5173/register` を開く。<br>2. 画面全体を見る。 | 1. 上部見出しが `Register` である。<br>2. パンくずに `Home → Register` がある。<br>3. `Full name` `Email address` `Password` `Confirm password` が空である。<br>4. `I am a customer` が選択されている。<br>5. ボタン文言は `Register` である。<br>6. `Already have an account? Login` が表示される。 | High |
| RegisterPage-UT-002 | 全項目空で送信すると必須エラー | Validation | 1. `/register` を開く。<br>2. 何も入力せず `Register` をクリックする。 | `Name is required.` `Email is required.` `Password is required.` `Confirm your password.` が表示される。画面は `/register` のまま。 | High |
| RegisterPage-UT-003 | 名前未入力エラー | Validation | 1. `/register` を開く。<br>2. Full name を空のままにする。<br>3. Email に `newuser1@example.com`、Password と Confirm password に `password` を入力する。<br>4. `Register` をクリックする。 | `Name is required.` が表示される。 | High |
| RegisterPage-UT-004 | メール形式不正エラー | Validation | 1. `/register` を開く。<br>2. Full name に `New User` を入力する。<br>3. Email に `not-an-email` を入力する。<br>4. Email 欄からフォーカスを外す。 | `Enter a valid email.` が表示される。 | High |
| RegisterPage-UT-005 | パスワード7文字はエラー | Boundary | 1. `/register` を開く。<br>2. Password に `1234567` を入力する。<br>3. Password 欄からフォーカスを外す。 | `Password must be at least 8 characters.` が表示される。 | High |
| RegisterPage-UT-006 | 確認用パスワード不一致エラー | Validation | 1. `/register` を開く。<br>2. Password に `password` を入力する。<br>3. Confirm password に `password1` を入力する。<br>4. Confirm password 欄からフォーカスを外す。 | `Passwords do not match.` が表示される。 | High |
| RegisterPage-UT-007 | 確認用パスワード未入力エラー | Validation | 1. `/register` を開く。<br>2. Password に `password` を入力する。<br>3. Confirm password を空のまま `Register` をクリックする。 | `Confirm your password.` が表示される。 | High |
| RegisterPage-UT-008 | 正しい内容で登録できる | Positive | 1. `/register` を開く。<br>2. Full name に `Hanako Yamada` を入力する。<br>3. Email に `hanako.yamada@example.com` を入力する。<br>4. Password に `password` を入力する。<br>5. Confirm password に `password` を入力する。<br>6. `Register` をクリックする。 | 1. ホーム `/` に遷移する。<br>2. ヘッダーに `Hanako Yamada` が表示される。 | High |
| RegisterPage-UT-009 | 既存メールでは登録できない | Negative | 1. `/register` を開く。<br>2. Full name に `Test User` を入力する。<br>3. Email に `test@example.com` を入力する。<br>4. Password と Confirm password に `password` を入力する。<br>5. `Register` をクリックする。 | 画面は `/register` のまま。Email 欄付近に `This email is already used.` が表示される。 | High |
| RegisterPage-UT-010 | パスワード8文字未満のとき Very weak 表示 | UI Display | 1. `/register` を開く。<br>2. Password に `abc` と入力する。 | `At least 8 characters` は未達の見た目のまま。`Very weak - Please enter a stronger password.` とヒント文が表示される。 | Medium |
| RegisterPage-UT-011 | パスワード8文字以上で At least 8 characters が達成表示になる | Boundary | 1. `/register` を開く。<br>2. Password に `abcdefgh`（8文字）と入力する。 | `At least 8 characters` が達成の見た目になる。強度表示は `Weak` またはそれ以上になる。 | Medium |
| RegisterPage-UT-012 | 強いパスワードで Strong と表示される | UI Display | 1. `/register` を開く。<br>2. Password に `Abcdefghijk1!` と入力する。 | 強度表示が `Strong` になる。 | Low |
| RegisterPage-UT-013 | パスワード表示切替 | UI Display | 1. `/register` を開く。<br>2. Password に `password` と入力する。<br>3. Password 欄の目のアイコンをクリックする。 | 入力した `password` が見える。 | Low |
| RegisterPage-UT-014 | Login リンクでログイン画面へ遷移する | Navigation | 1. `/register` を開く。<br>2. `Login` をクリックする。 | `/login` が開く。 | Medium |
| RegisterPage-UT-015 | ログイン済みで /register を開くとホームへ戻される | Permission | 1. `test@example.com` でログインする。<br>2. `http://localhost:5173/register` を開く。 | `/` に遷移し、Register フォームは表示されない。 | High |
| RegisterPage-UT-016 | 送信中はボタン文言が変わる | UI Display | 1. ネットワークを遅くする。<br>2. `/register` を開く。<br>3. Full name に `Slow User` を入力する。<br>4. Email に `slow.user@example.com` を入力する。<br>5. Password と Confirm password に `password` を入力する。<br>6. `Register` をクリックした直後のボタンを見る。 | ボタン文言が `Creating account…` になり、ボタンは押せない。 | Medium |
| RegisterPage-UT-017 | I am a vendor を選んでも登録できる | Positive | 1. `/register` を開く。<br>2. `I am a vendor` を選択する。<br>3. Full name に `Vendor User` を入力する。<br>4. Email に `vendor.user@example.com` を入力する。<br>5. Password と Confirm password に `password` を入力する。<br>6. `Register` をクリックする。 | ホームへ遷移し、ヘッダーに `Vendor User` が表示される。 | Medium |
| RegisterPage-UT-018 | 名前が半角スペースのみのとき必須エラーにならない | Boundary | 1. `/register` を開く。<br>2. Full name に半角スペースを1つだけ入力する。<br>3. Full name 欄からフォーカスを外す。 | Full name 欄の下に `Name is required.` は表示されない。 | Low |
| RegisterPage-UT-019 | API停止時は登録できない | Error Handling | 1. API サーバーを停止する。<br>2. `/register` を開く。<br>3. Full name に `Api Down User` を入力する。<br>4. Email に `apidown.user@example.com` を入力する。<br>5. Password と Confirm password に `password` を入力する。<br>6. `Register` をクリックする。 | 画面は `/register` のまま。エラーメッセージが表示され、ホームへは遷移しない。 | High |
| RegisterPage-UT-020 | パンくずの Home でホームへ戻れる | Navigation | 1. `/register` を開く。<br>2. パンくずの `Home` をクリックする。 | `/` が開く。 | Low |
