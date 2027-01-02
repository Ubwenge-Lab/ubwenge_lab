export const DAYS: { t: string; rows: [string, string][] }[] = [
  { t: 'Setup', rows: [['Admin', 'Verifies pharmacies and hospitals']] },
  { t: 'Find', rows: [['Patient', 'Searches stock by medicine and distance']] },
  { t: 'Reserve', rows: [['Patient', 'Reserves, for pickup or delivery'], ['Pharmacy', 'Reviews the order']] },
  { t: 'Collect', rows: [['Pharmacy', 'Hands over or sends it out'], ['Patient', 'Picks up or receives']] },
  { t: 'Book', rows: [['Patient', 'Books a doctor and a slot'], ['Hospital', 'Confirms the slot']] },
  { t: 'Visit', rows: [['Patient', 'Joins the visit'], ['Hospital', 'Doctor sees the patient']] },
  { t: 'Remember', rows: [['Patient', 'Gets a reminder, marks taken or skipped']] },
];
export interface FlowStep { who: string; what: string; note?: string }
export const FLOWS: { key: string; name: string; line: string; points: string[]; steps: FlowStep[] }[] = [
  { key: 'order', name: 'Request to delivery', line: 'A medicine, from search to your hands.',
    points: ['The patient searches nearby stock and picks a pharmacy', 'The pharmacy reviews the order and hands it over or sends it', 'The patient receives it'],
    steps: [{ who: 'Patient', what: 'Searches' }, { who: 'Patient', what: 'Picks a pharmacy' }, { who: 'Pharmacy', what: 'Reviews the order' }, { who: 'Pharmacy', what: 'Hands over or sends' }, { who: 'Patient', what: 'Receives it' }] },
  { key: 'visit', name: 'Appointment and video', line: 'A doctor visit, in person or online.',
    points: ['The patient picks a doctor and a slot; the hospital confirms', 'A reminder arrives before the visit', 'The video room opens 15 minutes before (not proven in a real call)'],
    steps: [{ who: 'Patient', what: 'Picks doctor and slot' }, { who: 'Hospital', what: 'Confirms the slot' }, { who: 'Patient', what: 'Gets a reminder' }, { who: 'Patient', what: 'Joins the room', note: 'Opens 15 minutes before' }, { who: 'Hospital', what: 'Doctor sees patient', note: 'Video not proven in a real call' }] },
  { key: 'remind', name: 'Reminders', line: 'Every dose, remembered.',
    points: ['The patient sets a reminder', 'The phone alerts at the time (not yet on real devices)', 'Taken or skipped goes to a private log, kept 12 months, then purged'],
    steps: [{ who: 'Patient', what: 'Sets a reminder' }, { who: 'Phone', what: 'Alerts at the time', note: 'Not yet on real devices' }, { who: 'Patient', what: 'Taken or skipped' }, { who: 'E-Vuze', what: 'Keeps a private log', note: '12 months, then purged' }] },
];
