// One-off script. NOT run in CI or in the build. Run by hand: node scripts/fetch-demo-snapshot.mjs
//
// Logs in to the E-Vuze STAGING API with the public demo patient, reads a few endpoints and writes a
// small curated static snapshot to src/data/demo-snapshot.json. The site itself never calls the API:
// no login, token or request exists in the public site or its client JS.
//
// Safety rules enforced below:
//  - the token lives only in memory and is never printed or written;
//  - only an allow-list of fields is copied (no ids, emails, phones, licence data);
//  - anything labelled as a test (E2E, "will cancel", fixture, ...) is dropped;
//  - the medicine REGISTRY (kind "registry") is never copied, only pharmacy stock (seeded demo data);
//  - the final JSON is scanned for emails, phone numbers and UUIDs and the script aborts if any appear.
// The demo credential is the public demo patient credential of the staging environment.
import { writeFileSync } from 'node:fs';

const API = 'https://evuze-api-staging.onrender.com/api';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function req(path, opts = {}) {
  // Render free instances cold start in ~60-70 s: retry with patience.
  for (let i = 0; i < 14; i++) {
    try {
      const r = await fetch(API + path, { ...opts, signal: AbortSignal.timeout(90000) });
      if (r.status >= 502 && i < 13) { await sleep(8000); continue; }
      if (!r.ok) throw new Error(`${path} -> HTTP ${r.status}`);
      return r.json();
    } catch (e) {
      if (String(e.message).startsWith('/')) throw e;
      if (i === 13) throw new Error(`API unreachable (${e.message})`);
      await sleep(8000);
    }
  }
}

const TEST = /e2e|test|will (be )?cancel|fixture|integration|api check|faker/i;
const day = (iso) => String(iso).slice(0, 10);
const area = (pharmacyName) => pharmacyName.replace(/ (Community|Health|Wellness|Heights|Central|Care)?\s*Pharmacy$/i, '').trim();
const r3 = (n) => Math.round(n * 1000) / 1000;

const login = await req('/auth/login', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ email: 'alice@patient.com', password: 'Test@1234' }),
});
const H = { authorization: 'Bearer ' + login.accessToken };
const get = (p) => req(p, { headers: H });

const [appts, pharmacies, orders] = await Promise.all([get('/appointments'), get('/pharmacies'), get('/orders/my-orders')]);

const appointments = appts
  .filter((a) => !TEST.test(a.reason || '') && !TEST.test(a.hospital?.name || ''))
  .sort((a, b) => a.date.localeCompare(b.date))
  .map((a) => ({
    date: day(a.date),
    status: a.status,
    type: a.type,
    reason: a.reason,
    hospital: a.hospital?.name,
    hospitalAddress: a.hospital?.address,
    specialty: a.doctor?.specialization,
    doctor: `${a.doctor?.firstName} ${a.doctor?.lastName}`,
  }));

const pharm = pharmacies
  .filter((p) => !TEST.test(p.name) && p.status === 'APPROVED')
  .map((p) => ({
    name: p.name,
    area: area(p.name),
    // The seeded street addresses of most pharmacies are random placeholders (e.g. "53153 Wisozk Street"): keep only plausible Kigali ones.
    ...(/^K[NG] \d/.test(p.address || '') ? { address: p.address } : {}),
    lat: r3(p.latitude),
    lng: r3(p.longitude),
    items: p._count.medications,
  }));

const stock = [];
for (const q of ['para', 'amox', 'ibu']) {
  for (const m of await get('/medications/search?query=' + q)) {
    stock.push({ medicine: m.name, priceRwf: m.price, inStock: !!m.inStock, quantity: m.quantity, rx: !!m.requiresPrescription, pharmacy: m.pharmacy.name, branch: m.branch.name });
  }
}
const suggest = (await get('/medications/suggest?q=am')).suggestions.filter((s) => s.kind === 'medicine').map((s) => s.text);

const ordersOut = orders
  .filter((o) => o.status !== 'CANCELLED')
  .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  .map((o) => ({ date: day(o.createdAt), status: o.status, type: o.type, pharmacy: o.pharmacy.name, items: o.orderItems.map((i) => ({ medicine: i.medication.name, qty: i.quantity, priceRwf: i.price })), totalRwf: o.total, payment: o.paymentMethod }));

const snapshot = {
  label: 'Demo data from the E-Vuze test environment',
  capturedOn: new Date().toISOString().slice(0, 10),
  currency: 'RWF',
  patient: { name: 'Alice M.' },
  appointments,
  pharmacies: pharm,
  stock,
  suggest,
  orders: ordersOut,
};

const text = JSON.stringify(snapshot, null, 2) + '\n';
if (/[\w.+-]+@[\w-]+\.\w+|\+?\d{9,}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}/i.test(text) || /token|password/i.test(text)) {
  throw new Error('Snapshot contains something that looks personal; aborting without writing.');
}
writeFileSync(new URL('../src/data/demo-snapshot.json', import.meta.url), text);
console.log(`wrote src/data/demo-snapshot.json: ${appointments.length} appointments, ${pharm.length} pharmacies, ${stock.length} stock rows, ${ordersOut.length} orders`);
