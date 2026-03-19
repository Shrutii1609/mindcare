/* ═══════════════════════════════════════════
   app.js — Application Bootstrap
   Runs after ALL other scripts are loaded.
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* 1. Render all page HTML into #pages-container */
  renderAllPages();

  /* 2. Apply saved theme */
  applyTheme(state.theme);

  /* 3. Build dynamic components that exist in the page HTML */
  buildMoodGrid();
  buildForumPosts();
  renderResources();
  buildHabits();
  buildJournalList();
  buildCounsellorAppts();

  /* 4. Populate journal with seed entry */
  const titleInput  = document.getElementById('journal-title-input');
  const contentArea = document.getElementById('journal-content');
  if (titleInput && state.journal.entries.length > 0) {
    titleInput.value  = state.journal.entries[0].title;
    contentArea.value = state.journal.entries[0].body;
  }

  /* 5. Set greeting */
  setWelcomeGreeting();

  /* 6. Responsive check */
  checkResponsive();
  window.addEventListener('resize', checkResponsive);

  /* 7. Lazy-init mini mood chart (dashboard is active at start if logged in,
        but user starts on landing, so we init it when they navigate in) */
  // initMiniMoodChart() is called by router when navigating to dashboard.

  /* 8. Micro-therapy pop-up after 45 seconds */
  setTimeout(showMicroTherapyPrompt, 45000);

  /* 9. Close sidebar on mobile when clicking outside */
  document.addEventListener('click', e => {
    const sidebar = document.getElementById('sidebar');
    const menuBtn = document.getElementById('menu-btn');
    if (
      sidebar &&
      sidebar.classList.contains('open') &&
      !sidebar.contains(e.target) &&
      e.target !== menuBtn
    ) {
      sidebar.classList.remove('open');
    }
  });

  /* 10. Keyboard: Escape closes any open modal */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
    }
  });

  console.log('%c💜 MindfulCampus loaded', 'color:#9333ea;font-size:16px;font-weight:bold;');
  console.log('%cAll modules ready. Navigate to the landing page to start.', 'color:#8b7aaa;');
});
