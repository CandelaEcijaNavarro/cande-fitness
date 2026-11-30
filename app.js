/* ═══════════════════════════════════════════════════════════════
   CANDE FITNESS — app.js
   Motor principal de la aplicación. Gestiona: rutinas, fases,
   temporizadores, progreso, spagat, perfil, biblioteca y PWA.
═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── DATOS: Rutina de 4 días ─────────────────────────────────── */
const WORKOUTS = [
  {
    day: 'LUNES', title: 'Tren inferior A', focus: 'Glúteos e isquiotibiales',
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
    day: 'MARTES', title: 'Tren superior A', focus: 'Espalda, pecho, hombros, brazos y abdomen',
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
    day: 'JUEVES', title: 'Tren inferior B', focus: 'Cuádriceps y glúteos',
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
    day: 'SÁBADO', title: 'Tren superior B', focus: 'Espalda, pecho, hombros, brazos y abdomen',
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

const MOBILITY_SEARCHES = [
  'Movilidad de tobillo rodilla a la pared',
  'Cambios 90/90 de cadera ejercicio',
  'Movilidad torácica en cuadrupedia',
  'Enhebrar la aguja movilidad',
  'Apertura dinámica de pecho',
  'Movilidad para spagat principiantes',
  'Estiramiento aductores splits'
];

/* ── ALMACENAMIENTO ──────────────────────────────────────────── */
const STORE_KEY = 'candeFitnessV2';

function loadData() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || defaultData();
  } catch {
    return defaultData();
  }
}

function defaultData() {
  return {
    done: [],          // índices de días completados esta semana
    logs: [],          // { date, weight, waist, hips }
    spagat: 0,         // nivel alcanzado (0 = ninguno)
    restSecs: 90,      // segundos de descanso por defecto
    spotify: '',       // URL personalizada de playlist
    profile: { name: '', goal: '', avatar: '🏋️' }
  };
}

function saveData(data) {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

/* ── HELPERS ─────────────────────────────────────────────────── */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

let timerDefaultSecs = 90;  // actualizado desde perfil

function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2600);
}

/* ── NAVEGACIÓN SPA ──────────────────────────────────────────── */
let currentWorkoutDay = 0;
let currentPhase = 'mobility';

function goTo(pageId) {
  $$('.page').forEach(p => p.classList.remove('active'));
  $$('.nav').forEach(n => n.classList.toggle('active', n.dataset.go === pageId));

  const page = $('#' + pageId);
  if (page) page.classList.add('active');

  if (pageId === 'home')     renderHome();
  if (pageId === 'progress') renderProgress();
  if (pageId === 'profile')  renderProfile();
  if (pageId === 'library')  renderLibrary();
}

/* ── INICIO / HOME ───────────────────────────────────────────── */
function renderHome() {
  const data = loadData();
  $('#weekProgress').textContent = `${data.done.length}/4 completados`;

  // Tarjetas de días
  $('#weekCards').innerHTML = WORKOUTS.map((w, i) => `
    <button class="day-card${data.done.includes(i) ? ' done' : ''}" data-open="${i}" aria-label="Abrir entrenamiento ${w.day}">
      <span class="day">${w.day}</span>
      <h3>${w.title}</h3>
      <p>${w.focus}</p>
    </button>
  `).join('');

  $$('[data-open]').forEach(b => {
    b.addEventListener('click', () => openWorkout(+b.dataset.open));
  });

  // Spagat
  renderSpagatHome(data);

  // Spotify
  renderSpotify(data);
}

function renderSpagatHome(data) {
  const container = $('#spagatLevels');
  if (!container) return;
  container.innerHTML = SPAGAT_LEVELS.map((lvl, i) => `
    <button class="spagat-level${data.spagat > i ? ' reached' : ''}" data-lvl="${i + 1}">
      <span class="level-num">${lvl.num}</span>
      <div>
        <div class="level-name">${lvl.name}</div>
        <div class="level-desc">${lvl.desc}</div>
      </div>
      <span class="check-mark">✓</span>
    </button>
  `).join('');

  $$('.spagat-level').forEach(btn => {
    btn.addEventListener('click', () => {
      const lvl = +btn.dataset.lvl;
      const data = loadData();
      data.spagat = (data.spagat === lvl) ? lvl - 1 : lvl;
      saveData(data);
      renderSpagatHome(data);
      const msg = $('#spagatMsg');
      if (msg) {
        msg.textContent = data.spagat === 5
          ? '🎉 ¡Increíble! ¡Has conseguido el spagat!'
          : `Nivel ${data.spagat} guardado.`;
        setTimeout(() => { msg.textContent = ''; }, 2500);
      }
    });
  });
}

