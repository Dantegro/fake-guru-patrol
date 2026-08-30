import { PlaceholderPanel } from '../components/PlaceholderPanel';

export function SocialFeedScreen() {
  return (
    <PlaceholderPanel
      title="Social feed"
      subtitle="One fake social app: main profile (~20 posts) and a burner alt on the same platform."
    >
      <div className="stub-panel">
        <p className="stub-label">Accounts</p>
        <div className="account-tabs">
          <span className="account-tab account-tab--active">@AtlasPips — main</span>
          <span className="account-tab">Burner alt — TBD</span>
        </div>
        <ul className="stub-list">
          <li>Scrollable post feed with hover-to-pin affordance</li>
          <li>Timed new posts on the game-day clock</li>
          <li>No pre-highlighted “clue” markers</li>
        </ul>
      </div>
    </PlaceholderPanel>
  );
}
