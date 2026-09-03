type AvatarProps = {
  name: string;
  seed: string;
  size?: 'sm' | 'md' | 'lg';
};

function hueFromSeed(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash % 360;
}

function initialsFromName(name: string): string {
  const parts = name.replace(/\|.*$/, '').trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '?';
  const second = parts.length > 1 ? parts[1][0] : '';
  return `${first}${second}`.toUpperCase();
}

export function Avatar({ name, seed, size = 'md' }: AvatarProps) {
  const hue = hueFromSeed(seed);
  return (
    <span
      className={`avatar avatar--${size}`}
      style={{ background: `hsl(${hue} 28% 28%)` }}
      aria-hidden="true"
    >
      {initialsFromName(name)}
    </span>
  );
}