function renderSpotify(data) {
  const link = $('#spotifyOpenLink');
  if (link && data.spotify) {
    link.href = data.spotify;
    link.textContent = 'Abrir mi playlist ↗';
  }
  const urlInput = $('#spotifyUrl');
  if (urlInput) urlInput.value = data.spotify || '';
}

/* ── ENTRENAMIENTO ───────────────────────────────────────────── */
function openWorkout(i) {
  currentWorkoutDay = i;
  currentPhase = 'mobility';

  $('#workoutDay').textContent = WORKOUTS[i].day;
  $('#workoutTitle').textContent = WORKOUTS[i].title;
  $('#workoutFocus').textContent = WORKOUTS[i].focus;

  // Resetear botón completar
  const btn = $('#completeWorkout');
  const data = loadData();
  btn.textContent = data.done.includes(i) ? 'Día completado ✓' : 'Marcar día como completado ✓';
  btn.disabled = data.done.includes(i);

  $$('.phase').forEach(b => b.classList.toggle('active', b.dataset.phase === 'mobility'));
  renderPhase();
  goTo('workout');
}

function renderPhase() {
  const w = WORKOUTS[currentWorkoutDay];
  $$('.phase').forEach(b => b.classList.toggle('active', b.dataset.phase === currentPhase));

  const content = $('#phaseContent');
  if (!content) return;

  if (currentPhase === 'mobility') {
    content.innerHTML =
      `<div class="card"><h3>🤸 Movilidad dinámica · 30 minutos</h3>
       <p class="muted small">Haz los movimientos de forma suave y sin dolor. No busques el estiramiento máximo antes de la fuerza.</p></div>` +
      w.mob.map((x, i) => buildItem(x, 'Movimiento', 'Realiza el movimiento de forma controlada.', `${i + 1} / ${w.mob.length}`, false)).join('');
  } else if (currentPhase === 'strength') {
    content.innerHTML =
      `<div class="card"><h3>💪 Fuerza · hasta 60 minutos</h3>
       <p class="muted small">Elige un peso que te permita terminar cada serie con 3–4 repeticiones "en reserva". Descansa 90–120 s en ejercicios grandes y 60–90 s en accesorios.</p></div>` +
      w.strength.map(x => buildItem(x[0], x[1], x[2], 'Fuerza', true)).join('');
  } else {
    content.innerHTML = `
      <div class="item">
        <div class="item-top">
          <div>
            <h3>${w.cardio[0]}</h3>
            <p>${w.cardio[2]}</p>
            <span class="sets">${w.cardio[1]}</span>
          </div>
        </div>
        <div class="item-actions">
          <button class="small-btn" id="startCardio">⏱ Temporizador 30 min</button>
        </div>
      </div>`;
    $('#startCardio').addEventListener('click', () => startTimer(1800, 'Cardio · 30 minutos'));
  }
}

function buildItem(title, tag, desc, meta, isStrength) {
  const data = loadData();
  const restSecs = data.restSecs || 90;
  const restLabel = restSecs < 60 ? `${restSecs} s` : `${Math.round(restSecs / 60)} min`;

  return `
    <article class="item">
      <div class="item-top">
        <div>
          <h3>${title}</h3>
          <p>${desc}</p>
          <span class="sets">${meta}</span>
        </div>
        <span class="pill">${tag}</span>
      </div>
      <div class="item-actions">
        <label class="check-label">
          <input class="check item-check" type="checkbox" aria-label="Marcar como hecho"> Hecho
        </label>
        ${isStrength ? `<button class="small-btn rest-btn" data-secs="${restSecs}">⏱ Descanso ${restLabel}</button>` : ''}
      </div>
    </article>`;
}

/* ── TEMPORIZADOR ────────────────────────────────────────────── */
let timerInterval = null;
let timerRunning  = false;
let timerTotal    = 90;
let timerLeft     = 90;

function startTimer(secs, label) {
  // Limpiar cualquier timer previo
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  timerRunning = false;
  timerTotal   = secs;
  timerLeft    = secs;

  $('#timerOverlay').hidden = false;
  $('#timerLabel').textContent = label || 'Descanso';
  $('#timerToggle').textContent = 'Iniciar';
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const m = Math.floor(timerLeft / 60);
  const s = timerLeft % 60;
  $('#timerValue').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

  // Anillo SVG
  const ring = $('#timerRingFg');
  if (ring) {
    const circumference = 2 * Math.PI * 52; // r=52
    const fraction = timerTotal > 0 ? timerLeft / timerTotal : 0;
    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference * (1 - fraction);
  }
}

