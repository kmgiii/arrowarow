import React from 'react';

function Header() {
  return (
    <header className="retro-header">
      <div className="header-container">
        <h1 className="site-title blink">
          🏹 Arrow a Row 攻略サイト 🏹
        </h1>
        <div className="subtitle rainbow-text">
          箭箭剣 完全攻略ガイド
        </div>
        <div className="marquee-container">
          <div className="marquee">
            ★☆★ Welcome to the BEST Arrow a Row Guide! ★☆★ 最高にダサいサイトへようこそ！ ★☆★
          </div>
        </div>
        <div className="visitor-counter">
          👁️ 訪問者数: 999999999 人目
        </div>
      </div>
    </header>
  );
}

export default Header;
