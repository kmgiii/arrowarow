import React from 'react';

function Tips() {
  return (
    <div className="page-container">
      <div className="retro-box">
        <h2 className="page-title rainbow-text">💡 Tips集 💡</h2>
        
        <div className="content-section">
          <p className="intro-text center-text blink">
            高スコアを狙うための裏技・テクニック大公開！
          </p>
        </div>

        {/* スコア稼ぎのコツ */}
        <div className="content-section">
          <h3 className="section-title blink">🏆 スコア稼ぎのコツ</h3>
          
          <div className="tips-container">
            <div className="tip-card">
              <div className="tip-header">
                <span className="tip-icon">📊</span>
                <h4>スコアの仕組みを理解しよう</h4>
              </div>
              <p>
                スコアは以下の要素で決まります：
              </p>
              <ul className="list-retro">
                <li>倒した敵の数</li>
                <li>クリアしたステージ数</li>
                <li>残りHP</li>
                <li>使用した時間（短いほど高スコア）</li>
              </ul>
              <div className="tip-highlight">
                <strong>結論：</strong>早く多くの敵を倒せば高スコア！
              </div>
            </div>

            <div className="tip-card">
              <div className="tip-header">
                <span className="tip-icon">🎯</span>
                <h4>5,000点を目指す（初心者）</h4>
              </div>
              <p>
                <strong className="highlight">ドラゴンビルド</strong>を使えば確実！
              </p>
              <ol className="list-retro">
                <li>Pet Dragonを入手</li>
                <li>ファイナルボスで2x Pet Count</li>
                <li>Impact Beltで生存率UP</li>
                <li>焦らず確実に敵を倒す</li>
              </ol>
            </div>

            <div className="tip-card">
              <div className="tip-header">
                <span className="tip-icon">⚡</span>
                <h4>10,000点超えを目指す（中級者）</h4>
              </div>
              <p>
                <strong className="highlight">ソードビルド</strong>にチャレンジ！
              </p>
              <ol className="list-retro">
                <li>Blue Bowを最優先で入手</li>
                <li>Blue Swordを複数集める</li>
                <li>ボスで2x Sword Count & Damage</li>
                <li>リロールを惜しまない</li>
              </ol>
            </div>

            <div className="tip-card">
              <div className="tip-header">
                <span className="tip-icon">🔥</span>
                <h4>12,000点超えを目指す（上級者）</h4>
              </div>
              <p>
                ソードビルドを完璧に構築！
              </p>
              <ul className="list-retro">
                <li>ショップでStarting Damage+を購入済み</li>
                <li>Luckを上げてBlue Bow確率UP</li>
                <li>道中でソードを最大まで集める</li>
                <li>ボスはリロールしてでも理想の2つを取る</li>
                <li>Pierce（貫通）も取れるとベスト</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ショップ活用法 */}
        <div className="content-section">
          <h3 className="section-title blink">🏪 ショップ活用法</h3>
          
          <div className="shop-guide">
            <div className="guide-box">
              <h4 className="subsection-title">💰 おすすめ購入順</h4>
              <div className="purchase-order">
                <div className="purchase-item">
                  <span className="order-number">1位</span>
                  <div className="purchase-details">
                    <strong>Starting Damage +</strong>
                    <p>序盤から火力が上がり、全体的に楽になる</p>
                  </div>
                </div>
                <div className="purchase-item">
                  <span className="order-number">2位</span>
                  <div className="purchase-details">
                    <strong>Starting Gold +</strong>
                    <p>リロールの余裕ができて理想のビルドを作りやすい</p>
                  </div>
                </div>
                <div className="purchase-item">
                  <span className="order-number">3位</span>
                  <div className="purchase-details">
                    <strong>Luck Boost</strong>
                    <p>レアアイテムが出やすくなり、ビルドが安定</p>
                  </div>
                </div>
                <div className="purchase-item">
                  <span className="order-number">4位</span>
                  <div className="purchase-details">
                    <strong>Starting HP +</strong>
                    <p>初心者は先に買ってもOK</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="guide-box">
              <h4 className="subsection-title">📈 投資の考え方</h4>
              <p>
                ショップアップグレードは<strong className="highlight">永続的</strong>なので、
                序盤での投資が後々大きな効果を生みます。
              </p>
              <ul className="list-retro">
                <li>最初は低スコアでもコインを貯めよう</li>
                <li>アップグレード購入後は一気にスコアが伸びる</li>
                <li>全部買う必要はない（優先度高いものだけでOK）</li>
              </ul>
            </div>
          </div>
        </div>

        {/* リロール戦略 */}
        <div className="content-section">
          <h3 className="section-title blink">🎲 ボスでのリロール戦略</h3>
          
          <div className="reroll-guide">
            <div className="info-box">
              <p className="center-text">
                ボスチェストは<strong className="highlight">2コインでリロール可能</strong>！
                <br />
                理想のアップグレードが出るまで粘るのもアリ！
              </p>
            </div>

            <h4 className="subsection-title">🎯 リロールすべき状況</h4>
            <div className="reroll-situations">
              <div className="situation-card yes">
                <h5>✅ リロール推奨</h5>
                <ul className="list-retro">
                  <li>ドラゴンビルドで2x Pet Countが出ない</li>
                  <li>ソードビルドで2x Sword系が出ない</li>
                  <li>3つとも微妙なアップグレード</li>
                  <li>コインに余裕がある（5枚以上）</li>
                </ul>
              </div>

              <div className="situation-card no">
                <h5>❌ リロール非推奨</h5>
                <ul className="list-retro">
                  <li>欲しいアップグレードが既に出ている</li>
                  <li>コインが2枚以下（次のリロールができない）</li>
                  <li>そこそこ良いアップグレードが揃っている</li>
                  <li>序盤のボス（まだビルド固まってない）</li>
                </ul>
              </div>
            </div>

            <div className="tips-highlight">
              <p className="blink">
                💡 ファイナルボスでは特にリロールを惜しむな！
              </p>
            </div>
          </div>
        </div>

        {/* 実践テクニック */}
        <div className="content-section">
          <h3 className="section-title blink">🎮 実践テクニック</h3>
          
          <div className="technique-grid">
            <div className="technique-card">
              <h4>🎯 エイムのコツ</h4>
              <ul className="list-retro">
                <li>敵の移動先を予測して撃つ</li>
                <li>集団には中央を狙う</li>
                <li>ボスは弱点（頭）を狙う</li>
              </ul>
            </div>

            <div className="technique-card">
              <h4>🏃 立ち回りのコツ</h4>
              <ul className="list-retro">
                <li>敵に囲まれないよう移動</li>
                <li>画面端は避ける</li>
                <li>回復アイテムは温存</li>
              </ul>
            </div>

            <div className="technique-card">
              <h4>⏱️ タイムアタック</h4>
              <ul className="list-retro">
                <li>雑魚敵は素早く処理</li>
                <li>コイン回収は後回し</li>
                <li>ボスは火力で押し切る</li>
              </ul>
            </div>

            <div className="technique-card">
              <h4>🛡️ 生存重視</h4>
              <ul className="list-retro">
                <li>Impact Belt最優先</li>
                <li>HP+を積極的に取る</li>
                <li>無理な突撃は避ける</li>
              </ul>
            </div>
          </div>
        </div>

        {/* よくある失敗 */}
        <div className="content-section">
          <h3 className="section-title blink">⚠️ よくある失敗と対策</h3>
          
          <div className="mistakes-container">
            <div className="mistake-item">
              <div className="mistake-header">
                <span className="mistake-icon">❌</span>
                <h4>失敗1: ビルドがバラバラ</h4>
              </div>
              <p className="problem">
                いろんなアップグレードを取りすぎて中途半端に...
              </p>
              <p className="solution">
                <strong>対策：</strong>最初から「ドラゴン」か「ソード」か決めて、
                それに特化したアップグレードだけを取る！
              </p>
            </div>

            <div className="mistake-item">
              <div className="mistake-header">
                <span className="mistake-icon">❌</span>
                <h4>失敗2: リロールをケチる</h4>
              </div>
              <p className="problem">
                コインを使いたくなくて微妙なアップグレードを選択...
              </p>
              <p className="solution">
                <strong>対策：</strong>特にボス戦では理想のアップグレードが出るまで
                リロールを惜しまない！2コインの投資で結果が大きく変わる！
              </p>
            </div>

            <div className="mistake-item">
              <div className="mistake-header">
                <span className="mistake-icon">❌</span>
                <h4>失敗3: ショップを無視</h4>
              </div>
              <p className="problem">
                ショップでアップグレードを買わずにプレイ...
              </p>
              <p className="solution">
                <strong>対策：</strong>最初は低スコアでもコインを貯めて、
                Starting Damage+とStarting Gold+を購入！その後は一気にスコアが伸びる！
              </p>
            </div>

            <div className="mistake-item">
              <div className="mistake-header">
                <span className="mistake-icon">❌</span>
                <h4>失敗4: Pet Dogに固執</h4>
              </div>
              <p className="problem">
                Pet Dogを使い続けて後半で火力不足...
              </p>
              <p className="solution">
                <strong>対策：</strong>Pet Dogは序盤だけ。
                後半は射程が長いPet Dragonの方が圧倒的に強い！
              </p>
            </div>
          </div>
        </div>

        {/* 最後のメッセージ */}
        <div className="content-section">
          <div className="final-message">
            <h3 className="rainbow-text blink center-text">
              ★☆★ 祝・全ページ制覇！ ★☆★
            </h3>
            <p className="center-text">
              これであなたもArrow a Rowマスター！
              <br />
              高スコアを目指してLet's Play！🏹
            </p>
            <div className="button-grid">
              <a href="/" className="retro-button">
                🏠 トップに戻る
              </a>
              <a href="/builds" className="retro-button">
                ⚔️ ビルドを見直す
              </a>
              <a href="/items" className="retro-button">
                🎁 アイテムを確認
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tips;
