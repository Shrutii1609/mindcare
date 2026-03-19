/* ═══════════════════════════════════════════
   calendar.js — Appointments & Calendar
═══════════════════════════════════════════ */

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];
const SHORT_MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const EVENTS_DAYS  = [10, 15, 17, 23, 26]; // days with existing appointments
const TAKEN_SLOTS  = [1, 3, 5, 8];         // slot indices already booked

function buildCalendar() {
  const grid = document.getElementById('cal-grid');
  if (!grid) return;

  const { year, month } = state.calendar;
  document.getElementById('cal-month-label').textContent = `${MONTH_NAMES[month]} ${year}`;

  const DAY_HEADERS = ['S','M','T','W','T','F','S'];
  const firstDay    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDays    = new Date(year, month, 0).getDate();

  let html = DAY_HEADERS.map(d => `<div class="cal-day-header">${d}</div>`).join('');

  // Previous month's trailing days
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="cal-day other-month">${prevDays - firstDay + i + 1}</div>`;
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday    = year === 2026 && month === 2 && d === 19;
    const hasEvent   = EVENTS_DAYS.includes(d);
    const isSelected = state.selectedDate === d;
    html += `<div class="cal-day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''} ${isSelected ? 'selected' : ''}" onclick="selectCalDay(${d})">${d}</div>`;
  }

  grid.innerHTML = html;
}

function selectCalDay(day) {
  state.selectedDate = day;
  const labelEl = document.getElementById('selected-date-label');
  if (labelEl) labelEl.textContent = `${SHORT_MONTHS[state.calendar.month]} ${day}, ${state.calendar.year}`;
  buildCalendar(); // re-render with selected highlight
  buildSlots();
}

function buildSlots() {
  const TIME_SLOTS = ['9:00','9:30','10:00','10:30','11:00','11:30','2:00','2:30','3:00','3:30','4:00','4:30'];
  const grid = document.getElementById('slot-grid');
  if (!grid) return;

  grid.innerHTML = TIME_SLOTS.map((s, i) => {
    const taken    = TAKEN_SLOTS.includes(i);
    const selected = state.selectedSlot === s;
    return `<div class="slot ${taken ? 'taken' : ''} ${selected ? 'selected' : ''}" onclick="${taken ? '' : `selectSlot(this,'${s}')`}">${s}</div>`;
  }).join('');
}

function selectSlot(el, time) {
  document.querySelectorAll('.slot').forEach(s => s.classList.remove('selected'));
  el.classList.add('selected');
  state.selectedSlot = time;
}

function bookAppointment() {
  if (!state.selectedDate || !state.selectedSlot) {
    showToast('Please select a date and time slot first.');
    return;
  }
  showToast('Appointment booked for ' + SHORT_MONTHS[state.calendar.month] + ' ' + state.selectedDate + ' at ' + state.selectedSlot + ' ✅');
  state.selectedDate = null;
  state.selectedSlot = null;
}

function prevMonth() {
  state.calendar.month--;
  if (state.calendar.month < 0) { state.calendar.month = 11; state.calendar.year--; }
  buildCalendar();
}

function nextMonth() {
  state.calendar.month++;
  if (state.calendar.month > 11) { state.calendar.month = 0; state.calendar.year++; }
  buildCalendar();
}

// Counsellor panel appointment list
function buildCounsellorAppts() {
  const container = document.getElementById('counsellor-appts');
  if (!container) return;

  const appts = [
    { id: '#A001', time: '9:00 AM',  type: 'Initial',   notes: 'Exam stress and sleep issues',       anon: true },
    { id: '#A002', time: '10:30 AM', type: 'Follow-up', notes: 'Anxiety management follow-up',        anon: false, name: 'Riya M.' },
    { id: '#A003', time: '2:00 PM',  type: 'Crisis',    notes: 'Urgent support request',              anon: true },
    { id: '#A004', time: '3:30 PM',  type: 'Initial',   notes: 'New student, first session',          anon: false, name: 'Karan S.' },
  ];

  container.innerHTML = appts.map(a => `
    <div style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--card);border-radius:12px;border:1px solid var(--border);margin-bottom:0.75rem">
      <div style="text-align:center;min-width:70px">
        <div style="font-size:13px;font-weight:600;color:var(--p600)">${a.time}</div>
        <div style="font-size:11px;color:var(--text3)">${a.type}</div>
      </div>
      <div style="flex:1">
        <div style="font-size:14px;font-weight:500">${a.anon ? '🎭 Anonymous Student' : a.name}</div>
        <div style="font-size:12px;color:var(--text3)">${a.notes}</div>
      </div>
      <div style="display:flex;gap:6px">
        <button class="btn btn-xs btn-primary"  onclick="showToast('Session confirmed ✅')">Confirm</button>
        <button class="btn btn-xs btn-outline"   onclick="showToast('Session declined')">Decline</button>
      </div>
    </div>
  `).join('');
}
