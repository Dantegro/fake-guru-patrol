import type { ReactNode } from 'react';
import type { PinSurface } from '../case';

type PinTargetProps = {
  pinId: string;
  surface: PinSurface;
  pinned: boolean;
  disabled?: boolean;
  children: ReactNode;
  onPin: (pinId: string) => void;
};

function pinActionLabel(surface: PinSurface): string {
  switch (surface) {
    case 'body':
      return 'Pin caption';
    case 'image':
      return 'Pin image';
    case 'image-meta':
      return 'Pin capture info';
    case 'brief':
      return 'Pin';
    default: {
      const _exhaustive: never = surface;
      return _exhaustive;
    }
  }
}

export function PinTarget({
  pinId,
  surface,
  pinned,
  disabled = false,
  children,
  onPin,
}: PinTargetProps) {
  return (
    <div className={pinned ? 'pin-target pin-target--pinned' : 'pin-target'}>
      {children}
      <button
        type="button"
        className={pinned ? 'pin-btn pin-btn--on' : 'pin-btn'}
        disabled={disabled}
        onClick={() => onPin(pinId)}
      >
        {pinned ? 'Pinned' : pinActionLabel(surface)}
      </button>
    </div>
  );
}
