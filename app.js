/* App de idiomas. construir.py mete aquí dentro los mismos juegos de las guías (scripts/guia-interactiva/idioma.js), así
   que un arreglo en un juego sirve para la app y para las guías.
   Pantallas: #/ (escoger idioma), #/en (nivel), #/en/a0 (ruta), #/en/a0/leccion/<misión>/<rato>, /repaso y /ajustes.
   Cada idioma tiene su piel (data-piel en <html>) y su avance aparte; el archivo del curso se carga al entrar. */
(function () {
  const CURSOS = window.CURSOS, $ = (s, r) => (r || document).querySelector(s), vista = $('#vista');
  const el = (tag, attrs, ...hijos) => {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    hijos.flat().forEach(h => { if (h != null) e.append(h.nodeType ? h : document.createTextNode(h)); });
    return e;
  };
  // cada idioma tiene un paisaje que crece con las palabras que ya entraron al repaso: es el único «puntaje»
  const svg = (n, que, dentro) => `<svg viewBox="0 0 200 150" class="paisaje" role="img" aria-label="${que}: ${n} palabras y frases">${dentro}</svg>`;
  const ESCENAS = {
    bonsai(n) {
      const nubes = [[100, 62, 26, 13], [66, 84, 24, 11], [134, 78, 24, 11], [88, 44, 20, 10], [48, 66, 17, 9], [152, 60, 17, 9], [112, 32, 17, 9], [74, 60, 16, 8], [126, 50, 16, 8]], k = Math.min(nubes.length, n ? 1 + Math.floor(n / 5) : 0);
      return svg(n, 'Tu bonsái', `<circle cx="158" cy="30" r="17" fill="#efe0bb" opacity=".9"/><path d="M96 124c4-14-8-20-4-34 3-11 12-13 10-27" fill="none" stroke="#7a5638" stroke-width="7" stroke-linecap="round"/>
        ${k > 1 ? '<path d="M93 96c-8-3-16-3-24-9" fill="none" stroke="#7a5638" stroke-width="4" stroke-linecap="round"/>' : ''}${k > 2 ? '<path d="M99 84c10 0 20-1 30-5" fill="none" stroke="#7a5638" stroke-width="4" stroke-linecap="round"/>' : ''}
        ${k ? nubes.slice(0, k).map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#2f5a41"/><ellipse cx="${x - 2}" cy="${y - 3}" rx="${a * 0.75}" ry="${b * 0.6}" fill="#4d8460"/>`).join('') : '<path d="M102 62c-1-8 5-13 12-13-1 8-6 13-12 13z" fill="#8fc7a6"/><path d="M102 64c-2-6-8-9-14-7 2 6 8 9 14 7z" fill="#4d8460"/>'}
        <path d="M62 124h72l-7 18H69z" fill="#4a3226"/><rect x="58" y="120" width="80" height="7" rx="2" fill="#6a4a36"/>`);
    },
    nuevayork(n) {   // cada palabra enciende ventanas
      const torres = [[4, 62, 22], [28, 44, 20], [50, 70, 18], [70, 30, 22], [94, 54, 18], [114, 20, 20], [136, 58, 22], [160, 40, 18], [180, 66, 16]], v = [];
      torres.forEach(([x, y, w]) => { for (let a = y + 7; a < 112; a += 9) for (let b = x + 4; b < x + w - 4; b += 6) v.push([b, a]); });
      const luz = new Set(); for (let i = 0; i < Math.min(v.length, 6 + n * 2); i++) luz.add((i * 37) % v.length);   // 37 es primo con el total: salta por toda la ciudad
      return svg(n, 'Tu ciudad', `<circle cx="32" cy="24" r="14" fill="#efe6cf" opacity=".9"/><path d="M124 20V6M81 30V20" stroke="#2a3850" stroke-width="2"/>${torres.map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="${118 - y}" fill="${i % 2 ? '#162033' : '#1d2940'}"/>`).join('')}
        ${v.map(([x, y], i) => `<rect x="${x}" y="${y}" width="3" height="4.5" rx=".6" fill="${luz.has(i) ? (i % 5 ? '#f3c968' : '#ffe6a8') : '#0d1422'}"/>`).join('')}
        <rect y="118" width="200" height="32" fill="#0a111d"/>${[...luz].slice(0, 26).map(i => `<rect x="${v[i][0] - 1}" y="${122 + (i * 7) % 24}" width="7" height="1.4" rx=".7" fill="#f3c968" opacity=".35"/>`).join('')}
        <g transform="translate(88 108)"><path d="M0 8c0-3 2-4 5-4l3-4h11l4 4c4 0 6 1 6 4z" fill="#f2bd3d"/><rect x="9" y="1" width="4" height="3" fill="#0d1422"/><rect x="14.500" y="1" width="4" height="3" fill="#0d1422"/><circle cx="7" cy="9" r="2.600" fill="#05080e"/><circle cx="22" cy="9" r="2.600" fill="#05080e"/></g>`);
    },
    sakura(n) {   // cada palabra abre una flor
      const f = []; for (let i = 0; i < 60; i++) { const a = i * 2.399, r = 5.2 * Math.sqrt(i); f.push([64 + Math.cos(a) * r * 1.35, 50 + Math.sin(a) * r * 0.78]); }
      return svg(n, 'Tu cerezo', `<circle cx="160" cy="28" r="15" fill="#f1e3d0" opacity=".9"/><path d="M84 112l44-50h14l46 50z" fill="#1c1a33"/><path d="M121 70l7-8h14l8 8-7 5-6-4-6 5-5-5z" fill="#cfc9dd"/><rect y="111" width="200" height="39" fill="#0e0c18"/>
        <g fill="#b8433f"><rect x="141" y="92" width="5" height="32"/><rect x="169" y="92" width="5" height="32"/><path d="M133 84c16 4 33 4 49 0l-1 7h-47z"/><rect x="138" y="97" width="39" height="4"/></g>
        <path d="M58 130c5-18-5-28 2-46 4-10 8-14 8-26M60 90c-10-6-18-8-26-18M64 78c10-4 16-10 24-20" fill="none" stroke="#4b3240" stroke-width="6" stroke-linecap="round"/>
        ${f.slice(0, Math.min(60, 4 + n)).map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 3 ? 5.4 : 6.6}" fill="${['#f2a7bd', '#f7c3d2', '#dd89a5'][i % 3]}"/>`).join('')}
        ${[[104, 70], [118, 100], [92, 118], [30, 104]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.600" ry="1.500" fill="#f2a7bd" opacity=".8"/>`).join('')}`);
    }
  };

  /* ——— un curso abierto ——— */
  function arranca(C, G, BASE) {
  const CLAVE = 'app-idiomas-' + C.codigo + '-v1', paisaje = ESCENAS[C.piel];
  const baraja = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  /* ——— avance (vive en este navegador) ——— */
  let E = { q: {}, w: {}, rec: {}, xp: 0, ratos: {}, aj: { son: true }, dias: {} };
  try { const g = JSON.parse(localStorage.getItem(CLAVE) || 'null'); if (g) E = Object.assign(E, g); } catch (e) {}
  const guardaSolo = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch (e) {} };
  const guarda = guardaSolo;
  const actividad = () => { E.dias[new Date().toLocaleDateString('en-CA')] = 1; };
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});   // pide que el sistema no borre el avance

  G.modulos.forEach(m => m.bloques.forEach((b, k) => { if (b && typeof b === 'object' && !b.id) b.id = `${m.id}-w${k}`; }));

  /* ——— lo que los juegos esperan del motor ——— */
  const VOZ = Object.assign({ lang: 'en-US', rate: 0.9, lento: 0.6 }, G.voz || {}), BANCO = window.GUIA_AUDIO || {}, BLOQUES_EXTRA = {};
  const FRASES = G.frases || ['¡Muy bien!'], frase = () => FRASES[Math.floor(Math.random() * FRASES.length)];
  let actx = null, pista = null;
  const vibra = ms => { if (navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} };
  function sonido(tipo) {
    if (!E.aj.son) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      ({ ok: [660, 880], mal: [240, 200], golpe: [300] }[tipo] || [523, 659, 784]).forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.09;
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.08, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.26);
      });
    } catch (e) {}
  }
  const claveAudio = t => String(t).replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
  function calla() { if (pista) pista.pause(); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
  function di(texto, lang, lento, voz) {
    if (!texto) return false;
    calla();
    const tomas = (!lang || lang === VOZ.lang) && BANCO[claveAudio(texto)];
    if (tomas) {
      const n = Object.keys(tomas), v = tomas[voz || 0] || tomas[n[(voz || 0) % n.length]];
      pista = pista || new Audio(); pista.src = `audio/${C.codigo}/${v}`;
      pista.defaultPlaybackRate = pista.playbackRate = lento ? 0.68 : 1;
      const p = pista.play(); if (p && p.catch) p.catch(() => {});
      return true;
    }
    if (!('speechSynthesis' in window)) return false;
    const u = new SpeechSynthesisUtterance(texto); u.lang = lang || VOZ.lang; u.rate = lento ? VOZ.lento : VOZ.rate;
    const s = speechSynthesis.getVoices().find(x => x.lang.replace('_', '-').toLowerCase().startsWith(u.lang.toLowerCase())); if (s) u.voice = s;
    speechSynthesis.speak(u); return true;
  }
  let ultimoSay = { el: null, t: 0 };
  document.addEventListener('click', ev => {
    const s = ev.target.closest && ev.target.closest('.say'); if (!s) return;
    const ahora = Date.now(), lento = ultimoSay.el === s && ahora - ultimoSay.t < 4000;
    ultimoSay = lento ? { el: null, t: 0 } : { el: s, t: ahora };
    di(s.dataset.say || s.textContent.trim(), s.getAttribute('lang'), lento);
  });
  let avisoT = 0;
  function aviso(t) { const a = $('#aviso'); a.textContent = t; a.hidden = false; clearTimeout(avisoT); avisoT = setTimeout(() => { a.hidden = true; }, 2200); }
  const celebra = (tam, titulo) => { sonido('logro'); aviso(titulo); };
  const cabWidget = (sprite, tipo, titulo, instr) => [titulo ? el('h3', { class: 'tit', html: titulo }) : null, instr ? el('p', { class: 'instr', html: instr }) : null];
  function completa(b) { const nuevo = !E.w[b.id]; E.w[b.id] = Date.now(); actividad(); guarda(); if (nuevo) { sonido('logro'); vibra(20); } document.dispatchEvent(new Event('paso-hecho')); }
  function registraRecord(id, v, menor) { const ant = E.rec[id], nuevo = ant == null || (menor ? v < ant : v > ant); if (nuevo) { E.rec[id] = v; guarda(); } return { nuevo: nuevo && ant != null }; }

  /* ——— guías de idiomas (guia.json con "tipo": "idioma") ———
     build.py lo mete dentro del motor solo en esas guías. Cada bloque se registra en BLOQUES_EXTRA y el motor lo dibuja.
     Datos: m.palabras = [{ id, t, es, img, alt? }] es lo nuevo de la misión; los bloques lo citan por su id.
     El porqué de cada juego está en agentes/investigacion/idiomas/LEEME.md. */
  const LEX = {};
  G.modulos.forEach(m => (m.palabras || []).forEach(p => { LEX[p.id] = Object.assign({ m: m.id }, p); }));
  E.id = Object.assign({ c: {}, paso: {}, fines: {} }, E.id);
  const IMGS = window.GUIA_IMG || {}, ingles = /^en/i.test(VOZ.lang), espera = (f, ms) => setTimeout(f, ms);
  const escapa = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dibujo = p => (IMGS[p.img] ? el('img', { src: IMGS[p.img], alt: '', class: 'id-img' }) : el('span', { class: 'id-emoji' }, p.img || '💬'));
  const exp = (ok, html) => el('div', { class: 'exp ' + (ok ? 'ok' : 'no'), html });
  const boton = (t, fn, prim) => el('button', { class: 'btn' + (prim ? ' prim' : ''), type: 'button', onclick: fn }, t);
  const centro = (...h) => el('div', { class: 'fila centro' }, ...h);
  const altavoz = (t, voz, txt) => { let ult = 0; return boton(txt || '🔊 Oír', () => { const lento = Date.now() - ult < 4000; ult = lento ? 0 : Date.now(); di(t, null, lento, voz); }); };
  const azarVoz = () => Math.floor(Math.random() * 12);
  const barraR = () => { const i = el('i'), d = el('div', { class: 'id-barra' }, i); d.pon = (a, b) => { i.style.width = Math.round(100 * a / Math.max(1, b)) + '%'; }; return d; };

  /* Comparar lo escrito: no importan mayúsculas, puntuación ni contracciones (I'd = I would). */
  const CONTR = [[/\bwon't\b/g, 'will not'], [/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/n't\b/g, ' not'], [/\bi'm\b/g, 'i am'], [/'re\b/g, ' are'],
    [/'ll\b/g, ' will'], [/'ve\b/g, ' have'], [/\b(i|you|he|she|we|they)'d\b/g, '$1 would'], [/\b(it|that|what|where|he|she|here|there|how)'s\b/g, '$1 is']];
  const limpia = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,;:!?¡¿"«»“”。、！？]/g, ' ').replace(/\s+/g, ' ').trim();
  const normal = s => {
    let r = limpia(s);
    if (ingles) CONTR.forEach(([a, b]) => { r = r.replace(a, b); });
    return /^(ja|zh)/i.test(VOZ.lang) ? r.replace(/\s/g, '') : r.replace(/\s+/g, ' ').trim();
  };
  const sinAp = s => limpia(s).replace(/'/g, '');   // en el celular el apóstrofo es incómodo: «im» vale por «I'm», y la respuesta muestra la forma correcta
  const aceptada = (escrito, it) => [it.t].concat(it.alt || []).some(x => normal(x) === normal(escrito) || (ingles && sinAp(x) === sinAp(escrito)));
  // marca letra por letra lo que sobró (en lo escrito) y lo que faltó (en la correcta): subsecuencia común más larga
  function diferencia(escrito, meta) {
    const a = [...String(escrito).trim().replace(/[’‘]/g, "'")], b = [...String(meta).replace(/[’‘]/g, "'")], n = a.length, k = b.length;
    const T = Array.from({ length: n + 1 }, () => new Array(k + 1).fill(0)), ig = (x, y) => x.toLowerCase() === y.toLowerCase();
    for (let i = n - 1; i >= 0; i--) for (let j = k - 1; j >= 0; j--) T[i][j] = ig(a[i], b[j]) ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
    let i = 0, j = 0, ea = '', eb = '';
    while (i < n || j < k) {
      if (i < n && j < k && ig(a[i], b[j])) { ea += escapa(a[i++]); eb += escapa(b[j++]); }
      else if (j < k && (i >= n || T[i][j + 1] >= T[i + 1][j])) { const c = b[j++]; eb += /[.,!?¡¿]/.test(c) ? escapa(c) : `<mark>${c === ' ' ? '␣' : escapa(c)}</mark>`; }
      else { const c = a[i++]; ea += `<s>${c === ' ' ? '␣' : escapa(c)}</s>`; }
    }
    return { escrito: ea, meta: eb };
  }
  const campo = alEnviar => {
    const i = el('input', { type: 'text', class: 'id-campo', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', lang: VOZ.lang, placeholder: 'Escribe aquí…' });
    i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); alEnviar(); } });
    return i;
  };

  /* ——— repaso por fechas (FSRS, biblioteca ts-fsrs, licencia MIT) ———
     Cada palabra tiene dos tarjetas: |r (oírla o leerla y saber qué significa) y |p (escribirla a partir del español).
     La segunda aparece cuando la primera ya salió bien dos veces. */
  const planif = window.FSRS ? FSRS.fsrs({ request_retention: 0.9, maximum_interval: 365, enable_short_term: true, enable_fuzz: true }) : null;
  function presenta(ids) {
    (ids || []).forEach(i => { if (LEX[i] && planif && !E.id.c[i + '|r']) E.id.c[i + '|r'] = FSRS.createEmptyCard(new Date()); });
    guardaSolo(); document.dispatchEvent(new Event('guia-palabras'));   // el repaso que ya está dibujado se entera
  }
  function califica(clave, nota) {
    const c = planif.next(E.id.c[clave], new Date(), nota).card, [i, t] = clave.split('|');
    E.id.c[clave] = c;
    if (t === 'r' && nota >= 3 && c.reps >= 2 && !E.id.c[i + '|p']) E.id.c[i + '|p'] = FSRS.createEmptyCard(new Date());
    actividad(); guarda();
  }
  const vence = k => new Date(E.id.c[k].due).getTime();
  const vencidas = margen => Object.keys(E.id.c).filter(k => LEX[k.split('|')[0]] && vence(k) - Date.now() <= (margen || 0)).sort((a, b) => vence(a) - vence(b));
  function cuandoSale() {
    const f = Object.keys(E.id.c).map(vence).filter(t => t > Date.now());
    if (!f.length) return '';
    const t = Math.min(...f), min = Math.round((t - Date.now()) / 60000), dia = x => new Date(x).setHours(0, 0, 0, 0), dias = Math.round((dia(t) - dia(Date.now())) / 864e5);
    return dias <= 0 ? (min < 60 ? `en ${Math.max(1, min)} min` : 'más tarde, hoy') : dias === 1 ? 'mañana' : `en ${dias} días`;
  }
  BLOQUES_EXTRA.dia = b => {
    const w = el('div', { class: 'widget id-dia' }, ...cabWidget('documento', 'Repaso del día', b.titulo || 'Lo que tu memoria está por soltar',
      b.instr || 'Trata de recordar <b>antes</b> de mirar. La guía decide qué día vuelve a salir cada palabra.'));
    const zona = el('div'), TOPE = b.tope || 20;
    let hechas = 0, jugando = false;
    const portada = () => {
      jugando = false;
      const n = vencidas().length;
      zona.innerHTML = '';
      if (!planif) zona.append(exp(false, 'Falta el programador de repasos en esta guía.'));
      else if (!Object.keys(E.id.c).length) zona.append(el('p', { class: 'id-nada' }, 'Todavía no hay palabras para repasar. Aparecen aquí cuando las conozcas en una misión.'));
      else if (!n) zona.append(el('p', { class: 'id-nada', html: `✅ Estás al día. La próxima tarjeta sale <b>${cuandoSale()}</b>.` }));
      else zona.append(el('p', { class: 'id-nada', html: `Te ${n === 1 ? 'espera' : 'esperan'} <b>${n}</b> ${n === 1 ? 'tarjeta' : 'tarjetas'}.` }), centro(boton('▶ Empezar', () => { hechas = 0; jugando = true; sigue(); }, true)));
    };
    const fin = () => {
      zona.innerHTML = '';
      zona.append(el('p', { class: 'id-nada', html: `🎉 Hiciste <b>${hechas}</b> ${hechas === 1 ? 'repaso' : 'repasos'}. ${cuandoSale() ? `La próxima tarjeta sale <b>${cuandoSale()}</b>.` : ''}` }), centro(boton('Listo', portada)));
      E.xp = (E.xp || 0) + hechas * 2; guarda();
      celebra('salto', frase(), `Repaso hecho +${hechas * 2} pts`);
    };
    const sigue = () => {
      // las recién falladas vuelven en la misma sesión (hasta 12 min adelantadas): el primer día se repite varias veces
      const cola = vencidas(hechas ? 12 * 60000 : 0);
      if (!cola.length || hechas >= TOPE) { if (hechas) fin(); else portada(); return; }
      const k = cola[0], [i, tipo] = k.split('|'), p = LEX[i], caja = el('div', { class: 'id-carta' });
      const pasa = nota => { califica(k, nota); hechas++; sigue(); };
      zona.innerHTML = ''; zona.append(caja);
      if (tipo === 'r') {
        const ver = boton('¿Qué significa? Ver', () => {
          ver.remove();
          caja.append(dibujo(p), el('div', { class: 'id-es' }, p.es), centro(boton('No la sabía', () => pasa(1)), boton('Me costó', () => pasa(2)), boton('La supe', () => pasa(3), true)));
        }, true);
        caja.append(el('div', { class: 'id-grande' }, p.t), altavoz(p.t), ver);
        espera(() => di(p.t), 250);
      } else {
        let listo = false;
        const revisa = () => {
          if (listo || !inp.value.trim()) return;
          listo = true; inp.disabled = true;
          const ok = aceptada(inp.value, p);
          sonido(ok ? 'ok' : 'mal'); di(p.t);
          bot.replaceWith(exp(ok, ok ? `✔ <b>${escapa(p.t)}</b>` : `Era <b class="id-dif">${diferencia(inp.value, p.t).meta}</b>`), boton('Seguir →', () => pasa(ok ? 3 : 1), true));
        };
        const inp = campo(revisa), bot = boton('Revisar', revisa, true);
        caja.append(dibujo(p), el('div', { class: 'id-es' }, p.es), el('small', {}, 'Escríbelo en el idioma que estudias'), inp, bot);
        inp.focus({ preventScroll: true });
      }
    };
    portada(); w.append(zona);
    const alDia = () => { if (!w.isConnected) document.removeEventListener('guia-palabras', alDia); else if (!jugando) portada(); };
    document.addEventListener('guia-palabras', alDia);
    if (b.copia !== false) w.append(copiaAvance());
    return w;
  };
  // copia de seguridad: el avance vive en el navegador y en modo incógnito se borra al cerrar
  function copiaAvance() {
    const ta = el('textarea', { class: 'id-copia', rows: '3', 'aria-label': 'Código de avance', placeholder: 'Pega aquí tu código y toca «Recuperar»' }), msg = el('small');
    const aMano = () => { msg.textContent = 'Cópialo a mano desde el recuadro.'; };
    return el('details', { class: 'id-det' }, el('summary', {}, '💾 Guardar o recuperar mi avance'),
      el('p', {}, 'El avance se guarda solo en este navegador. En modo incógnito se pierde al cerrar.'), ta,
      el('div', { class: 'fila' },
        boton('Sacar mi código', () => {
          ta.value = btoa(unescape(encodeURIComponent(JSON.stringify(E)))); ta.select();
          if (navigator.clipboard) navigator.clipboard.writeText(ta.value).then(() => { msg.textContent = 'Copiado. Pégalo en una nota.'; }, aMano); else aMano();
        }),
        boton('Recuperar', () => {
          try {
            const g = JSON.parse(decodeURIComponent(escape(atob(ta.value.trim()))));
            if (!g || !g.q || !g.id) throw new Error('otro código');
            localStorage.setItem(CLAVE, JSON.stringify(g)); location.reload();
          } catch (e) { msg.textContent = 'Ese código no sirve: cópialo completo.'; }
        })), msg);
  }

  /* ——— escena viva: explorar y luego tocar lo que se oye ——— */
  BLOQUES_EXTRA.escena = b => {
    const foto = IMGS[b.img], w = el('div', { class: 'widget id-escena' }, ...cabWidget('lupa', 'Escena viva', b.titulo, null));
    const instr = el('p', { class: 'instr' }), bar = barraR(), info = el('div', { class: 'id-info', 'aria-live': 'polite' }), pie = centro();
    const lienzo = el('div', { class: foto ? 'id-lienzo' : 'id-rejilla' }, foto ? el('img', { src: foto, alt: b.alt || '' }) : null);
    const vistos = new Set();
    let modo = 'ver', cola = [], total = 0, meta = null, limpias = 0, fallo = false, bloqueo = false;
    const bots = b.puntos.map(pt => {
      const bt = el('button', { class: 'id-punto', type: 'button', 'aria-label': 'Objeto de la escena', 'data-p': pt.p, style: foto ? `left:${pt.x}%;top:${pt.y}%;width:${pt.r || 20}%` : '' }, foto ? null : dibujo(LEX[pt.p]));
      bt.addEventListener('click', () => toca(pt.p, bt)); lienzo.append(bt);
      return bt;
    });
    const muestra = (t, es) => { info.innerHTML = ''; info.append(el('b', { class: 'id-grande' }, t), el('span', { class: 'id-es' }, es)); };
    const ofrece = () => { pie.innerHTML = ''; pie.append(boton('▶ Ahora sin ayuda: toca lo que oyes', jugar, true)); };
    const ver = () => {
      modo = 'ver'; meta = null; info.innerHTML = ''; pie.innerHTML = ''; lienzo.classList.remove('jugando');
      instr.innerHTML = 'Toca cada círculo: oye la palabra y mírala.'; bar.pon(vistos.size, bots.length);
      if (vistos.size === bots.length) ofrece();
    };
    const jugar = () => {
      const sueltas = b.puntos.map(x => ({ t: LEX[x.p].t, es: LEX[x.p].es, p: x.p }));
      cola = baraja(sueltas).concat(baraja(b.pedidos && b.pedidos.length ? b.pedidos : sueltas)); total = cola.length; limpias = 0; modo = 'oir';
      bots.forEach(x => x.classList.remove('visto')); lienzo.classList.add('jugando');
      instr.innerHTML = 'Escucha y toca el objeto correcto. No hay afán: puedes oírlo otra vez.';
      pie.innerHTML = ''; pie.append(boton('🔊 Otra vez', () => meta && di(meta.t), true), boton('🐢 Lento', () => meta && di(meta.t, null, true)));
      pide();
    };
    const pide = () => { bloqueo = false; fallo = false; meta = cola[0]; info.innerHTML = '<span class="id-onda">🎧 …</span>'; bar.pon(total - cola.length, total); di(meta.t, null, false, azarVoz()); };
    const toca = (id, bt) => {
      const p = LEX[id];
      if (modo === 'ver') { di(p.t); vistos.add(id); bt.classList.add('visto'); muestra(p.t, p.es); bar.pon(vistos.size, bots.length); if (vistos.size === bots.length) ofrece(); return; }
      if (modo !== 'oir' || bloqueo) return;
      if (id === meta.p || (b.puntos.find(x => x.p === meta.p).vale || []).includes(id)) {
        bloqueo = true; bt.classList.add('bien'); sonido('ok'); vibra(15); muestra(meta.t, meta.es || p.es);
        const x = cola.shift();
        if (fallo) { cola.splice(Math.min(2, cola.length), 0, x); total++; } else limpias++;   // la fallada vuelve pronto
        espera(() => { bt.classList.remove('bien'); if (modo !== 'oir') return; if (cola.length) pide(); else fin(); }, 1300);
      } else {
        fallo = true; bt.classList.add('mal'); sonido('mal'); espera(() => bt.classList.remove('mal'), 600);
        info.innerHTML = `<span>Tocaste <b>${escapa(p.t)}</b> (${escapa(p.es)}). Escucha otra vez.</span>`;
        const esta = meta; espera(() => { if (modo === 'oir' && !bloqueo && meta === esta) di(meta.t); }, 900);
      }
    };
    const fin = () => {
      modo = 'fin'; meta = null; bar.pon(1, 1); lienzo.classList.remove('jugando'); info.innerHTML = '';
      info.append(exp(true, `A la primera: <b>${limpias}</b>. Estas palabras ya están en tu repaso.`));
      pie.innerHTML = ''; pie.append(boton('↺ Jugar otra vez', jugar), boton('Ver las palabras', ver));
      presenta(b.puntos.map(x => x.p)); completa(b, '¡Ya las reconoces de oído! +15 pts');
    };
    w.append(instr, bar, lienzo, info, pie); ver();
    return w;
  };

  /* ——— frases completas: oír, adivinar por el dibujo y destapar ——— */
  BLOQUES_EXTRA.frases = b => {
    const w = el('div', { class: 'widget id-frases' }, ...cabWidget('nota', 'Frases completas', b.titulo, b.instr || 'Óyela, mira el dibujo y adivina qué significa. Después destápala y <b>dila en voz alta</b>.')), abiertas = new Set();
    b.items.forEach(i => {
      const p = LEX[i], tapa = boton('¿Qué crees que significa?', () => {
        abiertas.add(i); tapa.replaceWith(el('span', { class: 'id-es' }, p.es));
        if (abiertas.size === b.items.length) { presenta(b.items); completa(b, '¡Frases listas! +15 pts'); }
      });
      w.append(el('div', { class: 'id-frase' }, dibujo(p), el('div', {}, el('span', { class: 'say id-grande' }, p.t), tapa)));
    });
    return w;
  };

  /* ——— radar de sonidos: pares mínimos con varias voces ——— */
  BLOQUES_EXTRA.radar = b => {
    const w = el('div', { class: 'widget id-radar' }, ...cabWidget('lupa', 'Radar de sonidos', b.titulo, b.instr || 'Primero compara las dos. Después oye una sola y decide cuál fue.'));
    const zona = el('div'), bar = barraR(), RONDAS = b.rondas || 10;
    const lado = (x, fn) => el('button', { class: 'id-lado', type: 'button', onclick: fn }, dibujo(x), el('b', {}, x.t), el('small', {}, x.es));
    const compara = () => {
      zona.innerHTML = ''; bar.pon(0, 1);
      b.pares.forEach(([x, y]) => zona.append(el('div', { class: 'id-par' }, lado(x, () => di(x.t)), lado(y, () => di(y.t)))));
      zona.append(centro(boton('▶ Probar mi oído', juega, true)));
    };
    const juega = () => {
      const r = baraja(Array.from({ length: RONDAS }, (_, i) => ({ par: b.pares[i % b.pares.length], cual: (i + Math.floor(i / b.pares.length)) % 2 })));
      let k = 0, bien = 0;
      const ronda = () => {
        if (k >= RONDAS) { fin(); return; }
        const { par, cual } = r[k], voz = azarVoz(), suena = lento => di(par[cual].t, null, lento, voz), res = el('div', { class: 'id-info', 'aria-live': 'polite' });
        let listo = false;
        const bs = par.map((x, i) => lado(x, () => {
          if (listo) return;
          listo = true;
          const ok = i === cual; if (ok) bien++;
          bs[cual].classList.add('bien'); if (!ok) bs[i].classList.add('mal'); sonido(ok ? 'ok' : 'mal');
          res.append(exp(ok, ok ? '¡Ese era!' : `Sonó <b>${escapa(par[cual].t)}</b>. Compáralas:`));
          if (!ok) res.append(centro(altavoz(par[0].t, voz, '🔊 ' + par[0].t), altavoz(par[1].t, voz, '🔊 ' + par[1].t)));
          res.append(centro(boton('Seguir →', () => { k++; ronda(); }, true)));
        }));
        zona.innerHTML = ''; bar.pon(k, RONDAS);
        zona.append(centro(boton('🔊 Otra vez', () => suena(), true), boton('🐢 Lento', () => suena(true))), el('div', { class: 'id-par' }, ...bs), res);
        espera(() => { if (!listo) suena(); }, 250);
      };
      const fin = () => {
        const rec = registraRecord(b.id, bien, false), bueno = bien / RONDAS >= 0.7;
        bar.pon(1, 1); zona.innerHTML = '';
        zona.append(exp(bueno, `Acertaste <b>${bien} de ${RONDAS}</b>.` + (bueno ? '' : ' Es normal: en español no existe esa diferencia. Con unos minutos cada día, el oído se acomoda.') + (rec && rec.nuevo ? ' ¡Récord!' : '')),
          centro(boton('Volver a comparar', compara), boton('↺ Otra ronda', juega, true)));
        completa(b, '¡Oído entrenado! +15 pts');
      };
      ronda();
    };
    if (b.ayuda) w.append(el('div', { class: 'id-ayuda', html: b.ayuda }));
    w.append(bar, zona); compara();
    return w;
  };

  /* ——— arma la frase con fichas ——— */
  BLOQUES_EXTRA.arma = b => {
    const w = el('div', { class: 'widget id-arma' }, ...cabWidget('llave', 'Arma la frase', b.titulo, b.instr || 'Toca las fichas en orden. Sobra alguna. Tócala otra vez para devolverla.')), zona = el('div'), bar = barraR();
    let k = 0;
    const ronda = () => {
      const it = b.items[k], sep = it.sep != null ? it.sep : ' ', fichas = baraja((it.fichas || it.t.split(' ')).concat(it.extra || []).map(t => ({ t }))), puestas = [];
      const linea = el('div', { class: 'id-linea', 'aria-label': 'Tu frase' }), banco = el('div', { class: 'id-banco' }), res = el('div', { 'aria-live': 'polite' }), rev = boton('Revisar', () => revisa(), true);
      let listo = false;
      const ficha = (f, fn, usada) => el('button', { class: 'id-ficha' + (usada ? ' usada' : ''), type: 'button', onclick: fn }, f.t);
      const pinta = () => {
        linea.innerHTML = ''; banco.innerHTML = '';
        puestas.forEach((f, j) => linea.append(ficha(f, () => { if (listo) return; puestas.splice(j, 1); pinta(); })));
        fichas.forEach(f => { const usada = puestas.includes(f); banco.append(ficha(f, () => { if (listo || usada) return; puestas.push(f); vibra(8); pinta(); }, usada)); });
        rev.disabled = !puestas.length;
      };
      const revisa = () => {
        if (listo) return;
        const ok = aceptada(puestas.map(f => f.t).join(sep), it);
        sonido(ok ? 'ok' : 'mal'); res.innerHTML = '';
        if (!ok) { res.append(exp(false, it.pista || 'Casi. Lee en voz alta lo que armaste y mueve una ficha.')); linea.classList.remove('tiembla'); void linea.offsetWidth; linea.classList.add('tiembla'); return; }
        listo = true; di(it.t); rev.remove(); linea.classList.add('lista');
        res.append(exp(true, `✔ <b>${escapa(it.t)}</b>${it.nota ? '<br>' + it.nota : ''}`), centro(altavoz(it.t), boton('Seguir →', () => { k++; if (k < b.items.length) ronda(); else fin(); }, true)));
      };
      bar.pon(k, b.items.length); zona.innerHTML = '';
      zona.append(el('p', { class: 'id-pide' }, it.es), linea, banco, centro(rev), res); pinta();
    };
    const fin = () => {
      bar.pon(1, 1); zona.innerHTML = '';
      zona.append(exp(true, '¡Ya armas frases completas!'), centro(boton('↺ Otra vez', () => { k = 0; ronda(); })));
      presenta(b.nuevas); completa(b);
    };
    ronda(); w.append(bar, zona);
    return w;
  };

  /* ——— dictado con marca letra por letra ——— */
  BLOQUES_EXTRA.dictado = b => {
    const w = el('div', { class: 'widget id-dictado' }, ...cabWidget('documento', 'Dictado', b.titulo, b.instr || 'Escribe lo que oyes. Mayúsculas, puntos y apóstrofos no cuentan.')), zona = el('div'), bar = barraR();
    let k = 0, bien = 0;
    const ronda = () => {
      const it = b.items[k], res = el('div', { 'aria-live': 'polite' });
      let intentos = 0, listo = false;
      const cierra = ok => {
        listo = true; inp.disabled = true; rev.remove(); if (ok && intentos === 1) bien++;
        res.append(el('div', { class: 'id-es' }, it.es), centro(boton('Seguir →', () => { k++; if (k < b.items.length) ronda(); else fin(); }, true)));
      };
      const revisa = () => {
        if (listo || !inp.value.trim()) return;
        intentos++;
        const ok = aceptada(inp.value, it), d = diferencia(inp.value, it.t);
        sonido(ok ? 'ok' : 'mal'); res.innerHTML = '';
        if (ok) { res.append(exp(true, `✔ <b>${escapa(it.t)}</b>`)); di(it.t); cierra(true); }
        else if (intentos === 1) { res.append(exp(false, `Vas así: <span class="id-dif">${d.escrito}</span>${/<s>/.test(d.escrito) ? '<br>Lo tachado sobra o está cambiado.' : '<br>Lo que hay está bien, pero falta algo.'} Oye otra vez, más lento.`)); di(it.t, null, true); }
        else { res.append(exp(false, `Era: <b class="id-dif">${d.meta}</b><br>Lo marcado es lo que te faltó.`)); di(it.t); cierra(false); }
      };
      const inp = campo(revisa), rev = boton('Revisar', revisa, true);
      bar.pon(k, b.items.length); zona.innerHTML = '';
      zona.append(centro(boton('▶ Oír', () => di(it.t), true), boton('🐢 Lento', () => di(it.t, null, true))), inp, centro(rev), res);
    };
    const fin = () => {
      bar.pon(1, 1); zona.innerHTML = '';
      zona.append(exp(true, `A la primera: <b>${bien} de ${b.items.length}</b>.`), centro(boton('↺ Repetir el dictado', () => { k = 0; bien = 0; ronda(); })));
      completa(b, '¡Dictado hecho! +15 pts');
    };
    ronda(); w.append(bar, zona);
    return w;
  };

  /* ——— dilo: hablar y ver qué se entendió ———
     Usa el reconocimiento de voz del navegador (necesita internet y permiso de micrófono). Si no se puede, queda el plan B:
     dictar con el micrófono del teclado en el mismo cuadro. No califica el acento: muestra qué palabras se entendieron. */
  const REC = window.SpeechRecognition || window.webkitSpeechRecognition;
  function entendidas(dicho, it) {   // palabras de la frase que aparecen, en orden, en lo transcrito
    const meta = it.t.split(/\s+/).filter(Boolean), tk = []; meta.forEach((w, i) => normal(w).split(' ').filter(Boolean).forEach(p => tk.push([p, i])));
    let mejor = null;
    [].concat(dicho).forEach(d => {
      const a = aceptada(d, it) ? tk.map(x => x[0]) : normal(d).split(' '), n = a.length, k = tk.length, T = Array.from({ length: n + 1 }, () => new Array(k + 1).fill(0));
      for (let i = n - 1; i >= 0; i--) for (let j = k - 1; j >= 0; j--) T[i][j] = a[i] === tk[j][0] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
      const falta = new Set(tk.map(x => x[1])), malos = new Set(); let i = 0, j = 0;
      while (j < k) { if (i < n && a[i] === tk[j][0]) { i++; j++; } else if (i < n && T[i + 1][j] >= T[i][j + 1]) i++; else { malos.add(tk[j][1]); j++; } }
      meta.forEach((w, q) => { if (!malos.has(q)) falta.delete(q); });
      if (!mejor || falta.size < mejor.falta.size) mejor = { dicho: d, falta, meta };
    });
    return mejor;
  }
  BLOQUES_EXTRA.habla = b => {
    const w = el('div', { class: 'widget id-habla' }, ...cabWidget('nota', 'Dilo', b.titulo, b.instr || 'Oye el modelo, toca el micrófono y di la frase. Verás lo que se entendió, tal cual.')), zona = el('div'), bar = barraR();
    let k = 0, teclado = !REC, rec = null, claras = 0;
    const para = () => { if (rec) { const r = rec; rec = null; try { r.abort(); } catch (e) {} } };
    const ronda = () => {
      const it = b.items[k], res = el('div', { 'aria-live': 'polite' }), mandos = el('div');
      let hecha = false;
      const juzga = dichos => {
        const e = entendidas(dichos, it), frase1 = e.meta.map((p, i) => `<span class="${e.falta.has(i) ? 'id-no' : 'id-si'}">${escapa(p)}</span>`).join(' '), bien = !e.falta.size;
        if (bien && !hecha) { hecha = true; claras++; }
        sonido(bien ? 'ok' : 'golpe'); res.innerHTML = '';
        res.append(el('div', { class: 'id-oido', html: `<small>Se entendió</small>«${escapa(e.dicho)}»` }), el('p', { class: 'id-eval', html: frase1 }),
          exp(bien, bien ? '¡Se entendió todo! 🎉' : e.falta.size === e.meta.length ? 'No se reconoció la frase. Óyela lento y prueba otra vez, sin afán.' : 'Lo subrayado no se entendió. Óyelo lento y di la frase otra vez.'));
      };
      const aTeclado = porque => { teclado = true; res.innerHTML = ''; pinta(); if (porque) res.append(el('p', { class: 'id-nada', html: porque })); };
      const escucha = () => {
        if (rec) { try { rec.stop(); } catch (e) {} return; }
        calla(); res.innerHTML = '';
        const r = rec = new REC(), vivo = el('div', { class: 'id-oido' }, '…'); let final = null, fallo = '';
        r.lang = VOZ.lang; r.interimResults = true; r.maxAlternatives = 4; r.continuous = false;
        r.onstart = () => { mic.classList.add('oyendo'); mic.textContent = '⏹ Te escucho…'; res.append(vivo); };
        r.onresult = ev => { const u = ev.results[ev.results.length - 1]; vivo.textContent = u[0].transcript; if (u.isFinal) final = Array.from(u, a => a.transcript); };
        r.onerror = ev => { fallo = ev.error; };
        r.onend = () => {
          if (rec !== r) return; rec = null; mic.classList.remove('oyendo'); mic.textContent = '🎙️ Hablar';
          if (final) juzga(final);
          else if (fallo === 'not-allowed' || fallo === 'service-not-allowed' || fallo === 'audio-capture') aTeclado('El navegador no dejó usar el micrófono aquí. Puedes usar el del teclado.');
          else if (fallo === 'network' || fallo === 'language-not-supported') aTeclado('El reconocimiento de voz necesita internet y ahora no respondió.');
          else { res.innerHTML = ''; res.append(exp(false, 'No alcancé a oírte. Acércate un poco y toca el micrófono otra vez.')); }
        };
        try { r.start(); } catch (e) { rec = null; aTeclado(); }
      };
      const mic = el('button', { class: 'btn prim id-mic', type: 'button', onclick: escucha }, '🎙️ Hablar');
      const pinta = () => {
        mandos.innerHTML = '';
        if (!teclado) { mandos.append(centro(mic), centro(boton('Prefiero el micrófono del teclado', () => aTeclado()))); return; }
        const inp = campo(() => { if (inp.value.trim()) juzga([inp.value]); }); inp.placeholder = 'Toca aquí y usa el 🎤 de tu teclado';
        mandos.append(el('p', { class: 'instr' }, 'Toca el cuadro, pon el teclado en el idioma que estudias y díctale la frase con su micrófono.'), inp, centro(boton('Ver qué se entendió', () => { if (inp.value.trim()) juzga([inp.value]); }, true), REC ? boton('Probar el micrófono', () => { teclado = false; res.innerHTML = ''; pinta(); }) : ''));
      };
      bar.pon(k, b.items.length); zona.innerHTML = ''; pinta();
      zona.append(el('div', { class: 'id-dilo' }, el('b', { class: 'id-grande' }, it.t), el('span', { class: 'id-es' }, it.es)), centro(boton('🔊 Modelo', () => di(it.t)), boton('🐢 Lento', () => di(it.t, null, true))), mandos, res,
        centro(boton(k < b.items.length - 1 ? 'Siguiente frase →' : 'Terminar', () => { para(); k++; if (k < b.items.length) ronda(); else fin(); })));
    };
    const fin = () => {
      bar.pon(1, 1); zona.innerHTML = '';
      zona.append(exp(true, claras ? `Se entendieron completas <b>${claras} de ${b.items.length}</b>.` : 'Ya las dijiste en voz alta, y eso es lo que cuenta hoy.'), centro(boton('↺ Otra vez', () => { k = 0; claras = 0; ronda(); })));
      completa(b, '¡Hablaste en otro idioma! +15 pts');
    };
    ronda();
    w.append(bar, zona, el('p', { class: 'id-aviso' }, 'Opcional. Con el micrófono, el navegador manda tu voz a su servicio para transcribirla; aquí no se guarda. A veces adivina lo que quisiste decir, así que úsalo como pista y no como nota.'));
    return w;
  };

  /* ——— misión: diálogo con decisiones ——— */
  BLOQUES_EXTRA.mision = b => {
    const w = el('div', { class: 'widget id-mision' }, ...cabWidget('corazon2', 'Misión', b.titulo, b.instr || 'Responde como si estuvieras ahí. <b>Di la frase en voz alta</b> antes de tocarla.'));
    const chat = el('div', { class: 'id-chat', 'aria-live': 'polite' }), ops = el('div', { class: 'id-ops' }), P = b.personaje || { n: '', e: '🙂', voz: 0 }, vozYo = b.vozYo == null ? 1 : b.vozYo;
    let turno = 0;
    const baja = () => { chat.scrollTop = chat.scrollHeight; };
    const globo = (t, es, yo) => {
      const tr = el('button', { class: 'id-tr', type: 'button', onclick: () => tr.replaceWith(el('span', { class: 'id-es' }, es)) }, '¿qué dijo?');
      chat.append(el('div', { class: 'id-globo' + (yo ? ' yo' : '') }, yo ? null : el('small', {}, `${P.e} ${P.n}`),
        el('button', { class: 'id-linea-t', type: 'button', onclick: () => di(t, null, false, yo ? vozYo : P.voz) }, t + ' 🔊'), es && !yo ? tr : null)); baja();
    };
    const va = id => {
      const n = b.nodos[id], mio = ++turno;
      ops.innerHTML = ''; globo(n.t, n.es); di(n.t, null, false, P.voz);
      if (n.fin) {
        const f = E.id.fines[b.id] = E.id.fines[b.id] || {}; f[id] = 1; guarda();
        ops.append(exp(true, n.cierre), el('p', { class: 'id-nada' }, `Finales descubiertos: ${Object.keys(f).length} de ${Object.values(b.nodos).filter(x => x.fin).length}`), centro(boton('↺ Vivirla de nuevo', empieza, true)));
        completa(b, '¡Misión cumplida! +15 pts'); return;
      }
      baraja(n.ops).forEach(o => ops.append(el('button', { class: 'id-op', type: 'button', onclick: e => {
        if (mio !== turno) return;
        if (o.no) {
          const x = ops.querySelector('.exp'); if (x) x.remove();
          sonido('mal'); e.currentTarget.classList.add('mal'); e.currentTarget.disabled = true; ops.append(exp(false, o.no)); return;
        }
        const t = ++turno; globo(o.t, o.es, true); di(o.t, null, false, vozYo); vibra(12); ops.innerHTML = '';
        espera(() => { if (t === turno) va(o.a); }, 1500 + o.t.length * 35);   // deja terminar el audio antes de la respuesta
      } }, el('b', {}, o.t), el('small', {}, o.es))));
    };
    const empieza = () => { turno++; chat.innerHTML = ''; va(b.inicio); };
    ops.append(centro(boton('▶ Entrar', empieza, true)));
    if (IMGS[b.img]) w.append(el('img', { src: IMGS[b.img], alt: b.alt || '', class: 'id-fondo' }));
    if (b.meta) w.append(el('div', { class: 'id-meta', html: '🎯 ' + b.meta }));
    w.append(chat, ops);
    return w;
  };

  /* ——— la misión se recorre por pasos (uno por cada h2), no como una página larga ——— */
  function porPasos(hoja, m) {
    const cab = hoja.querySelector('.cabeza'), nav = hoja.querySelector('.navmod'), pasos = [];
    let act = null, i = 0;
    [...hoja.childNodes].forEach(n => {
      if (n === cab || n === nav) return;
      if (n.nodeName === 'H2' || !act) { act = el('section', { class: 'id-paso' }); pasos.push(act); hoja.insertBefore(act, nav); }
      act.append(n);
    });
    if (pasos.length < 2) return;
    const puntos = el('div', { class: 'id-puntos' }), atras = boton('← Atrás', () => pon(i - 1, true)), sig = boton('Siguiente →', () => pon(i + 1, true), true);
    const pon = (k, mueve) => {
      if (k < 0 || k >= pasos.length) return;
      i = k; calla();
      pasos.forEach((p, j) => { p.hidden = j !== i; });
      [...puntos.children].forEach((c, j) => { c.classList.toggle('ya', j < i); c.classList.toggle('act', j === i); });
      const ultimo = i === pasos.length - 1;
      atras.disabled = !i; sig.style.display = ultimo ? 'none' : ''; nav.style.display = ultimo ? '' : 'none';
      E.id.paso[m.id] = i; guardaSolo();
      if (mueve) puntos.scrollIntoView({ block: 'start' });
    };
    pasos.forEach((p, k) => puntos.append(el('button', { type: 'button', 'aria-label': `Paso ${k + 1}`, onclick: () => pon(k, true) }, String(k + 1))));
    cab.after(puntos); hoja.insertBefore(el('div', { class: 'id-mueve' }, atras, sig), nav);
    pon(Math.min(E.id.paso[m.id] || 0, pasos.length - 1));
  }
  window.GUIA_IDIOMA = { normal, aceptada, diferencia, vencidas, presenta, califica, entendidas, estado: () => E };


  /* ——— la ruta: misiones partidas en ratos ——— */
  const mision = id => G.modulos.find(m => m.id === id), hecho = (m, r) => !!E.ratos[`${m}-${r}`];
  const pasosDe = m => { const p = []; m.bloques.forEach(b => { if (typeof b === 'string' && /^\s*<h2>/.test(b)) p.push([b]); else if (p.length) p[p.length - 1].push(b); }); return p; };
  const aprendidas = () => new Set(Object.keys(E.id.c).map(k => k.split('|')[0])).size;
  const siguienteRato = () => { for (const m of G.modulos) for (let r = 0; r < m.ratos.length; r++) if (!hecho(m.id, r)) return [m, r]; return null; };

  const lado = { oir: '🎧', practicar: '🧩', hablar: '🗣️' };

  function inicio() {
    const n = aprendidas(), v = vencidas().length, s = siguienteRato(), caja = el('div', { class: 'pag' });
    caja.append(el('div', { class: 'miga' }, el('a', { class: 'volver', href: '#/' }, '‹ Idiomas'), el('a', { class: 'ficha-curso', href: '#/' + C.codigo }, `${C.nombre} · ${BASE.split('/')[2].toUpperCase()}`)), el('div', { class: 'cielo', html: paisaje(n) }), el('p', { class: 'cuenta' }, n ? C.cuenta.replace('{n}', n) : C.vacio));
    if (s) { const [m, r] = s; caja.append(el('a', { class: 'gran', href: `${BASE}/leccion/${m.id}/${r}` }, el('small', {}, r || n ? 'Continuar' : 'Empezar'), el('b', {}, m.titulo), el('span', {}, `${lado[m.ratos[r].id]} ${m.ratos[r].n} · ${m.ratos[r].min} min`))); }
    if (v) caja.append(el('a', { class: 'gran suave', href: BASE + '/repaso' }, el('small', {}, 'Para hoy'), el('b', {}, `${v} ${v === 1 ? 'tarjeta' : 'tarjetas'} por repasar`)));
    const lista = el('ol', { class: 'ruta' }), resto = el('ol', { class: 'ruta' }), cerca = G.modulos.length + 2;   // lo que falta va plegado
    G.ruta.forEach((t, i) => {
      const m = G.modulos[i];
      (i < cerca ? lista : resto).append(el('li', { class: m ? '' : 'pronto' }, el('span', { class: 'nro' + (m && m.ratos.every((x, r) => hecho(m.id, r)) ? ' sellado' : '') }, m && m.ratos.every((x, r) => hecho(m.id, r)) ? '✓' : String(i + 1)), el('div', {}, el('b', {}, t), m ? el('div', { class: 'ratos' }, m.ratos.map((x, r) => el('a', { href: `${BASE}/leccion/${m.id}/${r}`, class: hecho(m.id, r) ? 'ya' : '' }, `${hecho(m.id, r) ? '✓' : lado[x.id]} ${x.n}`))) : el('small', {}, 'Pronto'))));
    });
    caja.append(el('h2', {}, 'La ruta'), lista, resto.children.length ? el('details', { class: 'toda' }, el('summary', {}, `Ver las ${G.ruta.length} misiones`), resto) : ''); return caja;
  }

  /* ——— lección: una cosa por pantalla ——— */
  function leccion(idM, r) {
    const m = mision(idM), rato = m && m.ratos[r]; if (!rato) { location.hash = BASE; return el('div'); }
    const todos = pasosDe(m), pasos = rato.pasos.map(i => todos[i]), caja = el('div', { class: 'lec' }), barra = el('div', { class: 'tramos' }, pasos.map(() => el('i'))), cuerpo = el('div', { class: 'cuerpo' }), bot = el('button', { class: 'btn prim seguir', type: 'button' });
    let i = 0;
    const listo = () => pasos[i].every(b => typeof b === 'string' || E.w[b.id]);
    const pintaBoton = () => { const ya = listo(), hay = pasos[i].some(b => typeof b !== 'string'); bot.textContent = ya ? 'Continuar' : 'Saltar por ahora'; bot.classList.toggle('prim', ya || !hay); };
    const pon = () => {
      calla(); cuerpo.innerHTML = ''; [...barra.children].forEach((x, k) => { x.className = k < i ? 'ya' : k === i ? 'act' : ''; });
      pasos[i].forEach(b => { if (typeof b === 'string') cuerpo.append(...el('div', { html: b }).childNodes); else if (BLOQUES_EXTRA[b.tipo]) cuerpo.append(BLOQUES_EXTRA[b.tipo](b, m)); });
      pintaBoton(); window.scrollTo(0, 0);
    };
    const oye = () => { if (!caja.isConnected) document.removeEventListener('paso-hecho', oye); else if (i < pasos.length) pintaBoton(); };
    document.addEventListener('paso-hecho', oye);
    bot.addEventListener('click', () => { i++; if (i < pasos.length) pon(); else fin(); });
    const fin = () => {
      calla(); E.ratos[`${m.id}-${r}`] = Date.now(); actividad(); guarda(); sonido('logro');
      const sig = m.ratos[r + 1]; caja.innerHTML = '';
      caja.append(el('div', { class: 'pag fin' }, el('div', { class: 'cielo', html: paisaje(aprendidas()) }), el('h1', {}, frase()), el('p', {}, rato.cierre || 'Terminaste este rato.'), sig ? null : el('p', { class: 'estampa' }, '🛂 Sello nuevo en tu pasaporte'),
        sig ? el('a', { class: 'gran', href: `${BASE}/leccion/${m.id}/${r + 1}` }, el('small', {}, 'Si te queda tiempo'), el('b', {}, sig.n), el('span', {}, `${sig.min} min`)) : el('a', { class: 'gran', href: BASE + '/repaso' }, el('small', {}, 'Para que no se te olvide'), el('b', {}, 'Repasar ahora')),
        el('a', { class: 'btn', href: BASE }, 'Hasta aquí por hoy')));
    };
    caja.append(el('header', { class: 'tope' }, el('a', { href: BASE, class: 'cerrar', 'aria-label': 'Salir' }, '✕'), barra), cuerpo, el('footer', { class: 'pie' }, bot)); setTimeout(pon, 0);
    return caja;
  }
  const repaso = () => el('div', { class: 'pag' }, el('h1', {}, 'Repaso'), BLOQUES_EXTRA.dia({ id: 'repaso', titulo: '', copia: false, instr: 'Trata de recordar <b>antes</b> de mirar. Cada palabra vuelve el día que toca.' }));
  function ajustes() {
    const son = el('input', { type: 'checkbox', onchange: e => { E.aj.son = e.target.checked; guarda(); } }); son.checked = E.aj.son;
    const c = copiaAvance(); c.open = true;
    return el('div', { class: 'pag' }, el('h1', {}, 'Ajustes'), el('label', { class: 'fila-aj' }, el('span', {}, 'Sonidos de acierto y error'), son),
      instalar ? el('button', { class: 'btn prim', type: 'button', onclick: () => { instalar.prompt(); instalar = null; } }, '📲 Instalar en el celular') : el('p', { class: 'instr' }, 'Para instalarla: menú ⋮ de Chrome → «Agregar a la pantalla principal».'), c,
      el('p', { class: 'cred', html: 'Voces: Kokoro-82M (Apache 2.0). Repaso: ts-fsrs (MIT). Ilustraciones generadas con IA.' }));
  }
  let instalar = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); instalar = e; });

  function ruta() {
    calla(); const [, , , a, b, c] = location.hash.split('/'), enLec = a === 'leccion';
    document.body.classList.toggle('en-leccion', enLec);
    vista.replaceChildren(enLec ? leccion(b, +c) : a === 'repaso' ? repaso() : a === 'ajustes' ? ajustes() : inicio());
    document.querySelectorAll('nav a').forEach(x => { x.href = BASE + (x.dataset.ir ? '/' + x.dataset.ir : ''); x.classList.toggle('act', x.dataset.ir === (a || '')); });
    const v = vencidas().length, g = $('#globo'); g.hidden = !v; g.textContent = v; window.scrollTo(0, 0);
  }
  ruta.calla = calla;
  return ruta;
  }

  /* ——— entrada: idioma y nivel ——— */
  const avanceDe = c => { try { const g = JSON.parse(localStorage.getItem('app-idiomas-' + c.codigo + '-v1') || '{}'), r = Object.keys(g.ratos || {}); return { ratos: r.length, sellos: [...new Set(r.map(x => x.split('-')[0]))].filter(m => [0, 1, 2].every(i => r.includes(`${m}-${i}`))).length }; } catch (e) { return { ratos: 0, sellos: 0 }; } };
  function escoge() {
    const p = el('div', { class: 'pag' }, el('h1', { class: 'saludo' }, '¿A dónde viajas hoy?'), el('p', { class: 'instr' }, 'Cada país es un idioma. Escoge el tuyo y empieza desde cero.'));
    CURSOS.forEach(c => {
      const a = avanceDe(c), hay = c.niveles.some(n => n.archivo);
      p.append(el('a', { class: 'pais', href: '#/' + c.codigo, 'data-piel': c.piel }, el('img', { src: c.portada, alt: '', loading: 'lazy' }), el('div', {}, el('small', {}, c.saludo), el('b', {}, c.nombre), el('span', {}, !hay ? 'En preparación' : a.ratos ? (a.sellos ? `${a.sellos} ${a.sellos === 1 ? 'sello' : 'sellos'} en tu pasaporte` : 'Continuar') : 'Empezar'))));
    });
    return p;
  }
  function niveles(c) {
    const p = el('div', { class: 'pag' }, el('a', { class: 'volver', href: '#/' }, '‹ Idiomas'), el('div', { class: 'pais fijo' }, el('img', { src: c.portada, alt: '' }), el('div', {}, el('small', {}, c.saludo), el('b', {}, c.nombre))), el('h2', {}, 'Escoge tu nivel'));
    c.niveles.forEach(n => p.append(el(n.archivo ? 'a' : 'div', Object.assign({ class: 'nivel' + (n.archivo ? '' : ' pronto') }, n.archivo ? { href: `#/${c.codigo}/${n.id}` } : {}), el('b', { class: 'sello' }, n.n), el('div', {}, el('b', {}, n.t), el('small', {}, n.archivo ? n.d : 'Pronto')))));
    return p;
  }

  let abierto = null, rutaCurso = null;
  const carga = src => new Promise((ok, mal) => { const s = el('script', { src }); s.onload = ok; s.onerror = mal; document.head.append(s); });
  async function navega() {
    const [, cod, niv] = location.hash.split('/'), c = CURSOS.find(x => x.codigo === cod), n = c && c.niveles.find(x => x.id === niv && x.archivo);
    if (abierto && abierto !== (n ? cod + niv : abierto)) { location.reload(); return; }   // otro curso: página limpia
    document.documentElement.dataset.piel = c ? c.piel : 'entrada'; document.body.classList.toggle('en-curso', !!n);
    if (!n) { if (rutaCurso) rutaCurso.calla(); document.body.classList.remove('en-leccion'); vista.replaceChildren(c ? niveles(c) : escoge()); window.scrollTo(0, 0); return; }
    if (!abierto) {
      abierto = cod + niv;
      try { await carga(n.archivo); } catch (e) { abierto = null; vista.replaceChildren(el('div', { class: 'pag' }, el('p', {}, 'No se pudo abrir el curso. Revisa tu internet e inténtalo otra vez.'), el('a', { class: 'btn', href: '#/' }, 'Volver'))); return; }
      rutaCurso = arranca(c, window.GUIA, `#/${cod}/${niv}`);
    }
    rutaCurso();
  }
  window.addEventListener('hashchange', navega); navega();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
