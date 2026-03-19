/* ═══════════════════════════════════════════
   utils.js — Shared Utilities
═══════════════════════════════════════════ */

/* ── Toast Notification ── */
function showToast(msg, duration = 3500) {
  const container = document.getElementById('toast-container');
  const toast     = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span style="font-size:16px">💜</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity   = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition= 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ── Modal ── */
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}

// Close modal when clicking the overlay background
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
});

/* ── Welcome Greeting ── */
function setWelcomeGreeting() {
  const el = document.getElementById('welcome-greeting');
  if (!el) return;
  const h    = new Date().getHours();
  const time = h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening';
  const name = state.user?.anon
    ? 'Friend'
    : (state.user?.name?.split(' ')[0] || 'Friend');
  el.textContent = `Good ${time}, ${name} 👋`;
}

/* ── Reflection Prompts ── */
const REFLECTION_PROMPTS = [
  '"What is one small thing that brought you peace or joy today?"',
  '"Name someone who made you feel supported recently. How?"',
  '"What would you tell your past self from 6 months ago?"',
  '"What is one thing you\'re looking forward to this week?"',
  '"Describe your ideal day — what does peace look like for you?"',
  '"What is one kind thing you did for yourself today?"',
  '"What emotion came up most strongly for you today, and why?"',
];

function newPrompt() {
  const el = document.getElementById('reflection-prompt');
  if (el) el.textContent = REFLECTION_PROMPTS[Math.floor(Math.random() * REFLECTION_PROMPTS.length)];
}

function saveReflection() {
  const text = document.getElementById('reflection-text');
  if (!text || !text.value.trim()) {
    showToast('Write something first ✍️');
    return;
  }
  showToast('Reflection saved privately 💜');
  text.value = '';
}

/* ── Micro-Therapy Prompt (timed pop-up) ── */
const MICRO_PROMPTS = [
  'Name one thing that went well today 🌟',
  'Take 3 deep breaths right now 🌬️',
  'What are you proud of this week? 💪',
  'Remember: you are enough, just as you are 💜',
  'Drink a glass of water — your brain will thank you 💧',
];

function showMicroTherapyPrompt() {
  showToast('💭 Micro-reflection: ' + MICRO_PROMPTS[Math.floor(Math.random() * MICRO_PROMPTS.length)], 5000);
}

/* ── Notifications ── */
function showNotifications() {
  showToast('🔔 You have 2 new forum replies and 1 appointment confirmation');
}

/* ── Responsive sidebar ── */
function checkResponsive() {
  const menuBtn = document.getElementById('menu-btn');
  if (menuBtn) menuBtn.style.display = window.innerWidth < 768 ? 'flex' : 'none';
}
