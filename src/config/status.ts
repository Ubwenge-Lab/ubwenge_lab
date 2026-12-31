/**
 * One list of statuses, used by the home page, the Status page and the E-Vuze page.
 * Verified against the back-end (dev), the web app (dev) and the V1 readiness note on 31 Dec 2026.
 * Chips: Live (nothing is) / Beta / Staging / In development / In review / Off / Planned.
 * "Staging" = built and tested on the staging environment, not launched.
 */
export type Status = 'Beta' | 'Staging' | 'In development' | 'In review' | 'Off' | 'Planned';

export interface Part { id: string; name: string; status: Status; detail: string; }

export const PARTS: ReadonlyArray<Part> = [
  { id: 'patient-app', name: 'Patient app', status: 'Beta',
    detail: 'Android, by invitation. No store listing yet.' },
  { id: 'pharmacy', name: 'Pharmacy tools', status: 'Staging',
    detail: 'Stock, orders, prescriptions. Tested on staging.' },
  { id: 'hospital', name: 'Hospital tools', status: 'Staging',
    detail: 'Appointments, check-in, patients. Tested on staging.' },
  { id: 'admin', name: 'Admin and audit', status: 'Staging',
    detail: 'Admin roles and an audit log. Tested on staging.' },
  { id: 'video', name: 'Video visits', status: 'Staging',
    detail: 'Built in. Not yet proven in a real consultation.' },
  { id: 'records', name: 'Records and consent', status: 'In development',
    detail: 'Hospitals link by consent code. Ending a link is not built yet.' },
  { id: 'payments', name: 'Online payments', status: 'Off',
    detail: 'Built behind a switch, off. Cash comes first.' },
  { id: 'languages', name: 'French and Kinyarwanda', status: 'In review',
    detail: 'Wording awaits native review. This site is English only.' },
  { id: 'ai', name: 'AI features', status: 'Planned',
    detail: 'No AI triage. One prescription-reading helper exists, off by default.' },
];
