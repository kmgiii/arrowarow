# 🏹 Arrow a Row 攻略サイト - クイックスタート

## 最速で起動する方法

### 🐳 Docker Composeの場合（推奨・超簡単）

```bash
# プロジェクトディレクトリで実行
docker-compose up --build
```

たったこれだけ！ブラウザで http://localhost:3000 を開いてください。

### 💻 ローカル環境の場合

```bash
# ターミナル1（サーバー）
cd server && npm install && npm start

# ターミナル2（クライアント）
cd client && npm install && npm start
```

## 各種コマンド一覧

### 🐳 Docker Compose

```bash
# 起動
docker-compose up

# バックグラウンド起動
docker-compose up -d

# ログ確認
docker-compose logs -f

# 停止
docker-compose down

# 完全削除（ボリュームも）
docker-compose down -v

# 本番環境で起動
docker-compose -f docker-compose.prod.yml up --build -d
```

### 💻 ローカル環境

```bash
# サーバー起動
cd server && npm start

# クライアント起動
cd client && npm start

# ビルド（本番用）
cd client && npm run build
```

## アクセスURL

- **サイト**: http://localhost:3000
- **サーバー**: http://localhost:3001
- **ヘルスチェック**: http://localhost:3001/api/health

## トラブルシューティング

### ポートが使用中

```bash
# Docker
docker-compose down
docker ps  # 他のコンテナを確認

# ローカル
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9
```

### キャッシュをクリア

```bash
# Docker
docker-compose build --no-cache

# ローカル
rm -rf client/node_modules server/node_modules
cd server && npm install
cd ../client && npm install
```

## 詳細ドキュメント

- **Docker詳細**: [DOCKER.md](DOCKER.md)
- **セットアップ詳細**: [SETUP.md](SETUP.md)
- **プロジェクト概要**: [README.md](README.md)

---

**めっちゃダサいサイトを楽しんでください！** 🌈✨
