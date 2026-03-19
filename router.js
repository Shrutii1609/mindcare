/* ═══════════════════════════════════════════
   router.js — Client-Side Navigation
═══════════════════════════════════════════ */

const PAGE_TITLES = {
  dashboard:    'Dashboard',
  chat:         'AI Support Chat',
  mood:         'Mood Tracker',
  journal:      'Journal',
  breathing:    'Breathing Exercises',
  habits:       'Wellness Habits',
  screening:    'Mental Health Screening',
  appointments: 'Appointments',
  resources:    'Resource Hub',
  forum:        'Peer Forum',
  map:          'Campus Resources',
  admin:        'Admin Dashboard',
  counsellor:   'Counsellor Panel',
  settings:     'Settings',
  privacy:      'Privacy & Consent',
  profile:      'My Profile',
};

function navigate(page) {
  const FULL_PAGES = ['landing', 'login'];

  // Full-page routes (no app shell)
  if (FULL_PAGES.includes(page)) {
    document.getElementById('page-landing').style.display = page === 'landing' ? 'block' : 'none';
    document.getElementById('page-login').style.display   = page === 'login'   ? 'block' : 'none';
    document.getElementById('app-shell').style.display    = 'none';
    state.currentPage = page;
    return;
  }

  // Show app shell, hide full-pages
  document.getElementById('page-landing').style.display = 'none';
  document.getElementById('page-login').style.display   = 'none';
  document.getElementById('app-shell').style.display    = 'flex';

  // Activate correct page panel
  document.querySelectorAll('#pages-container .page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  // Highlight nav item
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle(
      'active',
      n.getAttribute('onclick') && n.getAttribute('onclick').includes("'" + page + "'")
    );
  });

  // Update topbar title
  const titleEl = document.getElementById('topbar-title');
  if (titleEl) titleEl.textContent = PAGE_TITLES[page] || page;

  state.currentPage = page;

  // Lazy initialise charts / builders
  if (page === 'mood')         setTimeout(initMoodChart, 100);
  if (page === 'dashboard')    setTimeout(initMiniMoodChart, 100);
  if (page === 'admin')        setTimeout(initAdminCharts, 100);
  if (page === 'appointments') buildCalendar();
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}
