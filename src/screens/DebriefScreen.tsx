import { Link } from 'react-router-dom';
import { CASE1 } from '../case';
import { PlaceholderPanel } from '../components/PlaceholderPanel';
import { useInvestigation } from '../investigation/InvestigationContext';
import { signedNumber } from '../investigation/score';

function claimMarkLabel(mark: 'true' | 'false' | 'skip'): string {
  switch (mark) {
    case 'true':
      return 'true';
    case 'false':
      return 'false';
    case 'skip':
      return 'skipped';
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
      <PlaceholderPanel
        title="Debrief"
        subtitle="Cole scores the report after you file."
      >
        <p className="muted">
          Nothing filed.{' '}
          <Link className="text-button" to="/verdict">
            Verdict
          </Link>
        </p>
      </PlaceholderPanel>
    );
  }

  const { groundTruth } = CASE1;
  let bossLine: string;
  if (lastScore.letScammerWalk) {
    bossLine =
      'I am in the doorway. You called him clean. He is not. Trust takes the hit. Pay less than if you had gone after an innocent.';
  } else if (lastScore.falseEnforcement) {
    bossLine =
      'You recommended action on a clean target. That is the expensive one. Pay and trust both drop.';
  } else if (lastScore.wrongClaims > 0) {
    bossLine = `Fake is the right call. Charge sheet still has ${lastScore.wrongClaims} wrong mark${lastScore.wrongClaims === 1 ? '' : 's'}. I read those.`;
  } else if (lastScore.thinBoard) {
    bossLine =
      'Right call. Board was thin. You get paid. You do not get the full bonus.';
  } else if (lastScore.skippedClaims > 0) {
    bossLine = `Right call. ${lastScore.skippedClaims} claim${lastScore.skippedClaims === 1 ? '' : 's'} skipped. Incomplete, not wrong.`;
  } else {
    bossLine = 'Right call. Charge sheet is clean. Go get coffee.';
  }

  return (
    <PlaceholderPanel title="Debrief" subtitle={CASE1.brief.bossName}>
      <div className="stub-panel">
        <p>{bossLine}</p>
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
              <td>Total</td>
              <td>{signedNumber(lastScore.moneyDelta)}</td>
              <td>{signedNumber(lastScore.trustDelta)}</td>
            </tr>
          </tfoot>
        </table>
        <p className="muted">
          On the books: ${money} · trust {trust}
          {trust === 0 ? ' · 0 trust is a wipe. Not wired this case.' : ''}
        </p>
      </div>

      <div className="stub-panel">
        <p className="stub-label">What we actually have</p>
        <ul className="stub-list">
          <li>Win rate on the book: {groundTruth.stats.actualWinRatePercent}%</li>
          <li>Recycled assets: {groundTruth.stats.recycledAssetCount}</li>
          <li>Alt: {groundTruth.stats.altAccountHandle}</li>
          <li>
            Truth: {groundTruth.verdict === 'fake' ? 'Fake guru' : 'Not a fake guru'}
          </li>
        </ul>
      </div>

      <div className="stub-panel">
        <p className="stub-label">Charge sheet</p>
        <ul className="stub-list">
          {CASE1.brief.claims.map((claim) => {
            const mark = claimMarks[claim.id] ?? 'skip';
            const truth = groundTruth.claims[claim.id];
            return (
              <li key={claim.id}>
                {claim.label}: you {claimMarkLabel(mark)}
                {truth ? ` · ${truth}` : ''}
              </li>
            );
          })}
        </ul>
      </div>
    </PlaceholderPanel>
  );
}
