import { PlaceholderPanel } from '../components/PlaceholderPanel';

export function CaseFileScreen() {
  return (
    <PlaceholderPanel
      title="Case file"
      subtitle="Empty evidence board entry point and the brief’s listed claims."
    >
      <div className="stub-panel">
        <p className="stub-label">Planned contents</p>
        <ul className="stub-list">
          <li>Case metadata (handle, platform, status)</li>
          <li>Claims pulled from the boss brief</li>
          <li>Board completion gate (60% required pins + 1 link)</li>
          <li>Shortcuts to social feed and evidence board</li>
        </ul>
      </div>
    </PlaceholderPanel>
  );
}
