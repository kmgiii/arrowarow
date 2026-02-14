# Node.js 18ベースイメージ
FROM node:18-alpine

# 作業ディレクトリの設定
WORKDIR /app

# package.jsonとpackage-lock.jsonをコピー
COPY package*.json ./

# 依存パッケージのインストール
RUN npm ci --only=production

# curlをインストール（ヘルスチェック用）
RUN apk add --no-cache curl

# アプリケーションファイルをコピー
COPY . .

# ポート3001を公開
EXPOSE 3001

# アプリケーション起動
CMD ["npm", "start"]
