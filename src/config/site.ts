/**
 * Single place for facts the owner may need to change. Nothing here is a secret; this repo is public.
 */

/** Used by every "Write to us" / "Request beta" link. Change it here only. */
export const CONTACT_EMAIL = 'tonyquano98@gmail.com';

export const ORG_NAME = 'Ubwenge Lab';
export const PRODUCT_NAME = 'E-Vuze';
export const LOCATION = 'Kigali, Rwanda';

/** The E-Vuze staging web app (nothing is in production yet). */
export const WEB_APP_URL = 'https://staging-evuze.vercel.app';
/** DRAFT legal pages live in the E-Vuze web app, not on this site. */
export const PRIVACY_URL = `${WEB_APP_URL}/privacy`;
export const TERMS_URL = `${WEB_APP_URL}/terms`;
export const GITHUB_URL = 'https://github.com/Ubwenge-Lab';

/** Exact approved wording. Do not paraphrase into a claim of approval. */
export const REGULATORY_LINE = 'Not yet approved by Rwanda MOH or Rwanda FDA.';

/** Primary navigation (the bottom dock). The footer must not repeat these. */
export const NAV = [
  { href: '', label: 'Home', short: 'Home', icon: 'home' },
  { href: 'e-vuze/', label: 'Products', short: 'Products', icon: 'box' },
  { href: 'how-it-works/', label: 'How it works', short: 'How', icon: 'route' },
  { href: 'progress/', label: 'Progress', short: 'Progress', icon: 'bars' },
  { href: 'team/', label: 'Team', short: 'Team', icon: 'users' },
  { href: 'about/', label: 'About', short: 'About', icon: 'info' },
  { href: 'contact/', label: 'Contact', short: 'Contact', icon: 'mail' },
] as const;

export function mailto(subject?: string): string {
  const q = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${CONTACT_EMAIL}${q}`;
}
export const BETA_MAIL = mailto('E-Vuze beta access request');

/** Prefix an internal path with the configured base. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
