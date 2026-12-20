# shian Official Website

音楽ユニット「shian」の公式Webサイトです。  
React + TypeScript + Vite + React Router で構成され、作品・お知らせ・プロフィール・グッズなどのコンテンツはすべて JSON ファイルで管理します。

## 技術スタック

- React 18
- TypeScript
- Vite
- React Router v6
- Vanilla CSS（CSS変数によるテーマ管理）
- Netlify（SPAリダイレクト設定済み）

外部の有料サービスやデータベースは使用していません。

## セットアップ・開発コマンド

Node.js（LTS推奨）がインストールされた環境で実行してください。

```bash
# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev

# 型チェック
npm run typecheck

# 本番ビルド（dist/ に出力）
npm run build

# ビルド結果のローカル確認
npm run preview
```

## ディレクトリ構成

```text
public/
  _redirects               # Netlify用 SPAリダイレクト設定
  favicon.svg              # ファビコン（差し替え可能）
  images/
    logo/                  # ロゴ画像
    keyvisual/             # キービジュアル画像
    releases/              # ジャケット画像（正方形推奨）
    goods/                 # 商品画像

src/
  components/              # 共通UIコンポーネント
    ExternalLink.tsx
    Footer.tsx
    Header.tsx
    Icons.tsx
    Layout.tsx
    MediaImage.tsx
    ReleaseCard.tsx
    Reveal.tsx
    ScrollToTop.tsx
    Starfield.tsx
  data/                    # コンテンツ管理JSON
    siteConfig.json
    releases.json
    info.json
    biography.json
    goods.json
  pages/                   # 各ページコンポーネント
    TopPage.tsx
    InfoPage.tsx
    DiscographyPage.tsx
    ReleaseDetailPage.tsx
    BiographyPage.tsx
    GoodsPage.tsx
    ContactPage.tsx
    NotFoundPage.tsx
  styles/                  # スタイルシート
    variables.css          # カラー・フォント・余白などのCSS変数
    global.css
    components.css
    pages.css
  utils/
    types.ts               # TypeScript型定義
    content.ts             # JSON読み込み・検証・ソート・日付整形
    seo.ts                 # ページごとのtitle / meta / OGP / canonical制御
  App.tsx
  main.tsx
```

## ページ・URL構成

| ページ | URL |
| --- | --- |
| TOP | `/` |
| INFO | `/info` |
| DISCOGRAPHY | `/discography` |
| 作品詳細 | `/discography/:slug` |
| BIOGRAPHY | `/biography` |
| GOODS | `/goods` |
| CONTACT | `/contact` |

## コンテンツの更新方法

現在、未確定の項目は架空データを含めず空／未設定状態にしています。以下の JSON ファイルを編集するだけでページに反映されます。

### 1. サイト基本設定（`src/data/siteConfig.json`）

```json
{
  "siteName": "shian",
  "siteDescription": "音楽ユニット「shian」の公式サイト。",
  "siteUrl": "https://example.com",
  "ogImage": "/images/keyvisual/ogp.jpg",
  "logo": {
    "text": "shian",
    "image": "/images/logo/logo.png",
    "alt": "shian"
  },
  "keyvisual": {
    "image": "/images/keyvisual/main.jpg",
    "alt": "shian key visual"
  },
  "contact": {
    "email": "info@example.com",
    "note": "返信までお時間をいただく場合があります。",
    "formEnabled": false,
    "formName": "contact"
  },
  "socialLinks": [
    {
      "label": "X",
      "url": "https://x.com/..."
    },
    {
      "label": "YouTube",
      "url": "https://www.youtube.com/..."
    }
  ],
  "copyrightOwner": "shian"
}
```

- `siteUrl` が空文字の間は、`canonical` および `og:url` は出力されません。独自ドメイン確定後に設定してください。
- `logo.image` が空文字または画像読み込み失敗時は、自動的に `logo.text`（テキストロゴ）で表示されます。
- `contact.email` や `socialLinks` が空の場合、CONTACTページは準備中表示になります。
- `contact.formEnabled` は、実際に Netlify Forms の設定を済ませた後に `true` にしてください（SPAでフォームを自動検出させる場合は、`index.html` の `<body>` 内に同じ `name` / `data-netlify="true"` の隠し `<form>` を配置します）。

