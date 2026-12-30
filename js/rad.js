// Das Horoskoprad als SVG, plus kleine Symbole
import { mod, ZSYM } from './astro.js';

const GOLD = '#c3c9d6';
export function stern(x, y, r, o = 1) {
  const p = Array.from({ length: 16 }, (_, i) => {
    const a = i * Math.PI / 8, k = i % 2 ? r * 0.16 : i % 4 ? r * 0.55 : r;
    return `${x + k * Math.sin(a)},${y - k * Math.cos(a)}`;
  });
  return `<polygon points="${p.join(' ')}" fill="${GOLD}" opacity="${o}"/>`;
}

const ICONS = {
  spark: '<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
  book: '<path d="M12 6c-2-1.6-5-2-9-1v14c4-1 7-.6 9 1 2-1.6 5-2 9-1V5c-4-1-7-.6-9 1zm0 0v14"/>',
  orbit: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9" stroke-dasharray="22 6"/><circle cx="18.5" cy="5.5" r="2"/>',
  pen: '<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8M4 12h2M10 12h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="10" cy="17" r="2"/>',
  home: '<path d="M4 11l8-7 8 7M6 10v10h12V10"/>',
  ask: '<circle cx="12" cy="12" r="8.5"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .900-1 1.700v.500M12 17v.100"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.400-7.500 10-7.500 10z"/>',
  expand: '<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>',
};
export const icon = n => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

export function rad(k, opt) {
  const s = 362, c = s / 2, R = c - 18;
  const basis = (k.achsen ? k.achsen.asc : 0) - (opt.dreh || 0);
  const pt = (l, r) => { const a = (180 + l - basis) * Math.PI / 180; return [c + r * Math.cos(a), c - r * Math.sin(a)]; };
  let h = `<svg class="rad" viewBox="0 0 ${s} ${s}" role="img" aria-label="Horoskoprad" style="overflow:visible"><defs><radialGradient id="grund"><stop offset="0" stop-color="#2a1630"/><stop offset=".55" stop-color="#111630"/><stop offset="1" stop-color="#0b0f22"/></radialGradient></defs>`;
  const kreis = (r, w, o, fill = 'none', col = GOLD) => { h += `<circle cx="${c}" cy="${c}" r="${r}" fill="${fill}" stroke="${col}" stroke-width="${w}" stroke-opacity="${o}"/>`; };
  const linie = (a, b, col, w, o) => { h += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${col}" stroke-width="${w}" opacity="${o}"/>`; };
  const text = (p, t, size, col) => { h += `<text class="sym" x="${p[0]}" y="${p[1]}" font-size="${size}" fill="${col}" text-anchor="middle" dominant-baseline="central">${t}\uFE0E</text>`; };
  const punkt = (p, r, col) => { h += `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${col}"/>`; };
  kreis(R + 5, 0.6, 0.35); kreis(R, 4, 0.18); kreis(R, 1.6, 1, 'url(#grund)');
  kreis(R * 0.915, R * 0.155, 0.5, 'none', '#4a2440'); kreis(R - 4, 0.6, 0.5); kreis(R * 0.835, 0.9, 0.9); kreis(R * 0.785, 0.6, 0.5); kreis(R * 0.47, 0.9, 0.7, '#0a0d1f'); kreis(R * 0.565, 0.5, 0.35);
  for (let i = 0; i < 360; i += 2) linie(pt(i, R * 0.835), pt(i, R * (i % 30 === 0 ? 0.785 : i % 10 === 0 ? 0.8 : 0.815)), GOLD, 0.6, 0.65);
  for (let i = 0; i < 12; i++) { linie(pt(i * 30, R * 0.835), pt(i * 30, R), GOLD, 0.9, 0.8); punkt(pt(i * 30, R), 2.6, GOLD); text(pt(i * 30 + 15, R * 0.918), ZSYM[i], 18, GOLD); }
  if (k.spitzen) {
    for (let i = 0; i < 12; i++) {
      const c1 = k.spitzen[i];
      linie(pt(c1, R * 0.47), pt(c1, R * 0.785), GOLD, 0.6, 0.3);
      text(pt(c1 + mod(k.spitzen[(i + 1) % 12] - c1) / 2, R * 0.518), String(i + 1), 8.5, '#aab1c2');
    }
    const { asc, mc } = k.achsen;
    for (const [l, n] of [[asc, 'AC'], [asc + 180, 'DC'], [mc, 'MC'], [mc + 180, 'IC']]) { linie(pt(l, R * 0.47), pt(l, R + 5), GOLD, 1.4, 0.95); text(pt(l, R + 13), n, 10, GOLD); }
  }
  if (opt.linien) for (const a of k.aspekte) {
    if (a.winkel === 0) continue;
    const col = a.art === 'spannung' ? '#e4687a' : '#7fa8ee';
    linie(pt(a.a.lon, R * 0.47), pt(a.b.lon, R * 0.47), col, 3, 0.14); linie(pt(a.a.lon, R * 0.47), pt(a.b.lon, R * 0.47), col, 1.1, a.orb < 3 ? 0.95 : 0.55);
  }
  h += stern(c, c, 15);
  // Planeten auseinanderschieben, damit sich die Zeichen nicht überdecken
  const sortiert = k.planeten.map(p => ({ ...p, rel: mod(p.lon - basis) })).sort((a, b) => a.rel - b.rel);
  const pos = sortiert.map(p => p.rel), n = pos.length, min = 9;
  for (let runde = 0; runde < 80; runde++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, d = mod(pos[j] - pos[i]);
    if (d < min) { pos[i] = mod(pos[i] - (min - d) / 2); pos[j] = mod(pos[j] + (min - d) / 2); }
  }
  sortiert.forEach((p, i) => {
    const wo = pos[i] + basis;
    punkt(pt(p.lon, R * 0.47), 2.4, '#e6ebf5');
    linie(pt(p.lon, R * 0.785), pt(p.lon, R * 0.755), '#e9edf5', 1.3, 1); linie(pt(p.lon, R * 0.755), pt(wo, R * 0.735), GOLD, 0.5, 0.6);
    const [tx, ty] = pt(wo, R * 0.69);
    h += `<g data-rad="${p.name}" role="button" aria-label="${p.name}"><circle cx="${tx}" cy="${ty}" r="13" fill="transparent"/>`;
    text([tx, ty], p.sym, 18, '#edf0f8');
    h += '</g>';
    if (opt.grade) text(pt(wo, R * 0.608), Math.floor(mod(p.lon) % 30) + '°', 8.5, '#a4a9b6');
  });
  // Zusatzpunkte klein am inneren Kreis
  for (const p of k.punkte || []) {
    punkt(pt(p.lon, R * 0.47), 1.8, '#c9a0b4');
    text(pt(p.lon, R * 0.43), p.sym, 9.5, '#c9a0b4');
  }
  return h + '</svg>';
}
