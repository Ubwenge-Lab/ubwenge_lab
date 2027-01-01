import * as A from './fam-a.mjs';
import * as B from './fam-b.mjs';
import * as C from './fam-c.mjs';
import * as D from './fam-d.mjs';
const which = process.argv.slice(2);
const fams = { a: A, b: B, c: C, d: D };
for (const k of Object.keys(fams)) if (!which.length || which.includes(k)) { fams[k].build(); console.log('built', k); }
