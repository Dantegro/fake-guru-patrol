import { useNavigate } from 'react-router-dom';
import { CASE1 } from '../case';
import { FilingMeters } from '../components/FilingMeters';
import { useInvestigation } from '../investigation/InvestigationContext';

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
  } = useInvestigation();

  return (
    <section className="screen">
      <p className="stub-label">Your call</p>
      <div className="verdict-binary" role="radiogroup" aria-label="Verdict">
        <button
          type="button"
          className={
            binaryVerdict === 'fake'
              ? 'verdict-card verdict-card--fake verdict-card--on'
              : 'verdict-card verdict-card--fake'
          }
          disabled={filed}
          onClick={() => setBinaryVerdict('fake')}
        >
          Fake guru
        </button>
        <button
          type="button"
          className={
            binaryVerdict === 'not-fake'
              ? 'verdict-card verdict-card--clean verdict-card--on'
              : 'verdict-card verdict-card--clean'
          }
          disabled={filed}
          onClick={() => setBinaryVerdict('not-fake')}
        >
          Not fake
        </button>
      </div>

      <p className="stub-label">Charge sheet</p>
      <div className="charge-sheet">
        {CASE1.brief.claims.map((claim) => {
          const mark = claimMarks[claim.id] ?? 'skip';
          return (
            <div key={claim.id} className="charge-row">
              <span className="charge-label" title={claim.summary}>
                {claim.label}
              </span>
              <div className="claim-marks">
                {(['true', 'false', 'skip'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={
                      mark === option ? 'mark-btn mark-btn--on' : 'mark-btn'
                    }
                    disabled={filed}
                    onClick={() => setClaimMark(claim.id, option)}
                  >
                    {option === 'true' ? 'True' : option === 'false' ? 'False' : 'Skip'}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <FilingMeters />
      {binaryVerdict === null && !filed ? (
        <p className="muted file-need">Pick Fake or Not fake.</p>
      ) : null}

      <div className="hub-actions">
        <button
          type="button"
          className="button button--primary"
          disabled={!canFile || binaryVerdict === null || filed}
          title={
            filed
              ? 'Already filed'
              : !canFile
                ? 'Need enough pins and one contradiction link'
                : binaryVerdict === null
                  ? 'Pick Fake or Not fake'
                  : 'Send the recommendation'
          }
          onClick={() => {
            if (fileCase()) {
              navigate('/debrief');
            }
          }}
        >
          File recommendation
        </button>
      </div>
    </section>
  );
}
