import { Link } from 'react-router-dom';
import { CASE1, countUnfilledPosts } from '../case';
import { PlaceholderPanel } from '../components/PlaceholderPanel';

export function OfficeHubScreen() {
  const unfilledPosts = countUnfilledPosts(CASE1);

  return (
    <PlaceholderPanel
      title="Office hub"
      subtitle="Start a case, move between investigation surfaces, and file when the board is ready."
    >
      <div className="hub-grid">
        <section className="hub-card">
          <h2>{CASE1.meta.title}</h2>
          <p>
            Target: <strong>{CASE1.meta.targetHandle}</strong> ({CASE1.meta.targetDisplayName}
            ). Platform: {CASE1.meta.platformName}. Ground truth: fake guru.
          </p>
          <p className="muted">
            {unfilledPosts > 0
              ? `${unfilledPosts} post slots awaiting your copy in src/case/case1/posts.ts.`
              : 'All post slots have copy — ready for feed UI.'}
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
          <p className="muted">
            Burner alt <strong>@GulfstreamRoutine</strong> is not in the brief — find it in the
            feed.
          </p>
        </section>
      </div>
    </PlaceholderPanel>
  );
}
