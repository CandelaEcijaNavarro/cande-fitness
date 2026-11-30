/* ═══════════════════════════════════════════════════════════════
   CANDE FITNESS — app.js
   Motor principal de la aplicación. Gestiona: rutinas, fases,
   cargas por ejercicio, temporizadores, progreso, spagat,
   perfil, biblioteca y PWA.
═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── DATOS: Rutina de 4 días ─────────────────────────────────── */
const WORKOUTS = [
  {
    day: 'LUNES', short: 'Lun', title: 'Tren inferior A', focus: 'Glúteos e isquiotibiales',
    mob: [
      'Marcha + balanceos de piernas · 4 min',
      'Movilidad de tobillo (rodilla hacia la pared) · 3 min',
      'Cambios 90/90 de cadera, sin forzar · 4 min',
      'Puente de glúteos sin peso · 2×10',
      'Práctica de bisagra de cadera · 3 min',
      'Zancada atrás dinámica, rango cómodo · 3 min',
      'Balanceo de aductores hacia atrás · 3 min',
      'Gato-vaca + rotación torácica · 4 min',
      'Sentadilla asistida + respiración · 4 min'
    ],
    strength: [
      ['Hip thrust en máquina o Smith', '2×8–12', 'Empieza con la barra o el mínimo. No arquees la zona lumbar.'],
      ['Peso muerto rumano con mancuernas', '2×8–10', 'Practica sin peso; después prueba 2–4 kg por mano si controlas la técnica.'],
      ['Curl femoral sentado', '2×10–12', 'Prueba con una carga ligera.'],
      ['Patada de glúteo en polea', '2×10–12 por pierna', 'Usa el mínimo de la polea y evita girar la cadera.'],
      ['Abducción de cadera en máquina', '2×12–15', 'Carga ligera y movimiento controlado.']
    ],
    cardio: ['Cinta de correr', '5 min suave + 20 min moderado + 5 min suave', 'Camina a un ritmo que te permita hablar. Empieza con poca inclinación.']
  },
  {
    day: 'MARTES', short: 'Mar', title: 'Tren superior A', focus: 'Espalda, pecho, hombros, brazos y abdomen',
    mob: [
      'Marcha o bici suave · 4 min',
      'Círculos de hombros y brazos · 3 min',
      'Deslizamientos de brazos en pared · 3 min',
      'Rotaciones torácicas en cuadrupedia · 4 min',
      'Enhebrar la aguja · 3 min',
      'Apertura dinámica de pecho · 3 min',
      'Movilidad de muñecas · 2 min',
      'Gato-vaca · 3 min',
      'Perro boca abajo suave, alternando talones · 3 min',
      'Respiración y movilidad suave · 2 min'
    ],
    strength: [
      ['Jalón al pecho', '2×10–12', 'Carga ligera; lleva los codos hacia abajo sin balancearte.'],
      ['Remo sentado en polea', '2×10–12', 'Mantén el tronco estable.'],
      ['Press de pecho en máquina', '2×10–12', 'Ajusta el asiento para que las asas queden a la altura del pecho.'],
      ['Pájaros / reverse pec deck', '2×12–15', 'Carga mínima o ligera.'],
      ['Elevaciones laterales', '2×12–15', 'Prueba 1–3 kg por mancuerna o sin peso.'],
      ['Extensión de tríceps en polea', '1–2×10–12', 'Ligero y controlado.'],
      ['Curl de bíceps', '1–2×10–12', 'Prueba 1–3 kg por mancuerna o una carga ligera.'],
      ['Dead bug', '2×8 por lado', 'Sin peso; mantén la zona lumbar estable.']
    ],
    cardio: ['Elíptica', '5 min suave + 20 min moderado + 5 min suave', 'Ritmo constante y cómodo.']
  },
  {
    day: 'JUEVES', short: 'Jue', title: 'Tren inferior B', focus: 'Cuádriceps y glúteos',
    mob: [
      'Marcha + balanceos de piernas · 4 min',
      'Movilidad de tobillo · 3 min',
      'Sentadilla dinámica asistida · 3 min',
      'Sentadilla Cossack asistida, rango corto · 3 min',
      'Cambios 90/90 de cadera · 4 min',
      'Zancada dinámica con apoyo · 3 min',
      'Balanceo de aductores hacia atrás · 3 min',
      'Puente de glúteos sin peso · 2×10',
      'Rotación torácica + gato-vaca · 3 min'
    ],
    strength: [
      ['Prensa de piernas', '2×10–12', 'Empieza con el carro vacío o el mínimo para probar.'],
      ['Sentadilla goblet a banco/cajón', '2×8–10', 'Sin peso o con mancuerna de 2–4 kg.'],
      ['Extensión de cuádriceps', '2×10–12', 'Carga ligera.'],
      ['Zancada hacia atrás con apoyo', '2×8 por pierna', 'Empieza con peso corporal.'],
      ['Abducción de cadera en máquina', '2×12–15', 'Carga ligera y controlada.'],
      ['Elevación de gemelos', '2×12–15', 'Peso corporal o carga ligera.']
    ],
    cardio: ['Bicicleta estática', '5 min suave + 20 min moderado + 5 min suave', 'Pedalea a un ritmo constante, sin forzar.']
  },
  {
    day: 'SÁBADO', short: 'Sáb', title: 'Tren superior B', focus: 'Espalda, pecho, hombros, brazos y abdomen',
    mob: [
      'Marcha o bici suave · 4 min',
      'Círculos de hombros · 3 min',
      'Deslizamientos de brazos en pared · 3 min',
      'Rotaciones torácicas · 4 min',
      'Enhebrar la aguja · 3 min',
      'Apertura dinámica de pecho · 3 min',
      'Movilidad de muñecas · 2 min',
      'Gato-vaca · 3 min',
      'Perro boca abajo suave · 3 min',
      'Respiración y movilidad suave · 2 min'
    ],
    strength: [
      ['Jalón al pecho con agarre neutro', '2×10–12', 'Carga ligera y movimiento controlado.'],
      ['Remo con pecho apoyado o máquina', '2×10–12', 'Evita encoger los hombros.'],
      ['Press inclinado de pecho en máquina', '2×10–12', 'Ajusta la máquina antes de empezar.'],
      ['Face pull en polea', '2×12–15', 'Carga mínima; lleva la cuerda hacia la cara con control.'],
      ['Elevaciones laterales', '1–2×12–15', 'Mancuernas ligeras o sin peso.'],
      ['Pallof press', '2×10 por lado', 'Muy ligero; evita que el tronco rote.']
    ],
    cardio: ['Cinta de correr', '5 min suave + 20 min moderado + 5 min suave', 'Puedes sustituirla por elíptica si te resulta más cómoda.']
  }
];

