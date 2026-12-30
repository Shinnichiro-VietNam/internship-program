# AccountPage 画面テスト（UT）

## 画面情報

| 項目      | 内容                                                    |
| --------- | ------------------------------------------------------- |
| 画面名    | AccountPage                                             |
| component | `AccountPage`                                           |
| source    | `Runa/book_store/web/src/pages/account/AccountPage.tsx` |
| route     | `/account`                                              |

## 事前条件（共通）

- API と Web が起動していること。
- 一般ユーザー: `test@example.com` / `password`（名前 `Test User`）

## 確認が必要な事項

- ユーザー情報の取得に失敗した場合、画面にはエラーメッセージを出さず、コンソールに `Failed to fetch user` と出るだけである。
- アカウント編集機能はない。

## テストケース

| TestDefinitionCode | TestSpec                                         | Category        | Steps                                                                                                          | ExpectedResult                                                                                                                                                                            | Priority |
| ------------------ | ------------------------------------------------ | --------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| AccountPage-UT-001 | 未ログインで /account を開くとログインへ送られる | Permission      | 1. ログアウトする。 2. `http://localhost:5173/account` を開く。                                                | `/login` に遷移する。                                                                                                                                                                     | High✅️   |
| AccountPage-UT-002 | ログイン後の初期表示                             | Initial Display | 1. `test@example.com` / `password` でログインする。 2. `http://localhost:5173/account` を開く。                | 1. 見出し `Account` が表示される。 2. `Name: Test User` が表示される。 3. `Email: test@example.com` が表示される。 4. `View orders` リンクが表示される。 5. `Logout` ボタンが表示される。 | High✅️   |
| AccountPage-UT-003 | View orders で注文一覧へ遷移する                 | Navigation      | 1. ログイン済みで `/account` を開く。 2. `View orders` をクリックする。                                        | `/orders` が開く。                                                                                                                                                                        | High✅️   |
| AccountPage-UT-004 | Logout でログイン画面へ遷移する                  | Positive        | 1. ログイン済みで `/account` を開く。 2. `Logout` をクリックする。                                             | `/login` に遷移する。                                                                                                                                                                     | High✅️   |
| AccountPage-UT-005 | Logout 後はアカウント画面に戻れない              | Permission      | 1. `/account` で `Logout` をクリックする。 2. アドレスバーに `http://localhost:5173/account` を入力して開く。  | `/login` に遷移する。                                                                                                                                                                     | High✅️   |
| AccountPage-UT-006 | Logout 後ヘッダーが未ログイン表示に戻る          | Data Integrity  | 1. `/account` で `Logout` をクリックする。 2. ホーム `/` を開く。                                              | ヘッダーに `Test User` は出ず、人型のログインアイコンが表示される。ナビの `Orders` も消える。                                                                                             | High✅️   |
| AccountPage-UT-007 | 再読み込み後も名前とメールが残る                 | Data Integrity  | 1. ログイン済みで `/account` を開く。 2. ブラウザを再読み込みする。                                            | `Name: Test User` と `Email: test@example.com` が再表示される。                                                                                                                           | High✅️   |
| AccountPage-UT-008 | 管理者もアカウント画面を開ける                   | Permission      | 1. `/login` で `admin@example.com` / `password` でログインする。 2. `/account` を開く。                        | `Name: Admin` と `Email: admin@example.com` が表示される。                                                                                                                                | Medium✅️ |
| AccountPage-UT-009 | 新規登録ユーザーの名前とメールが表示される       | Positive        | 1. `/register` で名前 `Hanako Yamada`、未使用メール、パスワード `password` で登録する。 2. `/account` を開く。 | `Name: Hanako Yamada` と、登録した Email が表示される。                                                                                                                                   | Medium✅️ |
