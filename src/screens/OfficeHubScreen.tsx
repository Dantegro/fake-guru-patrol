import { Link } from 'react-router-dom';
import { PlaceholderPanel } from '../components/PlaceholderPanel';

export function OfficeHubScreen() {
  return (
    <PlaceholderPanel
      title="Office hub"
      subtitle="Start a case, move between investigation surfaces, and file when the board is ready."
    >
      <div className="hub-grid">
        <section className="hub-card">
          <h2>Case 1 — placeholder</h2>
          <p>
            Target: <strong>@AtlasPips</strong> (working handle). US-coded crypto/forex
            signal seller. Ground truth: fake guru.
          </p>
          <p className="muted">
            Content and scoring data come next. This screen is the navigation spine.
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
          <h2>Investigation loop</h2>
          <ol className="hub-steps">
            <li>Brief → browse fake social → pin evidence</li>
            <li>Link contradictions on the board</li>
            <li>File verdict + charge sheet → debrief</li>
          </ol>
        </section>
      </div>
    </PlaceholderPanel>
  );
}