const SPAGAT_LEVELS = [
  { num: '01', name: 'Estiramiento inicial', desc: 'Puedo hacer zancada larga con las dos manos en el suelo sin dolor.' },
  { num: '02', name: 'Apertura en V sentada', desc: 'Puedo abrir las piernas a más de 90° sentada en el suelo.' },
  { num: '03', name: 'Semispagat asistido', desc: 'Pierna delantera estirada, rodilla trasera en el suelo con apoyo de manos.' },
  { num: '04', name: 'Semispagat libre', desc: 'Semispagat sin apoyo de manos, caderas cuadradas.' },
  { num: '05', name: 'Spagat completo', desc: '¡Las dos piernas completamente extendidas y la cadera tocando el suelo! 🎉' }
];

const MOBILITY_GUIDE = [
  { name: 'Movilidad de tobillo rodilla a la pared', cue: 'Lleva la rodilla hacia la pared sin levantar el talón del suelo.' },
  { name: 'Cambios 90/90 de cadera ejercicio', cue: 'Rota suavemente ambas caderas de lado a lado con la espalda larga.' },
  { name: 'Movilidad torácica en cuadrupedia', cue: 'Fija la cadera y abre el pecho acompañando con la respiración.' },
  { name: 'Enhebrar la aguja movilidad', cue: 'Desliza un brazo por debajo del cuerpo apoyando hombro y sien sin tensión.' },
  { name: 'Apertura dinámica de pecho', cue: 'Abre brazos controlando las costillas, sin arquear la lumbar.' },
  { name: 'Movilidad para spagat principiantes', cue: 'Alterna zancada profunda e isquios en medio split 30–60 s sin dolor agudo.' },
  { name: 'Estiramiento aductores splits', cue: 'Apoya antebrazos y balancea la cadera suave hacia atrás en postura de rana.' }
];

/* ── ALMACENAMIENTO ──────────────────────────────────────────── */
const STORE_KEY  = 'candeFitnessV2';
const LEGACY_KEY = 'candeFitness';

function defaultData() {
  return {
    done: [],             // índices de días completados esta semana (0..3)
    checked: {},          // { "0": { mobility: {}, strength: {}, cardio: false } }
    exerciseLoads: {},    // { [nombreEjercicio]: { weight, reps, updatedAt } }
    workoutHistory: [],   // [{ date, iso, dayIndex, day, title }]
    logs: [],             // [{ date, weight, waist, hips }]
    spagat: 0,            // nivel alcanzado (0..5)
    restSecs: 90,         // segundos de descanso por defecto
    spotify: '',          // URL personalizada de playlist
    profile: { name: '', goal: '', avatar: '🏋️' }
  };
}

function mergeWithDefaults(raw) {
  const def = defaultData();
  if (!raw || typeof raw !== 'object') return def;
  return {
    done: Array.isArray(raw.done) ? raw.done.filter(n => Number.isInteger(n) && n >= 0 && n < WORKOUTS.length) : [],
    checked: raw.checked && typeof raw.checked === 'object' ? raw.checked : {},
    exerciseLoads: raw.exerciseLoads && typeof raw.exerciseLoads === 'object' ? raw.exerciseLoads : {},
    workoutHistory: Array.isArray(raw.workoutHistory) ? raw.workoutHistory : [],
    logs: Array.isArray(raw.logs) ? raw.logs : [],
    spagat: Number.isFinite(raw.spagat) ? Math.max(0, Math.min(5, raw.spagat)) : 0,
    restSecs: Number.isFinite(raw.restSecs) && raw.restSecs > 0 ? raw.restSecs : 90,
    spotify: typeof raw.spotify === 'string' ? raw.spotify : '',
    profile: {
      name: raw.profile && typeof raw.profile.name === 'string' ? raw.profile.name : '',
      goal: raw.profile && typeof raw.profile.goal === 'string' ? raw.profile.goal : '',
      avatar: raw.profile && typeof raw.profile.avatar === 'string' ? raw.profile.avatar : '🏋️'
    }
  };
}

function loadData() {
  try {
    const current = localStorage.getItem(STORE_KEY);
    if (current) return mergeWithDefaults(JSON.parse(current));

    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const migrated = mergeWithDefaults(JSON.parse(legacy));
      saveData(migrated);
      return migrated;
    }
    return defaultData();
  } catch {
    return defaultData();
  }
}

function saveData(data) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } catch {
    toast('No se pudo guardar en el almacenamiento local.');
  }
}

