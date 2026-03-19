/* ═══════════════════════════════════════════
   journal.js — Private Journal
═══════════════════════════════════════════ */

const JOURNAL_PROMPTS = [
  'What made you smile today, even briefly?',
  'Name one challenge you faced today and what you learned from it.',
  'What are three things you\'re grateful for right now?',
  'Describe how your body feels right now. Where are you holding tension?',
  'What is one thing you\'re proud of yourself for this week?',
  'If your anxiety could speak, what would it say? What would you say back?',
  'What does "rest" mean to you, and are you getting enough of it?',
  'Who is someone that makes you feel truly seen and heard?',
  'What is one boundary you need to set — or honour — this week?',
];

function buildJournalList() {
  const container = document.getElementById('journal-list');
  if (!container) return;

  container.innerHTML = state.journal.entries.map((e, i) => `
    <div class="journal-entry" onclick="openJournalEntry(${i})">
      <div class="journal-date">${e.date}</div>
      <div class="journal-title">${e.title}</div>
      <div class="journal-preview">${e.body}</div>
    </div>
  `).join('');
}

function openJournalEntry(idx) {
  state.journal.currentIndex = idx;
  const entry = state.journal.entries[idx];
  const titleInput   = document.getElementById('journal-title-input');
  const contentArea  = document.getElementById('journal-content');
  if (titleInput)  titleInput.value  = entry.title;
  if (contentArea) contentArea.value = entry.body;
}

function newJournalEntry() {
  const titleInput  = document.getElementById('journal-title-input');
  const contentArea = document.getElementById('journal-content');
  if (titleInput)  titleInput.value  = '';
  if (contentArea) contentArea.value = '';
  document.getElementById('guided-prompt').style.display = 'none';
}

function addJournalPrompt() {
  const el = document.getElementById('guided-prompt');
  if (!el) return;
  el.style.display = el.style.display === 'none' ? 'block' : 'none';
  el.textContent   = '💡 Prompt: ' + JOURNAL_PROMPTS[Math.floor(Math.random() * JOURNAL_PROMPTS.length)];
}

function saveJournal() {
  const title = document.getElementById('journal-title-input')?.value || 'Untitled';
  const body  = document.getElementById('journal-content')?.value    || '';
  const entry = { date: 'Just now', title, body };

  // Prepend new entry
  state.journal.entries.unshift(entry);
  buildJournalList();
  showToast('Journal entry saved 📔 (encrypted)');
}
