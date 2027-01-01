/**
 * Single place for facts the owner may need to change.
 * Nothing here is a secret; this repo is public.
 */

/** Used by every "Write to us" / "Request beta access" link. Change it here only. */
export const CONTACT_EMAIL = 'tonyquano98@gmail.com';

export const ORG_NAME = 'Ubwenge Lab';
export const PRODUCT_NAME = 'E-Vuze';
export const LOCATION = 'Kigali, Rwanda';

/** DRAFT legal pages live in the E-Vuze web app, not on this site. */
export const PRIVACY_URL = 'https://staging-evuze.vercel.app/privacy';
export const TERMS_URL = 'https://staging-evuze.vercel.app/terms';

/** Exact approved wording. Do not paraphrase into a claim of approval. */
export const REGULATORY_LINE = 'Working towards Rwanda MOH and Rwanda FDA alignment';

export const NAV = [
  { href: '', label: 'Home' },
  { href: 'e-vuze/', label: 'E-Vuze' },
  { href: 'how-it-works/', label: 'How it works' },
  { href: 'status/', label: 'Status' },
  { href: 'about/', label: 'About' },
  { href: 'contact/', label: 'Contact' },
] as const;

/** Build a mailto: link. Subject is optional. */
export function mailto(subject?: string): string {
  const q = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${CONTACT_EMAIL}${q}`;
}

/** Prefix an internal path with the configured base (GitHub Pages sub-path or "/"). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
