import { Link } from 'react-router-dom';
import { CASE1 } from '../case';
import { PlaceholderPanel } from '../components/PlaceholderPanel';
import { PinTarget } from '../components/PinTarget';
import { useInvestigation } from '../investigation/InvestigationContext';

const BRIEF_WIN_RATE_PIN = 'pin-brief-win-rate';

export function BossBriefScreen() {
  const { brief, meta } = CASE1;
  const { isPinned, togglePin, filed } = useInvestigation();

  return (
    <PlaceholderPanel
      title="Boss brief"
      subtitle={`${brief.firmName} — ${meta.targetHandle} (${meta.targetDisplayName})`}
    >
      <div className="stub-panel">
        <p className="stub-label">From {brief.bossName}</p>
        <p className="brief-subject">
          <strong>Subject:</strong> {brief.subject}
        </p>
        <blockquote className="brief-quote">{brief.body}</blockquote>

        <p className="stub-label">Enforcement meaning</p>
        <p className="muted">{brief.enforcementMeaning}</p>

        <p className="stub-label">Headline claims</p>
        <ul className="claim-pin-list">
          {brief.claims.map((claim) => {
            const isWinRate = claim.id === 'claim-94-win-rate';
            const row = (
              <>
                <strong>{claim.label}</strong> — {claim.summary}
              </>
            );
            return (
              <li key={claim.id}>
                {isWinRate ? (
                  <PinTarget
                    pinId={BRIEF_WIN_RATE_PIN}
                    surface="brief"
                    pinned={isPinned(BRIEF_WIN_RATE_PIN)}
                    disabled={filed}
                    onPin={togglePin}
                  >
                    <span>{row}</span>
                  </PinTarget>
                ) : (
                  row
                )}
              </li>
            );
          })}
        </ul>

        <div className="hub-actions">
          <Link className="button button--primary" to="/social">
            Open {CASE1.meta.platformName}
          </Link>
          <Link className="button" to="/case-file">
            Case file
          </Link>
        </div>
      </div>
    </PlaceholderPanel>
  );
}
