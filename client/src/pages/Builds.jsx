import React from 'react';

function Builds() {
  return (
    <div className="page-container">
      <div className="retro-box">
        <h2 className="page-title rainbow-text">⚔️ ビルド攻略 ⚔️</h2>
        
        <div className="content-section">
          <p className="intro-text center-text">
            高スコアを狙うための最強ビルドを紹介！
            <br />
            初心者向けから上級者向けまで完全網羅！
          </p>
        </div>

        {/* ドラゴンビルド */}
        <div className="content-section build-section">
          <h3 className="section-title blink">🐉 ドラゴンビルド（初心者向け）</h3>
          
          <div className="build-box beginner">
            <div className="build-header">
              <span className="build-difficulty">難易度: ★☆☆☆☆</span>
              <span className="build-score">目標スコア: 5,000+</span>
            </div>

            <h4 className="subsection-title">📋 ビルド概要</h4>
            <p>
              Pet Dragonを中心とした、最も安定した初心者向けビルド。
              操作が簡単で確実にスコアを稼げるのが特徴です！
            </p>

            <h4 className="subsection-title">🎯 ビルド手順</h4>
            <div className="step-container">
              <div className="step-item">
                <div className="step-number">STEP 1</div>
                <div className="step-content">
                  <h5>最初のチェスト</h5>
                  <p>好きな弓を選択（どれでもOK）</p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-number">STEP 2</div>
                <div className="step-content">
                  <h5>道中のチェスト</h5>
                  <p><strong className="highlight">Pet Dragon</strong>を必ず選択</p>
                  <p className="small-text">
                    ※ドラゴンが出ない場合はリロール推奨
                  </p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-number">STEP 3</div>
                <div className="step-content">
                  <h5>ファイナルボスチェスト</h5>
                  <p><strong className="highlight">2x Pet Count</strong>を選択</p>
                  <p className="small-text">
                    ペット数が2倍になり、火力が大幅UP！
                  </p>
                </div>
              </div>
            </div>

            <h4 className="subsection-title">✅ メリット</h4>
            <ul className="list-retro">
              <li>操作が簡単（ドラゴンが自動で攻撃）</li>
              <li>安定してスコアを稼げる</li>
              <li>初心者でも5,000+スコア達成可能</li>
              <li>ビルド構築が分かりやすい</li>
            </ul>

            <h4 className="subsection-title">⚠️ デメリット / 注意点</h4>
            <ul className="list-retro">
              <li>ドラゴンの火球は当たり判定が不安定な場合がある</li>
              <li>射程はそこそこ</li>
              <li>スコア上限はソードビルドより低め</li>
            </ul>

            <div className="tips-highlight">
              <p className="blink">💡 初心者Tip: Pet Dogより射程が長いのでドラゴン推奨！</p>
            </div>
          </div>
        </div>

        {/* ソードビルド */}
        <div className="content-section build-section">
          <h3 className="section-title blink">⚔️ ソードビルド（上級者向け）</h3>
          
          <div className="build-box advanced">
            <div className="build-header">
              <span className="build-difficulty">難易度: ★★★★☆</span>
              <span className="build-score">目標スコア: 12,000+</span>
            </div>

            <h4 className="subsection-title">📋 ビルド概要</h4>
            <p>
              Blue Swordを大量に召喚して圧倒的な火力を叩き出す上級者向けビルド。
              最高スコアを狙うならこれ一択！
            </p>

            <h4 className="subsection-title">🎯 ビルド手順</h4>
            <div className="step-container">
              <div className="step-item">
                <div className="step-number">STEP 1</div>
                <div className="step-content">
                  <h5>Blue Bowを入手</h5>
                  <p><strong className="highlight">Blue Bow</strong>を最優先で入手</p>
                  <p className="small-text">
                    これがないとBlue Swordアップグレードが解放されない！
                  </p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-number">STEP 2</div>
                <div className="step-content">
                  <h5>Blue Sword収集</h5>
                  <p><strong className="highlight">Blue Sword</strong>アップグレードを選択</p>
                  <p className="small-text">
                    チェストをリロールしてでもソード数を増やそう
                  </p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-number">STEP 3</div>
                <div className="step-content">
                  <h5>ファイナルボスチェスト</h5>
                  <p>
                    <strong className="highlight">2x Sword Count</strong>
                    <br />
                    +
                    <br />
                    <strong className="highlight">2x Sword Damage</strong>
                  </p>
                  <p className="small-text">
                    この2つで火力が爆発的に増加！
                  </p>
                </div>
              </div>
            </div>

            <h4 className="subsection-title">✅ メリット</h4>
            <ul className="list-retro">
              <li>圧倒的な火力（12,000+スコア可能）</li>
              <li>大量の剣で画面を制圧</li>
              <li>ボスも瞬殺</li>
              <li>スコアランキング上位を狙える</li>
            </ul>

            <h4 className="subsection-title">⚠️ デメリット / 注意点</h4>
            <ul className="list-retro">
              <li className="warning-text">
                古いグラフィックカードだとFPS低下の可能性あり
              </li>
              <li>ビルド構築に運が絡む（Blue Bowが出ない場合も）</li>
              <li>リロール用のコインが必要</li>
              <li>初心者には難しい</li>
            </ul>

            <div className="tips-highlight">
              <p className="blink">⚡ 上級者Tip: リロールを惜しまず、理想のビルドを目指せ！</p>
            </div>
          </div>
        </div>

        {/* その他のビルド */}
        <div className="content-section">
          <h3 className="section-title">🎲 その他のビルドアイデア</h3>
          
          <div className="other-builds">
            <div className="mini-build">
              <h4>🐕 Pet Dog ビルド</h4>
              <p>序盤は強いが後半は射程不足。ドラゴンの方がおすすめ。</p>
            </div>

            <div className="mini-build">
              <h4>🏹 マルチアロー ビルド</h4>
              <p>複数の弓を集めて矢の数で勝負。バランス型。</p>
            </div>

            <div className="mini-build">
              <h4>🛡️ タンク ビルド</h4>
              <p>Impact Beltで防御重視。生存率は高いがスコアは伸びにくい。</p>
            </div>
          </div>
        </div>

        <div className="content-section center-text">
          <p className="rainbow-text blink">
            ★☆★ ビルドに必要なアイテムをチェック！ ★☆★
          </p>
          <a href="/items" className="retro-button big-button">
            🎁 アイテム一覧へGO！
          </a>
        </div>
      </div>
    </div>
  );
}

export default Builds;
