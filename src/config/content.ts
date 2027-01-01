/**
 * Facts shown on the site. Every line was checked against the code (see README "Evidence").
 * Staging only, 0 in production. Sample data is labelled. Online payments never appear on Home.
 */
export type State = 'live' | 'progress' | 'soon';

export interface Item { id: string; label: string; note?: string; state: State; proof?: string }

/** Progress board (also feeds the Home status rail). `proof` = where a reader can check it (public repos only). */
export const BOARD: Record<State, Item[]> = {
  live: [
    { id: 'search', label: 'Medicine search', state: 'live', proof: 'back-end: src/availability' },
    { id: 'reserve', label: 'Reserve, pickup or delivery', state: 'live', proof: 'back-end: src/orders' },
    { id: 'verify', label: 'Pharmacy and hospital verification', state: 'live', proof: 'back-end: src/verification' },
    { id: 'visits', label: 'Visit booking', state: 'live', proof: 'back-end: src/appointments' },
    { id: 'consent', label: 'Hospital consent codes', state: 'live', proof: 'back-end: src/patient-consent' },
    { id: 'dose', label: 'Dose reminders and log', state: 'live', proof: 'back-end: src/dose-events' },
  ],
  progress: [
    { id: 'beta', label: 'Patient app in beta', note: 'Other portals on staging', state: 'progress' },
    { id: 'video', label: 'Video visits', note: 'Not proven in a real call', state: 'progress' },
    { id: 'alerts', label: 'Phone alerts', note: 'Not yet tested on real devices', state: 'progress' },
    { id: 'lang', label: 'French and Kinyarwanda', note: 'Waiting for native review', state: 'progress' },
  ],
  soon: [
    { id: 'pilot', label: 'Pharmacy pilot', note: 'One pharmacy first', state: 'soon' },
    { id: 'apps', label: 'Doctor and pharmacist apps', state: 'soon' },
    { id: 'email', label: 'Email to real users', note: 'Needs our own sending domain', state: 'soon' },
    { id: 'pay', label: 'Online payments', note: 'Built, switched off', state: 'soon' },
    { id: 'reg', label: 'Rwanda MOH and FDA', note: 'Not yet approved', state: 'soon' },
  ],
};

/** Status rail on Home (no payment wording here). Order mixes states on purpose. */
export const RAIL: Item[] = [
  { id: 'r1', label: 'Medicine search', state: 'live' },
  { id: 'r2', label: 'Reserve and delivery', state: 'live' },
  { id: 'r3', label: 'Video visits', state: 'progress' },
  { id: 'r4', label: 'Visit booking', state: 'live' },
  { id: 'r5', label: 'Pharmacy pilot', state: 'soon' },
  { id: 'r6', label: 'Dose reminders', state: 'live' },
  { id: 'r7', label: 'Phone alerts', state: 'progress' },
  { id: 'r8', label: 'Verified pharmacies', state: 'live' },
  { id: 'r9', label: 'Doctor and pharmacist apps', state: 'soon' },
  { id: 'r10', label: 'French and Kinyarwanda', state: 'progress' },
  { id: 'r11', label: 'Agri AI', state: 'soon' },
];

export const STATE_LABEL: Record<State, string> = { live: 'Live on staging', progress: 'In progress', soon: 'Coming' };

/** Real screens of the patient app (staging test harness, sample data). Tap points are % of the 360x780 frame. */
export interface Frame { cap: string; id: string; img: string; alt: string; tap: [number, number]; step: 1 | 2 | 3 | 4 }
export const FRAMES: Frame[] = [
  { cap: 'Home', id: 'home', img: 'm-home', alt: 'Patient app home with a search bar, next appointment and an order ready for pickup', tap: [47, 19], step: 1 },
  { cap: 'Search results', id: 'find', img: 'm-find', alt: 'Search results for amoxicillin showing distance, stock and price at nearby pharmacies', tap: [61, 44], step: 1 },
  { cap: 'Pharmacy page', id: 'branch', img: 'm-branch', alt: 'Pharmacy page with opening hours, map and an Order here button', tap: [47, 86], step: 2 },
  { cap: 'Choose delivery', id: 'delivery', img: 'm-delivery', alt: 'Order screen to choose pickup at the pharmacy or delivery', tap: [69, 53], step: 2 },
  { cap: 'Pick a doctor', id: 'doctors', img: 'm-doctors', alt: 'List of doctors at a sample hospital with specialities', tap: [47, 43], step: 3 },
  { cap: 'Pick a time', id: 'slots', img: 'm-slots', alt: 'Day and time slots for a visit, in Kigali time', tap: [60, 37], step: 3 },
  { cap: 'Join the video', id: 'video', img: 'm-video', alt: 'Join your video visit screen with an audio-only option', tap: [50, 95], step: 3 },
  { cap: 'Mark as taken', id: 'reminder', img: 'm-reminder', alt: 'Medicine reminder with a Mark as taken button', tap: [50, 29], step: 4 },
];

export interface Step { n: 1 | 2 | 3 | 4; title: string; benefit: string; chips: string[]; note?: string; first: string }
export const STEPS: Step[] = [
  { n: 1, title: 'Find', benefit: 'See who has it in stock, and how far.', chips: ['200 in stock', '0 km', '2,500 RWF'], first: 'find' },
  { n: 2, title: 'Reserve or deliver', benefit: 'Pick it up, or have it brought.', chips: ['Pickup: no fee', 'Delivery: about 2,000 RWF'], first: 'delivery' },
  { n: 3, title: 'See a doctor', benefit: 'Book a slot, or join by video.', chips: ['09:00 Kigali time', 'Audio-only option'], note: 'Video: not proven in a real call', first: 'slots' },
  { n: 4, title: 'Remember', benefit: 'Reminders for every dose.', chips: ['8:00 AM and 8:00 PM', 'Taken or skipped'], first: 'reminder' },
];

export interface Portal { id: 'patient' | 'pharmacy' | 'hospital'; name: string; status: 'Beta' | 'Staging'; chip: string; line: string; bullets: string[]; img: string; alt: string; who: string }
export const PORTALS: Portal[] = [
  { id: 'patient', name: 'Patient', status: 'Beta', chip: 'beta', who: 'Patients', line: 'Find stock nearby, reserve, book, remember.', bullets: ['Search pharmacies by medicine and distance', 'Pickup or delivery orders', 'Visit booking and reminders'], img: 'w-patient', alt: 'Patient portal dashboard: orders, nearby pharmacies on a map and a next appointment, with sample data' },
  { id: 'pharmacy', name: 'Pharmacy', status: 'Staging', chip: 'progress', who: 'Pharmacies', line: 'Keep stock right and serve orders.', bullets: ['Stock with reorder levels and prices', 'Order queue and prescriptions', 'Staff attendance and leave'], img: 'w-pharmacy', alt: 'Pharmacy staff portal inventory table with stock bars and states, with sample data' },
  { id: 'hospital', name: 'Hospital', status: 'Staging', chip: 'progress', who: 'Hospitals', line: 'Run the doctor’s day from one calendar.', bullets: ['Weekly and monthly doctor calendar', 'Consultations and patient list', 'Prescriptions and messages'], img: 'w-doctor', alt: 'Doctor portal weekly calendar with scheduled in-person and online visits, with sample data' },
];
