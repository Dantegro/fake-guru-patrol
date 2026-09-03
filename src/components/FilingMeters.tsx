import { CASE1 } from '../case';
import { useInvestigation } from '../investigation/InvestigationContext';

type FilingMetersProps = {
  showReady?: boolean;
};

export function FilingMeters({ showReady = false }: FilingMetersProps) {
  const { requiredPinnedCount, pinThreshold, validLinkCount, canFile } =
    useInvestigation();
  const linkNeed = CASE1.meta.filingGate.minimumContradictionLinks;

  return (
    <div className="filing-meters">
      <span
        className={requiredPinnedCount >= pinThreshold ? 'meter-pill meter-pill--ok' : 'meter-pill'}
        title="Enough pins to file. Extra pins still help the score."
      >
        Pins {requiredPinnedCount}/{pinThreshold}
      </span>
      <span
        className={validLinkCount >= linkNeed ? 'meter-pill meter-pill--ok' : 'meter-pill'}
        title="On the board, click two pins that contradict."
      >
        Links {validLinkCount}/{linkNeed}
      </span>
      {showReady && canFile ? <span className="board-hud-hint">Ready to file</span> : null}
    </div>
  );
}
