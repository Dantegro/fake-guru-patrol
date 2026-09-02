import { Link } from 'react-router-dom';
import { CASE1 } from '../case';
import { PlaceholderPanel } from '../components/PlaceholderPanel';

export function OfficeHubScreen() {
  return (
    <PlaceholderPanel
      title="Office hub"
      subtitle="Keystone Integrity Group · junior contractor desk"
    >
      <div className="hub-grid">
        <section className="hub-card">
          <h2>{CASE1.meta.title}</h2>
          <p>
            Target: {CASE1.meta.targetHandle} ({CASE1.meta.targetDisplayName}) on{' '}
            {CASE1.meta.platformName}.
          </p>
          <p className="muted">
            Read Cole’s brief, then work the public footprint. File when the board meets the
            gate.
          </p>
          <div className="hub-actions">
            <Link className="button button--primary" to="/brief">
              Read boss brief
            </Link>
            <Link className="button" to="/case-file">
              Open case file
            </Link>
          </div>
        </section>

        <section className="hub-card">
          <h2>This case</h2>
          <ol className="hub-steps">
            <li>Brief → Chirp → pin what you can use</li>
            <li>Link contradictions on the board</li>
            <li>File Fake / Not fake + charge sheet</li>
          </ol>
        </section>
      </div>
    </PlaceholderPanel>
  );
}
