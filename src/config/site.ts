/**
 * Single place for facts the owner may need to change.
 * Nothing here is a secret; this repo is public.
 */

/** Used by every "Write to us" / "Request beta" link. Change it here only. */
export const CONTACT_EMAIL = 'tonyquano98@gmail.com';

export const ORG_NAME = 'Ubwenge Lab';
export const PRODUCT_NAME = 'E-Vuze';
export const LOCATION = 'Kigali, Rwanda';

/** DRAFT legal pages live in the E-Vuze web app, not on this site. */
export const APP_URL = 'https://staging-evuze.vercel.app';
export const PRIVACY_URL = `${APP_URL}/privacy`;
export const TERMS_URL = `${APP_URL}/terms`;
export const GITHUB_URL = 'https://github.com/Ubwenge-Lab';

/** Exact approved wording. Never paraphrase into a claim of approval. */
export const REGULATORY_LINE = 'Not yet approved by Rwanda MOH or Rwanda FDA.';

export const SITE_TITLE = 'Ubwenge Lab';

/** Main navigation. `match` lists the path prefixes that keep the item current. */
export const NAV = [
  { href: '/', label: 'Home', icon: 'home', match: [] },
  { href: '/about/', label: 'About', icon: 'info', match: [] },
  { href: '/e-vuze/', label: 'Products', icon: 'box', match: ['/how-it-works/'] },
  { href: '/team/', label: 'Team', icon: 'users', match: [] },
  { href: '/contact/', label: 'Contact', icon: 'mail', match: [] },
] as const;

/** Build a mailto: link. Subject is optional. */
export function mailto(subject?: string): string {
  const q = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${CONTACT_EMAIL}${q}`;
}
export const BETA_LINK = mailto('E-Vuze beta access request');

/** Prefix an internal path with the configured base. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
