/** One place for names and destinations. Anything null is hidden or disabled across the site. */
const url = (v: string | undefined) => (v && /^https?:\/\/\S+$/.test(v.trim()) ? v.trim() : null);
const text = (v: string | undefined) => v?.trim() || null;

const siteUrl =
  url(process.env.NEXT_PUBLIC_SITE_URL) ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : null);

export const site = {
  /** Owner to confirm: the product code also says "SMB Ops Suite" and "SMB-OPS". */
  name: 'SMBOps',
  fullName: 'SMB Ops Suite',
  tagline: 'Your counter, stockroom and books. Finally in sync.',
  description:
    'Run sales, track inventory, manage purchasing and keep every branch connected with one workspace built for growing businesses.',
  url: siteUrl?.replace(/\/$/, '') ?? null,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, '') ?? '',
  loginUrl: url(process.env.NEXT_PUBLIC_LOGIN_URL),
  signupUrl: url(process.env.NEXT_PUBLIC_SIGNUP_URL),
  contactEndpoint: url(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT),
  contactEmail: text(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  demoUrl: url(process.env.NEXT_PUBLIC_DEMO_URL),
  social: [
    { label: 'LinkedIn', href: url(process.env.NEXT_PUBLIC_LINKEDIN_URL) },
    { label: 'X', href: url(process.env.NEXT_PUBLIC_X_URL) },
    { label: 'YouTube', href: url(process.env.NEXT_PUBLIC_YOUTUBE_URL) },
  ].filter((s): s is { label: string; href: string } => s.href !== null),
  plausibleDomain: text(process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN),
};

/** Prefix for files in /public (next/link already handles pages). */
export const asset = (path: string) => `${site.basePath}${path}`;
