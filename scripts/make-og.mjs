// Generates public/og.png (1200x630), public/apple-touch-icon.png and public/favicon.svg
// from the stand-in mark. Run: npm run og. Replace the mark here when the final logo exists.
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const leaf = 'M20 76C20 40 44 20 76 20C76 52 56 76 20 76ZM44 32H52V44H64V52H52V64H44V52H32V44H44Z';
const mark = (bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="22" fill="${bg}"/><path fill="#1F5D4C" fill-rule="evenodd" d="${leaf}"/></svg>`;
writeFileSync('public/favicon.svg', mark('#FBF8F3'));
await sharp(Buffer.from(mark('#FBF8F3')), { density: 300 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#FBF8F3"/>
<rect x="0" y="0" width="1200" height="14" fill="#0F2A22"/>
<rect x="72" y="150" width="64" height="3" fill="#B08A3E"/>
<g transform="translate(72 52) scale(1.0)"><svg width="72" height="72" viewBox="0 0 96 96"><path fill="#1F5D4C" fill-rule="evenodd" d="${leaf}"/></svg></g>
<text x="160" y="104" font-family="Georgia, 'DejaVu Serif', serif" font-size="40" fill="#1B211C">Ubwenge Lab</text>
<text font-family="Georgia, 'DejaVu Serif', serif" font-size="68" fill="#1B211C" letter-spacing="-1.5">
<tspan x="72" y="260">Finding medicine and care</tspan><tspan x="72" y="340">in Rwanda should not</tspan><tspan x="72" y="420">take a day.</tspan></text>
<text x="72" y="520" font-family="Arial, 'DejaVu Sans', sans-serif" font-size="30" fill="#565D54">E-Vuze · healthcare access for Rwanda</text>
<rect x="0" y="616" width="1200" height="14" fill="#B08A3E"/>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og.png');
