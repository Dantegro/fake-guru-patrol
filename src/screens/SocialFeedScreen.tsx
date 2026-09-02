import { CASE1, formatGameTime, isPostVisible } from '../case';
import { ChirpPost, sortFeed } from '../components/ChirpPost';
import { PlaceholderPanel } from '../components/PlaceholderPanel';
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
    ? 'Skip to next post'
    : 'Skip one hour';

  return (
    <PlaceholderPanel
      title={CASE1.meta.platformName}
      subtitle={`${account.handle} · ${account.followerCount.toLocaleString()} followers`}
    >
      <div className="feed-toolbar">
        <p className="clock-readout">
          Desk clock · {formatGameTime(clock)}
        </p>
        <button
          type="button"
          className="button"
          disabled={filed}
          onClick={skipToNext}
        >
          {nextSkipLabel}
        </button>
      </div>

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

      <section className="chirp-profile stub-panel">
        <h3 className="chirp-profile-name">{account.displayName}</h3>
        <p className="muted">{account.bio}</p>
      </section>

      <div className="chirp-feed">
        {feed.map((post) => (
          <ChirpPost key={post.id} post={post} />
        ))}
      </div>
    </PlaceholderPanel>
  );
}
