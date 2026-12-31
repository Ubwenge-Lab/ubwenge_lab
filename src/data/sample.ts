/**
 * SAMPLE DATA for illustrations. Every name here is made up on purpose.
 * Nothing is read from a live system and nothing here describes a real person, pharmacy or hospital.
 */
export const SAMPLE_LABEL = 'Illustration with sample data';

export const sample = {
  patient: 'Sample Patient',
  hospital: 'Sample hospital',
  doctor: 'Dr Sample',
  search: 'Amoxicillin',
  pharmacies: [
    { name: 'Sample Pharmacy A', area: 'Sample area 1', stock: 'in' as const },
    { name: 'Sample Pharmacy B', area: 'Sample area 2', stock: 'in' as const },
    { name: 'Sample Pharmacy C', area: 'Sample area 3', stock: 'none' as const },
  ],
  stockRows: [
    { medicine: 'Amoxicillin 500 mg', note: 'Prescription needed', state: 'in' as const },
    { medicine: 'Paracetamol 500 mg', note: 'No prescription', state: 'in' as const },
    { medicine: 'Oral rehydration salts', note: 'No prescription', state: 'low' as const },
    { medicine: 'Cough syrup', note: 'No prescription', state: 'out' as const },
  ],
  appointments: [
    { time: '09:00', reason: 'General check-up', status: 'Arrived' },
    { time: '09:30', reason: 'Follow-up visit', status: 'In triage' },
    { time: '10:00', reason: 'Video visit', status: 'Booked' },
  ],
  orders: [
    { id: 'Order 1', what: 'Pickup', status: 'Ready for pickup' },
  ],
};
