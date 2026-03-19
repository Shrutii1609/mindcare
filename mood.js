/* ═══════════════════════════════════════════
   mood.js — Mood Tracker
═══════════════════════════════════════════ */

let moodChart     = null;
let miniMoodChart = null;

function selectMood(score, emoji) {
  state.mood = { selected: score, emoji };
  const el = document.getElementById('mood-selected');
  if (el) el.textContent = `You selected: ${emoji} — ${getMoodLabel(score)}`;
  const btn = document.getElementById('log-mood-btn');
  if (btn) btn.disabled = false;
  document.querySelectorAll('.mood-btn').forEach(b => {
    b.classList.toggle('selected', b.getAttribute('onclick').includes(`'${emoji}'`));
  });
  const emojiEl = document.getElementById('current-mood-emoji');
  if (emojiEl) emojiEl.textContent = emoji;
}

function getMoodLabel(s) {
  if (s <= 2)  return 'Very difficult day';
  if (s <= 4)  return 'Struggling a bit';
  if (s <= 6)  return 'Getting through it';
  if (s <= 8)  return 'Doing well';
  return 'Feeling great!';
}

function logMood() {
  if (!state.mood.selected) return;
  const emojiEl = document.getElementById('modal-mood-emoji');
  const scoreEl = document.getElementById('modal-mood-score');
  if (emojiEl) emojiEl.textContent = state.mood.emoji;
  if (scoreEl) scoreEl.textContent = state.mood.selected + '/10';
  document.getElementById('mood-log-modal').classList.add('open');
  showToast('Mood logged! 😊');
}

function buildMoodGrid() {
  const grid = document.getElementById('mood-grid');
  if (!grid) return;

  const emojis = ['😞','😕','😐','🙂','😊','🤩'];
  const days   = ['S','M','T','W','T','F','S'];

  // Day headers
  grid.innerHTML = days.map(d => `<div class="cal-day-header">${d}</div>`).join('');

  // 28 days
  for (let i = 0; i < 28; i++) {
    const cell  = document.createElement('div');
    cell.className = 'mood-cell';
    const score = i < 19 ? Math.floor(Math.random() * 9) + 1 : 0;
    if (score > 0) {
      cell.textContent = emojis[Math.min(Math.floor(score / 2), 5)];
      cell.title       = `Day ${i + 1}: Mood ${score}/10`;
      const hue        = Math.round(((score - 1) / 9) * 120);
      cell.style.background = `hsl(${270 - hue}, 60%, ${90 - score * 3}%)`;
    } else {
      cell.textContent  = '·';
      cell.style.opacity = '0.3';
    }
    grid.appendChild(cell);
  }
}

function initMiniMoodChart() {
  const ctx = document.getElementById('mini-mood-chart');
  if (!ctx) return;
  if (miniMoodChart) { miniMoodChart.destroy(); miniMoodChart = null; }

  miniMoodChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels:   ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets: [{
        data:            [5, 6, 4, 7, 8, 7, 9],
        fill:            true,
        borderColor:     '#9333ea',
        backgroundColor: 'rgba(147,51,234,0.1)',
        tension:         0.4,
        pointRadius:     4,
        pointBackgroundColor: '#9333ea',
        borderWidth:     2,
      }],
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { min: 0, max: 10, ticks: { stepSize: 2, color: '#8b7aaa' }, grid: { color: 'rgba(109,40,217,0.08)' } },
        x: { ticks: { color: '#8b7aaa', font: { size: 11 } }, grid: { display: false } },
      },
    },
  });
}

function initMoodChart() {
  const ctx = document.getElementById('mood-chart');
  if (!ctx) return;
  if (moodChart) { moodChart.destroy(); moodChart = null; }

  moodChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels:   ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets: [{
        label:           'Mood',
        data:            [5, 6, 4, 7, 8, 7, 9],
        fill:            true,
        borderColor:     '#9333ea',
        backgroundColor: 'rgba(147,51,234,0.12)',
        tension:         0.4,
        pointRadius:     5,
        pointBackgroundColor: '#9333ea',
        borderWidth:     2.5,
      }],
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { min: 0, max: 10, ticks: { stepSize: 2, color: '#8b7aaa' }, grid: { color: 'rgba(109,40,217,0.08)' } },
        x: { ticks: { color: '#8b7aaa' }, grid: { display: false } },
      },
    },
  });
}

function switchMoodPeriod(period, el) {
  document.querySelectorAll('#page-mood .tabs .tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  if (!moodChart) return;
  const wData = [5, 6, 4, 7, 8, 7, 9];
  const mData = Array.from({ length: 30 }, () => Math.floor(Math.random() * 6) + 4);
  moodChart.data.labels              = period === 'week' ? ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] : Array.from({ length: 30 }, (_, i) => '' + (i + 1));
  moodChart.data.datasets[0].data   = period === 'week' ? wData : mData;
  moodChart.update();
}
