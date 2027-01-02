// Montage of frames: node scripts/montage.mjs <out.jpg> <cols> <scale> file...
import sharp from 'sharp';
const [out, cols, scale, ...files] = process.argv.slice(2);
const imgs = await Promise.all(files.map(async (f) => { const s = sharp(f); const m = await s.metadata(); const w = Math.round(m.width * scale), h = Math.round(m.height * scale); return { b: await s.resize(w, h).toBuffer(), w, h }; }));
const C = +cols, cw = Math.max(...imgs.map((i) => i.w)), ch = Math.max(...imgs.map((i) => i.h)), R = Math.ceil(imgs.length / C), G = 8;
await sharp({ create: { width: C * cw + (C + 1) * G, height: R * ch + (R + 1) * G, channels: 3, background: '#888' } })
  .composite(imgs.map((im, i) => ({ input: im.b, left: G + (i % C) * (cw + G), top: G + Math.floor(i / C) * (ch + G) }))).jpeg({ quality: 70 }).toFile(out);
