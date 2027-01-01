// Shared, verified content for all three families (copy budget: Home <= 120 words, sub pages <= 150).
export const MAIL = 'tonyquano98@gmail.com'; // the contact email already on the site
export const mailto = (subject = 'E-Vuze beta access request') => `mailto:${MAIL}?subject=${encodeURIComponent(subject)}`;
export const WEBAPP = 'https://staging-evuze.vercel.app'; // the staging web app already referenced by the site (production URL to be confirmed)
export const REG = 'Working towards Rwanda MOH and Rwanda FDA alignment.';
export const TEAM = [
  { name: 'Daniel Gakumba Ntwali', role: 'Chief Executive Officer', ini: 'DN', email: 'd.gakumban@alustudent.com', li: 'https://linkedin.com/in/daniel-ntwali-b39abb216' },
  { name: 'Bwiza Annie Pierre', role: 'Chief Operating Officer', ini: 'BP', email: 'a.bwiza1@alustudent.com', li: 'https://rw.linkedin.com/in/bwiza-annie-0457a131a' },
  { name: 'Samantha Umuhire Ineza', role: 'Chief Financial Officer', ini: 'SU', email: 's.umuhirei@alustudent.com', li: 'https://www.linkedin.com/in/samantha-umuhire-ineza-083338356' },
  { name: 'Robert Mitali Tony Niyonkuru', role: 'Chief Product Officer', ini: 'RN', email: 'r.niyonkuru@alustudent.com', li: 'https://www.linkedin.com/in/robert-tony-mitali-niyonkuru-59036030b' },
  { name: 'Butera Teta Nelly', role: 'Chief Technology Officer', ini: 'BN', email: 't.nelly@alustudent.com', li: 'https://www.linkedin.com/in/teta-butera-nelly/' },
];
export const ROADMAP = {
  done: [['Medicine search', 'Nearby pharmacies, no account'], ['Reserve, pickup or delivery', ''], ['Pharmacy and hospital verification', 'Admin review'], ['Visit booking', 'In person and video'], ['Hospital consent codes', '']],
  now: [['Patient app in beta', ''], ['Video visits', 'Not proven in a real call'], ['Phone alerts', 'Not yet tested on real devices'], ['French and Kinyarwanda', 'Waiting for native review']],
  next: [['Pharmacy pilot', 'One pharmacy first'], ['Doctor and pharmacist apps', ''], ['Email to real users', 'Needs our own sending domain'], ['Online payments', 'Built, switched off'], ['Rwanda MOH and FDA', 'Working towards alignment']],
};
export const STEPS = [
  ['Find', 'Nearby pharmacies with stock.', 'search'],
  ['Reserve or deliver', 'Pick up, or have it brought.', 'bag'],
  ['See a doctor', 'Book a visit. Video not proven yet.', 'video'],
  ['Remember', 'Reminders for doses and visits.', 'bell'],
];
export const NAV = [['products', 'Products'], ['how-it-works', 'How it works'], ['progress', 'Progress'], ['team', 'Team'], ['about', 'About'], ['contact', 'Contact']];
export const FACTS = [['Staging only', 'Where it runs'], ['0', 'In production'], ['Beta', 'Patient app'], ['Not proven', 'Video in a real call'], ['English', 'Only, for now']];
export const LANES = [
  ['Patient', 'phone', ['Search stock', 'Order', 'Book a visit', 'Get reminders']],
  ['Pharmacy', 'pharm', ['Manage stock', 'Review orders', 'Serve the counter']],
  ['Hospital', 'hosp', ['Book appointments', 'Video visits', 'Prescribe']],
  ['Admin', 'shield', ['Verify pharmacies', 'Verify hospitals']],
];
