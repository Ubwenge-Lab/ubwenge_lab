/**
 * Only people the previous site named in full, and who are still members.
 * Removed on 24 Dec 2026 (no longer members): Uwera Ruth Queen, Tresor Thierry Alain,
 * Terance Bana Cyuzuzo. The old site also had a tenth card labelled just "B"
 * (Backend Team Lead) with no name, so it stays out until the owner supplies one.
 *
 * Contacts (work email, LinkedIn) come from the private repo Ubwenge-Lab/ubwenge_website, file
 * team.html, and are published with the owner's approval (24 Dec 2026). No phone numbers.
 * No photo exists yet (old cards used initials), so the About page shows an initials tile.
 * To add a photo: put the file in src/assets/team/ and set `photo` to its file name
 * (plus `focus`, e.g. "50% 20%", to centre the face). It is converted to AVIF/WebP.
 * Empty this array to drop the section from the About page.
 */
export interface Member {
  name: string;
  role: string;
  /** File name inside src/assets/team/. Alt text is the person's name. */
  photo?: string;
  /** CSS object-position, face-centred crop. Default "50% 25%". */
  focus?: string;
  /** Two letters for the initials tile: given name + family name. */
  initials: string;
  /** Work email (mailto). Published with the owner's approval on 24 Dec 2026. */
  email?: string;
  linkedin?: string;
  /**
   * GitHub profile URL. Intentionally empty for everyone: the private repo Ubwenge-Lab/ubwenge_website
   * (team.html) had no GitHub links. Fill it in when a member provides one; the icon then appears by itself.
   * Do not invent URLs.
   */
  github?: string;
}

export const TEAM: ReadonlyArray<Member> = [
  { name: 'Daniel Gakumba Ntwali', role: 'Chief Executive Officer and co-founder', initials: 'DN',
    email: 'd.gakumban@alustudent.com', linkedin: 'https://linkedin.com/in/daniel-ntwali-b39abb216' },
  { name: 'Bwiza Annie Pierre', role: 'Chief Operating Officer', initials: 'BP',
    email: 'a.bwiza1@alustudent.com', linkedin: 'https://rw.linkedin.com/in/bwiza-annie-0457a131a' },
  // Samantha: email and LinkedIn only, by the owner's decision (no GitHub).
  { name: 'Samantha Umuhire Ineza', role: 'Chief Financial Officer', initials: 'SU',
    email: 's.umuhirei@alustudent.com', linkedin: 'https://www.linkedin.com/in/samantha-umuhire-ineza-083338356' },
  { name: 'Butera Teta Nelly', role: 'Chief Technology Officer', initials: 'BN',
    email: 't.nelly@alustudent.com', linkedin: 'https://www.linkedin.com/in/teta-butera-nelly/' },
  { name: 'Robert Mitali Tony Niyonkuru', role: 'Chief Product Officer and HR', initials: 'RN',
    email: 'r.niyonkuru@alustudent.com', linkedin: 'https://www.linkedin.com/in/robert-tony-mitali-niyonkuru-59036030b' },
];

