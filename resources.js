/* ═══════════════════════════════════════════
   resources.js — Psychoeducational Resource Hub
═══════════════════════════════════════════ */

const RESOURCES = [
  { title: 'Managing Exam Anxiety',          type: 'video', cat: 'anxiety',       lang: 'en', emoji: '🎥', duration: '12 min',      bg: '#f3e8ff' },
  { title: 'Sleep Hygiene 101',              type: 'guide', cat: 'sleep',         lang: 'en', emoji: '📖', duration: '5 min read',   bg: '#dbeafe' },
  { title: 'Box Breathing Audio Guide',      type: 'audio', cat: 'stress',        lang: 'en', emoji: '🎧', duration: '8 min',        bg: '#d1fae5' },
  { title: 'तनाव से निपटें (Hindi)',         type: 'video', cat: 'stress',        lang: 'hi', emoji: '🎥', duration: '15 min',       bg: '#fef3c7' },
  { title: 'Mindful Morning Routine',        type: 'audio', cat: 'mindfulness',   lang: 'en', emoji: '🎧', duration: '10 min',       bg: '#fce7f3' },
  { title: 'Understanding Depression',       type: 'guide', cat: 'anxiety',       lang: 'en', emoji: '📖', duration: '8 min read',   bg: '#f3e8ff' },
  { title: 'मन की शांति (Mindfulness)',      type: 'audio', cat: 'mindfulness',   lang: 'hi', emoji: '🎧', duration: '12 min',       bg: '#d1fae5' },
  { title: 'Healthy Relationship Boundaries',type: 'guide', cat: 'relationships', lang: 'en', emoji: '📖', duration: '6 min read',   bg: '#fce7f3' },
  { title: 'Academic Pressure & Self-Worth', type: 'video', cat: 'academic',      lang: 'en', emoji: '🎥', duration: '18 min',       bg: '#dbeafe' },
  { title: 'நிதானமாக மூச்சு (Tamil)',        type: 'audio', cat: 'mindfulness',   lang: 'ta', emoji: '🎧', duration: '8 min',        bg: '#d1fae5' },
  { title: 'Progressive Muscle Relaxation',  type: 'audio', cat: 'stress',        lang: 'en', emoji: '🎧', duration: '15 min',       bg: '#fef3c7' },
  { title: 'झोपेची स्वच्छता (Marathi)',       type: 'guide', cat: 'sleep',         lang: 'mr', emoji: '📖', duration: '5 min read',   bg: '#dbeafe' },
  { title: 'Coping with Loneliness',         type: 'video', cat: 'relationships', lang: 'en', emoji: '🎥', duration: '14 min',       bg: '#fce7f3' },
  { title: 'Body Scan Meditation',           type: 'audio', cat: 'mindfulness',   lang: 'en', emoji: '🎧', duration: '20 min',       bg: '#f3e8ff' },
  { title: 'Procrastination & Anxiety Link', type: 'guide', cat: 'academic',      lang: 'en', emoji: '📖', duration: '7 min read',   bg: '#dbeafe' },
];

let activeCategory = 'all';

function filterCategory(el, cat) {
  activeCategory = cat;
  document.querySelectorAll('#resource-filters .chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  renderResources();
}

function filterResources() {
  renderResources();
}

function renderResources() {
  const searchEl = document.getElementById('resource-search');
  const langEl   = document.getElementById('resource-lang');
  const search   = searchEl ? searchEl.value.toLowerCase() : '';
  const lang     = langEl  ? langEl.value                  : '';

  const filtered = RESOURCES.filter(r =>
    (activeCategory === 'all' || r.cat === activeCategory) &&
    (!lang   || r.lang === lang) &&
    (!search || r.title.toLowerCase().includes(search))
  );

  const grid = document.getElementById('resources-grid');
  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">🔍</div><p>No resources found. Try a different search or filter.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(r => `
    <div class="resource-card" onclick="showToast('Opening: ${r.title}')">
      <div class="resource-thumb" style="background:${r.bg}">${r.emoji}</div>
      <div class="resource-body">
        <div class="resource-tag">${r.type.toUpperCase()} · ${r.cat.charAt(0).toUpperCase() + r.cat.slice(1)}</div>
        <div class="resource-title">${r.title}</div>
        <div class="resource-meta">⏱ ${r.duration}</div>
      </div>
    </div>
  `).join('');
}