/* ── HELPERS ─────────────────────────────────────────────────── */
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

let timerDefaultSecs = 90;
let toastTimer = null;
let libraryFilter = 'all';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDurationLabel(secs) {
  if (secs >= 120 && secs % 60 === 0) return `${secs / 60} min`;
  if (secs > 90 && secs % 60 !== 0) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}m ${s}s`;
  }
  return `${secs} s`;
}

function parseMinutesFromText(text) {
  const match = String(text).match(/(\d+)\s*min/i);
  return match ? parseInt(match[1], 10) : null;
}

function normalizeSpotifyUrl(raw) {
  const val = String(raw || '').trim();
  if (!val) return '';
  if (/^spotify:/i.test(val)) return val;
  if (/^https?:\/\//i.test(val)) return val;
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(val)) return 'https://' + val;
  return null;
}

function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ── NAVEGACIÓN SPA ──────────────────────────────────────────── */
let currentWorkoutDay = 0;
let currentPhase = 'mobility';

function goTo(pageId) {
  $$('.page').forEach(p => p.classList.remove('active'));
  $$('.nav').forEach(n => n.classList.toggle('active', n.dataset.go === pageId));

  const page = $('#' + pageId);
  if (page) page.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'instant' });

  if (pageId === 'home')     renderHome();
  if (pageId === 'progress') renderProgress();
  if (pageId === 'profile')  renderProfile();
  if (pageId === 'library')  renderLibrary();
}

/* ── INICIO / HOME ───────────────────────────────────────────── */
function renderHome() {
  const data = loadData();
  $('#weekProgress').textContent = `${data.done.length}/4 completados`;

  const greetingEl = $('#heroGreeting');
  if (greetingEl) {
    greetingEl.textContent = data.profile.name ? `Hola, ${data.profile.name}` : 'Un día más';
  }
  const subtitleEl = $('#heroSubtitle');
  if (subtitleEl) {
    subtitleEl.textContent = data.profile.goal
      ? data.profile.goal
      : 'Tu plan de 4 días para trabajar fuerza, cardio y movilidad.';
  }

  $('#weekCards').innerHTML = WORKOUTS.map((w, i) => `
    <button type="button" class="day-card${data.done.includes(i) ? ' done' : ''}" data-open="${i}" aria-label="Abrir entrenamiento ${esc(w.day)}">
      <span class="day">${esc(w.day)}</span>
      <h3>${esc(w.title)}</h3>
      <p>${esc(w.focus)}</p>
    </button>
  `).join('');

  $$('[data-open]').forEach(b => {
    b.addEventListener('click', () => openWorkout(+b.dataset.open));
  });

  renderSpagatHome(data);
  renderSpotify(data);
}

function renderSpagatHome(data) {
  const container = $('#spagatLevels');
  if (!container) return;
  container.innerHTML = SPAGAT_LEVELS.map((lvl, i) => `
    <button type="button" class="spagat-level${data.spagat > i ? ' reached' : ''}" data-lvl="${i + 1}">
      <span class="level-num">${lvl.num}</span>
      <div>
        <div class="level-name">${esc(lvl.name)}</div>
        <div class="level-desc">${esc(lvl.desc)}</div>
      </div>
      <span class="check-mark">✓</span>
    </button>
  `).join('');

  $$('.spagat-level').forEach(btn => {
    btn.addEventListener('click', () => {
      const lvl = +btn.dataset.lvl;
      const fresh = loadData();
      fresh.spagat = (fresh.spagat === lvl) ? lvl - 1 : lvl;
      saveData(fresh);
      renderSpagatHome(fresh);
      const msg = $('#spagatMsg');
      if (msg) {
        msg.textContent = fresh.spagat === 5
          ? '🎉 ¡Increíble! ¡Has conseguido el spagat!'
          : fresh.spagat > 0
            ? `Nivel ${fresh.spagat} guardado.`
            : 'Objetivo reiniciado.';
        setTimeout(() => { msg.textContent = ''; }, 2500);
      }
    });
  });
}

function renderSpotify(data) {
  const link = $('#spotifyOpenLink');
  if (link) {
    link.href = data.spotify || 'https://open.spotify.com/search/workout%20motivation';
    link.textContent = data.spotify ? 'Abrir mi playlist ↗' : 'Abrir Spotify ↗';
  }
  const urlInput = $('#spotifyUrl');
  if (urlInput) urlInput.value = data.spotify || '';
}

/* ── ENTRENAMIENTO ───────────────────────────────────────────── */
function renderDayTabs() {
  const tabsEl = $('#workoutDayTabs');
  if (!tabsEl) return;
  const data = loadData();
  tabsEl.innerHTML = WORKOUTS.map((w, i) => `
    <button type="button" class="day-pill${i === currentWorkoutDay ? ' active' : ''}${data.done.includes(i) ? ' done' : ''}" data-switch-day="${i}">
      ${esc(w.short)}${data.done.includes(i) ? ' ✓' : ''}
    </button>
  `).join('');

  $$('[data-switch-day]').forEach(btn => {
    btn.addEventListener('click', () => openWorkout(+btn.dataset.switchDay));
  });
}

function updateCompleteButtonState() {
  const data = loadData();
  const btn = $('#completeWorkout');
  if (!btn) return;
  const isDone = data.done.includes(currentWorkoutDay);
  btn.textContent = isDone ? 'Día completado ✓ (toca para desmarcar)' : 'Marcar día como completado ✓';
  btn.classList.toggle('is-done', isDone);
}

function openWorkout(i) {
  currentWorkoutDay = (i >= 0 && i < WORKOUTS.length) ? i : 0;
  currentPhase = 'mobility';

  $('#workoutDay').textContent = WORKOUTS[currentWorkoutDay].day;
  $('#workoutTitle').textContent = WORKOUTS[currentWorkoutDay].title;
  $('#workoutFocus').textContent = WORKOUTS[currentWorkoutDay].focus;

  renderDayTabs();
  updateCompleteButtonState();
  $$('.phase').forEach(b => b.classList.toggle('active', b.dataset.phase === 'mobility'));
  renderPhase();
  goTo('workout');
}

function isExerciseChecked(data, dayIdx, phase, key) {
  return Boolean(data.checked?.[dayIdx]?.[phase]?.[key]);
}

function setExerciseChecked(dayIdx, phase, key, val) {
  const data = loadData();
  if (!data.checked[dayIdx]) data.checked[dayIdx] = {};
  if (!data.checked[dayIdx][phase] || typeof data.checked[dayIdx][phase] !== 'object') {
    data.checked[dayIdx][phase] = {};
  }
  data.checked[dayIdx][phase][key] = Boolean(val);
  saveData(data);
}

function renderPhase() {
  const w = WORKOUTS[currentWorkoutDay];
  const data = loadData();
  $$('.phase').forEach(b => b.classList.toggle('active', b.dataset.phase === currentPhase));

  const content = $('#phaseContent');
  if (!content) return;

  if (currentPhase === 'mobility') {
    content.innerHTML =
      `<div class="card"><h3>🤸 Movilidad dinámica · 30 minutos</h3>
       <p class="muted small">Haz los movimientos de forma suave y sin dolor. No busques el estiramiento máximo antes de la fuerza.</p></div>` +
      w.mob.map((x, idx) => {
        const mins = parseMinutesFromText(x);
        const timerSecs = mins ? mins * 60 : 45;
        const timerText = mins ? `⏱ ${mins} min` : '⏱ Estirar 45 s';
        const checked = isExerciseChecked(data, currentWorkoutDay, 'mobility', idx);
        return buildMobilityItem(x, `${idx + 1} / ${w.mob.length}`, idx, checked, timerSecs, timerText);
      }).join('');
  } else if (currentPhase === 'strength') {
    content.innerHTML =
      `<div class="card"><h3>💪 Fuerza · hasta 60 minutos</h3>
       <p class="muted small">Anota el peso y repeticiones usadas: se guardan al instante para tu próxima sesión. Descansa ${formatDurationLabel(data.restSecs)} entre series.</p></div>` +
      w.strength.map((x, idx) => {
        const checked = isExerciseChecked(data, currentWorkoutDay, 'strength', idx);
        const savedLoad = data.exerciseLoads[x[0]] || {};
        return buildStrengthItem(x[0], x[1], x[2], idx, checked, savedLoad, data.restSecs);
      }).join('');
  } else {
    const cardioChecked = Boolean(data.checked?.[currentWorkoutDay]?.cardio);
    content.innerHTML = `
      <div class="item${cardioChecked ? ' done-item' : ''}">
        <div class="item-top">
          <div>
            <h3>${esc(w.cardio[0])}</h3>
            <p>${esc(w.cardio[2])}</p>
            <span class="sets">${esc(w.cardio[1])}</span>
          </div>
          <span class="pill">30 min</span>
        </div>
        <div class="item-actions">
          <label class="check-label">
            <input class="check item-check" type="checkbox" data-phase="cardio" data-idx="0" ${cardioChecked ? 'checked' : ''} aria-label="Marcar cardio como hecho"> Hecho
          </label>
          <button type="button" class="small-btn" id="startCardio">⏱ Temporizador 30 min</button>
        </div>
      </div>`;
    $('#startCardio').addEventListener('click', () => startTimer(1800, 'Cardio · 30 minutos'));
  }
}

function buildMobilityItem(title, meta, idx, checked, timerSecs, timerText) {
  return `
    <article class="item${checked ? ' done-item' : ''}">
      <div class="item-top">
        <div>
          <h3>${esc(title)}</h3>
          <p>Realiza el movimiento de forma controlada y fluida.</p>
          <span class="sets">${esc(meta)}</span>
        </div>
        <span class="pill">Movilidad</span>
      </div>
      <div class="item-actions">
        <label class="check-label">
          <input class="check item-check" type="checkbox" data-phase="mobility" data-idx="${idx}" ${checked ? 'checked' : ''} aria-label="Marcar como hecho"> Hecho
        </label>
        <button type="button" class="small-btn rest-btn" data-secs="${timerSecs}" data-label="${esc(title)}">${timerText}</button>
      </div>
    </article>`;
}

function buildStrengthItem(title, tag, desc, idx, checked, savedLoad, restSecs) {
  const restLabel = formatDurationLabel(restSecs);
  const weightVal = savedLoad.weight ?? '';
  const repsVal   = savedLoad.reps ?? '';
  const hasSaved  = weightVal || repsVal;
  const lastSummary = hasSaved
    ? `Guardado: ${weightVal ? weightVal + ' kg' : '—'}${repsVal ? ' · ' + repsVal : ''}`
    : '';

  return `
    <article class="item${checked ? ' done-item' : ''}">
      <div class="item-top">
        <div>
          <h3>${esc(title)}</h3>
          <p>${esc(desc)}</p>
          <span class="sets">Fuerza</span>
        </div>
        <span class="pill">${esc(tag)}</span>
      </div>
      <div class="load-row">
        <label class="load-field">Peso / carga (kg)
          <input class="load-input" type="text" inputmode="decimal" data-exercise="${esc(title)}" data-field="weight" value="${esc(weightVal)}" placeholder="Ej. 20">
        </label>
        <label class="load-field">Series × Reps
          <input class="load-input" type="text" data-exercise="${esc(title)}" data-field="reps" value="${esc(repsVal)}" placeholder="Ej. 2×10">
        </label>
      </div>
      ${lastSummary ? `<div class="last-load" data-summary-for="${esc(title)}">${esc(lastSummary)}</div>` : `<div class="last-load hidden" data-summary-for="${esc(title)}"></div>`}
      <div class="item-actions">
        <label class="check-label">
          <input class="check item-check" type="checkbox" data-phase="strength" data-idx="${idx}" ${checked ? 'checked' : ''} aria-label="Marcar como hecho"> Hecho
        </label>
        <button type="button" class="small-btn rest-btn" data-secs="${restSecs}" data-label="Descanso · ${esc(title)}">⏱ Descanso ${restLabel}</button>
      </div>
    </article>`;
}

/* ── TEMPORIZADOR (sin drift en segundo plano + sonido iOS) ──── */
let timerInterval = null;
let timerRunning  = false;
let timerTotal    = 90;
let timerLeft     = 90;
let timerEndTime  = 0;
let audioCtx      = null;

function unlockAudio() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();
  } catch { /* ignore */ }
}

function playTimerChime() {
  try {
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc  = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.35);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.36);
    });
  } catch { /* ignore */ }
}

function startTimer(secs, label) {
  stopTimerLoop();
  timerRunning = false;
  timerTotal   = secs;
  timerLeft    = secs;

  $('#timerOverlay').hidden = false;
  $('#timerLabel').textContent = label || 'Descanso';
  $('#timerToggle').textContent = 'Iniciar';
  updateTimerDisplay(true);
}

function stopTimerLoop() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  timerRunning = false;
}

function finishTimer() {
  stopTimerLoop();
  timerLeft = 0;
  updateTimerDisplay(false);
  $('#timerToggle').textContent = 'Repetir';
  playTimerChime();
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  toast('⏰ ¡Tiempo completado!');
}

function tickTimer() {
  const remaining = Math.max(0, Math.ceil((timerEndTime - Date.now()) / 1000));
  if (remaining !== timerLeft) {
    timerLeft = remaining;
    updateTimerDisplay(false);
  }
  if (remaining <= 0) {
    finishTimer();
  }
}

function runTimer() {
  unlockAudio();
  if (timerLeft <= 0) timerLeft = timerTotal;
  timerEndTime = Date.now() + timerLeft * 1000;
  timerRunning = true;
  $('#timerToggle').textContent = 'Pausar';
  timerInterval = setInterval(tickTimer, 250);
}

function updateTimerDisplay(instant) {
  const m = Math.floor(timerLeft / 60);
  const s = timerLeft % 60;
  $('#timerValue').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

  const ring = $('#timerRingFg');
  if (ring) {
    const circumference = 2 * Math.PI * 52;
    const fraction = timerTotal > 0 ? Math.max(0, Math.min(1, timerLeft / timerTotal)) : 0;
    ring.style.transition = instant ? 'none' : 'stroke-dashoffset 0.25s linear';
    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference * (1 - fraction);
  }
}

/* ── PROGRESO ────────────────────────────────────────────────── */
function renderProgress() {
  const data = loadData();
  const totalSessions = Math.max(data.workoutHistory.length, data.done.length);

  $('#completedCount').textContent = totalSessions;
  $('#streakCount').textContent = `${data.done.length}/4`;

  // Semáforo semanal + botón nueva semana
  const dotsEl = $('#weekDots');
  if (dotsEl) {
    dotsEl.innerHTML = `
      <div class="week-dots-head">
        <h3>Plan semanal actual</h3>
        <button type="button" class="secondary" id="newWeekBtn" style="min-height:36px;padding:6px 12px;font-size:12px">Nueva semana</button>
      </div>
      <div class="dots-row">
        ${WORKOUTS.map((w, i) => `
          <button type="button" class="dot${data.done.includes(i) ? ' done' : ''}" data-open-from-dot="${i}" title="${esc(w.day)} · ${esc(w.title)}">
            ${esc(w.short)} ${data.done.includes(i) ? '✓' : ''}
          </button>`).join('')}
      </div>`;

    $('#newWeekBtn').addEventListener('click', () => {
      const fresh = loadData();
      if (fresh.done.length === 0 && Object.keys(fresh.checked).length === 0) {
        toast('La semana ya está lista para empezar.');
        return;
      }
      if (confirm('¿Iniciar una nueva semana? Se limpiarán los checks semanales, pero se mantendrán tu historial de sesiones, pesos y medidas.')) {
        fresh.done = [];
        fresh.checked = {};
        saveData(fresh);
        toast('Nueva semana iniciada 💪');
        renderProgress();
        renderHome();
      }
    });

    $$('[data-open-from-dot]').forEach(btn => {
      btn.addEventListener('click', () => openWorkout(+btn.dataset.openFromDot));
    });
  }

  // Resumen de pesos y cargas por ejercicio
  const weightsEl = $('#exerciseWeightsSummary');
  if (weightsEl) {
    const entries = Object.entries(data.exerciseLoads || {}).filter(([, v]) => v && (v.weight || v.reps));
    if (entries.length === 0) {
      weightsEl.innerHTML = '<p class="muted small">Todavía no has anotado cargas en fuerza.</p>';
    } else {
      weightsEl.innerHTML = entries.map(([name, val]) => `
        <div class="weight-entry">
          <strong>${esc(name)}</strong>
          <span>${esc(val.weight ? val.weight + ' kg' : '—')}${val.reps ? ' · ' + esc(val.reps) : ''}</span>
        </div>`).join('');
    }
  }

  // Historial de sesiones completadas
  const whEl = $('#workoutHistoryList');
  if (whEl) {
    if (!data.workoutHistory || data.workoutHistory.length === 0) {
      whEl.innerHTML = '<p class="muted small">Cuando marques un día como completado aparecerá aquí con su fecha.</p>';
    } else {
      whEl.innerHTML = [...data.workoutHistory].reverse().slice(0, 15).map(item => `
        <div class="log-entry">
          <strong>${esc(item.date)}</strong> · ${esc(item.day)} — ${esc(item.title)}
        </div>`).join('');
    }
  }

  // Último registro en el formulario de medidas
  const last = (data.logs || []).at(-1);
  if (last) {
    $('#weight').value = last.weight || '';
    $('#waist').value  = last.waist  || '';
    $('#hips').value   = last.hips   || '';
  } else {
    $('#weight').value = '';
    $('#waist').value  = '';
    $('#hips').value   = '';
  }

  // Historial de medidas
  const hist = $('#logsHistory');
  if (hist) {
    if (!data.logs || data.logs.length === 0) {
      hist.innerHTML = '<p class="muted small">Todavía no hay registros.</p>';
    } else {
      hist.innerHTML = [...data.logs].reverse().slice(0, 12).map(l => {
        const parts = [];
        if (l.weight) parts.push(`Peso: ${esc(l.weight)} kg`);
        if (l.waist)  parts.push(`Cintura: ${esc(l.waist)} cm`);
        if (l.hips)   parts.push(`Cadera: ${esc(l.hips)} cm`);
        return `<div class="log-entry"><strong>${esc(l.date)}</strong> · ${parts.join(' · ')}</div>`;
      }).join('');
    }
  }
}

/* ── PERFIL ──────────────────────────────────────────────────── */
function renderProfile() {
  const data = loadData();
  const p = data.profile || {};

  $('#avatarDisplay').textContent = p.avatar || '🏋️';
  $('#profileName').value  = p.name  || '';
  $('#profileGoal').value  = p.goal  || '';

  $$('.avatar-picker span').forEach(span => {
    span.classList.toggle('selected', span.dataset.emoji === (p.avatar || '🏋️'));
  });

  timerDefaultSecs = data.restSecs || 90;
  $$('.preset-btn[data-secs]').forEach(btn => {
    btn.classList.toggle('active', +btn.dataset.secs === timerDefaultSecs);
  });
  $('#currentPreset').textContent = formatDurationLabel(timerDefaultSecs);
}

/* ── BIBLIOTECA ──────────────────────────────────────────────── */
function applyLibraryFilter() {
  const searchEl = $('#librarySearch');
  const q = searchEl ? searchEl.value.toLowerCase().trim() : '';

  const showMob = libraryFilter === 'all' || libraryFilter === 'mobility';
  const showStr = libraryFilter === 'all' || libraryFilter === 'strength';

  let mobVisible = 0;
  $$('#mobilityLinks .lib-item').forEach(el => {
    const match = showMob && el.dataset.search.includes(q);
    el.style.display = match ? '' : 'none';
    if (match) mobVisible++;
  });
  $('#mobilityLibCard').style.display = mobVisible > 0 ? '' : 'none';

  let strVisible = 0;
  $$('#exerciseLinks .lib-item').forEach(el => {
    const match = showStr && el.dataset.search.includes(q);
    el.style.display = match ? '' : 'none';
    if (match) strVisible++;
  });
  $('#strengthLibCard').style.display = strVisible > 0 ? '' : 'none';

  const emptyEl = $('#libraryEmpty');
  if (emptyEl) emptyEl.classList.toggle('hidden', mobVisible + strVisible > 0);
}

function renderLibrary() {
  const strengthMap = new Map();
  WORKOUTS.forEach(w => {
    w.strength.forEach(([name, sets, cue]) => {
      if (!strengthMap.has(name)) strengthMap.set(name, { name, sets, cue, day: w.title });
    });
  });

  $('#mobilityLinks').innerHTML = MOBILITY_GUIDE.map(item => `
    <div class="lib-item" data-search="${esc((item.name + ' ' + item.cue).toLowerCase())}">
      <div class="lib-item-top">
        <span class="lib-item-title">${esc(item.name)}</span>
      </div>
      <div class="lib-item-cue">${esc(item.cue)}</div>
      <a class="lib-video-link" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(item.name)}">Ver vídeo explicativo en YouTube ↗</a>
    </div>`
  ).join('');

  $('#exerciseLinks').innerHTML = [...strengthMap.values()].map(item => `
    <div class="lib-item" data-search="${esc((item.name + ' ' + item.cue + ' ' + item.day).toLowerCase())}">
      <div class="lib-item-top">
        <span class="lib-item-title">${esc(item.name)}</span>
        <span class="pill">${esc(item.sets)}</span>
      </div>
      <div class="lib-item-cue">${esc(item.cue)}</div>
      <a class="lib-video-link" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(item.name + ' técnica gimnasio')}">Ver vídeo explicativo en YouTube ↗</a>
    </div>`
  ).join('');

  applyLibraryFilter();
}

/* ── INICIALIZACIÓN ════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  const initData = loadData();
  timerDefaultSecs = initData.restSecs || 90;

  renderHome();
  renderLibrary();

  /* ── Navegación inferior ── */
  $$('.nav').forEach(btn => {
    btn.addEventListener('click', () => {
      const dest = btn.dataset.go;
      if (dest === 'workout') {
        openWorkout(currentWorkoutDay);
      } else {
        goTo(dest);
      }
    });
  });

  /* ── Botón volver ── */
  document.addEventListener('click', e => {
    const back = e.target.closest('[data-go="home"]');
    if (back && back.classList.contains('back')) goTo('home');
  });

  /* ── Tabs de fase ── */
  $$('.phase').forEach(btn => {
    btn.addEventListener('click', () => {
      currentPhase = btn.dataset.phase;
      renderPhase();
    });
  });

  /* ── Checkboxes de ejercicios (persistentes) ── */
  document.addEventListener('change', e => {
    const chk = e.target.closest('.item-check');
    if (!chk) return;
    const card = chk.closest('.item');
    if (card) card.classList.toggle('done-item', chk.checked);

    const ph = chk.dataset.phase;
    const idx = chk.dataset.idx;
    if (ph === 'cardio') {
      const data = loadData();
      if (!data.checked[currentWorkoutDay]) data.checked[currentWorkoutDay] = {};
      data.checked[currentWorkoutDay].cardio = chk.checked;
      saveData(data);
    } else if (ph) {
      setExerciseChecked(currentWorkoutDay, ph, idx, chk.checked);
    }
  });

  /* ── Cargas y repeticiones por ejercicio (autoguardado) ── */
  document.addEventListener('input', e => {
    const inp = e.target.closest('.load-input');
    if (!inp) return;
    const exName = inp.dataset.exercise;
    const field  = inp.dataset.field;
    if (!exName || !field) return;

    const data = loadData();
    if (!data.exerciseLoads[exName]) data.exerciseLoads[exName] = {};
    data.exerciseLoads[exName][field] = inp.value.trim();
    data.exerciseLoads[exName].updatedAt = new Date().toLocaleDateString('es-ES');
    saveData(data);

    const card = inp.closest('.item');
    const summaryEl = card ? card.querySelector('.last-load') : null;
    if (summaryEl) {
      const wVal = data.exerciseLoads[exName].weight || '';
      const rVal = data.exerciseLoads[exName].reps || '';
      if (wVal || rVal) {
        summaryEl.textContent = `Guardado: ${wVal ? wVal + ' kg' : '—'}${rVal ? ' · ' + rVal : ''}`;
        summaryEl.classList.remove('hidden');
      } else {
        summaryEl.textContent = '';
        summaryEl.classList.add('hidden');
      }
    }
  });

  /* ── Completar / desmarcar workout ── */
  $('#completeWorkout').addEventListener('click', () => {
    const data = loadData();
    const w = WORKOUTS[currentWorkoutDay];
    const todayDate = new Date().toLocaleDateString('es-ES');
    const todayIso  = new Date().toISOString().split('T')[0];

    if (data.done.includes(currentWorkoutDay)) {
      data.done = data.done.filter(d => d !== currentWorkoutDay);
      saveData(data);
      toast('Día desmarcado.');
    } else {
      data.done.push(currentWorkoutDay);
      const alreadyLoggedToday = data.workoutHistory.some(
        h => h.iso === todayIso && h.dayIndex === currentWorkoutDay
      );
      if (!alreadyLoggedToday) {
        data.workoutHistory.push({
          date: todayDate,
          iso: todayIso,
          dayIndex: currentWorkoutDay,
          day: w.day,
          title: w.title
        });
      }
      saveData(data);
      toast('¡Día completado! 💪');
    }
    renderDayTabs();
    updateCompleteButtonState();
    renderHome();
  });

  /* ── Temporizador: inicio/pausa ── */
  $('#timerToggle').addEventListener('click', () => {
    if (timerRunning) {
      tickTimer();
      stopTimerLoop();
      $('#timerToggle').textContent = 'Continuar';
    } else {
      runTimer();
    }
  });

  /* ── Temporizador: reiniciar ── */
  $('#timerReset').addEventListener('click', () => {
    stopTimerLoop();
    timerLeft = timerTotal;
    $('#timerToggle').textContent = 'Iniciar';
    updateTimerDisplay(true);
  });

  /* ── Temporizador: ajustes rápidos dentro del modal ── */
  $$('.timer-set').forEach(btn => {
    btn.addEventListener('click', () => {
      const secs = +btn.dataset.secs;
      stopTimerLoop();
      timerTotal = secs;
      timerLeft  = secs;
      $('#timerToggle').textContent = 'Iniciar';
      updateTimerDisplay(true);
    });
  });

  $('#timerAdd15').addEventListener('click', () => {
    timerLeft  += 15;
    timerTotal  = Math.max(timerTotal, timerLeft);
    if (timerRunning) {
      timerEndTime = Date.now() + timerLeft * 1000;
    }
    updateTimerDisplay(false);
  });

  /* ── Temporizador: cerrar ── */
  $('#closeTimer').addEventListener('click', () => {
    stopTimerLoop();
    $('#timerOverlay').hidden = true;
  });

  /* ── Botones de descanso y estiramiento (delegado) ── */
  document.addEventListener('click', e => {
    const btn = e.target.closest('.rest-btn, .stretch-quick-btn');
    if (btn) {
      const secs  = +(btn.dataset.secs) || timerDefaultSecs;
      const label = btn.dataset.label || 'Descanso entre series';
      startTimer(secs, label);
    }
  });

  /* ── Actualizar timer al volver a primer plano en iPhone ── */
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && timerRunning) tickTimer();
  });

  /* ── Búsqueda y filtros de biblioteca (una sola vez) ── */
  const searchEl = $('#librarySearch');
  if (searchEl) searchEl.addEventListener('input', applyLibraryFilter);
  $$('#libraryFilters .preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      libraryFilter = btn.dataset.filter || 'all';
      $$('#libraryFilters .preset-btn').forEach(b => b.classList.toggle('active', b === btn));
      applyLibraryFilter();
    });
  });

  /* ── Guardar métricas ── */
  $('#saveMetrics').addEventListener('click', () => {
    const w  = $('#weight').value.trim();
    const wa = $('#waist').value.trim();
    const h  = $('#hips').value.trim();
    if (!w && !wa && !h) { toast('Rellena al menos un campo.'); return; }

    const data = loadData();
    data.logs.push({
      date: new Date().toLocaleDateString('es-ES'),
      weight: w,
      waist: wa,
      hips: h
    });
    saveData(data);
    $('#savedMsg').textContent = '✓ Registro guardado en este dispositivo.';
    setTimeout(() => { $('#savedMsg').textContent = ''; }, 3000);
    renderProgress();
  });

  /* ── Borrar todo el progreso ── */
  $('#resetProgress').addEventListener('click', () => {
    if (confirm('¿Seguro que quieres borrar todo el progreso guardado? Esta acción no se puede deshacer.')) {
      const fresh = defaultData();
      saveData(fresh);
      localStorage.removeItem(LEGACY_KEY);
      toast('Progreso borrado.');
      renderProgress();
      renderHome();
      renderProfile();
    }
  });

  /* ── Perfil: avatar ── */
  $('#changeAvatar').addEventListener('click', () => {
    $('#avatarPicker').classList.toggle('hidden');
  });

  $$('.avatar-picker span').forEach(span => {
    span.addEventListener('click', () => {
      const emoji = span.dataset.emoji;
      $('#avatarDisplay').textContent = emoji;
      $('#avatarPicker').classList.add('hidden');
      $$('.avatar-picker span').forEach(s => s.classList.remove('selected'));
      span.classList.add('selected');
    });
  });

  /* ── Perfil: guardar ── */
  $('#saveProfile').addEventListener('click', () => {
    const data = loadData();
    data.profile.name   = $('#profileName').value.trim();
    data.profile.goal   = $('#profileGoal').value.trim();
    data.profile.avatar = $('#avatarDisplay').textContent;
    saveData(data);
    renderHome();
    toast('Perfil guardado ✓');
    $('#profileMsg').textContent = '✓ Perfil guardado.';
    setTimeout(() => { $('#profileMsg').textContent = ''; }, 3000);
  });

  /* ── Timer presets ── */
  $$('.timer-presets .preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const secs = +btn.dataset.secs;
      const data = loadData();
      data.restSecs = secs;
      saveData(data);
      timerDefaultSecs = secs;
      $$('.timer-presets .preset-btn').forEach(b => b.classList.toggle('active', +b.dataset.secs === secs));
      const label = formatDurationLabel(secs);
      $('#currentPreset').textContent = label;
      toast(`Descanso: ${label}`);
    });
  });

  /* ── Notificaciones ── */
  $('#requestNotif').addEventListener('click', async () => {
    if (!('Notification' in window)) {
      const msg = 'En iPhone, instala la app primero en pantalla de inicio (iOS 16.4+) o usa la alarma del móvil.';
      $('#notifMsg').textContent = msg;
      toast('Notificaciones no disponibles aquí.');
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      const msg = perm === 'granted'
        ? '✓ Notificaciones activadas'
        : 'Notificaciones denegadas. Actívalas en Ajustes del navegador.';
      $('#notifMsg').textContent = msg;
      toast(msg);
    } catch {
      toast('No se pudieron activar las notificaciones.');
    }
  });

  /* ── Exportar datos ── */
  $('#exportData').addEventListener('click', () => {
    const data = loadData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `cande_fitness_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Datos exportados ✓');
  });

  /* ── Importar datos ── */
  $('#importDataBtn').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed   = JSON.parse(ev.target.result);
        const merged   = mergeWithDefaults(parsed);
        saveData(merged);
        toast('Datos importados ✓');
        renderHome();
        renderProgress();
        renderProfile();
      } catch {
        toast('Error: archivo JSON no válido.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  /* ── Spotify ── */
  $('#editSpotify').addEventListener('click', () => {
    $('#spotifyEdit').classList.toggle('hidden');
  });

  $('#saveSpotify').addEventListener('click', () => {
    const raw = $('#spotifyUrl').value;
    const url = normalizeSpotifyUrl(raw);
    if (url === null) {
      toast('Introduce un enlace válido (https://...).');
      return;
    }
    const data = loadData();
    data.spotify = url;
    saveData(data);
    renderSpotify(data);
    $('#spotifyEdit').classList.add('hidden');
    toast(url ? 'Playlist guardada ✓' : 'Playlist restablecida ✓');
  });

  /* ── PWA: instalar (Android/Chrome + guía iPhone Safari) ── */
  let installPrompt = null;
  const isStandalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  if (isIOS && !isStandalone) {
    $('#installBtn').hidden = false;
  }

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    installPrompt = e;
    if (!isStandalone) $('#installBtn').hidden = false;
  });

  $('#installBtn').addEventListener('click', async () => {
    if (installPrompt) {
      installPrompt.prompt();
      const { outcome } = await installPrompt.userChoice;
      if (outcome === 'accepted') toast('App instalada ✓');
      installPrompt = null;
      $('#installBtn').hidden = true;
    } else if (isIOS) {
      $('#iosInstallModal').hidden = false;
    }
  });

  $('#closeIosModal').addEventListener('click', () => { $('#iosInstallModal').hidden = true; });
  $('#okIosModal').addEventListener('click', () => { $('#iosInstallModal').hidden = true; });

  /* ── Service Worker ── */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
});
