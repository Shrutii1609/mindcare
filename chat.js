/* ═══════════════════════════════════════════
   chat.js — MindBot AI Support Chat
═══════════════════════════════════════════ */

const CRISIS_WORDS = [
  'suicide', 'kill myself', 'end my life', "don't want to live",
  'self harm', 'hurt myself', 'want to die', 'hopeless', 'no point',
  'better off dead', 'ending it all',
];

const CHAT_RESPONSES = {
  anxiety: [
    "It sounds like you're feeling anxious right now, and that's completely valid 💜 Try this: breathe in for 4 counts, hold for 4, out for 4. Repeat 3 times and notice how you feel.",
    "Anxiety can feel overwhelming, but it always passes. Some things that can help right now: the 5-4-3-2-1 grounding technique, cold water on your wrists, or calling someone you trust. Would you like to try a guided breathing exercise?",
    "I hear you. Anxiety is your body's alarm system — sometimes it fires too often. Let's ground you in the present moment. Can you name 3 things you can see right now?",
  ],
  sleep: [
    "Sleep struggles are very common, especially during exam periods. Some evidence-based tips: avoid screens 1 hour before bed, keep a consistent sleep time, try the 4-7-8 breathing technique in bed. Would you like me to walk you through it?",
    "Poor sleep and mental health are closely linked. Try: cool your room slightly, write a 'worry list' before bed to offload your mind, then use progressive muscle relaxation. I'm here to talk more about what's keeping you awake.",
  ],
  stress: [
    "Academic stress is real and your feelings are valid. Let's break it down — is it a specific deadline, or general overwhelm? Either way, I'm here to help you find strategies.",
    "When stress feels too big, it helps to zoom in. What's the one smallest thing you could do right now that would make tomorrow slightly easier?",
  ],
  lonely: [
    "Loneliness can feel really heavy, and I'm glad you're here 💜 Many students feel disconnected, especially in a new environment. Have you considered joining a peer group session?",
    "Feeling lonely doesn't mean you are unlovable — it means you need connection, and that's human. Our peer forum has many students who share experiences openly. Would you like to check it out?",
  ],
  default: [
    "Thank you for sharing that with me 💜 I'm here to listen. Can you tell me a bit more about what's going on? I want to understand how you're feeling.",
    "I hear you, and I want to help as best I can. Remember, for ongoing support, our counsellors are wonderful humans who can help much more deeply. Would you like to book a session?",
    "What you're feeling matters. Let's explore this together. Sometimes just saying things out loud can help clarify what's going on inside.",
  ],
};

function detectCrisis(msg) {
  const lower = msg.toLowerCase();
  return CRISIS_WORDS.some(w => lower.includes(w));
}

function getChatResponse(msg) {
  const m = msg.toLowerCase();
  if (m.includes('anxious') || m.includes('anxiety') || m.includes('panic') || m.includes('worried')) return getRand(CHAT_RESPONSES.anxiety);
  if (m.includes('sleep')   || m.includes('insomnia') || m.includes('tired'))                         return getRand(CHAT_RESPONSES.sleep);
  if (m.includes('stress')  || m.includes('overwhelm') || m.includes('pressure') || m.includes('exam')) return getRand(CHAT_RESPONSES.stress);
  if (m.includes('lonely')  || m.includes('alone') || m.includes('isolated'))                         return getRand(CHAT_RESPONSES.lonely);
  return getRand(CHAT_RESPONSES.default);
}

function getRand(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function addMsg(text, sender) {
  const msgs  = document.getElementById('chat-messages');
  const div   = document.createElement('div');
  div.className = 'msg msg-' + sender;
  div.innerHTML = sender === 'bot'
    ? `<div class="msg-avatar">🤖</div><div><div class="msg-bubble">${text}</div></div>`
    : `<div><div class="msg-bubble">${text}</div></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTyping() {
  const msgs = document.getElementById('chat-messages');
  const div  = document.createElement('div');
  div.className = 'msg msg-bot';
  div.id = 'typing-msg';
  div.innerHTML = `<div class="msg-avatar">🤖</div><div class="typing-indicator"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('typing-msg');
  if (t) t.remove();
}

async function sendChatMsg() {
  const input = document.getElementById('chat-input');
  const text  = input.value.trim();
  if (!text) return;

  addMsg(text, 'user');
  input.value = '';

  // Crisis detection
  if (detectCrisis(text)) {
    document.getElementById('crisis-banner').style.display = 'block';
    document.getElementById('chat-badge').style.display    = 'flex';
    setTimeout(() => {
      addMsg(
        '🚨 I\'m very concerned about what you\'ve shared. Please know you are not alone and help is available RIGHT NOW. ' +
        'Please call iCall on <strong>9152987821</strong> or Vandrevala on <strong>1860-2662-345</strong>. ' +
        'If you are in immediate danger, call <strong>112</strong>. I\'m here with you. 💜',
        'bot'
      );
    }, 800);
    return;
  }

  showTyping();
  await new Promise(r => setTimeout(r, 800 + Math.random() * 600));
  removeTyping();
  addMsg(getChatResponse(text), 'bot');
}

function quickMsg(text) {
  document.getElementById('chat-input').value = text;
  sendChatMsg();
}

function handleChatKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendChatMsg();
  }
}

function clearChat() {
  const msgs = document.getElementById('chat-messages');
  msgs.innerHTML = '';
  addMsg('Chat cleared. I\'m still here whenever you need me 💜', 'bot');
}
