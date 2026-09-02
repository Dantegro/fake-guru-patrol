import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  CASE1,
  CASE_START_CLOCK,
  canFileCase,
  countRequiredPinsPinned,
  findValidContradictionLink,
  skipClock,
  type GameDayTime,
  type SocialAccountId,
} from '../case';
import {
  clampBoardPoint,
  defaultPinPosition,
  type BoardPoint,
} from './boardLayout';
import {
  scoreFiling,
  type BinaryVerdict,
  type ClaimMark,
  type ScoreResult,
} from './score';

export type PlayerLink = {
  id: string;
  pinA: string;
  pinB: string;
  validLinkId: string | null;
};

type InvestigationState = {
  clock: GameDayTime;
  pinnedIds: string[];
  links: PlayerLink[];
  pinPositions: Record<string, BoardPoint>;
  linkingPinId: string | null;
  visitedAccountIds: SocialAccountId[];
  viewingAccountId: SocialAccountId;
  binaryVerdict: BinaryVerdict | null;
  claimMarks: Record<string, ClaimMark>;
  filed: boolean;
  money: number;
  trust: number;
  lastScore: ScoreResult | null;
};

type InvestigationContextValue = InvestigationState & {
  requiredPinnedCount: number;
  validLinkCount: number;
  pinThreshold: number;
  canFile: boolean;
  togglePin: (pinId: string) => void;
  isPinned: (pinId: string) => boolean;
  beginLink: (pinId: string) => void;
  cancelLink: () => void;
  setPinPosition: (pinId: string, point: BoardPoint) => void;
  skipToNext: () => void;
  openAccount: (accountId: SocialAccountId) => void;
  setBinaryVerdict: (verdict: BinaryVerdict) => void;
  setClaimMark: (claimId: string, mark: ClaimMark) => void;
  fileCase: () => boolean;
};

const START_MONEY = 2400;
const START_TRUST = 70;

const initialClaimMarks = (): Record<string, ClaimMark> => {
  const marks: Record<string, ClaimMark> = {};
  for (const claim of CASE1.brief.claims) {
    marks[claim.id] = 'skip';
  }
  return marks;
};

const InvestigationContext = createContext<InvestigationContextValue | null>(null);

function linkIdFor(pinA: string, pinB: string): string {
  return [pinA, pinB].sort().join('|');
}

