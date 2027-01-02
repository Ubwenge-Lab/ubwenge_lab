export const BARRIERS = [
  { title: 'Long wait times', text: 'Patients often wait hours, sometimes days, for appointments and consultations, leading to delayed treatment and worsened health outcomes.' },
  { title: 'Fragmented systems', text: 'Hospitals, pharmacies, and clinics operate in silos, creating massive inefficiencies and making care navigation unnecessarily complex.' },
  { title: 'Medicine access', text: 'Finding consistent medication availability requires visiting multiple pharmacies, wasting valuable time and transportation costs for patients.' },
  { title: 'Information gaps', text: 'Patients lack guidance on when they need hospital care versus pharmacy support, leading to unnecessary emergency visits or untreated conditions.' },
];
/** Dates come from the project's own history. Nothing is forecast. */
export const STORY = [
  { when: 'Dec 2025', title: 'E-Vuze design work begins', text: 'The first E-Vuze workflow is drawn up.' },
  { when: 'Jan 2026', title: 'Back end and pharmacy web app', text: 'Code starts for the platform and the pharmacy tools.' },
  { when: 'Feb 2026', title: 'Hospital workflow', text: 'Design of appointments and doctor flows.' },
  { when: 'Aug 2026', title: 'Patient app', text: 'The mobile app for patients is started.' },
  { when: 'Now', title: 'Beta on staging', text: 'Patient app in beta. Everything runs on staging; nothing is in production yet.' },
];
export const CHAPTERS = [
  ['who', 'Who we are'], ['philosophy', 'Philosophy'], ['pillars', 'Mission and vision'], ['problem', 'The problem'],
  ['solution', 'Our solution'], ['values', 'Values'], ['story', 'Our story'], ['ceo', 'From our CEO'], ['decide', 'How we decide'],
] as const;
export const DECIDE = [
  { q: 'Is it safe?', a: 'If unsure, it waits.' },
  { q: 'Can we check it?', a: 'If not, we say so.' },
  { q: 'Does it save a trip?', a: 'If not, it is not first.' },
  { q: 'Then we build it.', a: 'In beta first.' },
];
export const PILLARS = [
  { id: 'm', tab: 'Mission', kicker: 'Advance healthcare access', text: 'To advance healthcare access through innovative technology that connects patients, healthcare providers, and pharmacies into one connected ecosystem.', chips: ['Patients', 'Providers', 'Pharmacies'] },
  { id: 'v', tab: 'Vision', kicker: 'Healthcare for every African', text: 'A future where every person in Africa has seamless access to quality healthcare services through intelligent, connected digital infrastructure.', chips: ['Seamless access', 'Quality care', 'Connected infrastructure'] },
  { id: 'a', tab: 'Approach', kicker: 'Long-term platforms, not patches', text: 'We build long-term platforms, not short-term solutions. Every system we create is designed for sustainability, scalability, and meaningful impact on people’s lives.', chips: ['Sustainable', 'Scalable', 'Meaningful'] },
];
