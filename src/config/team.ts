/**
 * Only people the previous site named in full, and who are still members.
 * Removed on 24 Dec 2026 (no longer members): Uwera Ruth Queen, Tresor Thierry Alain,
 * Terance Bana Cyuzuzo. The old site also had a tenth card labelled just "B"
 * (Backend Team Lead) with no name, so it stays out until the owner supplies one.
 *
 * Optional fields are filled ONLY when a previous PUBLIC page of ours published them for
 * that person. No old page or repo contained a member photo (the old cards used coloured
 * initials), so nobody has one yet and the About page shows an initials tile.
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
  email?: string;
  linkedin?: string;
}

export const TEAM: ReadonlyArray<Member> = [
  { name: 'Daniel Gakumba Ntwali', role: 'Chief Executive Officer and co-founder' },
  { name: 'Bwiza Annie Pierre', role: 'Chief Operating Officer' },
  { name: 'Samantha Umuhire Ineza', role: 'Chief Financial Officer' },
  { name: 'Butera Teta Nelly', role: 'Chief Technology Officer' },
  { name: 'Robert Mitali Tony Niyonkuru', role: 'Chief Product Officer and HR' },
];

export function initials(name: string): string {
  const w = name.split(/\s+/).filter(Boolean);
  return ((w[0]?.[0] ?? '') + (w[w.length - 1]?.[0] ?? '')).toUpperCase();
}
