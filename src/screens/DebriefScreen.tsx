import { Link } from 'react-router-dom';
import { CASE1 } from '../case';
import { useInvestigation } from '../investigation/InvestigationContext';
import { signedNumber } from '../investigation/score';

function claimMarkLabel(mark: 'true' | 'false' | 'skip'): string {
  switch (mark) {
    case 'true':
      return 'True';
    case 'false':
      return 'False';
    case 'skip':
      return 'Skip';
    default: {
      const _exhaustive: never = mark;
      return _exhaustive;
    }
  }
}

export function DebriefScreen() {
  const { filed, lastScore, money, trust, binaryVerdict, claimMarks } =
    useInvestigation();

  if (!filed || !lastScore || binaryVerdict === null) {
    return (
      <section className="screen">
        <p className="empty-hint">
          <Link className="text-button" to="/verdict">
            File a verdict first
          </Link>
          <span className="muted"> — score lands here after you file.</span>
        </p>
      </section>
    );
  }

  const { groundTruth } = CASE1;
  let bossLine: string;
  if (lastScore.letScammerWalk) {
    bossLine = 'You called him clean. He is not. I am in the doorway.';
  } else if (lastScore.falseEnforcement) {
    bossLine = 'You moved on a clean target. That is the expensive one.';
  } else if (lastScore.wrongClaims > 0) {
    bossLine = `Fake is right. Charge sheet still has ${lastScore.wrongClaims} wrong.`;
  } else if (lastScore.thinBoard) {
    bossLine = 'Right call. Board was thin. No full bonus.';
  } else if (lastScore.skippedClaims > 0) {
    bossLine = `Right call. ${lastScore.skippedClaims} left blank.`;
  } else {
    bossLine = 'Right call. Clean sheet. Coffee.';
  }

  return (
    <section className="screen debrief">
      <blockquote className="boss-bubble">
        <p>{bossLine}</p>
        <footer>{CASE1.brief.bossName}</footer>
      </blockquote>

      <div className="stat-tiles">
        <div className="stat-tile">
          <p className="stat-tile-k">Win rate</p>
          <p className="stat-tile-v">{groundTruth.stats.actualWinRatePercent}%</p>
        </div>
        <div className="stat-tile">
          <p className="stat-tile-k">Reused shots</p>
          <p className="stat-tile-v">{groundTruth.stats.recycledAssetCount}</p>
        </div>
        <div className="stat-tile">
          <p className="stat-tile-k">Alt account</p>
          <p className="stat-tile-v">{groundTruth.stats.altAccountHandle}</p>
        </div>
        <div className="stat-tile">
          <p className="stat-tile-k">Truth</p>
          <p className="stat-tile-v">
            {groundTruth.verdict === 'fake' ? 'Fake' : 'Not fake'}
          </p>
        </div>
      </div>

      <table className="score-table">
        <thead>
          <tr>
            <th>Line</th>
            <th>Pay</th>
            <th>Trust</th>
          </tr>
        </thead>
        <tbody>
          {lastScore.lines.map((line) => (
            <tr key={line.id}>
              <td>{line.label}</td>
              <td>{signedNumber(line.money)}</td>
              <td>{line.trust === 0 ? '0' : signedNumber(line.trust)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td>
              ${money} · trust {trust}
            </td>
            <td>{signedNumber(lastScore.moneyDelta)}</td>
            <td>{signedNumber(lastScore.trustDelta)}</td>
          </tr>
        </tfoot>
      </table>

      <ul className="charge-results">
        {CASE1.brief.claims.map((claim) => {
          const mark = claimMarks[claim.id] ?? 'skip';
          const truth = groundTruth.claims[claim.id];
          let state: 'skip' | 'ok' | 'bad' = 'skip';
          if (mark !== 'skip' && truth) {
            state = mark === truth ? 'ok' : 'bad';
          }
          return (
            <li key={claim.id} className={`charge-result charge-result--${state}`}>
              <span>{claim.label}</span>
              <span>
                You {claimMarkLabel(mark)}
                {truth ? ` · actual ${truth === 'true' ? 'True' : 'False'}` : ''}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
