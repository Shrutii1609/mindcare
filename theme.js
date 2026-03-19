/* ═══════════════════════════════════════════
   theme.js — Dark / Light Mode
═══════════════════════════════════════════ */

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn    = document.getElementById('theme-btn');
  const toggle = document.getElementById('dark-toggle');
  if (btn)    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  if (toggle) toggle.classList.toggle('on', theme === 'dark');
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', state.theme);
  applyTheme(state.theme);
}
