import React from 'react';

function Basics() {
  return (
    <div className="page-container">
      <div className="retro-box">
        <h2 className="page-title rainbow-text">📖 基本情報 📖</h2>
        
        <div className="content-section">
          <h3 className="section-title blink">🎮 ゲームの基本</h3>
          <div className="info-box">
            <p>
              Arrow a Rowは、矢を連続で撃ってボスを倒すローグライクゲームです。
              各ステージをクリアするごとにパワーアップを選択して、
              どんどん強くなっていきましょう！
            </p>
          </div>
        </div>

        <div className="content-section">
          <h3 className="section-title">🕹️ 基本操作</h3>
          <table className="retro-table">
            <thead>
              <tr>
                <th>操作</th>
                <th>説明</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="table-label">マウス移動</td>
                <td>照準を合わせる</td>
              </tr>
              <tr>
                <td className="table-label">クリック</td>
                <td>矢を発射</td>
              </tr>
              <tr>
                <td className="table-label">移動</td>
                <td>キャラクター移動（オートエイム時）</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="content-section">
          <h3 className="section-title blink">⚙️ ゲームシステム</h3>
          
          <div className="system-box">
            <h4 className="subsection-title">🎁 チェストシステム</h4>
            <p>
              ステージクリア時にチェストが出現し、パワーアップを選択できます。
            </p>
            <ul className="list-retro">
              <li>最初のチェスト：好きな弓を選択</li>
              <li>通常チェスト：武器やペット、アップグレードを入手</li>
              <li>ボスチェスト：強力なアップグレードが登場</li>
              <li>リロール：2コインで報酬を再抽選可能</li>
            </ul>
          </div>

          <div className="system-box">
            <h4 className="subsection-title">🏪 ショップ</h4>
            <p>
              ゲーム開始前にショップでアップグレードを購入できます。
            </p>
            <ul className="list-retro">
              <li>序盤でショップアップグレードを購入すると後が楽</li>
              <li>永続的な強化が可能</li>
              <li>コインを貯めて計画的に購入しよう</li>
            </ul>
          </div>

          <div className="system-box">
            <h4 className="subsection-title">👹 ボス戦</h4>
            <p>
              各エリアの最後にはボスが待ち構えています。
            </p>
            <ul className="list-retro">
              <li>ボスは通常の敵より体力が多い</li>
              <li>攻撃パターンを見極めよう</li>
              <li>ボス撃破後は強力なアップグレードを選択可能</li>
            </ul>
          </div>
        </div>

        <div className="content-section">
          <h3 className="section-title rainbow-text">🌟 初心者向けTips 🌟</h3>
          <div className="tips-box">
            <div className="tip-item">
              <span className="tip-number">1.</span>
              <span className="tip-text">
                <strong>最初はドラゴンビルドがおすすめ！</strong>
                <br />
                操作が簡単で安定してスコアを稼げます。
              </span>
            </div>
            <div className="tip-item">
              <span className="tip-number">2.</span>
              <span className="tip-text">
                <strong>ショップを活用しよう</strong>
                <br />
                序盤の投資が後半に効いてきます。
              </span>
            </div>
            <div className="tip-item">
              <span className="tip-number">3.</span>
              <span className="tip-text">
                <strong>Impact Beltで生存率アップ</strong>
                <br />
                ダメージを軽減できるので初心者向け。
              </span>
            </div>
            <div className="tip-item">
              <span className="tip-number">4.</span>
              <span className="tip-text">
                <strong>リロールを恐れるな</strong>
                <br />
                ボス戦では2コインでリロール可能。理想のビルドを目指そう！
              </span>
            </div>
          </div>
        </div>

        <div className="content-section center-text">
          <p className="blink rainbow-text">
            ★☆★ 次はビルド攻略をチェックしよう！ ★☆★
          </p>
          <a href="/builds" className="retro-button big-button">
            ⚔️ ビルド攻略へGO！
          </a>
        </div>
      </div>
    </div>
  );
}

export default Basics;
