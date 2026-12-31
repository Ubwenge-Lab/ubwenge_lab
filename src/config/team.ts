/**
 * First names and titles as stated by the owner (1 Jan 2027). Work emails and LinkedIn links are exactly the ones
 * already published on the previous site (see git history of this file); none were added or guessed.
 * The owner approved showing them (1 Jan 2027). Remove a line here if a person asks.
 */
export interface Member { name: string; initials: string; role: string; email?: string; linkedin?: string; }

export const TEAM: ReadonlyArray<Member> = [
  { name: 'Daniel', initials: 'D', role: 'CEO', email: 'd.gakumban@alustudent.com', linkedin: 'https://linkedin.com/in/daniel-ntwali-b39abb216' },
  { name: 'Annie', initials: 'A', role: 'COO', email: 'a.bwiza1@alustudent.com', linkedin: 'https://rw.linkedin.com/in/bwiza-annie-0457a131a' },
  { name: 'Samantha', initials: 'S', role: 'CFO', email: 's.umuhirei@alustudent.com', linkedin: 'https://www.linkedin.com/in/samantha-umuhire-ineza-083338356' },
  { name: 'Robert', initials: 'R', role: 'CPO', email: 'r.niyonkuru@alustudent.com', linkedin: 'https://www.linkedin.com/in/robert-tony-mitali-niyonkuru-59036030b' },
  { name: 'Nelly', initials: 'N', role: 'CTO', email: 't.nelly@alustudent.com', linkedin: 'https://www.linkedin.com/in/teta-butera-nelly/' },
];
