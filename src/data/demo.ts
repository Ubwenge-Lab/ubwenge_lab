// Typed helpers over the static demo snapshot (src/data/demo-snapshot.json).
// The snapshot is produced by hand with scripts/fetch-demo-snapshot.mjs; the site never calls the API.
import snap from './demo-snapshot.json';

export const DEMO_LABEL: string = snap.label;
export const rwf = (n: number) => `${n.toLocaleString('en-US')} RWF`;
export const fmtDate = (iso: string) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
export const shortPharmacy = (name: string) => (name.startsWith('Kigali Central') ? 'Kigali Central' : name.split(' ')[0] ?? name);

export interface Pin { name: string; short: string; x: number; y: number; address?: string | undefined; items: number; }

/** Project the real demo coordinates into a w x h box (schematic: x and y scaled independently). */
export function pins(box: { x0: number; x1: number; y0: number; y1: number }): Pin[] {
  const lats = snap.pharmacies.map((p) => p.lat), lngs = snap.pharmacies.map((p) => p.lng);
  const [la0, la1, ln0, ln1] = [Math.min(...lats), Math.max(...lats), Math.min(...lngs), Math.max(...lngs)];
  return snap.pharmacies.map((p) => ({
    name: p.name, short: shortPharmacy(p.name), address: (p as { address?: string }).address, items: p.items,
    x: Math.round(box.x0 + ((p.lng - ln0) / (ln1 - ln0)) * (box.x1 - box.x0)),
    y: Math.round(box.y0 + ((la1 - p.lat) / (la1 - la0)) * (box.y1 - box.y0)),
  }));
}

export const stockFor = (prefix: string) => snap.stock.filter((s) => s.medicine.startsWith(prefix));
export const demo = snap;
