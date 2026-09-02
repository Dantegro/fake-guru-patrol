import { Link } from 'react-router-dom';
import { CASE1 } from '../case';
import { PlaceholderPanel } from '../components/PlaceholderPanel';
import { useInvestigation } from '../investigation/InvestigationContext';

export function CaseFileScreen() {
  const { requiredPinnedCount, pinThreshold, validLinkCount, canFile, filed } =
    useInvestigation();

  return (
    <PlaceholderPanel
      title="Case file"
      subtitle={`${CASE1.meta.targetHandle} on ${CASE1.meta.platformName}`}
    >
      <div className="stub-panel">
        <p>
          {CASE1.meta.targetDisplayName} · {CASE1.meta.estimatedMinutes} min desk estimate
        </p>
        <p className="muted">
          Board {requiredPinnedCount}/{pinThreshold} required pins · {validLinkCount}/
          {CASE1.meta.filingGate.minimumContradictionLinks} contradiction link
          {canFile ? ' · filing unlocked' : ''}
          {filed ? ' · filed' : ''}
        </p>

        <p className="stub-label">Claims from the brief</p>
        <ul className="stub-list">
          {CASE1.brief.claims.map((claim) => (
            <li key={claim.id}>
              <strong>{claim.label}</strong> — {claim.summary}
            </li>
          ))}
        </ul>

        <div className="hub-actions">
          <Link className="button button--primary" to="/social">
            Browse {CASE1.meta.platformName}
          </Link>
          <Link className="button" to="/board">
            Evidence board
          </Link>
          <Link className="button" to="/verdict">
            Verdict
          </Link>
        </div>
      </div>
    </PlaceholderPanel>
  );
}
