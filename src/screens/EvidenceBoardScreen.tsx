import { CASE1 } from '../case';
import { EvidenceBoard } from '../components/EvidenceBoard';
import { PlaceholderPanel } from '../components/PlaceholderPanel';
import { useInvestigation } from '../investigation/InvestigationContext';

export function EvidenceBoardScreen() {
  const { validLinkCount, requiredPinnedCount, pinThreshold, linkingPinId } =
    useInvestigation();

  return (
    <PlaceholderPanel
      title="Evidence board"
      subtitle="Drag pins. Click one, then another, to draw a link."
    >
      <p className="muted">
        {requiredPinnedCount}/{pinThreshold} required pins · {validLinkCount}/
        {CASE1.meta.filingGate.minimumContradictionLinks} contradiction
        {linkingPinId ? ' · pick a second pin' : ''}
      </p>
      <EvidenceBoard />
    </PlaceholderPanel>
  );
}
