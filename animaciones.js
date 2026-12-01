// Capa de animaciones sobre el mapa (coordenadas 1000 x 1067, igual que data.js)
{
  const S = window.SPRITES, NS = 'http://www.w3.org/2000/svg';
  const mapa = document.getElementById('mapa');
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 1000 1067');
  svg.setAttribute('class', 'anim cargando');
  svg.setAttribute('aria-hidden', 'true');
  mapa.insertBefore(svg, mapa.querySelector('img').nextSibling);

  const el = (tag, attrs = {}, parent = svg) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent.appendChild(n); return n;
  };
  // Imagen recortada dentro de dos grupos: uno para la entrada, otro para el movimiento continuo
  const pieza = (name, clase, parent = svg, retraso = 0) => {
    const s = S[name];
    const g1 = el('g', { class: 'entra', style: `animation-delay:${retraso}s` }, parent);
    const g2 = el('g', { class: clase || '' }, g1);
    el('image', { href: 'assets/sprites/' + name + '.png', x: s.x, y: s.y, width: s.w, height: s.h }, g2);
    return g2;
  };
  const centrada = (name, parent) => {
    const s = S[name];
    return el('image', { href: 'assets/sprites/' + name + '.png', x: -s.w / 2, y: -s.h / 2, width: s.w, height: s.h }, parent);
  };
  const defs = el('defs');
  const clip = el('clipPath', { id: 'cieloNat' }, defs);
  el('rect', { x: 18, y: 92, width: 234, height: 197, rx: 10 }, clip);

  // ---------- Río que fluye ----------
  const R = window.RIO || [];
  const tramos = []; let t = [];
  R.forEach((p, i) => { if (i && p[1] - R[i - 1][1] > 14) { tramos.push(t); t = []; } t.push(p); });
  if (t.length) tramos.push(t);
  const suave = pts => pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ',' + p[1]).join(' ');
  tramos.filter(t => t.length > 2).forEach(t => {
    [[-0.22, '0s', '3 9'], [0.22, '-1.1s', '2 12']].forEach(([f, d, dash]) => {
      el('path', { d: suave(t.map(p => [+(p[0] + f * p[2]).toFixed(1), p[1]])), class: 'corriente',
        fill: 'none', stroke: '#fff', 'stroke-width': 1.1, 'stroke-linecap': 'round', 'stroke-dasharray': dash,
        style: `animation-delay:${d}` });
    });
  });

  // ---------- Nubes en el cielo ----------
  const cielo = el('g', { 'clip-path': 'url(#cieloNat)' });
  [[30, 128, 1, '0s', 38], [140, 112, 0.8, '-14s', 46], [80, 150, 0.65, '-27s', 52]].forEach(([x, y, k, d, dur]) => {
    const g = el('g', { class: 'nube', style: `animation-duration:${dur}s;animation-delay:${d}` }, cielo);
    const n = el('g', { transform: `translate(${x},${y}) scale(${k})` }, g);
    el('path', { d: 'M0,10 a6,6 0 0 1 6,-7 a8,8 0 0 1 14,-2 a6,6 0 0 1 10,5 a5,5 0 0 1 0,10 h-30 a4,4 0 0 1 0,-6 z',
      fill: '#fff', stroke: '#2b2840', 'stroke-width': 1.1, 'stroke-linejoin': 'round', opacity: .95 }, n);
  });

  // ---------- Sol con rayos ----------
  const sol = el('g', { class: 'rayos' });
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, c = Math.cos(a), s = Math.sin(a);
    const p = { x1: 225.5 + c * 17, y1: 122 + s * 17, x2: 225.5 + c * 21.5, y2: 122 + s * 21.5 };
    el('line', Object.assign({ stroke: '#2b2840', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, p), sol);
    el('line', Object.assign({ stroke: '#fdd36a', 'stroke-width': 1.2, 'stroke-linecap': 'round' }, p), sol);
  }

  // ---------- Árboles y animal ----------
  for (let i = 0; i < 6; i++) pieza('arbol' + i, 'mece', svg, 0.2 + i * 0.05).style.animationDelay = (-i * 0.7) + 's';
  pieza('oveja', 'pasea', svg, 0.4);

  // ---------- Lugares (edificios) ----------
  const lugares = {};
  Object.keys(S).filter(k => k.startsWith('lugar')).forEach((k, i) => {
    const g = pieza(k, 'respira', svg, 0.15 + i * 0.04);
    g.style.animationDelay = (-i * 0.53) + 's';
    lugares[S[k].nombre] = g;
  });

  // ---------- Burbujas del mural ----------
  for (let i = 0; i < 3; i++) pieza('burbuja' + i, 'flota', svg, 1 + i * 0.15).style.animationDelay = (-i * 1.3) + 's';

  // ---------- Fuente: gotas ----------
  [['M378.5,394 Q368,382 361,401', 0], ['M378.5,394 Q389,382 396,401', 0.45], ['M378.5,394 Q370,384 364,401', 0.9], ['M378.5,394 Q387,384 393,401', 1.3]]
    .forEach(([path, d]) => {
      const g = el('circle', { r: 1.3, fill: '#7cc8e8', stroke: '#2b2840', 'stroke-width': 0.4 });
      el('animateMotion', { path, dur: '1.6s', begin: d + 's', repeatCount: 'indefinite' }, g);
    });

  // ---------- Agua: ondas ----------
  const onda = (cx, cy, r, d, dur) => {
    const e = el('ellipse', { cx, cy, rx: 1, ry: 0.5, fill: 'none', stroke: '#fff', 'stroke-width': 1.1, opacity: 0 });
    el('animate', { attributeName: 'rx', values: `1;${r}`, dur, begin: d, repeatCount: 'indefinite' }, e);
    el('animate', { attributeName: 'ry', values: `0.5;${r * 0.45}`, dur, begin: d, repeatCount: 'indefinite' }, e);
    el('animate', { attributeName: 'opacity', values: '0.9;0', dur, begin: d, repeatCount: 'indefinite' }, e);
  };
  onda(92, 610, 16, '0s', '3s'); onda(92, 610, 16, '1.5s', '3s'); onda(62, 596, 10, '0.7s', '2.6s');
  onda(171.6, 528.5, 8, '0s', '2.2s'); onda(191.6, 522, 8, '0.8s', '2.4s'); onda(206.3, 542.5, 8, '1.5s', '2.1s');

  // ---------- Detalles que viven sobre los edificios ----------
  pieza('corazon', 'latido', svg, 1.2);
  pieza('actor', 'vaiven', svg, 1.2);

  // ---------- Pista ----------
  const pista = arriba => arriba
    ? 'M588,512.2 L654.4,512.2 A56.8,56.8 0 0 1 654.4,625.8 L588,625.8 A56.8,56.8 0 0 1 588,512.2 Z'
    : 'M654.4,625.8 L588,625.8 A56.8,56.8 0 0 1 588,512.2 L654.4,512.2 A56.8,56.8 0 0 1 654.4,625.8 Z';
  [0.25, 0.5, 0.75].forEach((d, i) => {   // humito del carro
    const h = el('circle', { r: 2, fill: '#fff', stroke: '#2b2840', 'stroke-width': 0.5, opacity: 0 });
    el('animateMotion', { path: pista(true), dur: '9s', begin: `-${d * 0.35}s`, repeatCount: 'indefinite' }, h);
    el('animate', { attributeName: 'opacity', values: '0;.8;0', dur: '0.6s', begin: `${i * 0.2}s`, repeatCount: 'indefinite' }, h);
    el('animate', { attributeName: 'r', values: '1;3.2', dur: '0.6s', begin: `${i * 0.2}s`, repeatCount: 'indefinite' }, h);
  });
  const carro = el('g'); el('animateMotion', { path: pista(true), dur: '9s', repeatCount: 'indefinite' }, carro);
  el('g', { class: 'motor' }, carro).appendChild(centrada('carro', svg));
  const bici = el('g'); el('animateMotion', { path: pista(false), dur: '16s', repeatCount: 'indefinite' }, bici);
  const bm = el('g', { class: 'pedal' }, bici); bm.appendChild(centrada('bici', svg));

  // ---------- Balón ----------
  const balon = el('g');
  el('animateMotion', { dur: '8s', repeatCount: 'indefinite', calcMode: 'spline',
    keyTimes: '0;0.2;0.4;0.6;0.8;1', keySplines: '.4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1',
    values: '347.8,547.9;379,563;366,590;331,599;310,551;347.8,547.9' }, balon);
  const bg = el('g', { class: 'girar' }, balon); bg.appendChild(centrada('balon', svg));

  // ---------- Pájaro y mariposa ----------
  const pj = el('g', { class: 'planear' }); const pjs = S.pajaro;
  el('image', { href: 'assets/sprites/pajaro.png', x: pjs.x, y: pjs.y, width: pjs.w, height: pjs.h, class: 'aletear' }, pj);
  const mv = el('g');
  el('animateMotion', { dur: '14s', repeatCount: 'indefinite', path: 'M150,175 C120,150 150,118 185,128 S205,175 170,190 S120,200 150,175 Z' }, mv);
  const alas = el('g', { class: 'alas' }, mv);
  el('ellipse', { cx: -3.6, cy: 0, rx: 3.8, ry: 2.6, fill: '#f5a3c7', stroke: '#2b2840', 'stroke-width': 0.9 }, alas);
  el('ellipse', { cx: 3.6, cy: 0, rx: 3.8, ry: 2.6, fill: '#f5a3c7', stroke: '#2b2840', 'stroke-width': 0.9 }, alas);
  el('line', { x1: 0, y1: -2.6, x2: 0, y2: 2.6, stroke: '#2b2840', 'stroke-width': 1.2, 'stroke-linecap': 'round' }, mv);

  // ---------- Personas ----------
  const personas = [];
  for (let i = 0; i < 18; i++) {
    const g = pieza('persona' + i, 'persona ' + (i % 3 === 1 ? 'saluda' : 'rebota'), svg, 0.6 + i * 0.05);
    g.style.animationDuration = (2.2 + (i % 4) * 0.35) + 's';
    g.style.animationDelay = (-i * 0.41) + 's';
    personas.push(g);
  }

  // ---------- Voces del mural: notas que se mecen, con su chinche ----------
  const notas = [];
  const chinches = ['#e5679a', '#5b8fd6', '#2aa6a0', '#d9a520', '#8a63c9', '#e58a3c'];
  for (let i = 0; i < 18; i++) {
    const s = S['nota' + i];
    const g = pieza('nota' + i, 'nota', svg, 0.9 + i * 0.05);
    g.style.animationDuration = (3.2 + (i % 5) * 0.4) + 's';
    g.style.animationDelay = (-i * 0.6) + 's';
    const cx = s.x + s.w / 2, cy = s.y + 6;
    el('circle', { cx, cy: cy + 1.2, r: 3.4, fill: 'rgba(0,0,0,.18)' }, g);
    el('circle', { cx, cy, r: 3.4, fill: chinches[i % 6], stroke: '#2b2840', 'stroke-width': 0.9 }, g);
    el('circle', { cx: cx - 1, cy: cy - 1, r: 1, fill: '#fff', opacity: 0.8 }, g);
    notas.push(g);
  }
  pieza('credito', '', svg, 1.6);

  // ---------- Reacciones al tocar ----------
  const golpe = (g, clase, ms) => { if (!g) return; g.classList.remove(clase); void g.getBBox(); g.classList.add(clase); setTimeout(() => g.classList.remove(clase), ms); };
  const chispas = (x, y, color) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.4, d = 14 + Math.random() * 10;
      const forma = i % 2 ? el('circle', { cx: x, cy: y, r: 1.8, fill: color, stroke: '#2b2840', 'stroke-width': 0.5 })
        : el('path', { d: `M${x},${y - 3} L${x + 1},${y - 1} L${x + 3},${y} L${x + 1},${y + 1} L${x},${y + 3} L${x - 1},${y + 1} L${x - 3},${y} L${x - 1},${y - 1} Z`, fill: '#ffd45c', stroke: '#2b2840', 'stroke-width': 0.4 });
      forma.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(.3)`, opacity: 0 }],
        { duration: 700 + Math.random() * 200, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => forma.remove();
    }
  };
  window.ANIM = {
    persona: i => golpe(personas[i], 'salto', 900),
    nota: i => golpe(notas[i], 'despega', 900),
    lugar: (nombre, color, box) => {
      golpe(lugares[nombre], 'rebote', 750);
      if (box) chispas((box[0] + box[2]) / 2, box[1] + 8, color || '#ff5a8a');
    }
  };

  // Pausar / reanudar
  const reducir = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.setAnimaciones = on => {
    svg.classList.toggle('quieto', !on);
    try { on ? svg.unpauseAnimations() : svg.pauseAnimations(); } catch (e) {}
  };
  if (reducir) { svg.classList.remove('cargando'); window.setAnimaciones(false); }
  else requestAnimationFrame(() => setTimeout(() => svg.classList.remove('cargando'), 50));
  window.animacionesIniciales = !reducir;
}
