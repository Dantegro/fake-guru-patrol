import { Link } from 'react-router-dom';
import { CASE1 } from '../case';
import { PinTarget } from '../components/PinTarget';
import { useInvestigation } from '../investigation/InvestigationContext';

const BRIEF_WIN_RATE_PIN = 'pin-brief-win-rate';

export function BossBriefScreen() {
  const { brief, meta } = CASE1;
  const { isPinned, togglePin, filed } = useInvestigation();

  return (
    <section className="screen">
      <div className="memo-sheet">
        <header className="memo-head">
          <p className="memo-firm">{brief.firmName}</p>
          <p className="memo-from">{brief.bossName}</p>
        </header>
        <p className="memo-subject">{brief.subject}</p>
        <p className="memo-body">{brief.body}</p>
        <p className="memo-stamp" title={brief.enforcementMeaning}>
          Recommend only
        </p>
        <p className="memo-stamp-note">{brief.enforcementMeaning}</p>

        <div className="claim-mark-head">
          <p className="stub-label">Claims you will mark</p>
          <PinTarget
            pinId={BRIEF_WIN_RATE_PIN}
            surface="brief"
            pinned={isPinned(BRIEF_WIN_RATE_PIN)}
            disabled={filed}
            onPin={togglePin}
          />
        </div>
        <ul className="claim-chips">
          {brief.claims.map((claim) => (
            <li key={claim.id}>
              <span className="claim-chip" title={claim.summary}>
                {claim.label}
              </span>
            </li>
          ))}
        </ul>

        <div className="hub-actions">
          <Link className="button button--primary" to="/social">
            {meta.platformName}
          </Link>
          <Link className="button" to="/case-file">
            Case
          </Link>
        </div>
      </div>
    </section>
  );
}
