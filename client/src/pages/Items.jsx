import React from 'react';

function Items() {
  return (
    <div className="page-container">
      <div className="retro-box">
        <h2 className="page-title rainbow-text">🎁 アイテム一覧 🎁</h2>
        
        <div className="content-section">
          <p className="intro-text center-text">
            Arrow a Rowに登場する全アイテムを完全網羅！
          </p>
        </div>

        {/* 武器カテゴリ */}
        <div className="content-section">
          <h3 className="section-title blink">🏹 武器（弓）</h3>
          
          <div className="item-grid">
            <div className="item-card">
              <h4 className="item-name">Blue Bow</h4>
              <div className="item-rarity rare">レア</div>
              <p className="item-description">
                青い弓。Blue Swordアップグレードを解放する重要武器。
                ソードビルドには必須！
              </p>
            </div>

            <div className="item-card">
              <h4 className="item-name">Basic Bow</h4>
              <div className="item-rarity common">コモン</div>
              <p className="item-description">
                基本的な弓。最初のチェストで選択可能。
                特別な効果はないがバランスが良い。
              </p>
            </div>

            <div className="item-card">
              <h4 className="item-name">Red Bow</h4>
              <div className="item-rarity uncommon">アンコモン</div>
              <p className="item-description">
                赤い弓。攻撃力が若干高め。
                特定のビルドで有用。
              </p>
            </div>

            <div className="item-card">
              <h4 className="item-name">Green Bow</h4>
              <div className="item-rarity uncommon">アンコモン</div>
              <p className="item-description">
                緑の弓。連射速度が速い。
                マルチアローと相性が良い。
              </p>
            </div>
          </div>
        </div>

        {/* ペットカテゴリ */}
        <div className="content-section">
          <h3 className="section-title blink">🐾 ペット</h3>
          
          <div className="item-grid">
            <div className="item-card featured">
              <h4 className="item-name">Pet Dragon 🐉</h4>
              <div className="item-rarity rare">おすすめ！</div>
              <p className="item-description">
                火球を吐くドラゴン。自動で敵を攻撃してくれる。
                初心者ビルドの要。射程が長く安定した火力。
              </p>
              <div className="item-stats">
                <span>攻撃力: ★★★★☆</span>
                <span>射程: ★★★★☆</span>
              </div>
            </div>

            <div className="item-card">
              <h4 className="item-name">Pet Dog 🐕</h4>
              <div className="item-rarity common">コモン</div>
              <p className="item-description">
                忠実な犬。序盤は強いが後半は射程不足が目立つ。
                ドラゴンの方がおすすめ。
              </p>
              <div className="item-stats">
                <span>攻撃力: ★★★☆☆</span>
                <span>射程: ★★☆☆☆</span>
              </div>
            </div>
          </div>
        </div>

        {/* アップグレードカテゴリ */}
        <div className="content-section">
          <h3 className="section-title blink">⬆️ アップグレード</h3>
          
          <div className="upgrade-section">
            <h4 className="subsection-title rainbow-text">🔥 攻撃系</h4>
            <table className="retro-table">
              <thead>
                <tr>
                  <th>名前</th>
                  <th>効果</th>
                  <th>重要度</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="table-label">2x Sword Count</td>
                  <td>ソード数が2倍になる</td>
                  <td className="highlight">★★★★★</td>
                </tr>
                <tr>
                  <td className="table-label">2x Sword Damage</td>
                  <td>ソードダメージが2倍になる</td>
                  <td className="highlight">★★★★★</td>
                </tr>
                <tr>
                  <td className="table-label">2x Pet Count</td>
                  <td>ペット数が2倍になる</td>
                  <td className="highlight">★★★★★</td>
                </tr>
                <tr>
                  <td className="table-label">Blue Sword</td>
                  <td>青い剣を召喚（Blue Bow必須）</td>
                  <td className="highlight">★★★★★</td>
                </tr>
                <tr>
                  <td className="table-label">Arrow Damage +</td>
                  <td>矢のダメージ増加</td>
                  <td>★★★☆☆</td>
                </tr>
                <tr>
                  <td className="table-label">Attack Speed +</td>
                  <td>攻撃速度アップ</td>
                  <td>★★★☆☆</td>
                </tr>
                <tr>
                  <td className="table-label">Pierce</td>
                  <td>矢が敵を貫通する</td>
                  <td>★★★★☆</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="upgrade-section">
            <h4 className="subsection-title rainbow-text">🛡️ 防御系</h4>
            <table className="retro-table">
              <thead>
                <tr>
                  <th>名前</th>
                  <th>効果</th>
                  <th>重要度</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="table-label">Impact Belt</td>
                  <td>受けるダメージを軽減</td>
                  <td>★★★★☆</td>
                </tr>
                <tr>
                  <td className="table-label">HP +</td>
                  <td>最大HPが増加</td>
                  <td>★★★☆☆</td>
                </tr>
                <tr>
                  <td className="table-label">Regeneration</td>
                  <td>時間経過でHP回復</td>
                  <td>★★☆☆☆</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="upgrade-section">
            <h4 className="subsection-title rainbow-text">⚡ ユーティリティ</h4>
            <table className="retro-table">
              <thead>
                <tr>
                  <th>名前</th>
                  <th>効果</th>
                  <th>重要度</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="table-label">Move Speed +</td>
                  <td>移動速度アップ</td>
                  <td>★★★☆☆</td>
                </tr>
                <tr>
                  <td className="table-label">Luck +</td>
                  <td>良いアイテムが出やすくなる</td>
                  <td>★★★☆☆</td>
                </tr>
                <tr>
                  <td className="table-label">Coin Magnet</td>
                  <td>コインを自動回収</td>
                  <td>★★☆☆☆</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ショップアイテム */}
        <div className="content-section">
          <h3 className="section-title blink">🏪 ショップ（永続アップグレード）</h3>
          <div className="info-box">
            <p>
              ゲーム開始前のショップで購入できる永続的なアップグレード。
              <br />
              <strong className="highlight">序盤での投資が重要！</strong>
            </p>
          </div>
          
          <div className="shop-items">
            <div className="shop-item">
              <h4>💰 Starting Gold +</h4>
              <p>初期コインが増加。リロールに余裕ができる。</p>
              <div className="priority high">優先度: 高</div>
            </div>

            <div className="shop-item">
              <h4>❤️ Starting HP +</h4>
              <p>初期HPが増加。生存率アップ。</p>
              <div className="priority medium">優先度: 中</div>
            </div>

            <div className="shop-item">
              <h4>⚔️ Starting Damage +</h4>
              <p>初期ダメージが増加。序盤が楽になる。</p>
              <div className="priority high">優先度: 高</div>
            </div>

            <div className="shop-item">
              <h4>🍀 Luck Boost</h4>
              <p>レアアイテムが出やすくなる。</p>
              <div className="priority medium">優先度: 中</div>
            </div>
          </div>
        </div>

        <div className="content-section center-text">
          <p className="rainbow-text blink">
            ★☆★ アイテムを活用してTipsもチェック！ ★☆★
          </p>
          <a href="/tips" className="retro-button big-button">
            💡 Tips集へGO！
          </a>
        </div>
      </div>
    </div>
  );
}

export default Items;
