import type { CaseDefinition, ContradictionLink } from './types';

export function countRequiredPinsPinned(
  pinnedIds: readonly string[],
  caseDef: CaseDefinition,
): number {
  const pinned = new Set(pinnedIds);
  return caseDef.requiredPins.filter((pin) => pinned.has(pin.id)).length;
}

export function findValidContradictionLink(
  pinA: string,
  pinB: string,
  caseDef: CaseDefinition,
): ContradictionLink | undefined {
  return caseDef.validContradictionLinks.find(
    (link) =>
      (link.pinA === pinA && link.pinB === pinB) ||
      (link.pinA === pinB && link.pinB === pinA),
  );
}

export function filingPinThreshold(caseDef: CaseDefinition): number {
  return Math.ceil(
    (caseDef.requiredPins.length * caseDef.meta.filingGate.requiredPinPercent) / 100,
  );
}

export function canFileCase(
  requiredPinned: number,
  validLinkCount: number,
  caseDef: CaseDefinition,
): boolean {
  return (
    requiredPinned >= filingPinThreshold(caseDef) &&
    validLinkCount >= caseDef.meta.filingGate.minimumContradictionLinks
  );
}
