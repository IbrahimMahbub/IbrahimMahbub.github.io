/* Procedural cover art (used by _build/build.mjs to pre-render SVG covers). */
(function (g) {
  /* ---------- Procedural cover art (shared by blog + work pages) ---------- */
  function rng(seed) { let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  g.IM_cover = function (type, pal, seed, opts = {}) {
    const [c1, c2, ac] = pal; const r = rng(seed || type); const W = 640, H = 440;
    const light = opts.light;
    const stroke = light ? '#0A0A0B' : '#FFFFFF';
    let s = `<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g-${seed}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="r-${seed}" cx="${0.6 + r() * 0.3}" cy="${0.15 + r() * 0.3}" r=".7"><stop offset="0" stop-color="${ac}" stop-opacity=".35"/><stop offset="1" stop-color="${ac}" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g-${seed})"/><rect width="${W}" height="${H}" fill="url(#r-${seed})"/>`;
    if (type === 'net') {
      const L = [80, 220, 360, 500, 600].map((x, i) => [x, Array.from({ length: 2 + Math.floor(r() * 3) }, () => 60 + r() * 320)]);
      for (let i = 0; i < L.length - 1; i++) for (const a of L[i][1]) for (const b of L[i + 1][1]) s += `<line x1="${L[i][0]}" y1="${a}" x2="${L[i + 1][0]}" y2="${b}" stroke="${stroke}" stroke-opacity=".1"/>`;
      let d = ''; L.forEach(([x, ys], i) => (d += (i ? 'L' : 'M') + x + ' ' + ys[0]));
      s += `<path d="${d}" fill="none" stroke="${ac}" stroke-width="2.5"/>`;
      L.forEach(([x, ys]) => ys.forEach((y, j) => (s += j === 0 ? `<circle cx="${x}" cy="${y}" r="16" fill="${ac}" fill-opacity=".18"/><circle cx="${x}" cy="${y}" r="7" fill="${ac}"/>` : `<circle cx="${x}" cy="${y}" r="6" fill="${c1}" stroke="${stroke}" stroke-opacity=".5" stroke-width="1.5"/>`)));
    } else if (type === 'blueprint') {
      for (let i = 0; i < 4; i++) s += `<rect x="24" y="${40 + i * 90}" width="592" height="78" rx="14" fill="${stroke}" fill-opacity="${i % 2 ? 0.03 : 0.05}"/>`;
      s += `<line x1="24" y1="214" x2="616" y2="214" stroke="${ac}" stroke-opacity=".7" stroke-dasharray="6 6"/>`;
      const pts = Array.from({ length: 6 }, (_, i) => [110 + i * 92, 79 + Math.floor(r() * 4) * 90]);
      let d = `M ${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const mx = (x0 + x1) / 2; d += ` C ${mx} ${y0}, ${mx} ${y1}, ${x1} ${y1}`; }
      s += `<path d="${d}" fill="none" stroke="${ac}" stroke-width="2.5"/>`;
      pts.forEach(([x, y], i) => (s += `<rect x="${x - 24}" y="${y - 17}" width="48" height="34" rx="10" fill="${i === 3 ? ac : c1}" stroke="${ac}" stroke-opacity="${i === 3 ? 1 : 0.5}"/>`));
    } else if (type === 'ui') {
      s += `<rect x="120" y="50" width="400" height="340" rx="24" fill="${light ? '#FFFFFF' : '#0A0A0B'}" fill-opacity="${light ? 1 : 0.6}" stroke="${stroke}" stroke-opacity=".12"/>`;
      s += `<rect x="144" y="76" width="120" height="12" rx="6" fill="${stroke}" fill-opacity=".25"/><circle cx="488" cy="82" r="12" fill="${ac}"/>`;
      for (let i = 0; i < 3; i++) { const y = 116 + i * 82; s += `<rect x="144" y="${y}" width="352" height="66" rx="16" fill="${stroke}" fill-opacity="${i === 1 ? 0.12 : 0.05}"/><rect x="160" y="${y + 16}" width="34" height="34" rx="10" fill="${i === 1 ? ac : stroke}" fill-opacity="${i === 1 ? 1 : 0.15}"/><rect x="208" y="${y + 20}" width="${120 + r() * 120}" height="10" rx="5" fill="${stroke}" fill-opacity=".3"/><rect x="208" y="${y + 38}" width="${60 + r() * 80}" height="8" rx="4" fill="${stroke}" fill-opacity=".15"/>`; }
      s += `<rect x="144" y="360" width="160" height="14" rx="7" fill="${ac}"/>`;
    } else if (type === 'hex') {
      for (let i = 0; i < 12; i++) s += `<rect x="${-60 + r() * 400}" y="${20 + i * 34}" width="${100 + r() * 300}" height="3" rx="1.5" fill="#fff" fill-opacity="${0.05 + r() * 0.12}" transform="rotate(-12 320 220)"/>`;
      const hx = (cx, cy, R) => Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 3 * k - Math.PI / 2; return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`; }).join(' ');
      s += `<polygon points="${hx(320, 220, 150)}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><polygon points="${hx(320, 220, 118)}" fill="#0A0A0B"/><polygon points="${hx(320, 220, 118)}" fill="none" stroke="${ac}" stroke-width="4"/>`;
      s += opts.glyph === 'star' ? `<polygon points="${Array.from({ length: 10 }, (_, k) => { const a = Math.PI / 5 * k - Math.PI / 2, R = k % 2 ? 30 : 70; return `${(320 + R * Math.cos(a)).toFixed(1)},${(220 + R * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="${ac}"/>` : `<path d="M338 130 L282 232 L318 232 L298 312 L362 200 L326 200 L346 130 Z" fill="${ac}"/>`;
    } else if (type === 'rings') {
      for (let i = 1; i < 7; i++) s += `<circle cx="320" cy="220" r="${i * 34}" fill="none" stroke="${stroke}" stroke-opacity="${0.06 + i * 0.02}"/>`;
      for (let i = 0; i < 6; i++) { const a = r() * Math.PI * 2, R = 68 + Math.floor(r() * 5) * 34; s += `<circle cx="${320 + R * Math.cos(a)}" cy="${220 + R * Math.sin(a)}" r="${i === 0 ? 10 : 6}" fill="${i === 0 ? ac : stroke}" fill-opacity="${i === 0 ? 1 : 0.6}"/>`; }
      s += `<circle cx="320" cy="220" r="30" fill="${ac}"/><circle cx="320" cy="220" r="52" fill="${ac}" fill-opacity=".15"/>`;
    } else if (type === 'bars') {
      const n = 12; for (let i = 0; i < n; i++) { const h = 60 + r() * 240; s += `<rect x="${70 + i * 42}" y="${360 - h}" width="26" height="${h}" rx="8" fill="${i === 7 ? ac : stroke}" fill-opacity="${i === 7 ? 1 : 0.14}"/>`; }
      let d = ''; for (let i = 0; i < n; i++) d += (i ? 'L' : 'M') + (83 + i * 42) + ' ' + (110 + r() * 120);
      s += `<path d="${d}" fill="none" stroke="${ac}" stroke-width="2.5"/><line x1="60" y1="360" x2="580" y2="360" stroke="${stroke}" stroke-opacity=".2"/>`;
    } else if (type === 'waves') {
      for (let k = 0; k < 9; k++) { let d = `M -20 ${120 + k * 26}`; for (let x = 0; x <= 680; x += 40) d += ` Q ${x + 20} ${120 + k * 26 + Math.sin((x + k * 30) / 70) * 40} ${x + 40} ${120 + k * 26}`; s += `<path d="${d}" fill="none" stroke="${k === 4 ? ac : stroke}" stroke-opacity="${k === 4 ? 1 : 0.15}" stroke-width="${k === 4 ? 2.5 : 1.2}"/>`; }
    } else if (type === 'flow') {
      const nodes = [[110, 120], [110, 320], [320, 220], [530, 120], [530, 320]];
      [[0, 2], [1, 2], [2, 3], [2, 4]].forEach(([a, b]) => { const [x0, y0] = nodes[a], [x1, y1] = nodes[b]; const mx = (x0 + x1) / 2; s += `<path d="M ${x0 + 60} ${y0} C ${mx} ${y0}, ${mx} ${y1}, ${x1 - 60} ${y1}" fill="none" stroke="${b === 3 || a === 0 ? ac : stroke}" stroke-opacity="${b === 3 || a === 0 ? 1 : 0.3}" stroke-width="2"/>`; });
      nodes.forEach(([x, y], i) => (s += `<rect x="${x - 60}" y="${y - 30}" width="120" height="60" rx="16" fill="${i === 2 ? ac : c1}" stroke="${stroke}" stroke-opacity=".2"/><rect x="${x - 40}" y="${y - 5}" width="${50 + (i * 7) % 30}" height="10" rx="5" fill="${i === 2 ? '#0A0A0B' : stroke}" fill-opacity="${i === 2 ? 0.8 : 0.3}"/>`));
    } else if (type === 'type') {
      s += `<text x="60" y="300" font-family="Instrument Serif" font-style="italic" font-size="260" fill="${light ? '#0A0A0B' : '#F4F4EF'}" letter-spacing="-8">${opts.word || 'Aa'}</text><circle cx="540" cy="110" r="40" fill="${ac}"/>`;
    }
    if (opts.label) s += `<text x="28" y="${H - 28}" font-family="Geist Mono" font-size="13" letter-spacing="1" fill="${light ? '#0A0A0B' : '#F4F4EF'}" fill-opacity=".6">${opts.label}</text>`;
    return s + '</svg>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
