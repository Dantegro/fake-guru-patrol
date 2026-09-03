import { CASE1, formatGameTime, isPostVisible } from '../case';
import { Avatar } from '../components/Avatar';
import { ChirpPost, sortFeed } from '../components/ChirpPost';
import { useInvestigation } from '../investigation/InvestigationContext';

export function SocialFeedScreen() {
  const { clock, skipToNext, visitedAccountIds, viewingAccountId, openAccount, filed } =
    useInvestigation();

  const account = CASE1.accounts.find((entry) => entry.id === viewingAccountId);
  if (!account) {
    throw new Error(`Unknown account ${viewingAccountId}`);
  }

  const feed = sortFeed(
    CASE1.posts.filter(
      (post) => post.accountId === viewingAccountId && isPostVisible(post, clock),
    ),
  );

  const nextSkipLabel = CASE1.posts.some(
    (post) => post.appearsAt && !isPostVisible(post, clock),
  )
    ? 'Next post'
    : 'Skip 1 hour';

  return (
    <section className="x-app">
      <header className="x-toolbar">
        <p className="x-brand">{CASE1.meta.platformName}</p>
        <div className="x-clock">
          <p className="clock-readout">{formatGameTime(clock)}</p>
          <button type="button" className="button" disabled={filed} onClick={skipToNext}>
            {nextSkipLabel}
          </button>
        </div>
      </header>

      <div className="account-tabs" role="tablist" aria-label="Profiles">
        {CASE1.accounts
          .filter((entry) => visitedAccountIds.includes(entry.id))
          .map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={entry.id === viewingAccountId}
              className={
                entry.id === viewingAccountId
                  ? 'account-tab account-tab--active'
                  : 'account-tab'
              }
              onClick={() => openAccount(entry.id)}
            >
              {entry.handle}
            </button>
          ))}
      </div>

      <section className="x-profile">
        <div
          className={account.isBurnerAlt ? 'x-banner x-banner--alt' : 'x-banner'}
          aria-hidden="true"
        />
        <div className="x-profile-row">
          <Avatar name={account.displayName} seed={account.handle} size="lg" />
          <div className="x-profile-copy">
            <h2 className="chirp-profile-name">{account.displayName}</h2>
            <p className="chirp-at">{account.handle}</p>
          </div>
        </div>
        <p className="x-bio">{account.bio}</p>
        <dl className="x-stats">
          <div>
            <dt>Followers</dt>
            <dd>{account.followerCount.toLocaleString()}</dd>
          </div>
          <div>
            <dt>Posts</dt>
            <dd>{feed.length}</dd>
          </div>
        </dl>
      </section>

      <div className="chirp-feed">
        {feed.map((post) => (
          <ChirpPost key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
