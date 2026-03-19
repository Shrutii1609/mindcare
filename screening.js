/* ═══════════════════════════════════════════
   screening.js — PHQ-9 & GAD-7
═══════════════════════════════════════════ */

const PHQ9_QUESTIONS = [
  'Little interest or pleasure in doing things',
  'Feeling down, depressed, or hopeless',
  'Trouble falling or staying asleep, or sleeping too much',
  'Feeling tired or having little energy',
  'Poor appetite or overeating',
  'Feeling bad about yourself — or that you are a failure',
  'Trouble concentrating on things, such as reading or watching television',
  'Moving or speaking slowly / being fidgety or restless',
  'Thoughts that you would be better off dead, or of hurting yourself',
];

const GAD7_QUESTIONS = [
  'Feeling nervous, anxious, or on edge',
  'Not being able to stop or control worrying',
  'Worrying too much about different things',
  'Trouble relaxing',
  'Being so restless that it is hard to sit still',
  'Becoming easily annoyed or irritable',
  'Feeling afraid as if something awful might happen',
];

const SCREENING_OPTIONS = ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'];

function startScreening(type) {
  state.screening = { type, currentQ: 0, answers: [] };
  document.getElementById('screening-home').style.display   = 'none';
  document.getElementById('screening-quiz').style.display   = 'block';
  document.getElementById('screening-result').style.display = 'none';
  document.getElementById('screening-title').textContent    = type.toUpperCase() + ' Screening';
  renderQuestion();
}

function renderQuestion() {
  const qs    = state.screening.type === 'phq9' ? PHQ9_QUESTIONS : GAD7_QUESTIONS;
  const total = qs.length;
  const idx   = state.screening.currentQ;

  document.getElementById('screening-progress').textContent = `Question ${idx + 1} of ${total}`;
  document.getElementById('screening-bar').style.width      = Math.round(((idx + 1) / total) * 100) + '%';
  document.getElementById('prev-q-btn').disabled            = idx === 0;
  document.getElementById('next-q-btn').textContent         = idx === total - 1 ? 'See Results' : 'Next →';

  const selected = state.screening.answers[idx];
  document.getElementById('questions-container').innerHTML = `
    <div class="question-card">
      <div class="q-number">Question ${idx + 1}</div>
      <div class="q-text">${qs[idx]}</div>
      <p style="font-size:12px;color:var(--text3);margin-bottom:1rem">Over the last 2 weeks, how often have you been bothered by this?</p>
      <div class="option-group">
        ${SCREENING_OPTIONS.map((o, i) => `
          <button class="option-btn ${selected === i ? 'selected' : ''}" onclick="selectOption(${i})">${o}</button>
        `).join('')}
      </div>
    </div>
  `;
}

function selectOption(i) {
  state.screening.answers[state.screening.currentQ] = i;
  renderQuestion();
}

function nextQuestion() {
  const qs = state.screening.type === 'phq9' ? PHQ9_QUESTIONS : GAD7_QUESTIONS;
  // Default unanswered to 0
  if (state.screening.answers[state.screening.currentQ] === undefined) {
    state.screening.answers[state.screening.currentQ] = 0;
  }
  if (state.screening.currentQ < qs.length - 1) {
    state.screening.currentQ++;
    renderQuestion();
  } else {
    showResults();
  }
}

function prevQuestion() {
  if (state.screening.currentQ > 0) {
    state.screening.currentQ--;
    renderQuestion();
  }
}

function showResults() {
  const score  = state.screening.answers.reduce((a, b) => a + (b || 0), 0);
  const isPHQ  = state.screening.type === 'phq9';
  const max    = isPHQ ? 27 : 21;

  let severity, color, desc, badgeClass;
  if (isPHQ) {
    if (score <= 4)  { severity = 'Minimal';            color = '#059669'; badgeClass = 'badge-green'; desc = 'Your responses suggest minimal depression symptoms. Keep maintaining healthy habits and routines.'; }
    else if (score <= 9)  { severity = 'Mild';         color = '#d97706'; badgeClass = 'badge-amber'; desc = 'Mild depression symptoms detected. Consider talking to a counsellor and practicing self-care strategies.'; }
    else if (score <= 14) { severity = 'Moderate';     color = '#ea580c'; badgeClass = 'badge-amber'; desc = 'Moderate symptoms detected. We strongly recommend speaking with a counsellor soon.'; }
    else if (score <= 19) { severity = 'Moderately Severe'; color = '#dc2626'; badgeClass = 'badge-red'; desc = 'Your score suggests moderately severe depression. Please reach out to a counsellor as soon as possible.'; }
    else                  { severity = 'Severe';        color = '#991b1b'; badgeClass = 'badge-red'; desc = 'Severe depression symptoms. Please speak with a counsellor or mental health professional urgently.'; }
  } else {
    if (score <= 4)  { severity = 'Minimal Anxiety'; color = '#059669'; badgeClass = 'badge-green'; desc = 'Minimal anxiety symptoms. Stay mindful and maintain self-care.'; }
    else if (score <= 9)  { severity = 'Mild Anxiety';     color = '#d97706'; badgeClass = 'badge-amber'; desc = 'Mild anxiety detected. Regular breathing exercises and mindfulness may help significantly.'; }
    else if (score <= 14) { severity = 'Moderate Anxiety'; color = '#ea580c'; badgeClass = 'badge-amber'; desc = 'Moderate anxiety symptoms. Consider speaking with a counsellor and exploring relaxation techniques.'; }
    else                  { severity = 'Severe Anxiety';   color = '#dc2626'; badgeClass = 'badge-red'; desc = 'Severe anxiety detected. Professional support is strongly recommended.'; }
  }

  document.getElementById('screening-quiz').style.display   = 'none';
  document.getElementById('screening-result').style.display = 'block';
  document.getElementById('result-score-num').textContent   = score;
  document.getElementById('result-score-max').textContent   = '/ ' + max;
  document.getElementById('result-severity-badge').textContent  = severity;
  document.getElementById('result-severity-badge').className    = 'badge ' + badgeClass;
  document.getElementById('result-title').textContent       = severity + ' — ' + (isPHQ ? 'PHQ-9' : 'GAD-7') + ' Result';
  document.getElementById('result-desc').textContent        = desc;
  document.getElementById('result-score-num').style.color   = color;

  setTimeout(() => drawGauge(score, max, color), 100);
}

function drawGauge(score, max, color) {
  const canvas = document.getElementById('gauge-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const pct = score / max;
  ctx.clearRect(0, 0, 180, 180);
  // Background arc
  ctx.beginPath(); ctx.arc(90, 90, 70, 0.75 * Math.PI, 2.25 * Math.PI);
  ctx.strokeStyle = 'rgba(109,40,217,0.1)'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.stroke();
  // Score arc
  ctx.beginPath(); ctx.arc(90, 90, 70, 0.75 * Math.PI, (0.75 + pct * 1.5) * Math.PI);
  ctx.strokeStyle = color; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.stroke();
}

function backToScreeningHome() {
  document.getElementById('screening-home').style.display   = 'block';
  document.getElementById('screening-quiz').style.display   = 'none';
  document.getElementById('screening-result').style.display = 'none';
}
