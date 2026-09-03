import { Link } from 'react-router-dom';
import { CASE1 } from '../case';
import { useInvestigation } from '../investigation/InvestigationContext';

export function OfficeHubScreen() {
  const { requiredPinnedCount, pinThreshold, validLinkCount, canFile, filed } =
    useInvestigation();
  const linkNeed = CASE1.meta.filingGate.minimumContradictionLinks;

  return (
    <section className="office-scene" aria-label="Office">
      <div className="office-wall">
        <div className="office-window" aria-hidden="true" />
        <Link to="/board" className="office-prop office-cork">
          <span className="office-prop-label">Board</span>
          <span className="office-cork-pins" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <i
                key={i}
                className={i < requiredPinnedCount ? 'cork-dot cork-dot--on' : 'cork-dot'}
              />
            ))}
          </span>
          <span className="office-prop-meta">
            {requiredPinnedCount}/{pinThreshold} pins to file · {validLinkCount}/
            {linkNeed} contradiction
          </span>
        </Link>
      </div>

      <div className="office-desk">
        <Link to="/social" className="office-prop office-monitor">
          <span className="office-monitor-bezel">
            <span className="office-monitor-screen">
              <span className="office-monitor-handle">{CASE1.meta.targetHandle}</span>
              <span className="office-monitor-feed" aria-hidden="true" />
            </span>
          </span>
          <span className="office-prop-label">{CASE1.meta.platformName}</span>
        </Link>

        <Link to="/brief" className="office-prop office-memo">
          <span className="office-memo-from">Cole</span>
          <span className="office-memo-subject">{CASE1.meta.targetHandle}</span>
          <span className="office-prop-label">Brief</span>
        </Link>

        <Link to="/case-file" className="office-prop office-folder">
          <span className="office-folder-tab">KIG</span>
          <span className="office-prop-label">Case</span>
        </Link>

        <Link
          to="/verdict"
          className={
            canFile || filed
              ? 'office-prop office-stamp-wrap office-stamp-wrap--ready'
              : 'office-prop office-stamp-wrap'
          }
        >
          <span className="office-stamp">
            <span className="office-stamp-face">{filed ? 'FILED' : 'FILE'}</span>
          </span>
          <span className="office-prop-label">Verdict</span>
        </Link>

        <div className="office-mug" aria-hidden="true" />
      </div>
    </section>
  );
}
