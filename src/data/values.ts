export interface Value { key: string; name: string; icon: string; line: string; points: string[]; long: string }
/** The four values. `line` and `points` are the short form (Home); `long` is the full sentence (About). */
export const VALUES: Value[] = [
  { key: 'impact', name: 'Impact-driven', icon: 'heart', line: 'Does this improve a patient’s life? That is the only test.',
    points: ['Outcomes over features shipped', 'Real-world results are the measure', 'If it does not help a patient, it waits'],
    long: 'Every decision is guided by the question: “Does this improve a patient’s life?” We measure success in real-world outcomes, not features shipped.' },
  { key: 'innovation', name: 'Innovation', icon: 'seed', line: 'Technology only when it solves a real problem.',
    points: ['Tools serve patients’ wellbeing', 'Cutting-edge only where it earns its place', 'Checked before it is promised'],
    long: 'We embrace cutting-edge technology, but only when it solves real problems. Technology is a tool; patients’ wellbeing is the goal.' },
  { key: 'collab', name: 'Collaboration', icon: 'hand', line: 'Built with providers, patients and partners.',
    points: ['Co-created with the communities we serve', 'Listening comes before building', 'Solutions that reflect real needs'],
    long: 'We work closely with healthcare providers, patients, and stakeholders to co-create solutions that truly reflect the needs of the communities we serve.' },
  { key: 'sustain', name: 'Sustainability', icon: 'shield', line: 'Made to last, not to fade when funding does.',
    points: ['Systems designed to last and scale', 'Long-term value for communities', 'Not short-lived interventions'],
    long: 'We build systems designed to last and scale, creating long-term value for communities rather than short-lived interventions that fade when funding does.' },
];
