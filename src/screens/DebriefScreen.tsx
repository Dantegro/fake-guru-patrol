import { PlaceholderPanel } from '../components/PlaceholderPanel';

export function DebriefScreen() {
  return (
    <PlaceholderPanel
      title="Debrief"
      subtitle="Boss reaction, pay/trust delta, and hidden case stats vs your charge sheet."
    >
      <div className="stub-panel">
        <ul className="stub-list">
          <li>Compare player marks to ground truth</li>
          <li>Show “real” stats (win-rate theater, recycled assets, alt map)</li>
          <li>Boss enters the office on a bad call (let scammer walk / false enforcement)</li>
        </ul>
      </div>
    </PlaceholderPanel>
  );
}
