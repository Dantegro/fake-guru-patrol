import { useCallback, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { CASE1 } from '../case';
import { useInvestigation } from '../investigation/InvestigationContext';
import { clampBoardPoint, pinDetail, pinImageSrc, pinLabel } from '../investigation/boardLayout';

const DRAG_THRESHOLD = 6;
const CARD_WIDTH_PCT = 26;
const CARD_HEIGHT_PCT = 16;

export function EvidenceBoard() {
  const {
    pinnedIds,
    links,
    linkingPinId,
    beginLink,
    cancelLink,
    togglePin,
    pinPositions,
    setPinPosition,
    filed,
  } = useInvestigation();

  const stageRef = useRef<HTMLDivElement>(null);
  const beginLinkRef = useRef(beginLink);
  const setPinPositionRef = useRef(setPinPosition);
  const filedRef = useRef(filed);
  beginLinkRef.current = beginLink;
  setPinPositionRef.current = setPinPosition;
  filedRef.current = filed;

  const dragRef = useRef<{
    pinId: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const onPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLElement>, pinId: string) => {
      if (event.button !== 0) {
        return;
      }
      if (event.target instanceof HTMLElement && event.target.closest('button[data-unpin]')) {
        return;
      }
      const pos = pinPositions[pinId];
      if (!pos) {
        return;
      }
      event.preventDefault();
      dragRef.current = {
        pinId,
        startX: event.clientX,
        startY: event.clientY,
        origX: pos.x,
        origY: pos.y,
        moved: false,
      };

      const onMove = (moveEvent: PointerEvent) => {
        const drag = dragRef.current;
        const stage = stageRef.current;
        if (!drag || !stage) {
          return;
        }
        const dx = moveEvent.clientX - drag.startX;
        const dy = moveEvent.clientY - drag.startY;
        if (!drag.moved && dx * dx + dy * dy < DRAG_THRESHOLD * DRAG_THRESHOLD) {
          return;
        }
        drag.moved = true;
        setDraggingId(drag.pinId);
        const rect = stage.getBoundingClientRect();
        setPinPositionRef.current(
          drag.pinId,
          clampBoardPoint({
            x: drag.origX + (dx / rect.width) * 100,
            y: drag.origY + (dy / rect.height) * 100,
          }),
        );
      };

      const onUp = (upEvent: PointerEvent) => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        const drag = dragRef.current;
        dragRef.current = null;
        setDraggingId(null);
        if (!drag || drag.moved || filedRef.current) {
          return;
        }
        if (
          upEvent.target instanceof HTMLElement &&
          upEvent.target.closest('button[data-unpin]')
        ) {
          return;
        }
        beginLinkRef.current(drag.pinId);
      };

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    },
    [pinPositions],
  );

  const rows = Math.max(1, Math.ceil(pinnedIds.length / 3));
  const stageHeight = Math.max(520, rows * 168 + 48);

  return (
    <div
      ref={stageRef}
      className="board-stage"
      style={{ minHeight: stageHeight }}
    >
      <svg className="board-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {links.map((link) => {
          const a = pinPositions[link.pinA];
          const b = pinPositions[link.pinB];
          if (!a || !b) {
            return null;
          }
          const x1 = a.x + CARD_WIDTH_PCT / 2;
          const y1 = a.y + CARD_HEIGHT_PCT / 2;
          const x2 = b.x + CARD_WIDTH_PCT / 2;
          const y2 = b.y + CARD_HEIGHT_PCT / 2;
          const valid = link.validLinkId !== null;
          return (
            <line
              key={link.id}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              className={valid ? 'board-wire board-wire--valid' : 'board-wire board-wire--note'}
            />
          );
        })}
      </svg>

      {pinnedIds.length === 0 ? (
        <p className="board-empty">
          Pin a post or photo on {CASE1.meta.platformName}. It lands here.
        </p>
      ) : (
        pinnedIds.map((pinId) => {
          const pos = pinPositions[pinId] ?? { x: 4, y: 5 };
          const detail = pinDetail(pinId);
          const thumb = pinImageSrc(pinId);
          const validHit = links.some(
            (link) =>
              link.validLinkId !== null && (link.pinA === pinId || link.pinB === pinId),
          );
          const classNames = [
            'board-card',
            linkingPinId === pinId ? 'board-card--linking' : '',
            validHit ? 'board-card--wired' : '',
            draggingId === pinId ? 'board-card--dragging' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <article
              key={pinId}
              className={classNames}
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              onPointerDown={(event) => onPointerDown(event, pinId)}
            >
              {thumb ? <img className="board-card-thumb" src={thumb} alt="" /> : null}
              <p className="board-card-label">{pinLabel(pinId)}</p>
              {detail ? <p className="board-card-meta">{detail}</p> : null}
              <button
                type="button"
                className="board-unpin"
                data-unpin="true"
                disabled={filed}
                aria-label={`Unpin ${pinLabel(pinId)}`}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={(event) => {
                  event.stopPropagation();
                  togglePin(pinId);
                }}
              >
                Unpin
              </button>
            </article>
          );
        })
      )}

      {linkingPinId && !filed ? (
        <p className="board-float-hint">
          Click a second pin to draw a link, or{' '}
          <button type="button" className="text-button" onClick={cancelLink}>
            cancel
          </button>
        </p>
      ) : null}

      {links.length > 0 ? (
        <ul className="board-legend">
          {links.map((link) => {
            const valid = CASE1.validContradictionLinks.find(
              (entry) => entry.id === link.validLinkId,
            );
            return (
              <li key={link.id}>
                {valid ? valid.label : 'Noted. Does not count.'}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
