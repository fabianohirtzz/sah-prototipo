/* Desenha o feixe florido do incenso (lavanda, pétalas de rosa, ervas, camomila)
   de forma procedural dentro do SVG do hero. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const bits = document.getElementById('bundleBits');
  const sand = document.getElementById('sandSpecks');
  if (!bits) return;

  // PRNG determinístico pra o desenho ficar sempre igual
  let seed = 20261201;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const el = (tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };

  const lav = ['#5b5276', '#6d6390', '#4a4362', '#7e73a3', '#403a55', '#655b80'];
  const rose = ['#8e2c42', '#a8465a', '#74233a', '#b85b6c'];
  const herb = ['#5a6533', '#6b7240', '#47512a', '#7c7a48', '#5e5a36'];
  const cham = ['#c9a443', '#d9b862', '#b88d2f'];
  const dark = ['#3a2c22', '#4a3829', '#2a2019', '#5a4634'];

  // feixe: largura ~ entre 172 e 248, de y=150 a 472
  const frag = document.createDocumentFragment();
  const N = 1100;
  for (let i = 0; i < N; i++) {
    const y = 160 + rnd() * 316;
    // perfil levemente afinado no topo
    const t = (y - 150) / 320;
    const half = 26 + 9 * Math.min(1, t * 2.2);
    const x = 210 + (rnd() * 2 - 1) * half * 1.05;
    // proporções: muita lavanda e erva escura, pouca rosa (como os feixes reais)
    const r0 = rnd();
    const r = r0 < 0.46 ? 0.1 : r0 < 0.58 ? 0.5 : r0 < 0.84 ? 0.7 : r0 < 0.89 ? 0.9 : 0.99;
    const rot = Math.floor(rnd() * 180);
    let n;
    if (r < 0.42) {
      // botão de lavanda
      n = el('ellipse', { cx: x.toFixed(1), cy: y.toFixed(1), rx: (2.2 + rnd() * 1.8).toFixed(1), ry: (1.2 + rnd() * 0.8).toFixed(1), fill: pick(lav), transform: `rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})` });
    } else if (r < 0.66) {
      // pétala de rosa (forma irregular)
      const s = 0.6 + rnd() * 0.9;
      n = el('path', { d: `M0 0 c${4 * s} ${-4 * s} ${10 * s} ${-3 * s} ${11 * s} ${1 * s} c${-3 * s} ${4 * s} ${-9 * s} ${4 * s} ${-11 * s} ${-1 * s}z`, fill: pick(rose), transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})`, opacity: (0.8 + rnd() * 0.2).toFixed(2) });
    } else if (r < 0.86) {
      // ervas / folhinhas
      n = el('ellipse', { cx: x.toFixed(1), cy: y.toFixed(1), rx: (3 + rnd() * 3).toFixed(1), ry: (0.7 + rnd() * 0.6).toFixed(1), fill: pick(herb), transform: `rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})` });
    } else if (r < 0.94) {
      n = el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (1 + rnd() * 1.6).toFixed(1), fill: pick(cham) });
    } else {
      n = el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (0.8 + rnd() * 1.4).toFixed(1), fill: pick(dark) });
    }
    frag.appendChild(n);
  }
  bits.appendChild(frag);

  // grãos de areia no prato
  if (sand) {
    const f2 = document.createDocumentFragment();
    for (let i = 0; i < 140; i++) {
      const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd());
      const x = 210 + Math.cos(a) * 122 * rr, y = 611 + Math.sin(a) * 18 * rr;
      f2.appendChild(el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (0.5 + rnd() * 0.9).toFixed(1), fill: rnd() < 0.5 ? '#b99d70' : '#f4ead3', opacity: '.8' }));
    }
    sand.appendChild(f2);
  }
})();
