import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav className="retro-nav">
      <ul className="nav-list">
        <li className="nav-item">
          <Link to="/" className="nav-link">
            🏠 トップ
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/basics" className="nav-link">
            📖 基本情報
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/builds" className="nav-link">
            ⚔️ ビルド攻略
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/items" className="nav-link">
            🎁 アイテム一覧
          </Link>
        </li>
        <li className="nav-item">
          <Link to="/tips" className="nav-link">
            💡 Tips集
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
