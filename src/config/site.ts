/**
 * Facts the owner may need to change live here. Nothing in this file is a secret: the repo is public.
 */
export const ORG_NAME = 'Ubwenge Lab';
export const PRODUCT_NAME = 'E-Vuze';
export const LOCATION = 'Kigali, Rwanda';
export const GITHUB_URL = 'https://github.com/Ubwenge-Lab';

/** The contact address already used on the site. Change it here only. */
export const CONTACT_EMAIL = 'tonyquano98@gmail.com';

/** DRAFT legal pages live in the E-Vuze web app (staging), not on this site. */
export const PRIVACY_URL = 'https://staging-evuze.vercel.app/privacy';
export const TERMS_URL = 'https://staging-evuze.vercel.app/terms';

/** Exact approved wording. Never paraphrase into a claim of approval. */
export const REGULATORY_LINE = 'Working towards Rwanda MOH and Rwanda FDA alignment';

/** Date the status board was last checked against the code. Update it whenever the statuses change. */
export const STATUS_REVIEWED = '1 January 2027';

export const NAV = [
  { href: '', label: 'Home', icon: 'home' },
  { href: 'e-vuze/', label: 'E-Vuze', icon: 'leaf' },
  { href: 'how-it-works/', label: 'How it works', short: 'How', icon: 'flow' },
  { href: 'status/', label: 'Status', icon: 'check' },
  { href: 'about/', label: 'About', icon: 'people' },
  { href: 'contact/', label: 'Contact', icon: 'mail' },
] as const;

export function mailto(subject?: string): string {
  const q = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return `mailto:${CONTACT_EMAIL}${q}`;
}

/** Prefix an internal path with the configured base. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
