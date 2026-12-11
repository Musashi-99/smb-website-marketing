import { CtaBand, PageHero } from '@/components/blocks';
import { meta } from '@/components/seo';

export const metadata = meta({
  title: 'Security',
  description: 'The access controls built into SMBOps: individual logins, multi-factor authentication, roles, branch scope and an audit log.',
  path: '/security/',
});

// Only controls documented in the product (09_SECURITY_PERFORMANCE_AND_RELIABILITY.md, section 1).
const groups = [
  {
    title: 'Signing in',
    items: [
      ['Individual logins', 'Each person has their own account. Passwords are stored as hashes and must meet a complexity rule.'],
      ['Multi-factor authentication', 'Required for owner and administrator roles, using an authenticator app.'],
      ['Session control', 'Sessions are short-lived and renewed with single-use tokens. Active devices can be listed and revoked.'],
      ['Attempt limits', 'Repeated failed sign-ins and password resets are rate limited.'],
    ],
  },
  {
    title: 'What people can do',
    items: [
      ['Roles and permissions', 'Checked by the server, with custom roles and per-person overrides.'],
      ['Branch scope', 'Access can be limited to the branches a person works in.'],
      ['Separation of duties', 'Purchase approvals have ceilings, and people cannot approve their own requests.'],
    ],
  },
  {
    title: 'Records',
    items: [
      ['Separate business data', 'Every business account is kept apart from the others.'],
      ['Audit log', 'Records who did what, with filtering and CSV export.'],
      ['Append-only ledgers', 'Stock and audit history are added to rather than rewritten, and retried requests are not applied twice.'],
    ],
  },
];

export default function Security() {
  return (
    <>
      <PageHero eyebrow="Security" title="Access that follows the job." summary="The controls built into the product to decide who gets in, what they can do and what is recorded." actions={false} />
      {groups.map((g) => (
        <section className="sec sec-line" key={g.title}>
          <div className="wrap prose-split">
            <h2>{g.title}</h2>
            <dl className="facts">
              {g.items.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ))}
      <section className="sec tint">
        <div className="wrap prose-split">
          <h2>What we do not claim</h2>
          <p className="big">
            SMBOps does not currently hold or claim any security certification or compliance attestation, and we do not publish an uptime figure. If your business needs one, raise it with us before you sign up.
          </p>
        </div>
      </section>
      <CtaBand title="Have a security question?" body="Ask before you put your business data in any system, including this one." />
    </>
  );
}
