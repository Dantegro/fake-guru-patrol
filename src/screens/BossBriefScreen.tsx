import { PlaceholderPanel } from '../components/PlaceholderPanel';

export function BossBriefScreen() {
  return (
    <PlaceholderPanel
      title="Boss brief"
      subtitle="Mission framing, named guru, headline claims, and what enforcement would mean."
    >
      <div className="stub-panel">
        <p className="stub-label">Stub copy</p>
        <blockquote className="brief-quote">
          Contractor — we have complaints about a trader calling himself Atlas Pips. He
          pitches a paid signals group, posts P&amp;L screenshots, and claims consistent
          wins. Review his public footprint and recommend whether we pursue enforcement.
        </blockquote>
        <ul className="stub-list">
          <li>Named boss voice and case stakes</li>
          <li>Listed public claims to verify</li>
          <li>What “enforcement” means in-fiction</li>
        </ul>
      </div>
    </PlaceholderPanel>
  );
}
