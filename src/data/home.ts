/** Home content. Every line here is checked against the product and the About copy; nothing is a forecast. */
export const GLANCE = [
  { icon: 'pin', k: 'Where', v: 'Kigali, Rwanda', d: 'Rwanda first.' },
  { icon: 'phone', k: 'Patient app', v: 'In beta', d: 'Pharmacy and hospital tools run on staging.' },
  { icon: 'globe', k: 'Language', v: 'English now', d: 'Kinyarwanda and French are next.' },
  { icon: 'route', k: 'Approach', v: 'One platform', d: 'For patients, pharmacies and hospitals.' },
] as const;

/** Principles, taken from the About page copy. */
export const PRINCIPLES = [
  { icon: 'route', t: 'We start with the barrier', d: 'Long waits, split systems, far pharmacies, unclear next steps. We name the barrier first.' },
  { icon: 'check', t: 'We check before we promise', d: 'If we cannot check it, we say so.' },
  { icon: 'users', t: 'We build with the people who use it', d: 'Listening comes before building.' },
  { icon: 'leaf', t: 'We build to last', d: 'Long-term platforms, not short-term patches.' },
] as const;

/** The three sides the mission connects, drawn as a diagram. */
export const SIDES = [
  { key: 'patients', icon: 'phone', t: 'Patients', d: 'Find medicine, book, remember.' },
  { key: 'providers', icon: 'hosp', t: 'Providers', d: 'Run visits and prescriptions.' },
  { key: 'pharmacies', icon: 'store', t: 'Pharmacies', d: 'Keep stock right, serve orders.' },
] as const;

export const SOON = [
  { icon: 'seed', t: 'Agri AI', d: 'AI support for farmers. Early prototype.' },
  { icon: 'hand', t: 'Project partners', d: 'Healthcare providers and technology partners who share our vision.' },
] as const;
