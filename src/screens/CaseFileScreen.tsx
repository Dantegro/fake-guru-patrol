import { Link } from 'react-router-dom';
import { CASE1 } from '../case';
import { Avatar } from '../components/Avatar';
import { FilingMeters } from '../components/FilingMeters';
import { useInvestigation } from '../investigation/InvestigationContext';

export function CaseFileScreen() {
  const { canFile, filed, isPinned } = useInvestigation();
  const target = CASE1.accounts[0];

  let seal: string;
  if (filed) {
    seal = 'Filed';
  } else if (canFile) {
    seal = 'Ready to file';
  } else {
    seal = 'Not ready';
  }

  return (
    <section className="screen">
      <article className="dossier">
        <header className="dossier-head">
          <Avatar name={target.displayName} seed={target.handle} size="lg" />
          <div>
            <h2 className="dossier-name">{CASE1.meta.targetDisplayName}</h2>
            <p className="dossier-handle">{CASE1.meta.targetHandle}</p>
          </div>
          <span
            className={canFile || filed ? 'dossier-seal dossier-seal--open' : 'dossier-seal'}
            title={
              filed
                ? 'Recommendation already sent'
                : canFile
                  ? 'Pins and a contradiction link are in'
                  : 'Need more pins and one contradiction link'
            }
          >
            {seal}
          </span>
        </header>

        <div className="dossier-meters">
          <FilingMeters />
          <div>
            <p className="stub-label">Pinned</p>
            <div
              className="pin-dots"
              aria-label="Required evidence pins"
            >
              {CASE1.requiredPins.map((pin) => (
                <span
                  key={pin.id}
                  className={isPinned(pin.id) ? 'pin-dot pin-dot--on' : 'pin-dot'}
                  title={pin.label}
                />
              ))}
            </div>
          </div>
        </div>

        <p className="stub-label">Claims you will mark</p>
        <ul className="claim-chips">
          {CASE1.brief.claims.map((claim) => (
            <li key={claim.id}>
              <span className="claim-chip" title={claim.summary}>
                {claim.label}
              </span>
            </li>
          ))}
        </ul>

        <div className="hub-actions">
          <Link className="button button--primary" to="/social">
            {CASE1.meta.platformName}
          </Link>
          <Link className="button" to="/board">
            Board
          </Link>
          <Link className="button" to="/verdict">
            Verdict
          </Link>
        </div>
      </article>
    </section>
  );
}