export function InvestigationProvider({ children }: { children: ReactNode }) {
  const [clock, setClock] = useState<GameDayTime>(CASE_START_CLOCK);
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);
  const [links, setLinks] = useState<PlayerLink[]>([]);
  const [pinPositions, setPinPositions] = useState<Record<string, BoardPoint>>({});
  const [linkingPinId, setLinkingPinId] = useState<string | null>(null);
  const [visitedAccountIds, setVisitedAccountIds] = useState<SocialAccountId[]>([
    'atlas-pips',
  ]);
  const [viewingAccountId, setViewingAccountId] = useState<SocialAccountId>('atlas-pips');
  const [binaryVerdict, setBinaryVerdict] = useState<BinaryVerdict | null>(null);
  const [claimMarks, setClaimMarks] = useState<Record<string, ClaimMark>>(initialClaimMarks);
  const [filed, setFiled] = useState(false);
  const [money, setMoney] = useState(START_MONEY);
  const [trust, setTrust] = useState(START_TRUST);
  const [lastScore, setLastScore] = useState<ScoreResult | null>(null);

  const requiredPinnedCount = countRequiredPinsPinned(pinnedIds, CASE1);
  const validLinkCount = links.filter((link) => link.validLinkId !== null).length;
  const pinThreshold = Math.ceil(
    (CASE1.requiredPins.length * CASE1.meta.filingGate.requiredPinPercent) / 100,
  );
  const canFile = canFileCase(requiredPinnedCount, validLinkCount, CASE1);

  const isPinned = useCallback(
    (pinId: string) => pinnedIds.includes(pinId),
    [pinnedIds],
  );

  const togglePin = useCallback((pinId: string) => {
    if (filed) {
      return;
    }
    setPinnedIds((current) => {
      if (current.includes(pinId)) {
        setLinks((existing) =>
          existing.filter((link) => link.pinA !== pinId && link.pinB !== pinId),
        );
        setLinkingPinId((linking) => (linking === pinId ? null : linking));
        setPinPositions((positions) => {
          const next = { ...positions };
          delete next[pinId];
          return next;
        });
        return current.filter((id) => id !== pinId);
      }
      setPinPositions((positions) => {
        if (positions[pinId]) {
          return positions;
        }
        return {
          ...positions,
          [pinId]: defaultPinPosition(current.length),
        };
      });
      return [...current, pinId];
    });
  }, [filed]);

  const cancelLink = useCallback(() => {
    setLinkingPinId(null);
  }, []);

  const beginLink = useCallback(
    (pinId: string) => {
      if (filed) {
        return;
      }
      if (!pinnedIds.includes(pinId)) {
        return;
      }
      if (linkingPinId === null) {
        setLinkingPinId(pinId);
        return;
      }
      if (linkingPinId === pinId) {
        setLinkingPinId(null);
        return;
      }
      const id = linkIdFor(linkingPinId, pinId);
      const valid = findValidContradictionLink(linkingPinId, pinId, CASE1);
      setLinks((current) => {
        if (current.some((link) => link.id === id)) {
          return current;
        }
        return [
          ...current,
          {
            id,
            pinA: linkingPinId,
            pinB: pinId,
            validLinkId: valid?.id ?? null,
          },
        ];
      });
      setLinkingPinId(null);
    },
    [filed, linkingPinId, pinnedIds],
  );

  const setPinPosition = useCallback((pinId: string, point: BoardPoint) => {
    setPinPositions((current) => ({
      ...current,
      [pinId]: clampBoardPoint(point),
    }));
  }, []);

  const skipToNext = useCallback(() => {
    if (filed) {
      return;
    }
    setClock((current) => skipClock(current, CASE1.posts));
  }, [filed]);

  const openAccount = useCallback((accountId: SocialAccountId) => {
    setViewingAccountId(accountId);
    setVisitedAccountIds((current) =>
      current.includes(accountId) ? current : [...current, accountId],
    );
  }, []);

  const setClaimMark = useCallback((claimId: string, mark: ClaimMark) => {
    if (filed) {
      return;
    }
    setClaimMarks((current) => ({ ...current, [claimId]: mark }));
  }, [filed]);

  const setBinary = useCallback((verdict: BinaryVerdict) => {
    if (filed) {
      return;
    }
    setBinaryVerdict(verdict);
  }, [filed]);

  const fileCase = useCallback((): boolean => {
    if (filed || !canFile || binaryVerdict === null) {
      return false;
    }
    const score = scoreFiling(binaryVerdict, claimMarks, requiredPinnedCount);
    setLastScore(score);
    setMoney((current) => Math.max(0, current + score.moneyDelta));
    setTrust((current) => Math.max(0, current + score.trustDelta));
    setFiled(true);
    return true;
  }, [binaryVerdict, canFile, claimMarks, filed, requiredPinnedCount]);

  const value = useMemo<InvestigationContextValue>(
    () => ({
      clock,
      pinnedIds,
      links,
      pinPositions,
      linkingPinId,
      visitedAccountIds,
      viewingAccountId,
      binaryVerdict,
      claimMarks,
      filed,
      money,
      trust,
      lastScore,
      requiredPinnedCount,
      validLinkCount,
      pinThreshold,
      canFile,
      togglePin,
      isPinned,
      beginLink,
      cancelLink,
      setPinPosition,
      skipToNext,
      openAccount,
      setBinaryVerdict: setBinary,
      setClaimMark,
      fileCase,
    }),
    [
      beginLink,
      binaryVerdict,
      canFile,
      cancelLink,
      claimMarks,
      clock,
      fileCase,
      filed,
      isPinned,
      lastScore,
      linkingPinId,
      links,
      pinPositions,
      money,
      openAccount,
      pinThreshold,
      pinnedIds,
      requiredPinnedCount,
      setBinary,
      setClaimMark,
      setPinPosition,
      skipToNext,
      togglePin,
      trust,
      validLinkCount,
      viewingAccountId,
      visitedAccountIds,
    ],
  );

  return (
    <InvestigationContext.Provider value={value}>
      {children}
    </InvestigationContext.Provider>
  );
}

export function useInvestigation(): InvestigationContextValue {
  const value = useContext(InvestigationContext);
  if (!value) {
    throw new Error('useInvestigation must be used within InvestigationProvider');
  }
  return value;
}
