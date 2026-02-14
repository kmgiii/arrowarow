import React from 'react';

function Home() {
  return (
    <div className="page-container">
      <div className="retro-box">
        <h2 className="page-title rainbow-text">
          ★☆★ Arrow a Row 完全攻略ガイドへようこそ！ ★☆★
        </h2>
        
        <div className="content-section">
          <h3 className="section-title blink">🏹 ゲーム概要 🏹</h3>
          <div className="info-box">
            <p>
              <strong>Arrow a Row（箭箭剣）</strong>は、2023年8月20日にSteamでリリースされた
              ローグライクアーチェリーゲームです！
            </p>
            <p>
              矢を撃って、撃って、撃ちまくれ！パワーアップを選んでボスを倒そう！
            </p>
          </div>
        </div>

        <div className="content-section">
          <h3 className="section-title">📊 ゲーム情報</h3>
          <table className="retro-table">
            <tbody>
              <tr>
                <td className="table-label">開発元</td>
                <td>Lonerangerix</td>
              </tr>
              <tr>
                <td className="table-label">発売日</td>
                <td>2023年8月20日</td>
              </tr>
              <tr>
                <td className="table-label">プラットフォーム</td>
                <td>Steam (Microsoft Windows)</td>
              </tr>
              <tr>
                <td className="table-label">ジャンル</td>
                <td>ローグライク / アーチェリー</td>
              </tr>
              <tr>
                <td className="table-label">エンジン</td>
                <td>Unity</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="content-section">
          <h3 className="section-title blink">🔥 最新情報 🔥</h3>
          <div className="news-box">
            <div className="news-item">
              <span className="news-date">2026/02/14</span>
              <span className="news-text">このダサい攻略サイトが爆誕！！！</span>
            </div>
            <div className="news-item">
              <span className="news-date">2023/09/24</span>
              <span className="news-text">ファンメイドWiki開設</span>
            </div>
            <div className="news-item">
              <span className="news-date">2023/08/20</span>
              <span className="news-text">Steam正式リリース</span>
            </div>
          </div>
        </div>

        <div className="content-section">
          <h3 className="section-title rainbow-text">⭐ このサイトについて ⭐</h3>
          <div className="info-box">
            <p className="center-text">
              このサイトは<strong className="blink">意図的に超ダサく</strong>作られています！
            </p>
            <p className="center-text">
              90年代風のレトロデザインで、Arrow a Rowの攻略情報をお届けします！
            </p>
            <p className="center-text rainbow-text">
              🌈 蛍光色 ✨ 点滅 📜 スクロール 🎨 ダサさ全開！🎨
            </p>
          </div>
        </div>

        <div className="content-section">
          <h3 className="section-title">🎯 攻略コンテンツ</h3>
          <div className="button-grid">
            <a href="/basics" className="retro-button">
              📖 基本情報
            </a>
            <a href="/builds" className="retro-button">
              ⚔️ ビルド攻略
            </a>
            <a href="/items" className="retro-button">
              🎁 アイテム一覧
            </a>
            <a href="/tips" className="retro-button">
              💡 Tips集
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
