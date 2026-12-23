/**
 * Only people the previous site named in full. Name and title only: no bios,
 * no photos, nothing new. The old site also had a tenth card labelled just "B"
 * (Backend Team Lead) with no name, so it is left out until the owner supplies one.
 * Empty this array to drop the section from the About page.
 */
export const TEAM: ReadonlyArray<{ name: string; role: string }> = [
  { name: 'Daniel Gakumba Ntwali', role: 'Chief Executive Officer and co-founder' },
  { name: 'Bwiza Annie Pierre', role: 'Chief Operating Officer' },
  { name: 'Samantha Umuhire Ineza', role: 'Chief Financial Officer' },
  { name: 'Butera Teta Nelly', role: 'Chief Technology Officer' },
  { name: 'Robert Mitali Tony Niyonkuru', role: 'Chief Product Officer and HR' },
  { name: 'Terance Bana Cyuzuzo', role: 'Software Engineer' },
  { name: 'Tresor Thierry Alain', role: 'Frontend Team Lead' },
  { name: 'Uwera Ruth Queen', role: 'UI/UX Designer' },
];
