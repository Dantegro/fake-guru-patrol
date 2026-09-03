import { EvidenceBoard } from '../components/EvidenceBoard';
import { FilingMeters } from '../components/FilingMeters';
import { useInvestigation } from '../investigation/InvestigationContext';

export function EvidenceBoardScreen() {
  const { linkingPinId, pinnedIds } = useInvestigation();

  return (
    <section className="screen">
      <FilingMeters showReady />
      {linkingPinId || pinnedIds.length === 0 ? null : (
        <p className="board-how">Drag a card to move it. Click two cards to draw a link.</p>
      )}
      <EvidenceBoard />
    </section>
  );
}
