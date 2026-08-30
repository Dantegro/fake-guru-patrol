import { PlaceholderPanel } from '../components/PlaceholderPanel';

export function VerdictScreen() {
  return (
    <PlaceholderPanel
      title="Verdict"
      subtitle="Binary call plus charge sheet: mark each brief claim true, false, or skip."
    >
      <div className="stub-panel">
        <fieldset className="verdict-fieldset" disabled>
          <legend>Binary verdict</legend>
          <label className="radio-row">
            <input type="radio" name="verdict" value="fake" />
            Fake guru
          </label>
          <label className="radio-row">
            <input type="radio" name="verdict" value="not-fake" />
            Not a fake guru
          </label>
        </fieldset>
        <p className="muted">
          Charge sheet rows and filing gate hook up once case 1 data exists.
        </p>
      </div>
    </PlaceholderPanel>
  );
}
