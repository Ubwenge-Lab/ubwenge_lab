// Seeded ridge lines: the recurring "thousand hills" device.
function rng(s: number) {
  return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s ^= s >>> 16) >>> 0) / 4294967296);
}
/** A closed filled ridge path in a 1600x430 space (bottom edge at H). */
export function ridgePath(seed: number, base: number, amp: number, H = 430, closed = true): string {
  const r = rng(seed);
  const f = [1, 2, 3, 5].map((k) => [k * (0.0035 + r() * 0.002), r() * 6.28, 1 / k] as const);
  let d = '';
  for (let x = -20; x <= 1620; x += 16) {
    let y = 0;
    for (const [k, p, a] of f) y += Math.sin(x * k + p) * a;
    d += `${d ? 'L' : 'M'}${x} ${(base - y * amp).toFixed(1)} `;
  }
  return closed ? d + `L1620 ${H} L-20 ${H}Z` : d;
}
