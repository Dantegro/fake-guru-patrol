import { PlaceholderPanel } from '../components/PlaceholderPanel';

export function EvidenceBoardScreen() {
  return (
    <PlaceholderPanel
      title="Evidence board"
      subtitle="Pin quotes, screenshots, and timestamps; draw links between contradicting pins."
    >
      <div className="stub-panel board-stub">
        <div className="board-canvas" aria-label="Evidence board canvas (stub)">
          <p>Board canvas — pins and contradiction links will render here.</p>
        </div>
        <ul className="stub-list">
          <li>Pin from social feed or case file</li>
          <li>Draw at least one valid contradiction link to unlock filing</li>
          <li>60% of required pins unlocks the verdict screen</li>
        </ul>
      </div>
    </PlaceholderPanel>
  );
}
