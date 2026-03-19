/* ═══════════════════════════════════════════
   habits.js — Wellness Habits & Streaks
═══════════════════════════════════════════ */

const HABITS_DATA = [
  { icon: '😴', name: 'Sleep by 11 PM',         desc: 'Sleep hygiene challenge',    done: true,  bg: '#f3e8ff' },
  { icon: '💧', name: 'Drink 8 glasses of water', desc: 'Hydration habit',            done: true,  bg: '#dbeafe' },
  { icon: '🚶', name: '10-minute walk',           desc: 'Movement for mood',          done: false, bg: '#d1fae5' },
  { icon: '🧘', name: '5-min meditation',         desc: 'Morning mindfulness',         done: false, bg: '#fce7f3' },
  { icon: '📔', name: 'Journal entry',            desc: 'Daily reflection',            done: true,  bg: '#fef3c7' },
  { icon: '🌬️', name: 'Breathing exercise',       desc: 'Anxiety management',          done: false, bg: '#f3e8ff' },
];

function buildHabits() {
  const container = document.getElementById('habits-list');
  if (!container) return;

  container.innerHTML = HABITS_DATA.map((h, i) => `
    <div class="habit-card" id="habit-${i}">
      <div class="habit-icon" style="background:${h.bg}">${h.icon}</div>
      <div style="flex:1">
        <div style="font-size:14px;font-weight:500;color:var(--text)">${h.name}</div>
        <div style="font-size:12px;color:var(--text3)">${h.desc}</div>
        <div class="streak-dots">
          ${Array.from({ length: 7 }).map((_, j) => {
            const cls = j < 5
              ? (j < (h.done ? 5 : 4) ? 'done' : 'today')
              : 'missed';
            return `<div class="streak-dot ${cls}"></div>`;
          }).join('')}
        </div>
      </div>
      <button
        class="btn btn-sm ${h.done ? '' : 'btn-primary'}"
        style="${h.done ? 'background:var(--green-bg);color:var(--green-text);border:1px solid;' : ''}"
        onclick="toggleHabit(${i})">
        ${h.done ? '✓ Done' : 'Mark Done'}
      </button>
    </div>
  `).join('');
}

function toggleHabit(idx) {
  HABITS_DATA[idx].done = !HABITS_DATA[idx].done;
  buildHabits();
  if (HABITS_DATA[idx].done) {
    showToast(HABITS_DATA[idx].icon + ' ' + HABITS_DATA[idx].name + ' completed!');
  }
}
