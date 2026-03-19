/* ═══════════════════════════════════════════
   breathing.js — Breathing Exercise Timer
═══════════════════════════════════════════ */

const BREATH_PHASES = [
  { name: 'Inhale', seconds: 4, class: 'inhale' },
  { name: 'Hold',   seconds: 4, class: '' },
  { name: 'Exhale', seconds: 4, class: 'exhale' },
  { name: 'Hold',   seconds: 4, class: '' },
];

function toggleBreath() {
  const b = state.breath;
  if (b.running) {
    clearInterval(b.interval);
    b.running = false;
    document.getElementById('breath-btn').textContent = '▶ Resume';
  } else {
    b.running = true;
    document.getElementById('breath-btn').textContent = '⏸ Pause';
    if (b.count === 0) runBreathPhase();
    else b.interval = setInterval(breathTick, 1000);
  }
}

function breathTick() {
  const b = state.breath;
  b.count--;
  const counterEl = document.getElementById('breath-counter');
  if (counterEl) counterEl.textContent = b.count;

  if (b.count <= 0) {
    b.phase = (b.phase + 1) % 4;
    if (b.phase === 0) {
      b.cycles++;
      const cycleEl = document.getElementById('breath-cycle-count');
      if (cycleEl) cycleEl.textContent = `Cycle: ${b.cycles} / 4`;
    }
    if (b.cycles >= 4) {
      resetBreath();
      showToast('Great job! 4 cycles completed 🌬️');
      return;
    }
    runBreathPhase();
  }
}

function runBreathPhase() {
  const b     = state.breath;
  const phase = BREATH_PHASES[b.phase];
  b.count     = phase.seconds;
  clearInterval(b.interval);

  const ring    = document.getElementById('breath-ring');
  const inner   = document.getElementById('breath-inner');
  const label   = document.getElementById('breath-phase');
  const counter = document.getElementById('breath-counter');

  if (ring)    ring.className      = 'breath-ring ' + phase.class;
  if (inner)   inner.textContent   = phase.name;
  if (label)   label.textContent   = phase.name;
  if (counter) counter.textContent = b.count;

  b.interval = setInterval(breathTick, 1000);
}

function resetBreath() {
  const b = state.breath;
  clearInterval(b.interval);
  b.running = false; b.phase = 0; b.count = 0; b.cycles = 0;

  const btn     = document.getElementById('breath-btn');
  const inner   = document.getElementById('breath-inner');
  const label   = document.getElementById('breath-phase');
  const counter = document.getElementById('breath-counter');
  const cycles  = document.getElementById('breath-cycle-count');
  const ring    = document.getElementById('breath-ring');

  if (btn)     btn.textContent     = '▶ Start';
  if (inner)   inner.textContent   = 'Press Start';
  if (label)   label.textContent   = 'Ready';
  if (counter) counter.textContent = '-';
  if (cycles)  cycles.textContent  = 'Cycle: 0 / 4';
  if (ring)    ring.className      = 'breath-ring';
}

function switchBreath(type, el) {
  document.querySelectorAll('#page-breathing .tabs .tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('breath-box').style.display    = type === 'box'    ? 'block' : 'none';
  document.getElementById('breath-478').style.display    = type === '478'    ? 'block' : 'none';
  document.getElementById('breath-ground').style.display = type === 'ground' ? 'block' : 'none';
  resetBreath();
}
