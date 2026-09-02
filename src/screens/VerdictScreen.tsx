import { useNavigate } from 'react-router-dom';
import { CASE1 } from '../case';
import { PlaceholderPanel } from '../components/PlaceholderPanel';
import { useInvestigation } from '../investigation/InvestigationContext';
import type { ClaimMark } from '../investigation/score';

export function VerdictScreen() {
  const navigate = useNavigate();
  const {
    binaryVerdict,
    setBinaryVerdict,
    claimMarks,
    setClaimMark,
    canFile,
    filed,
    fileCase,
    requiredPinnedCount,
    pinThreshold,
    validLinkCount,
  } = useInvestigation();

  const missing: string[] = [];
  if (requiredPinnedCount < pinThreshold) {
    missing.push(
      `${requiredPinnedCount} / ${pinThreshold} required pins`,
    );
  }
  if (validLinkCount < CASE1.meta.filingGate.minimumContradictionLinks) {
    missing.push(
      `${validLinkCount} / ${CASE1.meta.filingGate.minimumContradictionLinks} contradiction link`,
    );
  }

  return (
    <PlaceholderPanel
      title="Verdict"
      subtitle="Call it. Then mark the brief claims. Skip is incomplete, not wrong."
    >
      <fieldset className="verdict-fieldset" disabled={filed}>
        <legend>Binary verdict</legend>
        <label className="radio-row">
          <input
            type="radio"
            name="verdict"
            value="fake"
            checked={binaryVerdict === 'fake'}
            onChange={() => setBinaryVerdict('fake')}
          />
          Fake guru
        </label>
        <label className="radio-row">
          <input
            type="radio"
            name="verdict"
            value="not-fake"
            checked={binaryVerdict === 'not-fake'}
            onChange={() => setBinaryVerdict('not-fake')}
          />
          Not a fake guru
        </label>
      </fieldset>

      <div className="charge-sheet">
        <p className="stub-label">Charge sheet</p>
        {CASE1.brief.claims.map((claim) => {
          const mark = claimMarks[claim.id] ?? 'skip';
          return (
            <fieldset key={claim.id} className="verdict-fieldset" disabled={filed}>
              <legend>{claim.label}</legend>
              <p className="muted">{claim.summary}</p>
              <div className="claim-marks">
                {(['true', 'false', 'skip'] as const).map((option: ClaimMark) => (
                  <label key={option} className="radio-row">
                    <input
                      type="radio"
                      name={`claim-${claim.id}`}
                      value={option}
                      checked={mark === option}
                      onChange={() => setClaimMark(claim.id, option)}
                    />
                    {option === 'true' ? 'True' : option === 'false' ? 'False' : 'Skip'}
                  </label>
                ))}
              </div>
            </fieldset>
          );
        })}
      </div>

      {!canFile && !filed ? (
        <p className="muted">Need {missing.join(' and ')} before you can file.</p>
      ) : null}

      {canFile && binaryVerdict === null && !filed ? (
        <p className="muted">Pick Fake or Not fake.</p>
      ) : null}

      <div className="hub-actions">
        <button
          type="button"
          className="button button--primary"
          disabled={!canFile || binaryVerdict === null || filed}
          onClick={() => {
            if (fileCase()) {
              navigate('/debrief');
            }
          }}
        >
          File recommendation
        </button>
      </div>
    </PlaceholderPanel>
  );
}
