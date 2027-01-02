// Build screenshots.html for a folder of frames. node scripts/gallery.mjs <shotsDir> <out.html>
import fs from 'node:fs'; import path from 'node:path';
const [dir, out] = process.argv.slice(2);
const files = fs.readdirSync(dir).filter((f) => /\.jpe?g$/.test(f) && fs.statSync(path.join(dir, f)).size > 0).sort();
const L = { d: 'Desktop 1440x900', p: 'Phone 390x844', w: 'Wide 2560x1440' };
const by = {}; for (const f of files) { const m = f.match(/^(.+)-([dpw])-\d+\.jpe?g$/); if (!m) continue; ((by[m[1]] ??= {})[m[2]] ??= []).push(f); }
let h = '<!doctype html><meta charset=utf-8><title>Ubwenge Lab v5 Astro: screenshots</title><style>body{font:15px system-ui;margin:24px;background:#10201c;color:#eee}h2{margin:32px 0 6px}h3{font-weight:500;color:#a9e0c6}.r{display:flex;gap:10px;overflow-x:auto;padding-bottom:10px}.r img{height:420px;border-radius:8px;flex:none}.p img{height:560px}</style><h1>Ubwenge Lab, v5 Astro build: scroll frames</h1><p>Sample data only. Branch redesign/v5. Serve this folder over http (see README-site.txt).</p>';
for (const [pg, o] of Object.entries(by)) { h += `<h2>${pg}</h2>`; for (const k of 'dpw') if (o[k]) h += `<h3>${L[k]} (${o[k].length} frames)</h3><div class="r ${k}">${o[k].map((f) => `<a href="shots/${f}"><img loading=lazy src="shots/${f}" alt="${f}"></a>`).join('')}</div>`; }
const wd = path.join(dir, 'walk'); if (fs.existsSync(wd)) { h += '<h2>walkthroughs</h2><div class="r p">' + fs.readdirSync(wd).filter((f) => /\.jpg$/.test(f)).sort().map((f) => `<a href="shots/walk/${f}"><img loading=lazy src="shots/walk/${f}" alt="${f}"></a>`).join('') + '</div>'; }
fs.writeFileSync(out, h); console.log('pages', Object.keys(by).length, 'frames', files.length);
