import type { ReactNode } from 'react';
import type { PinSurface } from '../case';

type PinTargetProps = {
  pinId: string;
  surface: PinSurface;
  pinned: boolean;
  disabled?: boolean;
  children?: ReactNode;
  onPin: (pinId: string) => void;
};

function pinActionLabel(surface: PinSurface): string {
  switch (surface) {
    case 'body':
      return 'Pin';
    case 'image':
      return 'Pin photo';
    case 'image-meta':
      return 'Pin time';
    case 'brief':
      return 'Pin 94%';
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
  const classes = ['pin-target'];
  if (pinned) {
    classes.push('pin-target--pinned');
  }
  if (surface === 'brief') {
    classes.push('pin-target--inline');
  }
  if (surface === 'image') {
    classes.push('pin-target--media');
  }

  return (
    <div className={classes.join(' ')}>
      {children}
      <button
        type="button"
        className={pinned ? 'pin-btn pin-btn--on' : 'pin-btn'}
        disabled={disabled}
        title={pinned ? 'Unpin from the board' : 'Pin to the evidence board'}
        onClick={() => onPin(pinId)}
      >
        {pinned ? 'Pinned' : pinActionLabel(surface)}
      </button>
    </div>
  );
}
