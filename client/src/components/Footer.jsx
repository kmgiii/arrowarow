import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="retro-footer">
      <div className="footer-container">
        <div className="footer-section">
          <p className="blink">🚧 永遠に工事中 🚧</p>
        </div>
        <div className="footer-section">
          <p className="rainbow-text">
            ★ BEST VIEWED IN 800x600 ★
          </p>
        </div>
        <div className="footer-section">
          <p>© {currentYear} Arrow a Row 攻略サイト</p>
          <p className="small-text">
            このサイトは意図的にダサく作られています
          </p>
        </div>
        <div className="footer-links">
          <a href="https://store.steampowered.com/app/2495980/" target="_blank" rel="noopener noreferrer" className="footer-link">
            🎮 Steam ページ
          </a>
          <span className="separator">|</span>
          <a href="https://arrow-a-row.fandom.com/" target="_blank" rel="noopener noreferrer" className="footer-link">
            📚 Wiki
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
