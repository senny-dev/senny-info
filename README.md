# sennin lab（React + TypeScript 版）

sennin lab のサイトを React + TypeScript + Vite で組み直したものです。
利用規約ページ（`public/rule.html`）は元のファイルを **1バイトも変更せず** そのまま配置しています。

## 使い方

```bash
npm install        # 初回のみ
npm run dev        # 開発サーバー（http://localhost:5173）
npm run build      # 型チェック + 本番ビルド（dist/ に出力）
npm run preview    # ビルド結果の確認
```

閲覧パスワードは `src/config.ts` の `SITE_PASSWORD`（現在: `sorachat`）です。

## フォルダ構成

```
public/
  rule.html              利用規約（変更なし・そのまま配信）
  data/news.json         お知らせ一覧（新しい順に自動で並び替え）
  data/newsdetail.json   お知らせ本文（id をキーに対応）
  data/sorachatlinjk.json sorachat の接続先（status が "available" のものだけ表示）
src/
  config.ts              パスワード・連絡先・規約ページのパスなど（まずここを確認）
  App.tsx                画面（#ハッシュ）とページの対応表
  main.tsx               起動・各種 Provider
  index.css              ガラス効果などのデザイン部品（.glass / .btn-primary など）
  i18n/messages.json     文言（日本語・English・한국어・简体中文）
  i18n/LanguageProvider.tsx
  components/            ヘッダー・フッター・言語メニュー・お知らせ部品 など
  pages/                 HomePage / SorachatPage / AccountPage / NewsPage / CreatorPage / ContactPage
  lib/                   データ読み込み・ルーター・クリップボード・日付 など
```

## よく変更する場所

| やりたいこと | 編集する場所 |
| --- | --- |
| お知らせを追加する | `public/data/news.json` に1件追加。本文は `newsdetail.json` に同じ `id` で追加 |
| お知らせの本文を書く | `public/data/newsdetail.json` の `body` に言語ごとの段落を配列で入れる |
| 文言（見出し・説明）を変える | `src/i18n/messages.json`（4言語とも同じキーを持たせる） |
| パスワードを変える | `src/config.ts` の `SITE_PASSWORD` |
| 連絡先を変える | `src/config.ts` の `CONTACT_EMAIL` / `SORACHAT_USERNAME` |
| 「NEW」表示の期間 | `src/config.ts` の `NEW_BADGE_DAYS`（既定 14 日） |
| 色・ガラスの強さ | `tailwind.config.js`（色・影）と `src/index.css`（`.glass` など） |
| ページを追加する | `src/pages/` に作成し、`src/App.tsx` の `PAGES` と `VIEW_TITLE`、`src/lib/router.ts` の `VIEWS` に追加 |

## ホームページの構成（上から順に）

1. **今のお知らせ**（トレンド）：最新のお知らせを大きなカード＋小さなカードで表示。14日以内は「NEW」
2. ヒーロー（キャッチコピーとボタン）
3. 規約・ポリシーへのリンク

## 注意

- パスワード画面はブラウザ側での簡易ロックです。JavaScript を使わずに閲覧できるわけではありません。
- フォント（Noto Sans JP など）は Google Fonts から読み込みます。アイコンフォント（約3.5MB）は同梱のため、初回読み込み後はブラウザにキャッシュされます。
- 利用規約のリンク先は `rule.html` です。元のコードは `/rules.html` を指していたため、
  `src/config.ts` の `RULES_PATH` を `/rule.html` に変更しています（ファイル名に合わせた修正）。

## パスワード画面のオン／オフ（環境変数）

- `.env` に `VITE_SITE_LOCK=false` と書くと、パスワード画面が出なくなります（ビルド時に反映されます）。
- 未設定、または `true` の場合はパスワード画面が出ます。
- Render で使う場合は、Environment Variables に `VITE_SITE_LOCK` = `false` を追加し、再デプロイしてください。

## メニュー・ページ

- 各メニューにマウスを乗せると、画面全体に大きなパネルが上から降りてきます（スマホはハンバーガーメニュー）。
- 「現在利用できるURL」は `#links` の個別ページです（`src/pages/LinksPage.tsx`）。データは `public/data/sorachatlinjk.json` です。
- 画像の代わりに、ロゴを使ったビジュアル（`src/components/Visual.tsx`）を使っています。写真などを入れる場合は `public/` に置いて各ページで読み込んでください。
- アイコンは Google Material Symbols を `material-symbols` パッケージ（npm）で同梱しています。ネットに接続できなくても表示されます。
- 絵文字は使っていません。矢印（→）と言語メニューのアイコンだけです。

- PC：`product`（ホバーで sorachat / sennin account / persol を表示）、`member`（製作者情報）、`news`、`contact`
- スマホ：ハンバーガーメニュー
- メニューの文字は `src/components/Header.tsx` の `NAV` で変更できます。
- `persol` のページは準備中の仮ページです（`src/pages/PersolPage.tsx`）。

## 吸着（スティッキー）のしくみ

- 各ページ上部の見出しカード（`src/components/PageHeader.tsx`）は、スクロールするとヘッダーの下に吸着し、説明文とイラストが畳まれて細いバーになります。
- ヘッダーの高さは `--header-h` という CSS 変数に入ります（上部では 68px、スクロール後は 54px）。吸着位置はこの変数に合わせて `top` が決まります。
- 吸着の判定は `IntersectionObserver`（`rootMargin: '-68px 0px 0px 0px'`）で行い、状態が変わった時だけ再描画します。スクロール中に毎回再描画しないため、カクつきが出にくくなっています。
