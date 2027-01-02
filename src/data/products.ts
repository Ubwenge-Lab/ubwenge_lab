export interface Portal { key: string; name: string; tag: string; beta: boolean; line: string; points: string[]; img: 'w-patient' | 'w-pharmacy' | 'w-doctor'; alt: string }
export const PORTALS: Portal[] = [
  { key: 'patient', name: 'Patient', tag: 'Patient app in beta', beta: true, line: 'Find stock nearby, reserve, book, remember.', points: ['Search pharmacies by medicine and distance', 'Pickup or delivery orders', 'Visit booking and reminders'], img: 'w-patient', alt: 'Patient portal dashboard: orders, nearby pharmacies on a map and a next appointment, with sample data' },
  { key: 'pharmacy', name: 'Pharmacy', tag: 'Staging', beta: false, line: 'Keep stock right and serve orders.', points: ['Stock with reorder levels and prices', 'Order queue and prescriptions', 'Staff attendance and leave'], img: 'w-pharmacy', alt: 'Pharmacy staff portal inventory table with stock bars and states, with sample data' },
  { key: 'hospital', name: 'Hospital', tag: 'Staging', beta: false, line: 'Run the doctor’s day from one calendar.', points: ['Weekly and monthly doctor calendar', 'Consultations and patient list', 'Prescriptions and messages'], img: 'w-doctor', alt: 'Doctor portal weekly calendar with scheduled in-person and online visits, with sample data' },
];
export const FRAMES: Record<string, string> = {
  home: 'Patient app home with a search bar, next appointment and an order ready for pickup',
  find: 'Search results for amoxicillin showing distance, stock and price at nearby pharmacies',
  branch: 'Pharmacy page with opening hours, map and an Order here button',
  delivery: 'Order screen to choose pickup at the pharmacy or delivery',
  doctors: 'List of doctors at a sample hospital with specialities',
  slots: 'Day and time slots for a visit, in Kigali time',
  video: 'Join your video visit screen with an audio-only option',
  reminder: 'Medicine reminder with a Mark as taken button',
};
export const APP_STEPS = [
  { t: 'Find', b: 'See who has it in stock, and how far.', ch: ['200 in stock', '0 km', '2,500 RWF'], fr: ['home', 'find'], note: '' },
  { t: 'Reserve or deliver', b: 'Pick it up, or have it brought.', ch: ['Pickup: no fee', 'Delivery: about 2,000 RWF'], fr: ['branch', 'delivery'], note: '' },
  { t: 'See a doctor', b: 'Book a slot, or join by video.', ch: ['09:00 Kigali time', 'Audio-only option'], fr: ['doctors', 'slots', 'video'], note: 'Video: not proven in a real call' },
  { t: 'Remember', b: 'Reminders for every dose.', ch: ['8:00 AM and 8:00 PM', 'Taken or skipped'], fr: ['reminder'], note: '' },
];
export const NET_NODES = {
  pat: ['Patient app', 'Search, reserve, book', 'phone'], hub: ['E-Vuze', 'One platform', 'leaf'], ph: ['Pharmacy', 'Stock and orders', 'store'],
  ho: ['Hospital', 'Visits and doctors', 'hosp'], ad: ['Admin', 'Verifies both sides', 'shield'],
} as const;
