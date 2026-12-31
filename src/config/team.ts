/**
 * Full names and full titles exactly as the previous site's team page read (Ubwenge-Lab/ubwenge_lab, `main`, team.html),
 * which is also where the work emails and LinkedIn links come from (kept in git history of this file). Nothing added or guessed.
 * People who have left (interns, past contributors) are deliberately not listed.
 * Note: the old page tagged Daniel "Ceo & co founder" but his title line read "Chief Executive Officer"; we use the title line.
 * Robert's title line read "Chief Product Officer & HR".
 */
export interface Member { slug: string; name: string; role: string; email?: string; linkedin?: string; }

export const TEAM: ReadonlyArray<Member> = [
  { slug: 'daniel', name: 'Daniel Gakumba Ntwali', role: 'Chief Executive Officer', email: 'd.gakumban@alustudent.com', linkedin: 'https://linkedin.com/in/daniel-ntwali-b39abb216' },
  { slug: 'annie', name: 'Bwiza Annie Pierre', role: 'Chief Operating Officer', email: 'a.bwiza1@alustudent.com', linkedin: 'https://rw.linkedin.com/in/bwiza-annie-0457a131a' },
  { slug: 'samantha', name: 'Samantha Umuhire Ineza', role: 'Chief Financial Officer', email: 's.umuhirei@alustudent.com', linkedin: 'https://www.linkedin.com/in/samantha-umuhire-ineza-083338356' },
  { slug: 'robert', name: 'Robert Mitali Tony Niyonkuru', role: 'Chief Product Officer & HR', email: 'r.niyonkuru@alustudent.com', linkedin: 'https://www.linkedin.com/in/robert-tony-mitali-niyonkuru-59036030b' },
  { slug: 'nelly', name: 'Butera Teta Nelly', role: 'Chief Technology Officer', email: 't.nelly@alustudent.com', linkedin: 'https://www.linkedin.com/in/teta-butera-nelly/' },
];
