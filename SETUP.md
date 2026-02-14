# Arrow a Row 攻略サイト セットアップガイド 🏹

## 🎯 概要

このプロジェクトは、Arrow a Row（箭箭剣）の**めっちゃダサい**90年代風攻略サイトです！

## 📋 必要なもの

- Node.js (v14以上)
- npm (v6以上)

## 🚀 クイックスタート

### 1. 依存パッケージのインストール

すでにインストール済みです！もし再インストールが必要な場合：

```bash
# サーバー側
cd server
npm install

# クライアント側
cd ../client
npm install
```

### 2. 開発サーバーの起動

**ターミナル1でサーバーを起動:**

```bash
cd server
npm start
```

サーバーは `http://localhost:3001` で起動します。

**ターミナル2でクライアントを起動:**

```bash
cd client
npm start
```

クライアントは `http://localhost:3000` で起動し、ブラウザが自動的に開きます。

### 3. サイトを見る

ブラウザで `http://localhost:3000` を開くと、ダサい攻略サイトが表示されます！

## 📁 プロジェクト構造

```
arrowarow/
├── client/                   # Reactフロントエンド
│   ├── src/
│   │   ├── App.jsx          # メインアプリ
│   │   ├── index.jsx        # エントリーポイント
│   │   ├── pages/           # 各ページ
│   │   │   ├── Home.jsx
│   │   │   ├── Basics.jsx
│   │   │   ├── Builds.jsx
│   │   │   ├── Items.jsx
│   │   │   └── Tips.jsx
│   │   ├── components/      # 共通コンポーネント
│   │   │   ├── Header.jsx
│   │   │   ├── Navigation.jsx
│   │   │   └── Footer.jsx
│   │   └── styles/
│   │       └── retro.css    # ダサいスタイル
│   ├── public/
│   │   └── index.html
│   └── package.json
├── server/                   # Expressバックエンド
│   ├── server.js            # サーバー本体
│   ├── routes/
│   │   └── api.js
│   └── package.json
├── README.md
└── SETUP.md                 # このファイル
```

## 🎨 デザインの特徴

- 🌈 蛍光色のグラデーション背景
- ✨ 点滅テキスト
- 📜 スクロールテキスト（マーキー風）
- 🎨 90年代風UI
- 💫 虹色のテキストアニメーション
- 📱 スマホ対応

## 📄 ページ一覧

1. **トップページ** (`/`) - ゲーム概要と最新情報
2. **基本情報** (`/basics`) - ゲームの基本操作とシステム
3. **ビルド攻略** (`/builds`) - ドラゴンビルド＆ソードビルド
4. **アイテム一覧** (`/items`) - 武器、ペット、アップグレード
5. **Tips集** (`/tips`) - スコア稼ぎのコツと戦略

## 🛠️ 開発Tips

### ポート変更

- サーバーのポート: `server/server.js` の `PORT` 変数
- クライアントのポート: 環境変数 `PORT=3000` で指定

### スタイルのカスタマイズ

`client/src/styles/retro.css` を編集してダサさを調整できます！

### コンテンツの追加

各ページは `client/src/pages/` にあります。
自由に編集してコンテンツを追加してください。

## 📦 プロダクションビルド

```bash
# クライアントをビルド
cd client
npm run build

# サーバーで静的ファイルを配信
cd ../server
npm start
```

ビルドされたファイルは `client/build/` に生成され、
サーバーが自動的に配信します。

## 🐛 トラブルシューティング

### ポートが使用中

```bash
# Linuxの場合
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9
```

### node_modulesの再インストール

```bash
# サーバー
cd server
rm -rf node_modules package-lock.json
npm install

# クライアント
cd ../client
rm -rf node_modules package-lock.json
npm install
```

### ブラウザキャッシュのクリア

Ctrl+Shift+R (Windows/Linux) または Cmd+Shift+R (Mac)

## 📝 ライセンス

MIT

## 🎮 Arrow a Row について

- **Steam**: https://store.steampowered.com/app/2495980/
- **Wiki**: https://arrow-a-row.fandom.com/
- **開発元**: Lonerangerix
- **発売日**: 2023年8月20日

---

**めっちゃダサいサイトを楽しんでください！** 🌈✨🎨
