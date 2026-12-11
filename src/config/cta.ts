import { site } from './site';

/** "Get started" goes to sign-up when configured, otherwise to the contact page, which says what is open. */
export const getStarted = site.signupUrl
  ? { href: site.signupUrl, label: 'Get started', external: true }
  : { href: '/contact/', label: 'Get started', external: false };
