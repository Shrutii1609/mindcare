/* ═══════════════════════════════════════════
   state.js — Central Application State
═══════════════════════════════════════════ */

const state = {
  user: null,
  theme: localStorage.getItem('theme') || 'light',
  currentPage: 'landing',

  breath: {
    running: false,
    phase: 0,
    count: 0,
    cycles: 0,
    interval: null,
  },

  screening: {
    type: null,
    currentQ: 0,
    answers: [],
  },

  mood: {
    selected: null,
    emoji: null,
  },

  calendar: {
    year: 2026,
    month: 2, // 0-indexed → March
  },

  selectedDate: null,
  selectedSlot: null,

  journal: {
    entries: [
      { date: 'Today, March 19', title: 'Feeling calmer after breathing exercises', body: 'Tried the box breathing technique today before my 3pm lecture and it actually worked...' },
      { date: 'Yesterday, March 18', title: 'Hard day but found some peace', body: 'Today was rough — presentation went okay but my mind kept spiraling...' },
      { date: 'March 17', title: 'Gratitude note 🌸', body: 'Three things I\'m grateful for: sunlight through my window, hot chai, and finishing my lab report...' },
      { date: 'March 15', title: 'First journal entry', body: 'Starting this journal to process my thoughts...' },
    ],
    currentIndex: 0,
  },
};
