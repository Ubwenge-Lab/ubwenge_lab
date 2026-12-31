/**
 * The four end-to-end flows drawn on "How it works". They are designs of what the code supports on staging,
 * checked against the back-end (orders, push, appointments, video, reminders). Not a live system.
 */
export const LANES = ['Patient app', 'E-Vuze service', 'Pharmacy portal', 'Hospital portal', 'Admin'] as const;
export type Lane = (typeof LANES)[number];

export interface Step { lane: Lane; title: string; text: string; }
export interface Flow { id: string; label: string; summary: string; steps: Step[]; }

export const FLOWS: ReadonlyArray<Flow> = [
  {
    id: 'pickup', label: 'Find and reserve',
    summary: 'Look up a medicine, reserve it at a pharmacy, collect it and pay in cash.',
    steps: [
      { lane: 'Patient app', title: 'Search', text: 'Type a medicine name. No account is needed to look.' },
      { lane: 'E-Vuze service', title: 'Match stock', text: 'Returns nearby pharmacies and whether each one has the medicine recorded in stock.' },
      { lane: 'Patient app', title: 'Order for pickup', text: 'Pick a pharmacy and place the order. Payment is cash at the counter.' },
      { lane: 'Pharmacy portal', title: 'Prepare', text: 'The pharmacy sees the order, accepts it, prepares it and marks it ready.' },
      { lane: 'E-Vuze service', title: 'Notify', text: 'A short push message tells the patient the order is ready. It carries no medical detail.' },
      { lane: 'Pharmacy portal', title: 'Hand over', text: 'The patient collects, pays cash, and the pharmacy completes the order.' },
    ],
  },
  {
    id: 'delivery', label: 'Delivery',
    summary: 'Ask for the order to be brought to you. A flat delivery fee is quoted before you confirm.',
    steps: [
      { lane: 'Patient app', title: 'Choose delivery', text: 'Choose delivery instead of pickup and see the fee before confirming.' },
      { lane: 'E-Vuze service', title: 'Quote and place', text: 'The service quotes the delivery fee and creates the order.' },
      { lane: 'Pharmacy portal', title: 'Prepare and dispatch', text: 'The pharmacy accepts, prepares, and marks the order out for delivery.' },
      { lane: 'E-Vuze service', title: 'Notify', text: 'The patient gets an update at each step: accepted, being prepared, on its way.' },
      { lane: 'Patient app', title: 'Receive', text: 'The order arrives and is marked delivered. Online payments are off, so cash comes first.' },
    ],
  },
  {
    id: 'video', label: 'Appointment with video',
    summary: 'Book a hospital appointment and, when the visit is online, join it by video.',
    steps: [
      { lane: 'Patient app', title: 'Book', text: 'Choose a hospital, a specialty and a time. Times are in Kigali time.' },
      { lane: 'Hospital portal', title: 'Schedule', text: 'The hospital sees the appointment in its list and checks the patient in on the day.' },
      { lane: 'E-Vuze service', title: 'Remind', text: 'Reminders go out before the visit, and for online visits shortly before the start.' },
      { lane: 'Patient app', title: 'Join by video', text: 'In the join window the patient and doctor open the same video room.' },
      { lane: 'Hospital portal', title: 'Prescribe', text: 'The doctor can issue a prescription that the patient then sees in the app.' },
    ],
  },
  {
    id: 'reminders', label: 'Reminders and push',
    summary: 'How a phone is told about an appointment, an order or a prescription.',
    steps: [
      { lane: 'Patient app', title: 'Allow notifications', text: 'The app registers the phone for push messages when the patient allows them.' },
      { lane: 'E-Vuze service', title: 'Schedule', text: 'A scheduled job finds appointments that are due a reminder and sends each one once.' },
      { lane: 'E-Vuze service', title: 'Send neutral text', text: 'Push text is short and neutral, in English, French or Kinyarwanda. A lock screen shows no names or medicines.' },
      { lane: 'Patient app', title: 'Open the details', text: 'The detail stays inside the app. Dose reminders for a prescription are set on the phone itself.' },
      { lane: 'Admin', title: 'Diagnose', text: 'A system administrator can check why a push was skipped, to fix problems.' },
    ],
  },
];
