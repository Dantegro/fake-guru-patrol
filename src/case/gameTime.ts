import type { GameDayTime, PostSlot } from './types';

export const CASE_START_CLOCK: GameDayTime = { day: 1, hour: 10, minute: 0 };

export function timeToMinutes(time: GameDayTime): number {
  return time.day * 24 * 60 + time.hour * 60 + time.minute;
}

export function compareGameTime(a: GameDayTime, b: GameDayTime): number {
  return timeToMinutes(a) - timeToMinutes(b);
}

export function isTimeReached(clock: GameDayTime, when: GameDayTime): boolean {
  return compareGameTime(clock, when) >= 0;
}

export function padClock(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatGameTime(time: GameDayTime): string {
  const clock = `${padClock(time.hour)}:${padClock(time.minute)}`;
  if (time.day < 1) {
    const daysAgo = -time.day;
    return `${daysAgo}d ago · ${clock}`;
  }
  return `Day ${time.day} · ${clock}`;
}

export function isPostVisible(post: PostSlot, clock: GameDayTime): boolean {
  if (!post.appearsAt) {
    return true;
  }
  return isTimeReached(clock, post.appearsAt);
}

export function nextScheduledTime(
  posts: readonly PostSlot[],
  clock: GameDayTime,
): GameDayTime | null {
  let next: GameDayTime | null = null;
  for (const post of posts) {
    if (!post.appearsAt) {
      continue;
    }
    if (compareGameTime(post.appearsAt, clock) <= 0) {
      continue;
    }
    if (!next || compareGameTime(post.appearsAt, next) < 0) {
      next = post.appearsAt;
    }
  }
  return next;
}

export function skipClock(clock: GameDayTime, posts: readonly PostSlot[]): GameDayTime {
  const next = nextScheduledTime(posts, clock);
  if (next) {
    return { ...next };
  }
  const minutes = timeToMinutes(clock) + 60;
  const day = Math.floor(minutes / (24 * 60));
  const remainder = minutes % (24 * 60);
  return {
    day,
    hour: Math.floor(remainder / 60),
    minute: remainder % 60,
  };
}
