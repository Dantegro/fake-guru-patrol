import { CASE1 } from '../case';
import type { ClaimTruth } from '../case';

export type BinaryVerdict = 'fake' | 'not-fake';
export type ClaimMark = 'true' | 'false' | 'skip';

export type ScoreLine = {
  id: string;
  label: string;
  money: number;
  trust: number;
};

export type ScoreResult = {
  moneyDelta: number;
  trustDelta: number;
  binaryCorrect: boolean;
  wrongClaims: number;
  skippedClaims: number;
  correctClaims: number;
  letScammerWalk: boolean;
  falseEnforcement: boolean;
  thinBoard: boolean;
  requiredPinned: number;
  lines: ScoreLine[];
};

function addLine(lines: ScoreLine[], line: ScoreLine): void {
  lines.push(line);
}

export function scoreFiling(
  verdict: BinaryVerdict,
  claimMarks: Record<string, ClaimMark>,
  requiredPinned: number,
): ScoreResult {
  const truth = CASE1.groundTruth;
  const binaryCorrect = verdict === truth.verdict;
  const lines: ScoreLine[] = [];
  let moneyDelta = 0;
  let trustDelta = 0;
  let wrongClaims = 0;
  let skippedClaims = 0;
  let correctClaims = 0;
  let letScammerWalk = false;
  let falseEnforcement = false;
  let thinBoard = false;

  if (!binaryCorrect) {
    if (verdict === 'not-fake' && truth.verdict === 'fake') {
      letScammerWalk = true;
      addLine(lines, {
        id: 'let-walk',
        label: 'Let a scammer walk',
        money: -200,
        trust: -35,
      });
    } else {
      falseEnforcement = true;
      addLine(lines, {
        id: 'false-enforcement',
        label: 'False enforcement',
        money: -600,
        trust: -50,
      });
    }
  } else {
    addLine(lines, {
      id: 'binary-ok',
      label: 'Correct call',
      money: 200,
      trust: 5,
    });
    const pinRatio = requiredPinned / CASE1.requiredPins.length;
    if (pinRatio < 0.8) {
      thinBoard = true;
      addLine(lines, {
        id: 'thin-board',
        label: `Thin board (${requiredPinned}/${CASE1.requiredPins.length} pins)`,
        money: -80,
        trust: 0,
      });
    }
  }

  for (const claim of CASE1.brief.claims) {
    const mark = claimMarks[claim.id] ?? 'skip';
    switch (mark) {
      case 'skip':
        skippedClaims += 1;
        break;
      case 'true':
      case 'false': {
        const expected = truth.claims[claim.id];
        if (expected === undefined) {
          throw new Error(`Missing ground truth for ${claim.id}`);
        }
        const expectedMark: ClaimTruth = expected;
        if (mark === expectedMark) {
          correctClaims += 1;
          addLine(lines, {
            id: `claim-ok-${claim.id}`,
            label: `${claim.label}: right`,
            money: 20,
            trust: 0,
          });
        } else {
          wrongClaims += 1;
          addLine(lines, {
            id: `claim-wrong-${claim.id}`,
            label: `${claim.label}: wrong`,
            money: -80,
            trust: -8,
          });
        }
        break;
      }
      default: {
        const _exhaustive: never = mark;
        throw new Error(`Unhandled claim mark: ${_exhaustive}`);
      }
    }
  }

  for (const line of lines) {
    moneyDelta += line.money;
    trustDelta += line.trust;
  }

  return {
    moneyDelta,
    trustDelta,
    binaryCorrect,
    wrongClaims,
    skippedClaims,
    correctClaims,
    letScammerWalk,
    falseEnforcement,
    thinBoard,
    requiredPinned,
    lines,
  };
}

export function signedNumber(value: number): string {
  if (value > 0) {
    return `+${value}`;
  }
  return String(value);
}
