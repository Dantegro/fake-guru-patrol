import {
  CASE1,
  compareGameTime,
  formatGameTime,
  isPostVisible,
  type PinSurface,
  type PostSlot,
  type SocialAccount,
} from '../case';
import { Avatar } from './Avatar';
import { PinTarget } from './PinTarget';
import { useInvestigation } from '../investigation/InvestigationContext';

type ChirpPostProps = {
  post: PostSlot;
};

function accountById(accountId: SocialAccount['id']): SocialAccount {
  const account = CASE1.accounts.find((entry) => entry.id === accountId);
  if (!account) {
    throw new Error(`Unknown account ${accountId}`);
  }
  return account;
}

function postById(postId: string): PostSlot | undefined {
  return CASE1.posts.find((entry) => entry.id === postId);
}

function imageById(imageId: string) {
  return CASE1.images.find((entry) => entry.id === imageId);
}

function pinsForSurface(post: PostSlot, surface: PinSurface): string[] {
  return post.pinIds.filter((pinId) => {
    const required = CASE1.requiredPins.find((pin) => pin.id === pinId);
    return required?.surface === surface;
  });
}

export function ChirpPost({ post }: ChirpPostProps) {
  const { clock, filed, isPinned, togglePin, openAccount } = useInvestigation();
  const author = accountById(post.accountId);
  const quoted = post.quotePostId ? postById(post.quotePostId) : undefined;
  const quotedAuthor = quoted ? accountById(quoted.accountId) : undefined;
  const replyTo = post.replyToPostId ? postById(post.replyToPostId) : undefined;
  const replyAuthor = replyTo ? accountById(replyTo.accountId) : undefined;
  const image = post.imageId ? imageById(post.imageId) : undefined;
  const imageMeta = image?.meta;

  const bodyPins = pinsForSurface(post, 'body');
  const imagePins = pinsForSurface(post, 'image');
  const metaPins = pinsForSurface(post, 'image-meta');
  const flavorBodyId = bodyPins.length === 0 ? `flavor:${post.id}` : null;

  const metaVisible =
    imageMeta !== undefined && (metaPins.length > 0 || post.imageId === 'pnl-aug-win');

  return (
    <article className="chirp-post">
      <Avatar name={author.displayName} seed={author.handle} size="sm" />
      <div className="chirp-main">
        <header className="chirp-post-head">
          <button
            type="button"
            className="chirp-handle"
            onClick={() => openAccount(author.id)}
          >
            <span className="chirp-name">{author.displayName}</span>
            <span className="chirp-at">{author.handle}</span>
          </button>
          <time className="chirp-time">{formatGameTime(post.publishedAt)}</time>
        </header>

        {replyAuthor ? (
          <p className="chirp-reply-to">↳ {replyAuthor.handle}</p>
        ) : null}

        {flavorBodyId ? (
          <PinTarget
            pinId={flavorBodyId}
            surface="body"
            pinned={isPinned(flavorBodyId)}
            disabled={filed}
            onPin={togglePin}
          >
            <p className="chirp-body">{post.body}</p>
          </PinTarget>
        ) : (
          bodyPins.map((pinId) => (
            <PinTarget
              key={pinId}
              pinId={pinId}
              surface="body"
              pinned={isPinned(pinId)}
              disabled={filed}
              onPin={togglePin}
            >
              <p className="chirp-body">{post.body}</p>
            </PinTarget>
          ))
        )}

        {image ? (
          imagePins.length > 0 ? (
            imagePins.map((pinId) => (
              <PinTarget
                key={pinId}
                pinId={pinId}
                surface="image"
                pinned={isPinned(pinId)}
                disabled={filed}
                onPin={togglePin}
              >
                <img className="chirp-image" src={image.src} alt={image.alt} />
              </PinTarget>
            ))
          ) : (
            <img className="chirp-image" src={image.src} alt={image.alt} />
          )
        ) : null}

        {metaVisible && imageMeta ? (
          metaPins.length > 0 ? (
            metaPins.map((pinId) => (
              <PinTarget
                key={pinId}
                pinId={pinId}
                surface="image-meta"
                pinned={isPinned(pinId)}
                disabled={filed}
                onPin={togglePin}
              >
                <p className="chirp-meta">
                  Capture · {imageMeta.deviceLabel} · {formatGameTime(imageMeta.capturedAt)}
                </p>
              </PinTarget>
            ))
          ) : (
            <p className="chirp-meta">
              Capture · {imageMeta.deviceLabel} · {formatGameTime(imageMeta.capturedAt)}
            </p>
          )
        ) : null}

        {quoted && quotedAuthor ? (
          isPostVisible(quoted, clock) ? (
            <button
              type="button"
              className="chirp-quote"
              onClick={() => openAccount(quotedAuthor.id)}
            >
              <span className="chirp-at">{quotedAuthor.handle}</span>
              <span className="chirp-quote-body">{quoted.body}</span>
            </button>
          ) : (
            <p className="muted">Not up yet.</p>
          )
        ) : null}
      </div>
    </article>
  );
}

export function sortFeed(posts: readonly PostSlot[]): PostSlot[] {
  return [...posts].sort((a, b) => compareGameTime(b.publishedAt, a.publishedAt));
}
