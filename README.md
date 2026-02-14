# Arrow a Row 攻略サイト 🏹

箭箭剣（Arrow a Row）の**めっちゃダサい**攻略サイトです！90年代風のレトロデザインでお届けします。

## ゲームについて

Arrow a Rowは2023年にSteamでリリースされたローグライクアーチェリーゲームです。
矢を連続で撃ってボスを倒すゲームです。

## 技術スタック

- **フロントエンド**: React + React Router
- **バックエンド**: Express.js
- **スタイル**: 90年代風ダサいCSS
- **対応**: スマホ＆デスクトップ

## インストール方法

### 🐳 Docker Compose（推奨）

Dockerがインストール済みなら、これが最も簡単！

```bash
# 開発環境として起動
docker-compose up --build

# バックグラウンドで起動
docker-compose up -d

# 本番環境として起動
docker-compose -f docker-compose.prod.yml up --build -d
```

詳細は [DOCKER.md](DOCKER.md) を参照してください。

### 💻 ローカル環境（Docker不使用）

#### サーバー側
```bash
cd server
npm install
```

#### クライアント側
```bash
cd client
npm install
```

## 実行方法

### 🐳 Docker Composeで起動（推奨）

```bash
docker-compose up
```

アクセス:
- クライアント: http://localhost:3000
- サーバー: http://localhost:3001

停止:
```bash
docker-compose down
```

### 💻 ローカルで起動

#### 開発環境

1. サーバーを起動（ターミナル1）
```bash
cd server
npm start
```
サーバーは http://localhost:3001 で起動します。

2. クライアントを起動（ターミナル2）
```bash
cd client
npm start
```
クライアントは http://localhost:3000 で起動します。

#### プロダクション環境

```bash
cd client
npm run build
cd ../server
npm start
```

## サイト構成

- **トップページ** (`/`) - ゲーム概要と最新情報
- **基本情報** (`/basics`) - ゲームの基本操作とシステム
- **ビルド攻略** (`/builds`) - ドラゴンビルド＆ソードビルド
- **アイテム一覧** (`/items`) - 武器、ペット、アップグレード
- **Tips集** (`/tips`) - スコア稼ぎのコツと戦略

## 特徴

- 🌈 蛍光色のカラフルデザイン
- ✨ 点滅テキスト
- 📜 スクロールテキスト
- 🎨 90年代風UI
- 📱 スマホ対応

## ライセンス

MIT
