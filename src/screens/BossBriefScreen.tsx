import { CASE1, countUnfilledPosts, getFilingPinThreshold } from '../case';
import { PlaceholderPanel } from '../components/PlaceholderPanel';

export function BossBriefScreen() {
  const { brief, meta } = CASE1;
  const pinThreshold = getFilingPinThreshold(CASE1);
  const unfilledPosts = countUnfilledPosts(CASE1);

  return (
    <PlaceholderPanel
      title="Boss brief"
      subtitle={`${brief.firmName} — ${meta.targetHandle} (${meta.targetDisplayName})`}
    >
      <div className="stub-panel">
        <p className="stub-label">From {brief.bossName}</p>
        <p className="brief-subject">
          <strong>Subject:</strong> {brief.subject}
        </p>
        <blockquote className="brief-quote">
          {brief.body.split('\n').map((line, index) => (
            <span key={index}>
              {line}
              {index < brief.body.split('\n').length - 1 ? <br /> : null}
            </span>
          ))}
        </blockquote>

        <p className="stub-label">Enforcement meaning</p>
        <p className="muted">{brief.enforcementMeaning}</p>

        <p className="stub-label">Charge sheet claims (from brief)</p>
        <ul className="stub-list">
          {brief.claims.map((claim) => (
            <li key={claim.id}>
              <strong>{claim.label}</strong> — {claim.summary}
            </li>
          ))}
        </ul>

        <p className="stub-label">Case data status</p>
        <ul className="stub-list">
          <li>
            Filing gate: {pinThreshold} of {CASE1.requiredPins.length} required pins (
            {meta.filingGate.requiredPinPercent}%) +{' '}
            {meta.filingGate.minimumContradictionLinks} contradiction link
          </li>
          <li>
            Post copy: {unfilledPosts} of {CASE1.posts.length} slots still need your text in{' '}
            <code>src/case/case1/posts.ts</code>
          </li>
        </ul>
      </div>
    </PlaceholderPanel>
  );
}
