// Capa de animaciones sobre el mapa (coordenadas 1000 x 1067, igual que data.js)
{
  const S = window.SPRITES, NS = 'http://www.w3.org/2000/svg';
  const mapa = document.getElementById('mapa');
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 1000 1067');
  svg.setAttribute('class', 'anim');
  svg.setAttribute('aria-hidden', 'true');
  mapa.insertBefore(svg, mapa.querySelector('img').nextSibling);

  const el = (tag, attrs, parent = svg) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent.appendChild(n); return n;
  };
  const img = (name, attrs = {}, parent = svg, centrar = false) => {
    const s = S[name];
    return el('image', Object.assign({ href: 'assets/sprites/' + name + '.png',
      x: centrar ? -s.w / 2 : s.x, y: centrar ? -s.h / 2 : s.y, width: s.w, height: s.h }, attrs), parent);
  };

  // --- Sol con rayos que giran ---
  const sol = el('g', { class: 'rayos', style: 'transform-origin:225.5px 122px' });
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, c = Math.cos(a), s = Math.sin(a);
    const p = { x1: 225.5 + c * 17, y1: 122 + s * 17, x2: 225.5 + c * 21.5, y2: 122 + s * 21.5 };
    el('line', Object.assign({ stroke: '#2b2840', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, p), sol);
    el('line', Object.assign({ stroke: '#fdd36a', 'stroke-width': 1.2, 'stroke-linecap': 'round' }, p), sol);
  }

  // --- Pájaro planeando ---
  const pj = el('g', { class: 'planear' }); img('pajaro', { class: 'aletear' }, pj);

  // --- Mariposa nueva que vuela por las montañas ---
  const mv = el('g');
  el('animateMotion', { dur: '14s', repeatCount: 'indefinite', rotate: '0',
    path: 'M150,175 C120,150 150,118 185,128 S205,175 170,190 S120,200 150,175 Z' }, mv);
  const alas = el('g', { class: 'alas' }, mv);
  el('ellipse', { cx: -3.6, cy: 0, rx: 3.8, ry: 2.6, fill: '#f5a3c7', stroke: '#2b2840', 'stroke-width': 0.9 }, alas);
  el('ellipse', { cx: 3.6, cy: 0, rx: 3.8, ry: 2.6, fill: '#f5a3c7', stroke: '#2b2840', 'stroke-width': 0.9 }, alas);
  el('line', { x1: 0, y1: -2.6, x2: 0, y2: 2.6, stroke: '#2b2840', 'stroke-width': 1.2, 'stroke-linecap': 'round' }, mv);

  // --- Laguna y piscina: ondas en el agua ---
  const onda = (cx, cy, r, d, dur) => {
    const e = el('ellipse', { cx, cy, rx: 1, ry: 0.5, fill: 'none', stroke: '#fff', 'stroke-width': 1.1, opacity: 0 });
    el('animate', { attributeName: 'rx', values: `1;${r}`, dur, begin: d, repeatCount: 'indefinite' }, e);
    el('animate', { attributeName: 'ry', values: `0.5;${r * 0.45}`, dur, begin: d, repeatCount: 'indefinite' }, e);
    el('animate', { attributeName: 'opacity', values: '0.9;0', dur, begin: d, repeatCount: 'indefinite' }, e);
  };
  onda(92, 610, 16, '0s', '3s'); onda(92, 610, 16, '1.5s', '3s'); onda(62, 596, 10, '0.7s', '2.6s');
  onda(171.6, 528.5, 8, '0s', '2.2s'); onda(191.6, 522, 8, '0.8s', '2.4s'); onda(206.3, 542.5, 8, '1.5s', '2.1s');

  // --- Fuente de la plaza: gotas ---
  [['M378.5,394 Q368,382 361,401', 0], ['M378.5,394 Q389,382 396,401', 0.45], ['M378.5,394 Q370,384 364,401', 0.9], ['M378.5,394 Q387,384 393,401', 1.3]]
    .forEach(([path, d]) => {
      const g = el('circle', { r: 1.3, fill: '#7cc8e8', stroke: '#2b2840', 'stroke-width': 0.4 });
      el('animateMotion', { path, dur: '1.6s', begin: d + 's', repeatCount: 'indefinite' }, g);
    });

  // --- Corazón de psicología que late ---
  img('corazon', { class: 'latido' });

  // --- Actor del teatro ---
  img('actor', { class: 'vaiven' });

  // --- Pista: carro y bicicleta dando vueltas ---
  const pista = (inicioArriba) => inicioArriba
    ? 'M588,512.2 L654.4,512.2 A56.8,56.8 0 0 1 654.4,625.8 L588,625.8 A56.8,56.8 0 0 1 588,512.2 Z'
    : 'M654.4,625.8 L588,625.8 A56.8,56.8 0 0 1 588,512.2 L654.4,512.2 A56.8,56.8 0 0 1 654.4,625.8 Z';
  const carro = el('g'); el('animateMotion', { path: pista(true), dur: '9s', repeatCount: 'indefinite' }, carro);
  img('carro', { class: 'motor' }, carro, true);
  const bici = el('g'); el('animateMotion', { path: pista(false), dur: '16s', repeatCount: 'indefinite' }, bici);
  img('bici', { class: 'pedal' }, bici, true);

  // --- Balón que pasa entre los jugadores ---
  const balon = el('g');
  el('animateMotion', { dur: '8s', repeatCount: 'indefinite', calcMode: 'spline',
    keyTimes: '0;0.2;0.4;0.6;0.8;1', keySplines: '.4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1',
    values: '347.8,547.9;379,563;366,590;331,599;310,551;347.8,547.9' }, balon);
  img('balon', { class: 'girar' }, balon, true);

  // --- Las personas de la comunidad ---
  for (let i = 0; i < 18; i++) {
    const p = img('persona' + i, { class: 'persona ' + (i % 3 === 1 ? 'saluda' : 'rebota'), 'data-i': i });
    p.style.animationDuration = (2.2 + (i % 4) * 0.35) + 's';
    p.style.animationDelay = (-i * 0.41) + 's';
  }

  // Salto cuando alguien toca a una persona
  window.saltarPersona = i => {
    const p = svg.querySelector(`.persona[data-i="${i}"]`); if (!p) return;
    p.classList.remove('salto'); void p.getBBox(); p.classList.add('salto');
    setTimeout(() => p.classList.remove('salto'), 900);
  };

  // Pausar / reanudar
  const reducir = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.setAnimaciones = on => {
    svg.classList.toggle('quieto', !on);
    try { on ? svg.unpauseAnimations() : svg.pauseAnimations(); } catch (e) {}
  };
  if (reducir) window.setAnimaciones(false);
  window.animacionesIniciales = !reducir;
}
