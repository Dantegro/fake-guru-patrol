export type GameDayTime = {
  day: number;
  hour: number;
  minute: number;
};

export type SocialAccountId = 'atlas-pips' | 'gulfstream-routine';

export type SocialAccount = {
  id: SocialAccountId;
  handle: string;
  displayName: string;
  bio: string;
  followerCount: number;
  isBurnerAlt: boolean;
};

export type PostKind = 'text' | 'image' | 'quote' | 'reply';

export type ImageMeta = {
  capturedAt: GameDayTime;
  deviceLabel: string;
};

export type CaseImage = {
  id: string;
  src: string;
  alt: string;
  meta?: ImageMeta;
};

export type PostSlot = {
  id: string;
  accountId: SocialAccountId;
  publishedAt: GameDayTime;
  kind: PostKind;
  /** Player-visible post body. Leave empty until authored. */
  body: string;
  imageId?: string;
  replyToPostId?: string;
  quotePostId?: string;
  /** Pins the player should be able to create from this post. */
  pinIds: string[];
  /** Authoring notes — not shown in-game. */
  authorNotes: string;
  /** If set, post appears only after the game clock reaches this time. */
  appearsAt?: GameDayTime;
};

export type BriefClaim = {
  id: string;
  label: string;
  summary: string;
};

export type PinSurface = 'body' | 'image' | 'image-meta' | 'brief';

export type RequiredPin = {
  id: string;
  label: string;
  description: string;
  surface: PinSurface;
  sourcePostId?: string;
  contradictionGroup?: 'timestamp' | 'pnl-edit' | 'shared-photo';
};

export type ContradictionLink = {
  id: string;
  pinA: string;
  pinB: string;
  label: string;
  contradictionGroup: 'timestamp' | 'pnl-edit' | 'shared-photo';
};

export type ClaimTruth = 'true' | 'false';

export type CaseGroundTruth = {
  verdict: 'fake' | 'not-fake';
  claims: Record<string, ClaimTruth>;
  stats: {
    actualWinRatePercent: number;
    recycledAssetCount: number;
    altAccountHandle: string;
  };
};

export type BossBrief = {
  bossName: string;
  firmName: string;
  subject: string;
  body: string;
  enforcementMeaning: string;
  claims: BriefClaim[];
};

export type CaseMeta = {
  id: string;
  title: string;
  platformName: string;
  targetHandle: string;
  targetDisplayName: string;
  estimatedMinutes: number;
  filingGate: {
    requiredPinPercent: number;
    minimumContradictionLinks: number;
  };
};

export type CaseDefinition = {
  meta: CaseMeta;
  brief: BossBrief;
  accounts: SocialAccount[];
  images: CaseImage[];
  posts: PostSlot[];
  requiredPins: RequiredPin[];
  validContradictionLinks: ContradictionLink[];
  groundTruth: CaseGroundTruth;
};
