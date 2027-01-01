// Generates public/og.png (1200x630), public/apple-touch-icon.png and public/favicon.svg
// from the stand-in mark. Run: npm run og. Replace the mark here when the final logo exists.
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const leaf = 'M20 76C20 40 44 20 76 20C76 52 56 76 20 76ZM44 32H52V44H64V52H52V64H44V52H32V44H44Z';
const U = 'M 6.688 0.704 L -0.124 1.094 0.243 76.797 C 0.573 144.947, 0.783 153.093, 2.341 158.439 C 10.766 187.334, 28.583 204.670, 58.121 212.712 C 68.348 215.496, 93.883 215.212, 105 212.189 C 126.973 206.215, 145.776 190.564, 154.092 171.326 C 160.532 156.428, 160.367 158.784, 160.760 76 L 161.119 0.500 125.809 0.189 C 106.389 0.018, 89.934 0.272, 89.241 0.753 C 88.250 1.442, 88.038 13.210, 88.241 56.064 L 88.500 110.500 96.500 110.500 L 104.500 110.500 104.760 63.797 L 105.020 17.093 121.369 16.797 C 130.360 16.633, 138.474 16.649, 139.398 16.831 C 140.956 17.138, 141.058 22.108, 140.789 84.831 L 140.500 152.500 137.921 159.120 C 128.956 182.135, 110.995 195.005, 85.506 196.676 C 59.332 198.393, 37.268 187.360, 26.716 167.278 C 20.002 154.502, 20.031 154.875, 20.015 82.206 L 20 16.912 27.250 17.206 L 34.500 17.500 34.646 80 L 34.793 142.500 57.646 163.235 C 70.216 174.639, 80.950 183.963, 81.500 183.956 C 82.050 183.949, 85.221 181.369, 88.547 178.222 C 91.873 175.075, 102.110 165.789, 111.297 157.586 L 128 142.671 128.217 93.836 C 128.336 66.976, 128.448 42.188, 128.467 38.750 L 128.500 32.500 120.500 32.500 L 112.500 32.500 112 84.114 L 111.500 135.729 97.147 148.614 C 89.253 155.701, 82.164 161.500, 81.394 161.500 C 80.624 161.500, 73.470 155.703, 65.497 148.617 C 53.839 138.257, 50.998 135.222, 50.989 133.117 C 50.984 131.678, 50.871 101.250, 50.739 65.500 L 50.500 0.500 32 0.407 C 21.825 0.356, 10.435 0.489, 6.688 0.704 M 0.474 72 C 0.474 111.325, 0.598 127.412, 0.750 107.750 C 0.901 88.088, 0.901 55.913, 0.750 36.250 C 0.598 16.587, 0.474 32.675, 0.474 72';
const mark = (bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="22" fill="${bg}"/><g transform="translate(24.2 16) scale(0.2977)"><path fill="#1B211C" d="${U}"/></g></svg>`;
writeFileSync('public/favicon.svg', mark('#FBF8F3'));
await sharp(Buffer.from(mark('#FBF8F3')), { density: 300 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#0F2A22"/>
<circle cx="1080" cy="640" r="380" fill="none" stroke="#D8BC7E" stroke-opacity=".3" stroke-width="2"/>
<circle cx="1080" cy="640" r="260" fill="none" stroke="#D8BC7E" stroke-opacity=".3" stroke-width="2"/>
<circle cx="1080" cy="640" r="140" fill="none" stroke="#D8BC7E" stroke-opacity=".3" stroke-width="2"/>
<g transform="translate(72 52) scale(0.2791)"><path fill="#F4EFE4" d="${U}"/></g>
<text x="150" y="104" font-family="Georgia, 'DejaVu Serif', serif" font-size="40" fill="#F4EFE4">Ubwenge Lab</text>
<text font-family="Georgia, 'DejaVu Serif', serif" font-size="112" fill="#F4EFE4" letter-spacing="-3">
<tspan x="72" y="330">Find medicine.</tspan></text>
<text font-family="Georgia, 'DejaVu Serif', serif" font-style="italic" font-size="112" fill="#D8BC7E" letter-spacing="-3"><tspan x="150" y="450">Skip the walk.</tspan></text>
<text x="72" y="540" font-family="Arial, 'DejaVu Sans', sans-serif" font-size="30" fill="#C9D3CB">E-Vuze · in beta on staging · Kigali, Rwanda</text>
<rect x="0" y="616" width="1200" height="14" fill="#B08A3E"/>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og.png');
