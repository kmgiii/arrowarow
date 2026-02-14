# Arrow a Row 攻略サイト - Docker ガイド 🐳

## 🎯 概要

このプロジェクトはDocker Composeで簡単に起動できます！

## 📋 必要なもの

- Docker (v20.10以上)
- Docker Compose (v2.0以上)

## 🚀 クイックスタート（開発環境）

### 1. Dockerコンテナをビルド＆起動

```bash
docker-compose up --build
```

これだけで以下が起動します：
- サーバー: `http://localhost:3001`
- クライアント: `http://localhost:3000`

### 2. バックグラウンドで起動

```bash
docker-compose up -d
```

### 3. ログを確認

```bash
# 全てのログ
docker-compose logs -f

# サーバーのみ
docker-compose logs -f server

# クライアントのみ
docker-compose logs -f client
```

### 4. 停止

```bash
docker-compose down
```

### 5. 完全にクリーンアップ（ボリュームも削除）

```bash
docker-compose down -v
```

## 🏭 本番環境

### 本番用ビルドで起動

```bash
docker-compose -f docker-compose.prod.yml up --build -d
```

本番環境では：
- クライアント: Nginxで静的ファイルを配信（ポート80）
- サーバー: 最適化されたNode.jsコンテナ（ポート3001）

### 本番環境の停止

```bash
docker-compose -f docker-compose.prod.yml down
```

## 📁 Docker構成

### docker-compose.yml（開発環境）

```
services:
  server:  # Expressサーバー（ポート3001）
  client:  # React開発サーバー（ポート3000）
```

### docker-compose.prod.yml（本番環境）

```
services:
  server:  # Expressサーバー（ポート3001）
  client:  # Nginx静的配信（ポート80）
```

## 🛠️ よく使うコマンド

### コンテナの状態確認

```bash
docker-compose ps
```

### コンテナに入る

```bash
# サーバーコンテナ
docker-compose exec server sh

# クライアントコンテナ
docker-compose exec client sh
```

### コンテナを再起動

```bash
docker-compose restart
```

### 特定のサービスだけ再ビルド

```bash
docker-compose up --build server
```

### イメージを削除

```bash
docker-compose down --rmi all
```

## 🔧 トラブルシューティング

### ポートが使用中

```bash
# 使用中のコンテナを確認
docker ps

# 全てのコンテナを停止
docker stop $(docker ps -aq)
```

### キャッシュをクリアして再ビルド

```bash
docker-compose build --no-cache
docker-compose up
```

### ボリュームの問題

```bash
# 全てのボリュームを削除
docker-compose down -v

# 再起動
docker-compose up --build
```

### ログが見えない

```bash
# リアルタイムでログを追跡
docker-compose logs -f --tail=100
```

## 📊 リソース使用状況

```bash
# コンテナのリソース使用状況
docker stats
```

## 🌐 アクセスURL

### 開発環境
- **クライアント**: http://localhost:3000
- **サーバー**: http://localhost:3001
- **ヘルスチェック**: http://localhost:3001/api/health

### 本番環境
- **サイト**: http://localhost
- **API**: http://localhost:3001

## 📝 カスタマイズ

### ポート変更

`docker-compose.yml` を編集：

```yaml
services:
  client:
    ports:
      - "8080:3000"  # ホスト:コンテナ
```

### 環境変数追加

```yaml
services:
  server:
    environment:
      - CUSTOM_VAR=value
```

## 🔐 セキュリティ

本番環境では：
- 非rootユーザーで実行
- 本番用依存パッケージのみインストール
- ヘルスチェック有効

## 📦 ボリューム

開発環境ではホットリロード対応のため、ボリュームマウントを使用：

```yaml
volumes:
  - ./client:/app
  - /app/node_modules  # node_modulesは除外
```

## 🎨 デザインの特徴

Dockerコンテナ内でも、めっちゃダサい90年代風デザインが楽しめます！

---

**Docker で簡単にダサいサイトを起動！** 🐳🌈✨
