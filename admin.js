/* ═══════════════════════════════════════════
   admin.js — Admin Dashboard Charts & Alerts
═══════════════════════════════════════════ */

function initAdminCharts() {
  initScreeningChart();
  initSeverityChart();
  initApptChart();
  initForumChart();
  initAdminMoodMini();
}

/* ── Helpers ── */
function makeChart(id, type, labels, datasets, extraOptions = {}) {
  const el = document.getElementById(id);
  if (!el) return null;

  // Destroy existing instance if any
  const existing = Chart.getChart(el);
  if (existing) existing.destroy();

  return new Chart(el.getContext('2d'), {
    type,
    data: { labels, datasets },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: '#8b7aaa', font: { size: 11 }, padding: 16 },
        },
      },
      scales: type !== 'doughnut' && type !== 'pie' ? {
        y: {
          ticks: { color: '#8b7aaa', font: { size: 11 } },
          grid:  { color: 'rgba(109,40,217,0.08)' },
        },
        x: {
          ticks: { color: '#8b7aaa', font: { size: 11 } },
          grid:  { display: false },
        },
      } : {},
      ...extraOptions,
    },
  });
}

/* ── Screening Trend ── */
function initScreeningChart() {
  const days = ['Mar 1','Mar 5','Mar 10','Mar 15','Mar 19'];
  makeChart('admin-screening-chart', 'line', days, [
    {
      label: 'PHQ-9',
      data: [12, 19, 14, 22, 18],
      borderColor: '#9333ea',
      backgroundColor: 'rgba(147,51,234,0.12)',
      tension: 0.4,
      fill: true,
      borderWidth: 2,
      pointRadius: 4,
      pointBackgroundColor: '#9333ea',
    },
    {
      label: 'GAD-7',
      data: [8, 14, 11, 16, 14],
      borderColor: '#6d28d9',
      backgroundColor: 'rgba(109,40,217,0.06)',
      tension: 0.4,
      fill: true,
      borderWidth: 2,
      pointRadius: 4,
      pointBackgroundColor: '#6d28d9',
    },
  ]);
}

/* ── Severity Doughnut ── */
function initSeverityChart() {
  makeChart('admin-severity-chart', 'doughnut',
    ['Minimal', 'Mild', 'Moderate', 'Severe'],
    [{
      data: [45, 30, 18, 7],
      backgroundColor: ['#d1fae5', '#fef3c7', '#fecaca', '#fee2e2'],
      borderColor:     ['#059669', '#d97706', '#ef4444', '#991b1b'],
      borderWidth: 2,
    }],
    { cutout: '60%' }
  );
}

/* ── Appointment Load Bar ── */
function initApptChart() {
  makeChart('admin-appt-chart', 'bar',
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    [
      {
        label: 'Booked',
        data: [12, 18, 15, 22, 9],
        backgroundColor: 'rgba(147,51,234,0.75)',
        borderRadius: 6,
      },
      {
        label: 'Completed',
        data: [10, 16, 14, 20, 8],
        backgroundColor: 'rgba(109,40,217,0.35)',
        borderRadius: 6,
      },
    ]
  );
}

/* ── Forum Activity Line ── */
function initForumChart() {
  const days = ['Mar 1','Mar 5','Mar 10','Mar 15','Mar 19'];
  makeChart('admin-forum-chart', 'line', days, [{
    label: 'New Posts',
    data: [8, 22, 16, 35, 28],
    borderColor: '#9333ea',
    backgroundColor: 'rgba(147,51,234,0.1)',
    tension: 0.4,
    fill: true,
    borderWidth: 2,
    pointRadius: 4,
    pointBackgroundColor: '#9333ea',
  }]);
}

/* ── Mini Mood Trend (Admin) ── */
function initAdminMoodMini() {
  makeChart('admin-mood-mini', 'line',
    ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    [{
      data: [6.2, 6.5, 5.8, 6.9, 7.1, 7.4, 6.8],
      borderColor: '#9333ea',
      backgroundColor: 'rgba(147,51,234,0.1)',
      tension: 0.4,
      fill: true,
      pointRadius: 3,
      borderWidth: 2,
    }],
    { plugins: { legend: { display: false } } }
  );
}