/* ── PROGRESO ────────────────────────────────────────────────── */
function renderProgress() {
  const data = loadData();

  $('#completedCount').textContent = data.done.length;
  // Racha: días únicos en los últimos 7 días de los logs
  const thisWeekLogs = (data.logs || []).filter(l => {
    if (!l.date) return false;
    const d = new Date(l.date.split('/').reverse().join('-'));
    const diff = (Date.now() - d.getTime()) / 86400000;
    return diff <= 7;
  });
  $('#streakCount').textContent = data.done.length;

  // Dots de días completados
  const dotsEl = $('#weekDots');
  if (dotsEl) {
    dotsEl.innerHTML = `<h3>Días completados esta semana</h3>
      <div class="dots-row">
        ${WORKOUTS.map((w, i) => `
          <div class="dot${data.done.includes(i) ? ' done' : ''}" title="${w.day}">
            ${data.done.includes(i) ? '✓' : w.day.slice(0, 2)}
          </div>`).join('')}
      </div>`;
  }

  // Último registro en el form
  const last = (data.logs || []).at(-1);
  if (last) {
    $('#weight').value = last.weight || '';
    $('#waist').value  = last.waist  || '';
    $('#hips').value   = last.hips   || '';
  }

  // Historial
  const hist = $('#logsHistory');
  if (hist) {
    if (!data.logs || data.logs.length === 0) {
      hist.innerHTML = '<p class="muted">Todavía no hay registros.</p>';
    } else {
      hist.innerHTML = [...data.logs].reverse().slice(0, 10).map(l =>
        `<div class="log-entry">
          <strong>${l.date}</strong> · 
          ${l.weight ? `Peso: ${l.weight} kg` : ''} 
          ${l.waist  ? `· Cintura: ${l.waist} cm` : ''} 
          ${l.hips   ? `· Cadera: ${l.hips} cm` : ''}
        </div>`
      ).join('');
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

  // Timer presets
  timerDefaultSecs = data.restSecs || 90;
  $$('.preset-btn').forEach(btn => {
    btn.classList.toggle('active', +btn.dataset.secs === timerDefaultSecs);
  });
  $('#currentPreset').textContent = timerDefaultSecs < 60 ? `${timerDefaultSecs} s` : `${timerDefaultSecs / 60} min`;
}

/* ── BIBLIOTECA ──────────────────────────────────────────────── */
function renderLibrary() {
  const exercises = [...new Set(WORKOUTS.flatMap(w => w.strength.map(x => x[0])))];

  $('#mobilityLinks').innerHTML = MOBILITY_SEARCHES.map(x =>
    `<a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(x)}">${x} ↗</a>`
  ).join('');

  $('#exerciseLinks').innerHTML = exercises.map(x =>
    `<a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(x + ' técnica gimnasio')}">${x} ↗</a>`
  ).join('');

  // Búsqueda en biblioteca
  const search = $('#librarySearch');
  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.toLowerCase().trim();
      $$('#mobilityLinks a, #exerciseLinks a').forEach(a => {
        a.style.display = a.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }
}

/* ── INICIALIZACIÓN ══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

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

  /* ── Completar workout ── */
  $('#completeWorkout').addEventListener('click', () => {
    const data = loadData();
    if (!data.done.includes(currentWorkoutDay)) {
      data.done.push(currentWorkoutDay);
      saveData(data);
      toast('¡Día completado! 💪');
    }
    $('#completeWorkout').textContent = 'Día completado ✓';
    $('#completeWorkout').disabled = true;
    renderHome();
  });

  /* ── Temporizador: inicio/pausa ── */
  $('#timerToggle').addEventListener('click', () => {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerRunning  = false;
      $('#timerToggle').textContent = 'Continuar';
    } else {
      if (timerLeft <= 0) timerLeft = timerTotal;
      timerRunning = true;
      $('#timerToggle').textContent = 'Pausar';
      timerInterval = setInterval(() => {
        timerLeft--;
        updateTimerDisplay();
        if (timerLeft <= 0) {
          clearInterval(timerInterval);
          timerInterval = null;
          timerRunning  = false;
          $('#timerToggle').textContent = '¡Listo!';
          if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
          toast('⏰ ¡Tiempo!');
        }
      }, 1000);
    }
  });

  /* ── Temporizador: reiniciar ── */
  $('#timerReset').addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning  = false;
    timerLeft     = timerTotal;
    $('#timerToggle').textContent = 'Iniciar';
    updateTimerDisplay();
  });

  /* ── Temporizador: cerrar ── */
  $('#closeTimer').addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning  = false;
    $('#timerOverlay').hidden = true;
  });

  /* ── Descanso entre series (delegado) ── */
  document.addEventListener('click', e => {
    const btn = e.target.closest('.rest-btn');
    if (btn) {
      const secs = +(btn.dataset.secs) || timerDefaultSecs;
      startTimer(secs, 'Descanso entre series');
    }
  });

  /* ── Guardar métricas ── */
  $('#saveMetrics').addEventListener('click', () => {
    const w = $('#weight').value;
    const wa = $('#waist').value;
    const h  = $('#hips').value;
    if (!w && !wa && !h) { toast('Rellena al menos un campo.'); return; }

    const data = loadData();
    if (!data.logs) data.logs = [];
    data.logs.push({
      date:   new Date().toLocaleDateString('es-ES'),
      weight: w,
      waist:  wa,
      hips:   h
    });
    saveData(data);
    $('#savedMsg').textContent = '✓ Registro guardado en este dispositivo.';
    setTimeout(() => { $('#savedMsg').textContent = ''; }, 3000);
    renderProgress();
  });

  /* ── Borrar todo el progreso ── */
  $('#resetProgress').addEventListener('click', () => {
    if (confirm('¿Seguro que quieres borrar todo el progreso guardado? Esta acción no se puede deshacer.')) {
      const data = defaultData();
      saveData(data);
      toast('Progreso borrado.');
      renderProgress();
      renderHome();
    }
  });

  /* ── Perfil: avatar ── */
  $('#changeAvatar').addEventListener('click', () => {
    const picker = $('#avatarPicker');
    picker.classList.toggle('hidden');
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
    if (!data.profile) data.profile = {};
    data.profile.name   = $('#profileName').value.trim();
    data.profile.goal   = $('#profileGoal').value.trim();
    data.profile.avatar = $('#avatarDisplay').textContent;
    saveData(data);
    toast('Perfil guardado ✓');
    $('#profileMsg').textContent = '✓ Perfil guardado.';
    setTimeout(() => { $('#profileMsg').textContent = ''; }, 3000);
  });

  /* ── Timer presets ── */
  $$('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const secs = +btn.dataset.secs;
      const data = loadData();
      data.restSecs = secs;
      saveData(data);
      timerDefaultSecs = secs;
      $$('.preset-btn').forEach(b => b.classList.toggle('active', +b.dataset.secs === secs));
      $('#currentPreset').textContent = secs < 120 ? `${secs} s` : `${secs / 60} min`;
      toast(`Descanso: ${secs < 120 ? secs + ' s' : secs / 60 + ' min'}`);
    });
  });

  /* ── Notificaciones ── */
  $('#requestNotif').addEventListener('click', async () => {
    if (!('Notification' in window)) {
      toast('Este navegador no admite notificaciones.');
      return;
    }
    const perm = await Notification.requestPermission();
    const msg = perm === 'granted'
      ? '✓ Notificaciones activadas'
      : 'Notificaciones denegadas. Actívalas en Ajustes del navegador.';
    $('#notifMsg').textContent = msg;
    toast(msg);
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
    URL.revokeObjectURL(url);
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
        const imported = JSON.parse(ev.target.result);
        saveData(imported);
        toast('Datos importados ✓');
        renderHome();
        renderProgress();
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
    const url  = $('#spotifyUrl').value.trim();
    const data = loadData();
    data.spotify = url;
    saveData(data);
    // Actualizar el link
    const link = $('#spotifyOpenLink');
    if (link) { link.href = url || 'https://open.spotify.com/search/workout%20motivation'; link.textContent = url ? 'Abrir mi playlist ↗' : 'Abrir Spotify ↗'; }
    $('#spotifyEdit').classList.add('hidden');
    toast('Playlist guardada ✓');
  });

  /* ── PWA: instalar ── */
  let installPrompt = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    installPrompt = e;
    $('#installBtn').hidden = false;
  });
  $('#installBtn').addEventListener('click', async () => {
    if (installPrompt) {
      installPrompt.prompt();
      const { outcome } = await installPrompt.userChoice;
      if (outcome === 'accepted') toast('App instalada ✓');
      installPrompt = null;
      $('#installBtn').hidden = true;
    }
  });

  /* ── Service Worker ── */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  /* ── Nombre en saludo (si existe perfil) ── */
  const data = loadData();
  if (data.profile && data.profile.name) {
    const h = $('#home h2');
    if (h) h.innerHTML = `Hola, ${data.profile.name}<br><span>más fuerte.</span>`;
  }

  // Cargar presets guardados
  timerDefaultSecs = data.restSecs || 90;
});