### 2. 作品データ（`src/data/releases.json`）

```json
[
  {
    "slug": "sample-album",
    "title": "Sample Album",
    "releaseDate": "2027-04-26",
    "event": "M3-2027春",
    "jacket": "/images/releases/sample-album.jpg",
    "sortOrder": 1,
    "description": "作品の説明文（任意）",
    "youtube": "https://www.youtube.com/",
    "booth": "https://booth.pm/",
    "tracks": [
      {
        "number": 1,
        "title": "Sample Track",
        "youtube": "https://www.youtube.com/"
      }
    ],
    "credits": [
      {
        "role": "Composer",
        "name": "Sample Name"
      }
    ]
  }
]
```

- `slug` は作品ごとに一意の半角英数字・ハイフンで指定してください。
- `releaseDate` は `YYYY-MM-DD` 形式で指定してください。
- **DISCOGRAPHY一覧**は `sortOrder` が小さい順 → 同じ（または未設定）場合は `releaseDate` が新しい順で並びます。
- **TOPページの最新リリース**は `releaseDate` が最も新しい1作品が自動選択されます（同日の場合は `sortOrder` が小さい順）。
- `event` / `description` / `youtube` / `booth` / `tracks` / `credits` は未設定であれば自動的に省略されます。
- 画像が存在しない場合は、プレースホルダーが表示されます。

### 3. 活動情報（`src/data/info.json`）

```json
[
  {
    "date": "2027-04-01",
    "title": "お知らせタイトル",
    "body": "本文テキスト。改行は \\n で入力できます。",
    "link": "https://example.com/",
    "linkLabel": "詳細を見る",
    "image": "/images/info/sample.jpg",
    "imageAlt": "画像の説明",
    "sortOrder": 1
  }
]
```

- `sortOrder` が小さい順 → 同じ（または未設定）場合は `date` が新しい順で表示されます。
- `link` / `image` は未設定の場合に表示されません。

### 4. プロフィール（`src/data/biography.json`）

```json
{
  "image": "/images/keyvisual/profile.jpg",
  "imageAlt": "shian",
  "summary": "ユニット概要",
  "sections": [
    {
      "heading": "見出し",
      "body": "本文"
    }
  ],
  "members": [
    {
      "name": "メンバー名",
      "role": "担当",
      "bio": "プロフィール"
    }
  ]
}
```

### 5. グッズ（`src/data/goods.json`）

```json
{
  "shopUrl": "https://booth.pm/",
  "shopLabel": "BOOTH",
  "items": [
    {
      "name": "商品名",
      "price": "¥1,000",
      "description": "商品説明",
      "image": "/images/goods/sample.jpg",
      "url": "https://booth.pm/",
      "linkLabel": "BOOTHで購入",
      "sortOrder": 1
    }
  ]
}
```

## データ検証について

開発サーバー（`npm run dev`）起動時、以下の不備があるとブラウザのコンソールに `[shian data validation]` の警告が出力され、該当項目を安全にスキップ・省略して表示が崩れないようにしています。

- `releases.json` の `slug` 重複・未設定
- `YYYY-MM-DD` 形式ではない不正な日付
- 不正な URL（`http://` / `https://` 以外）
- 必須項目（タイトル・商品名など）の欠落

JSON ファイル自体の構文エラー（カンマ漏れ等）がある場合は、Vite がエラー画面とコンソールで該当箇所を表示します。

## デザイン・フォントの変更

配色・フォント・余白・アニメーション速度はすべて `src/styles/variables.css` の CSS 変数で管理しています。

```css
:root {
  --color-bg-main: #090D18;
  --color-bg-sub: #151E32;
  --color-text-main: #F3F4F8;
  --color-text-sub: #9BAAC6;
  --color-accent: #8B9FE8;
  --color-border: #29334A;
}
```

## Netlify への公開

本リポジトリには `netlify.toml` と `public/_redirects` を同梱しているため、Netlify でリポジトリを連携するだけでそのままビルド・公開できます。

- Build command: `npm run build`
- Publish directory: `dist`
- React Router による直接アクセス（例: `/discography/sample-album`）も `_redirects` / `netlify.toml` により正常にルーティングされます。
