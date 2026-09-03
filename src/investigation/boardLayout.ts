import { CASE1 } from '../case';

export type BoardPoint = {
  x: number;
  y: number;
};

const COLS = 3;
const COL_STEP = 32;
const ROW_STEP = 24;
const ORIGIN_X = 4;
const ORIGIN_Y = 5;

export function defaultPinPosition(index: number): BoardPoint {
  const col = index % COLS;
  const row = Math.floor(index / COLS);
  const stagger = row % 2 === 0 ? 0 : 4;
  return {
    x: ORIGIN_X + col * COL_STEP + stagger,
    y: ORIGIN_Y + row * ROW_STEP,
  };
}

export function clampBoardPoint(point: BoardPoint): BoardPoint {
  return {
    x: Math.min(70, Math.max(1, point.x)),
    y: Math.min(78, Math.max(2, point.y)),
  };
}

export function pinLabel(pinId: string): string {
  const required = CASE1.requiredPins.find((pin) => pin.id === pinId);
  if (required) {
    return required.label;
  }
  if (pinId.startsWith('flavor:')) {
    const postId = pinId.slice('flavor:'.length);
    const post = CASE1.posts.find((entry) => entry.id === postId);
    if (post) {
      const excerpt = post.body.length > 64 ? `${post.body.slice(0, 64)}…` : post.body;
      return excerpt;
    }
  }
  return pinId;
}

export function pinImageSrc(pinId: string): string | null {
  let postId: string | undefined;
  const required = CASE1.requiredPins.find((pin) => pin.id === pinId);
  if (required?.sourcePostId) {
    postId = required.sourcePostId;
  } else if (pinId.startsWith('flavor:')) {
    postId = pinId.slice('flavor:'.length);
  }
  if (!postId) {
    return null;
  }
  const post = CASE1.posts.find((entry) => entry.id === postId);
  if (!post?.imageId) {
    return null;
  }
  return CASE1.images.find((entry) => entry.id === post.imageId)?.src ?? null;
}

export function pinDetail(pinId: string): string | null {
  const required = CASE1.requiredPins.find((pin) => pin.id === pinId);
  if (required?.sourcePostId) {
    return required.sourcePostId;
  }
  if (pinId.startsWith('flavor:')) {
    return pinId.slice('flavor:'.length);
  }
  return null;
}
