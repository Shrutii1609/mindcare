/* ═══════════════════════════════════════════
   pages.js — Render All Page HTML
═══════════════════════════════════════════ */

function renderAllPages() {
  document.getElementById('pages-container').innerHTML = `

  <!-- ════ DASHBOARD ════ -->
  <div id="page-dashboard" class="page active">
    <div class="welcome-card">
      <div class="welcome-greeting" id="welcome-greeting">Good morning, Friend 👋</div>
      <div class="welcome-sub">Your mental health journey matters. Take a moment for yourself today.</div>
      <div class="welcome-actions">
        <button class="btn btn-welcome" onclick="navigate('chat')">💬 Talk to AI</button>
        <button class="btn btn-welcome" onclick="navigate('screening')">📋 Quick Screening</button>
      </div>
    </div>

    <div class="quick-actions">
      <div class="quick-action" onclick="navigate('mood')"><div class="icon">😊</div><div class="label">Log Mood</div></div>
      <div class="quick-action" onclick="navigate('breathing')"><div class="icon">🌬️</div><div class="label">Breathe</div></div>
      <div class="quick-action" onclick="navigate('journal')"><div class="icon">📔</div><div class="label">Journal</div></div>
      <div class="quick-action" onclick="navigate('appointments')"><div class="icon">📅</div><div class="label">Book Session</div></div>
    </div>

    <div class="grid-2 mb-3">
      <div class="card">
        <div class="section-header">
          <div><div class="section-title">Your Mood This Week</div><div class="section-sub">Last 7 days</div></div>
          <button class="btn btn-ghost btn-sm" onclick="navigate('mood')">View all</button>
        </div>
        <canvas id="mini-mood-chart" height="120"></canvas>
      </div>
      <div class="card">
        <div class="section-header">
          <div><div class="section-title">Upcoming Appointment</div></div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--card);border-radius:12px;border:1px solid var(--border)">
          <div style="font-size:28px">📅</div>
          <div><div style="font-size:14px;font-weight:500">Dr. Priya Sharma</div><div style="font-size:13px;color:var(--text3)">Monday, 10:30 AM · Counselling Center</div></div>
        </div>
        <div style="margin-top:1rem;display:flex;gap:8px">
          <button class="btn btn-sm btn-outline">Reschedule</button>
          <button class="btn btn-sm btn-ghost" style="color:#ef4444">Cancel</button>
        </div>
      </div>
    </div>

    <div class="grid-3 mb-3">
      <div class="stat-card"><div class="stat-icon" style="background:var(--p100)">😊</div><div class="stat-label">Avg Mood Score</div><div class="stat-value">7.2<span style="font-size:1rem;color:var(--text3)">/10</span></div><div class="stat-change">↑ 0.8 from last week</div></div>
      <div class="stat-card"><div class="stat-icon" style="background:#d1fae5">🔥</div><div class="stat-label">Wellness Streak</div><div class="stat-value">5 <span style="font-size:1rem;color:var(--text3)">days</span></div><div class="stat-change">Keep it going!</div></div>
      <div class="stat-card"><div class="stat-icon" style="background:#dbeafe">📔</div><div class="stat-label">Journal Entries</div><div class="stat-value">12</div><div class="stat-change">This month</div></div>
    </div>

    <div class="card mb-3">
      <div class="section-header">
        <div class="section-title">💭 Today's Reflection Prompt</div>
        <button class="btn btn-sm btn-ghost" onclick="newPrompt()">New prompt</button>
      </div>
      <div id="reflection-prompt" style="background:var(--card);border-radius:12px;padding:1.25rem;font-size:15px;color:var(--text);line-height:1.6;font-style:italic;border-left:3px solid var(--p400);margin-bottom:1rem">
        "What is one small thing that brought you peace or joy today?"
      </div>
      <textarea class="input textarea" placeholder="Write your thoughts here... (only you can see this)" style="min-height:80px" id="reflection-text"></textarea>
      <button class="btn btn-primary btn-sm" style="margin-top:8px" onclick="saveReflection()">Save Reflection</button>
    </div>

    <div class="card">
      <div class="section-header">
        <div class="section-title">📰 Recent Forum Activity</div>
        <button class="btn btn-sm btn-ghost" onclick="navigate('forum')">View all</button>
      </div>
      <div class="post-card">
        <div class="post-meta"><div class="post-avatar">A</div><span class="post-author">Anonymous</span><span class="post-time">2h ago</span><span class="badge badge-purple" style="margin-left:auto">Anxiety</span></div>
        <div class="post-title">Feeling overwhelmed with exams — how do you all cope?</div>
        <div class="post-preview">I've been struggling with the pressure lately...</div>
        <div class="post-actions"><span class="post-action">❤️ 24</span><span class="post-action">💬 8 replies</span></div>
      </div>
    </div>
  </div>

  <!-- ════ AI CHAT ════ -->
  <div id="page-chat" class="page">
    <div id="crisis-banner" style="display:none" class="crisis-alert">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:0.75rem">
        <span style="font-size:24px">🚨</span>
        <div><div style="font-weight:600;font-size:15px">Crisis Support Detected</div><div style="font-size:13px;opacity:0.9">We noticed you might be going through a very difficult time.</div></div>
      </div>
      <div class="crisis-btns">
        <button class="btn btn-crisis">📞 iCall: 9152987821</button>
        <button class="btn btn-crisis">📞 Vandrevala: 1860-2662-345</button>
        <button class="btn btn-crisis" onclick="navigate('appointments')">📅 Book Urgent Session</button>
      </div>
    </div>
    <div style="display:flex;gap:1rem;height:calc(100vh - 150px)">
      <div class="card" style="flex:1;display:flex;flex-direction:column;padding:0;overflow:hidden">
        <div style="padding:1rem;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:10px">
          <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--p400),var(--p600));display:flex;align-items:center;justify-content:center;color:#fff;font-size:16px">🤖</div>
          <div><div style="font-size:14px;font-weight:500">MindBot</div><div style="font-size:12px;color:var(--text3)">AI Mental Health First Aid · Not a replacement for professional help</div></div>
          <button class="btn btn-xs btn-outline" style="margin-left:auto" onclick="clearChat()">Clear</button>
        </div>
        <div class="chat-messages" id="chat-messages">
          <div class="msg msg-bot">
            <div class="msg-avatar">🤖</div>
            <div>
              <div class="msg-bubble">Hi there 💜 I'm MindBot, your mental health first-aid companion. What's on your mind today?</div>
              <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">
                <button class="btn btn-xs btn-outline" onclick="quickMsg('I feel anxious and overwhelmed')">😰 Feeling anxious</button>
                <button class="btn btn-xs btn-outline" onclick="quickMsg('I can\\'t sleep properly')">😴 Sleep issues</button>
                <button class="btn btn-xs btn-outline" onclick="quickMsg('I\\'m stressed about exams')">📚 Exam stress</button>
                <button class="btn btn-xs btn-outline" onclick="quickMsg('I feel lonely')">💔 Feeling lonely</button>
              </div>
            </div>
          </div>
        </div>
        <div class="chat-input-bar">
          <textarea class="input" id="chat-input" placeholder="Type your message... (this conversation is private)" style="min-height:44px;max-height:120px;resize:none" rows="1" onkeydown="handleChatKey(event)"></textarea>
          <button class="btn btn-primary" onclick="sendChatMsg()">Send</button>
        </div>
      </div>
      <div style="width:260px;display:flex;flex-direction:column;gap:1rem">
        <div class="card card-sm">
          <div style="font-size:13px;font-weight:500;margin-bottom:0.75rem">Quick Resources</div>
          <div style="display:flex;flex-direction:column;gap:6px">
            <button class="btn btn-sm btn-outline" style="justify-content:flex-start" onclick="navigate('breathing')">🌬️ Breathing Exercise</button>
            <button class="btn btn-sm btn-outline" style="justify-content:flex-start" onclick="navigate('screening')">📋 Check-in Screening</button>
            <button class="btn btn-sm btn-outline" style="justify-content:flex-start" onclick="navigate('appointments')">📅 Book Session</button>
            <button class="btn btn-sm btn-outline" style="justify-content:flex-start" onclick="navigate('journal')">📔 Write in Journal</button>
          </div>
        </div>
        <div class="card card-sm">
          <div style="font-size:13px;font-weight:500;margin-bottom:0.75rem">Emergency Contacts</div>
          <div style="font-size:12px;color:var(--text2);line-height:2">
            <div>🆘 iCall: <strong>9152987821</strong></div>
            <div>📞 Vandrevala: <strong>1860-2662-345</strong></div>
            <div>🏥 NIMHANS: <strong>080-46110007</strong></div>
            <div>🤝 Snehi: <strong>044-24640050</strong></div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- ════ MOOD TRACKER ════ -->
  <div id="page-mood" class="page">
    <div class="card mb-3">
      <div class="section-title mb-1">How are you feeling right now?</div>
      <p style="font-size:14px;color:var(--text3);margin-bottom:1.25rem">Your mood data is private and helps track your wellbeing patterns.</p>
      <div class="mood-emoji-row">
        <span class="mood-btn" onclick="selectMood(1,'😞')" title="Very bad">😞</span>
        <span class="mood-btn" onclick="selectMood(3,'😕')" title="Bad">😕</span>
        <span class="mood-btn" onclick="selectMood(5,'😐')" title="Neutral">😐</span>
        <span class="mood-btn" onclick="selectMood(7,'🙂')" title="Good">🙂</span>
        <span class="mood-btn" onclick="selectMood(9,'😊')" title="Very good">😊</span>
        <span class="mood-btn" onclick="selectMood(10,'🤩')" title="Excellent">🤩</span>
      </div>
      <div id="mood-selected" style="text-align:center;font-size:14px;color:var(--text3);margin-bottom:1rem">Select how you're feeling</div>
      <div class="input-group"><label class="input-label">Optional note (private)</label><textarea class="input textarea" id="mood-note" placeholder="What's influencing your mood today?" style="min-height:70px"></textarea></div>
      <button class="btn btn-primary" onclick="logMood()" id="log-mood-btn" disabled>Log Mood</button>
    </div>
    <div class="card mb-3">
      <div class="section-header">
        <div><div class="section-title">Mood Trends</div><div class="section-sub">Your emotional patterns</div></div>
        <div class="tabs" style="margin:0"><button class="tab active" onclick="switchMoodPeriod('week',this)">Week</button><button class="tab" onclick="switchMoodPeriod('month',this)">Month</button></div>
      </div>
      <canvas id="mood-chart" height="200"></canvas>
    </div>
    <div class="card">
      <div class="section-title mb-2">This Month at a Glance</div>
      <div class="mood-grid" id="mood-grid"></div>
    </div>
  </div>

  <!-- ════ JOURNAL ════ -->
  <div id="page-journal" class="page">
    <div style="display:flex;gap:1rem;height:calc(100vh - 130px)">
      <div style="width:300px;display:flex;flex-direction:column">
        <div style="padding-bottom:1rem">
          <button class="btn btn-primary btn-full" onclick="newJournalEntry()">+ New Entry</button>
        </div>
        <div style="flex:1;overflow-y:auto" id="journal-list"></div>
      </div>
      <div class="card" style="flex:1;display:flex;flex-direction:column;overflow:hidden">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem">
          <div style="flex:1">
            <input class="input" id="journal-title-input" placeholder="Entry title..." style="font-size:1.1rem;font-weight:500;border:none;background:transparent;padding:0;width:100%">
            <div style="font-size:12px;color:var(--text3);margin-top:4px">Today, March 19, 2026 · <span class="badge badge-purple">Private & Encrypted 🔒</span></div>
          </div>
          <div style="display:flex;gap:8px">
            <div style="font-size:20px;cursor:pointer;padding:4px" title="Add guided prompt" onclick="addJournalPrompt()">💡</div>
            <button class="btn btn-primary btn-sm" onclick="saveJournal()">Save</button>
          </div>
        </div>
        <div id="guided-prompt" style="display:none;background:var(--card);border-radius:10px;padding:12px;margin-bottom:12px;font-size:14px;color:var(--text2);border-left:3px solid var(--p400)"></div>
        <textarea class="input textarea" id="journal-content" style="flex:1;resize:none;border:none;background:transparent;font-size:15px;line-height:1.8;padding:0" placeholder="Write freely... this space is only for you. 🔒"></textarea>
      </div>
    </div>
  </div>

  <!-- ════ BREATHING ════ -->
  <div id="page-breathing" class="page" style="max-width:700px;margin:0 auto">
    <div class="tabs">
      <button class="tab active" onclick="switchBreath('box',this)">Box Breathing</button>
      <button class="tab" onclick="switchBreath('478',this)">4-7-8 Technique</button>
      <button class="tab" onclick="switchBreath('ground',this)">5-4-3-2-1 Grounding</button>
    </div>
    <div id="breath-box">
      <div class="card" style="text-align:center;margin-bottom:1.5rem">
        <div style="font-size:1.1rem;font-weight:500;margin-bottom:0.5rem">Box Breathing (4-4-4-4)</div>
        <p style="font-size:14px;color:var(--text3);margin-bottom:1.5rem">Reduces stress and improves focus by balancing your breath.</p>
        <div class="breath-circle-wrap">
          <div class="breath-ring" id="breath-ring">
            <div class="breath-inner" id="breath-inner">Press Start</div>
          </div>
          <div id="breath-phase" style="font-size:18px;font-weight:500;margin-top:1.5rem;color:var(--p600)">Ready</div>
          <div id="breath-counter" style="font-size:3rem;font-weight:700;color:var(--p800);margin:0.5rem 0;min-height:60px">-</div>
          <div style="font-size:13px;color:var(--text3)" id="breath-cycle-count">Cycle: 0 / 4</div>
        </div>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:1rem">
          <button class="btn btn-primary" id="breath-btn" onclick="toggleBreath()">▶ Start</button>
          <button class="btn btn-outline" onclick="resetBreath()">Reset</button>
        </div>
      </div>
      <div class="card">
        <div class="section-title mb-2">How to do Box Breathing</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;text-align:center">
          <div style="background:var(--p100);border-radius:12px;padding:1rem"><div style="font-size:24px;margin-bottom:8px">😮‍💨</div><div style="font-size:13px;font-weight:600;color:var(--p800)">Inhale</div><div style="font-size:12px;color:var(--text3)">4 sec through nose</div></div>
          <div style="background:var(--p100);border-radius:12px;padding:1rem"><div style="font-size:24px;margin-bottom:8px">⏸️</div><div style="font-size:13px;font-weight:600;color:var(--p800)">Hold</div><div style="font-size:12px;color:var(--text3)">4 seconds</div></div>
          <div style="background:var(--p100);border-radius:12px;padding:1rem"><div style="font-size:24px;margin-bottom:8px">💨</div><div style="font-size:13px;font-weight:600;color:var(--p800)">Exhale</div><div style="font-size:12px;color:var(--text3)">4 sec through mouth</div></div>
          <div style="background:var(--p100);border-radius:12px;padding:1rem"><div style="font-size:24px;margin-bottom:8px">⏸️</div><div style="font-size:13px;font-weight:600;color:var(--p800)">Hold</div><div style="font-size:12px;color:var(--text3)">4 seconds</div></div>
        </div>
      </div>
    </div>
    <div id="breath-478" style="display:none">
      <div class="card" style="text-align:center">
        <div style="font-size:1.1rem;font-weight:500;margin-bottom:0.5rem">4-7-8 Breathing Technique</div>
        <p style="font-size:14px;color:var(--text3);margin-bottom:1rem">Excellent for falling asleep or managing acute anxiety.</p>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:1.5rem 0">
          <div style="background:var(--p100);border-radius:12px;padding:1rem"><div style="font-size:2rem;font-weight:700;color:var(--p700)">4</div><div style="font-size:13px;color:var(--text2)">Inhale (sec)</div></div>
          <div style="background:var(--p100);border-radius:12px;padding:1rem"><div style="font-size:2rem;font-weight:700;color:var(--p700)">7</div><div style="font-size:13px;color:var(--text2)">Hold (sec)</div></div>
          <div style="background:var(--p100);border-radius:12px;padding:1rem"><div style="font-size:2rem;font-weight:700;color:var(--p700)">8</div><div style="font-size:13px;color:var(--text2)">Exhale (sec)</div></div>
        </div>
        <p style="font-size:14px;color:var(--text2);line-height:1.6;max-width:400px;margin:0 auto">Inhale quietly through nose for 4s → Hold for 7s → Exhale forcefully through mouth for 8s. Repeat 4 times.</p>
      </div>
    </div>
    <div id="breath-ground" style="display:none">
      <div class="card">
        <div style="font-size:1.1rem;font-weight:500;margin-bottom:0.5rem">5-4-3-2-1 Grounding Technique</div>
        <p style="font-size:14px;color:var(--text3);margin-bottom:1.5rem">Interrupt anxiety spirals by grounding yourself in the present.</p>
        <div style="display:flex;flex-direction:column;gap:10px">
          <div style="background:var(--card);border-radius:12px;padding:1rem;display:flex;align-items:flex-start;gap:12px;border-left:3px solid var(--p500)"><div style="font-size:24px;font-weight:700;color:var(--p600);min-width:30px">5</div><div><div style="font-size:14px;font-weight:500">Things you can SEE 👁️</div><div style="font-size:13px;color:var(--text3);margin-top:4px">Look around and name 5 things in your environment</div></div></div>
          <div style="background:var(--card);border-radius:12px;padding:1rem;display:flex;align-items:flex-start;gap:12px;border-left:3px solid var(--p500)"><div style="font-size:24px;font-weight:700;color:var(--p600);min-width:30px">4</div><div><div style="font-size:14px;font-weight:500">Things you can TOUCH 🤲</div><div style="font-size:13px;color:var(--text3);margin-top:4px">Notice textures — clothes, chair, desk</div></div></div>
          <div style="background:var(--card);border-radius:12px;padding:1rem;display:flex;align-items:flex-start;gap:12px;border-left:3px solid var(--p500)"><div style="font-size:24px;font-weight:700;color:var(--p600);min-width:30px">3</div><div><div style="font-size:14px;font-weight:500">Things you can HEAR 👂</div><div style="font-size:13px;color:var(--text3);margin-top:4px">Birds, AC hum, your own breathing</div></div></div>
          <div style="background:var(--card);border-radius:12px;padding:1rem;display:flex;align-items:flex-start;gap:12px;border-left:3px solid var(--p500)"><div style="font-size:24px;font-weight:700;color:var(--p600);min-width:30px">2</div><div><div style="font-size:14px;font-weight:500">Things you can SMELL 👃</div><div style="font-size:13px;color:var(--text3);margin-top:4px">Perfume, food, fresh air</div></div></div>
          <div style="background:var(--card);border-radius:12px;padding:1rem;display:flex;align-items:flex-start;gap:12px;border-left:3px solid var(--p500)"><div style="font-size:24px;font-weight:700;color:var(--p600);min-width:30px">1</div><div><div style="font-size:14px;font-weight:500">Thing you can TASTE 👅</div><div style="font-size:13px;color:var(--text3);margin-top:4px">Lingering taste or just breathe</div></div></div>
        </div>
      </div>
    </div>
  </div>

  <!-- ════ SCREENING ════ -->
  <div id="page-screening" class="page" style="max-width:700px;margin:0 auto">
    <div id="screening-home">
      <div class="card mb-3" style="text-align:center;padding:2.5rem">
        <div style="font-size:48px;margin-bottom:1rem">📋</div>
        <h2 style="margin-bottom:0.75rem">Mental Health Check-In</h2>
        <p style="font-size:14px;color:var(--text3);max-width:400px;margin:0 auto 1.5rem;line-height:1.6">These validated screening tools help you understand your mental health. Results are private and stored anonymously.</p>
        <div class="grid-2" style="text-align:left;gap:1.5rem;max-width:500px;margin:0 auto">
          <div class="card card-soft" style="cursor:pointer" onclick="startScreening('phq9')">
            <div style="font-size:28px;margin-bottom:8px">😔</div>
            <div style="font-size:15px;font-weight:500;margin-bottom:6px">PHQ-9</div>
            <div style="font-size:13px;color:var(--text3);line-height:1.5">Depression screening — 9 questions</div>
            <div style="margin-top:10px;font-size:12px;color:var(--text3)">~3 minutes</div>
          </div>
          <div class="card card-soft" style="cursor:pointer" onclick="startScreening('gad7')">
            <div style="font-size:28px;margin-bottom:8px">😰</div>
            <div style="font-size:15px;font-weight:500;margin-bottom:6px">GAD-7</div>
            <div style="font-size:13px;color:var(--text3);line-height:1.5">Anxiety screening — 7 questions</div>
            <div style="margin-top:10px;font-size:12px;color:var(--text3)">~2 minutes</div>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="section-title mb-2">Previous Screenings</div>
        <div style="display:flex;gap:12px;margin-bottom:0.75rem;padding:12px;background:var(--card);border-radius:12px"><div style="flex:1"><div style="font-size:13px;font-weight:500">PHQ-9</div><div style="font-size:12px;color:var(--text3)">March 12, 2026</div></div><div><div style="font-size:14px;font-weight:600;color:var(--p700)">Score: 8</div><div class="badge badge-amber" style="margin-top:4px">Mild</div></div></div>
        <div style="display:flex;gap:12px;padding:12px;background:var(--card);border-radius:12px"><div style="flex:1"><div style="font-size:13px;font-weight:500">GAD-7</div><div style="font-size:12px;color:var(--text3)">March 10, 2026</div></div><div><div style="font-size:14px;font-weight:600;color:var(--p700)">Score: 6</div><div class="badge badge-green" style="margin-top:4px">Mild</div></div></div>
      </div>
    </div>
    <div id="screening-quiz" style="display:none">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.5rem">
        <button class="btn btn-ghost" onclick="backToScreeningHome()">← Back</button>
        <div id="screening-title" style="font-size:15px;font-weight:500"></div>
        <div style="font-size:13px;color:var(--text3)" id="screening-progress">Question 1 of 9</div>
      </div>
      <div class="progress-bar mb-3"><div class="progress-fill" id="screening-bar" style="width:11%"></div></div>
      <div id="questions-container"></div>
      <div style="display:flex;justify-content:space-between;margin-top:1.5rem">
        <button class="btn btn-outline" id="prev-q-btn" onclick="prevQuestion()" disabled>← Previous</button>
        <button class="btn btn-primary" id="next-q-btn" onclick="nextQuestion()">Next →</button>
      </div>
    </div>
    <div id="screening-result" style="display:none">
      <div class="card" style="text-align:center;padding:2.5rem">
        <div class="result-gauge"><canvas id="gauge-chart" width="180" height="180"></canvas><div class="result-score"><div class="score-num" id="result-score-num"></div><div class="score-max" id="result-score-max"></div></div></div>
        <div class="badge" id="result-severity-badge" style="font-size:14px;padding:6px 16px;margin-bottom:1rem"></div>
        <h3 id="result-title" style="margin-bottom:0.75rem;font-size:1.25rem"></h3>
        <p id="result-desc" style="font-size:14px;color:var(--text2);line-height:1.7;max-width:450px;margin:0 auto 1.5rem"></p>
        <div class="grid-2" style="max-width:450px;margin:0 auto 1.5rem">
          <button class="btn btn-primary" onclick="navigate('appointments')">📅 Book a Session</button>
          <button class="btn btn-outline" onclick="navigate('resources')">📚 View Resources</button>
        </div>
        <button class="btn btn-ghost" onclick="backToScreeningHome()">← Take another screening</button>
      </div>
    </div>
  </div>

  <!-- ════ APPOINTMENTS ════ -->
  <div id="page-appointments" class="page">
    <div class="grid-2">
      <div>
        <div class="card mb-3">
          <div class="section-title mb-2">Book an Appointment</div>
          <div class="input-group"><label class="input-label">Counsellor</label><select class="input" id="appt-counsellor"><option>Dr. Priya Sharma — Anxiety & Stress</option><option>Dr. Arjun Mehta — Depression & Mood</option><option>Ms. Kavitha R. — Relationships & Academic</option><option>Dr. Sameer Joshi — Crisis & Trauma</option></select></div>
          <div class="input-group"><label class="input-label">Session Type</label><select class="input" id="appt-type"><option>Initial Consultation (30 min)</option><option>Follow-up Session (45 min)</option><option>Crisis Support (immediate)</option></select></div>
          <div class="input-group"><label class="input-label">Anonymous booking?</label><label class="checkbox-label"><input type="checkbox" id="appt-anon"> Keep me anonymous</label></div>
          <div class="input-group"><label class="input-label">Notes for counsellor (optional)</label><textarea class="input textarea" id="appt-notes" placeholder="Brief description..." style="min-height:70px"></textarea></div>
        </div>
        <div class="card">
          <div class="section-title mb-2">Your Upcoming Sessions</div>
          <div style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--card);border-radius:12px;border:1px solid var(--border);margin-bottom:0.75rem"><div style="font-size:24px">📅</div><div style="flex:1"><div style="font-size:14px;font-weight:500">Dr. Priya Sharma</div><div style="font-size:12px;color:var(--text3)">Monday, Mar 23 · 10:30 AM</div></div><span class="badge badge-green">Confirmed</span></div>
          <div style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--card);border-radius:12px;border:1px solid var(--border)"><div style="font-size:24px">📅</div><div style="flex:1"><div style="font-size:14px;font-weight:500">Ms. Kavitha R.</div><div style="font-size:12px;color:var(--text3)">Thursday, Mar 26 · 2:00 PM</div></div><span class="badge badge-amber">Pending</span></div>
        </div>
      </div>
      <div class="card">
        <div class="section-title mb-2">Select Date & Time</div>
        <div class="cal-header">
          <button class="icon-btn" onclick="prevMonth()">‹</button>
          <div style="font-size:15px;font-weight:500" id="cal-month-label">March 2026</div>
          <button class="icon-btn" onclick="nextMonth()">›</button>
        </div>
        <div class="cal-grid" id="cal-grid"></div>
        <div class="divider"></div>
        <div style="font-size:13px;font-weight:500;margin-bottom:0.75rem">Available Slots — <span id="selected-date-label">Select a date</span></div>
        <div class="slot-grid" id="slot-grid"></div>
        <button class="btn btn-primary btn-full" style="margin-top:1.25rem" onclick="bookAppointment()">Confirm Booking</button>
      </div>
    </div>
  </div>

  <!-- ════ RESOURCES ════ -->
  <div id="page-resources" class="page">
    <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem">
      <input class="input" placeholder="🔍 Search resources..." style="flex:1" id="resource-search" oninput="filterResources()">
      <select class="input" style="width:160px" id="resource-lang" onchange="filterResources()"><option value="">All Languages</option><option value="en">English</option><option value="hi">Hindi</option><option value="mr">Marathi</option><option value="ta">Tamil</option></select>
    </div>
    <div class="chip-row" id="resource-filters">
      <div class="chip active" onclick="filterCategory(this,'all')">All</div>
      <div class="chip" onclick="filterCategory(this,'stress')">😤 Stress</div>
      <div class="chip" onclick="filterCategory(this,'sleep')">😴 Sleep</div>
      <div class="chip" onclick="filterCategory(this,'anxiety')">😰 Anxiety</div>
      <div class="chip" onclick="filterCategory(this,'relationships')">💞 Relationships</div>
      <div class="chip" onclick="filterCategory(this,'mindfulness')">🧘 Mindfulness</div>
      <div class="chip" onclick="filterCategory(this,'academic')">📚 Academic</div>
    </div>
    <div class="grid-3" id="resources-grid"></div>
  </div>

  <!-- ════ FORUM ════ -->
  <div id="page-forum" class="page">
    <div style="display:flex;gap:1rem">
      <div style="flex:1">
        <div style="display:flex;gap:10px;margin-bottom:1.25rem">
          <input class="input" placeholder="🔍 Search posts..." style="flex:1">
          <button class="btn btn-primary" onclick="openCreatePost()">+ New Post</button>
        </div>
        <div class="chip-row"><div class="chip active">All</div><div class="chip">Anxiety</div><div class="chip">Depression</div><div class="chip">Relationships</div><div class="chip">Academic</div><div class="chip">Mindfulness</div></div>
        <div id="forum-posts"></div>
      </div>
      <div style="width:260px">
        <div class="card card-sm mb-2">
          <div style="font-size:13px;font-weight:500;margin-bottom:0.75rem">Community Guidelines</div>
          <div style="font-size:12px;color:var(--text2);line-height:1.8"><div>💜 Be kind and supportive</div><div>🔒 Respect privacy</div><div>🚫 No professional advice</div><div>✋ Report harmful content</div></div>
        </div>
        <div class="card card-sm mb-2">
          <div style="font-size:13px;font-weight:500;margin-bottom:0.75rem">Active Group Sessions</div>
          <div style="background:var(--card);border-radius:10px;padding:10px;margin-bottom:8px"><div style="font-size:13px;font-weight:500">Exam Anxiety Circle</div><div style="font-size:12px;color:var(--text3)">Tonight, 8 PM · 12 joining</div><button class="btn btn-xs btn-primary" style="margin-top:6px" onclick="joinGroup()">Join</button></div>
          <div style="background:var(--card);border-radius:10px;padding:10px"><div style="font-size:13px;font-weight:500">Mindfulness Monday</div><div style="font-size:12px;color:var(--text3)">Mon, 7 AM · 8 joining</div><button class="btn btn-xs btn-outline" style="margin-top:6px">Join</button></div>
        </div>
      </div>
    </div>
  </div>

  <!-- ════ HABITS ════ -->
  <div id="page-habits" class="page">
    <div class="grid-2">
      <div>
        <div class="section-header"><div class="section-title">Today's Habits</div><div class="badge badge-purple">Day 5 Streak 🔥</div></div>
        <div id="habits-list"></div>
      </div>
      <div>
        <div class="card mb-2">
          <div class="section-title mb-2">Active Challenges</div>
          <div style="background:linear-gradient(135deg,var(--p600),var(--p800));border-radius:12px;padding:1.25rem;color:#fff;margin-bottom:10px"><div style="font-size:14px;font-weight:600;margin-bottom:4px">😴 7-Day Sleep Routine</div><div style="font-size:12px;opacity:0.85;margin-bottom:10px">Sleep by 11pm for 7 days</div><div style="background:rgba(255,255,255,0.2);border-radius:99px;height:6px"><div style="background:#fff;height:6px;border-radius:99px;width:71%"></div></div><div style="font-size:12px;margin-top:6px;opacity:0.85">5/7 days completed</div></div>
          <div style="background:var(--card);border-radius:12px;padding:1.25rem;border:1px solid var(--border)"><div style="font-size:14px;font-weight:600;margin-bottom:4px;color:var(--text)">🚶 Daily Walk Challenge</div><div style="font-size:12px;color:var(--text3);margin-bottom:10px">10-minute walk every day</div><div class="progress-bar"><div class="progress-fill" style="width:40%"></div></div><div style="font-size:12px;margin-top:6px;color:var(--text3)">2/5 days completed</div></div>
        </div>
        <div class="card">
          <div class="section-title mb-2">Browse Challenges</div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--card);border-radius:10px"><span style="font-size:24px">💧</span><div><div style="font-size:13px;font-weight:500">Hydration Habit</div><div style="font-size:12px;color:var(--text3)">8 glasses/day for 14 days</div></div><button class="btn btn-xs btn-primary" style="margin-left:auto" onclick="showToast('Challenge started! 💧')">Start</button></div>
            <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--card);border-radius:10px"><span style="font-size:24px">📱</span><div><div style="font-size:13px;font-weight:500">Digital Detox</div><div style="font-size:12px;color:var(--text3)">No screens 1hr before bed</div></div><button class="btn btn-xs btn-primary" style="margin-left:auto" onclick="showToast('Challenge started! 📱')">Start</button></div>
            <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--card);border-radius:10px"><span style="font-size:24px">🧘</span><div><div style="font-size:13px;font-weight:500">Morning Mindfulness</div><div style="font-size:12px;color:var(--text3)">5-min meditation daily</div></div><button class="btn btn-xs btn-primary" style="margin-left:auto" onclick="showToast('Challenge started! 🧘')">Start</button></div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- ════ CAMPUS MAP ════ -->
  <div id="page-map" class="page">
    <div class="grid-2">
      <div>
        <div class="card mb-3">
          <div style="font-size:13px;font-weight:500;margin-bottom:1rem">Campus Mental Health Locations</div>
          <div class="map-container">
            <div class="map-placeholder"><div style="font-size:48px;margin-bottom:1rem">🗺️</div><div style="font-size:14px;font-weight:500;margin-bottom:6px">Campus Map</div><p style="font-size:12px;max-width:200px">Interactive campus map with all support locations</p><button class="btn btn-primary btn-sm" style="margin-top:1rem" onclick="showToast('Opening campus map...')">Open in Maps</button></div>
            <div style="position:absolute;top:30%;left:40%;transform:translate(-50%,-50%)"><div style="background:var(--p600);color:#fff;padding:4px 10px;border-radius:99px;font-size:11px;white-space:nowrap;cursor:pointer">🩺 Counselling Centre</div></div>
            <div style="position:absolute;top:60%;left:65%;transform:translate(-50%,-50%)"><div style="background:#059669;color:#fff;padding:4px 10px;border-radius:99px;font-size:11px;white-space:nowrap;cursor:pointer">🏥 Health Centre</div></div>
            <div style="position:absolute;top:45%;left:70%;transform:translate(-50%,-50%)"><div style="background:#d97706;color:#fff;padding:4px 10px;border-radius:99px;font-size:11px;white-space:nowrap;cursor:pointer">💼 Student Services</div></div>
          </div>
        </div>
        <div class="card">
          <div style="font-size:13px;font-weight:500;margin-bottom:0.75rem">Campus Locations</div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--p100);border-radius:10px"><span>🩺</span><div><div style="font-size:13px;font-weight:500">Counselling Centre</div><div style="font-size:12px;color:var(--text3)">Admin Block, Ground Floor · Mon-Fri 9am-5pm</div></div></div>
            <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--card);border-radius:10px"><span>🏥</span><div><div style="font-size:13px;font-weight:500">Student Health Centre</div><div style="font-size:12px;color:var(--text3)">Medical Block · Mon-Sat 8am-8pm</div></div></div>
            <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--card);border-radius:10px"><span>💼</span><div><div style="font-size:13px;font-weight:500">Student Welfare Office</div><div style="font-size:12px;color:var(--text3)">Admin Block, 2nd Floor · Mon-Fri 10am-4pm</div></div></div>
          </div>
        </div>
      </div>
      <div>
        <div class="section-title mb-2">Emergency Helplines</div>
        <div class="helpline-card"><div style="width:40px;height:40px;border-radius:10px;background:var(--red-bg);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">🆘</div><div><div style="font-size:14px;font-weight:500">iCall (TISS)</div><div style="font-size:13px;color:var(--text3)">9152987821 · Mon-Sat 8am-10pm</div></div><button class="btn btn-primary btn-sm" style="margin-left:auto">Call</button></div>
        <div class="helpline-card"><div style="width:40px;height:40px;border-radius:10px;background:var(--p100);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">📞</div><div><div style="font-size:14px;font-weight:500">Vandrevala Foundation</div><div style="font-size:13px;color:var(--text3)">1860-2662-345 · 24/7</div></div><button class="btn btn-primary btn-sm" style="margin-left:auto">Call</button></div>
        <div class="helpline-card"><div style="width:40px;height:40px;border-radius:10px;background:var(--green-bg);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">🤝</div><div><div style="font-size:14px;font-weight:500">Snehi Helpline</div><div style="font-size:13px;color:var(--text3)">044-24640050 · 8am-10pm</div></div><button class="btn btn-primary btn-sm" style="margin-left:auto">Call</button></div>
        <div class="helpline-card"><div style="width:40px;height:40px;border-radius:10px;background:var(--blue-bg);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">🏛️</div><div><div style="font-size:14px;font-weight:500">NIMHANS Bangalore</div><div style="font-size:13px;color:var(--text3)">080-46110007 · Mon-Fri</div></div><button class="btn btn-primary btn-sm" style="margin-left:auto">Call</button></div>
        <div class="helpline-card"><div style="width:40px;height:40px;border-radius:10px;background:var(--amber-bg);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">🇮🇳</div><div><div style="font-size:14px;font-weight:500">iCall National</div><div style="font-size:13px;color:var(--text3)">14416 · 24/7</div></div><button class="btn btn-primary btn-sm" style="margin-left:auto">Call</button></div>
      </div>
    </div>
  </div>

  <!-- ════ ADMIN DASHBOARD ════ -->
  <div id="page-admin" class="page">
    <div class="grid-4 mb-3">
      <div class="stat-card"><div class="stat-icon" style="background:var(--p100)">👥</div><div class="stat-label">Total Students</div><div class="stat-value">2,847</div><div class="stat-change">↑ 12% this month</div></div>
      <div class="stat-card"><div class="stat-icon" style="background:var(--green-bg)">📋</div><div class="stat-label">Screenings This Week</div><div class="stat-value">143</div><div class="stat-change">↑ 8%</div></div>
      <div class="stat-card"><div class="stat-icon" style="background:var(--amber-bg)">📅</div><div class="stat-label">Appointments Today</div><div class="stat-value">28</div><div class="stat-change">↑ 3 more than usual</div></div>
      <div class="stat-card"><div class="stat-icon" style="background:var(--red-bg)">🚨</div><div class="stat-label">Crisis Alerts</div><div class="stat-value">3</div><div class="stat-change" style="color:#ef4444">Needs attention</div></div>
    </div>
    <div class="grid-2 mb-3">
      <div class="chart-card"><div class="section-title mb-2">Screening Trends (30 Days)</div><canvas id="admin-screening-chart" height="200"></canvas></div>
      <div class="chart-card"><div class="section-title mb-2">Severity Distribution</div><canvas id="admin-severity-chart" height="200"></canvas></div>
    </div>
    <div class="grid-2 mb-3">
      <div class="chart-card"><div class="section-title mb-2">Appointment Load</div><canvas id="admin-appt-chart" height="200"></canvas></div>
      <div class="chart-card"><div class="section-title mb-2">Forum Activity</div><canvas id="admin-forum-chart" height="200"></canvas></div>
    </div>
    <div class="card mb-3">
      <div class="section-title mb-2">⚠️ Admin Alerts</div>
      <div class="admin-alert warning"><span style="font-size:20px">⚠️</span><div><div style="font-size:14px;font-weight:500">High-risk screening spike</div><div style="font-size:12px;color:var(--text3)">14 severe PHQ-9 scores in past 24 hours — up 40%</div></div><button class="btn btn-sm btn-outline" style="margin-left:auto">Review</button></div>
      <div class="admin-alert danger"><span style="font-size:20px">🚨</span><div><div style="font-size:14px;font-weight:500">Crisis chat events detected</div><div style="font-size:12px;color:var(--text3)">3 crisis keyword triggers in the last 2 hours (anonymous)</div></div><button class="btn btn-sm btn-danger">View Anonymously</button></div>
      <div class="admin-alert info"><span style="font-size:20px">📅</span><div><div style="font-size:14px;font-weight:500">Appointment queue full</div><div style="font-size:12px;color:var(--text3)">Dr. Priya Sharma is fully booked for 5 days</div></div><button class="btn btn-sm btn-outline" style="margin-left:auto">Manage</button></div>
    </div>
    <div class="grid-3">
      <div class="card"><div class="section-title mb-2">Counsellors</div><div style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;align-items:center;gap:10px;font-size:13px"><div class="user-avatar" style="width:28px;height:28px;font-size:10px">PS</div><div style="flex:1">Dr. Priya Sharma<div style="font-size:11px;color:var(--text3)">8 appts today</div></div><span class="badge badge-red">Full</span></div><div style="display:flex;align-items:center;gap:10px;font-size:13px"><div class="user-avatar" style="width:28px;height:28px;font-size:10px">AM</div><div style="flex:1">Dr. Arjun Mehta<div style="font-size:11px;color:var(--text3)">5 appts today</div></div><span class="badge badge-amber">Busy</span></div><div style="display:flex;align-items:center;gap:10px;font-size:13px"><div class="user-avatar" style="width:28px;height:28px;font-size:10px">KR</div><div style="flex:1">Ms. Kavitha R.<div style="font-size:11px;color:var(--text3)">3 appts today</div></div><span class="badge badge-green">Available</span></div></div></div>
      <div class="card"><div class="section-title mb-2">Top Forum Tags</div><div style="display:flex;flex-direction:column;gap:6px"><div style="display:flex;justify-content:space-between;align-items:center;font-size:13px"><span class="badge badge-purple">Anxiety</span><span style="color:var(--text3)">342 posts</span></div><div style="display:flex;justify-content:space-between;align-items:center;font-size:13px"><span class="badge badge-blue">Academic</span><span style="color:var(--text3)">287 posts</span></div><div style="display:flex;justify-content:space-between;align-items:center;font-size:13px"><span class="badge badge-amber">Sleep</span><span style="color:var(--text3)">198 posts</span></div><div style="display:flex;justify-content:space-between;align-items:center;font-size:13px"><span class="badge badge-green">Mindfulness</span><span style="color:var(--text3)">156 posts</span></div></div></div>
      <div class="card"><div class="section-title mb-2">Campus Mood Trend</div><canvas id="admin-mood-mini" height="120"></canvas><div style="margin-top:0.75rem;font-size:13px;color:var(--text3)">Avg: <strong style="color:var(--p600)">6.8/10</strong> this week</div></div>
    </div>
  </div>

  <!-- ════ COUNSELLOR PANEL ════ -->
  <div id="page-counsellor" class="page">
    <div class="grid-3 mb-3">
      <div class="stat-card"><div class="stat-icon" style="background:var(--p100)">📅</div><div class="stat-label">Today's Sessions</div><div class="stat-value">7</div></div>
      <div class="stat-card"><div class="stat-icon" style="background:var(--amber-bg)">⏳</div><div class="stat-label">Pending Approvals</div><div class="stat-value">4</div></div>
      <div class="stat-card"><div class="stat-icon" style="background:var(--green-bg)">✅</div><div class="stat-label">Completed This Week</div><div class="stat-value">23</div></div>
    </div>
    <div class="card"><div class="section-title mb-2">Pending Appointment Requests</div><div id="counsellor-appts"></div></div>
  </div>

  <!-- ════ SETTINGS ════ -->
  <div id="page-settings" class="page" style="max-width:600px">
    <div class="card mb-2">
      <div style="font-size:15px;font-weight:500;margin-bottom:1rem">Appearance</div>
      <div class="settings-row"><div><div class="settings-label">Dark Mode</div><div class="settings-desc">Deep purple night theme</div></div><div class="toggle" id="dark-toggle" onclick="toggleTheme()"><div class="toggle-knob"></div></div></div>
      <div class="settings-row"><div><div class="settings-label">Language</div><div class="settings-desc">App display language</div></div><select class="input" style="width:140px"><option>English</option><option>हिन्दी</option><option>मराठी</option><option>தமிழ்</option><option>తెలుగు</option></select></div>
    </div>
    <div class="card mb-2">
      <div style="font-size:15px;font-weight:500;margin-bottom:1rem">Notifications</div>
      <div class="settings-row"><div><div class="settings-label">Mood Check-in Reminders</div><div class="settings-desc">Daily prompt to log your mood</div></div><div class="toggle on" onclick="this.classList.toggle('on')"><div class="toggle-knob"></div></div></div>
      <div class="settings-row"><div><div class="settings-label">Breathing Break Reminders</div><div class="settings-desc">Every 2 hours during study sessions</div></div><div class="toggle on" onclick="this.classList.toggle('on')"><div class="toggle-knob"></div></div></div>
      <div class="settings-row"><div><div class="settings-label">Appointment Reminders</div><div class="settings-desc">24 hours and 30 minutes before</div></div><div class="toggle on" onclick="this.classList.toggle('on')"><div class="toggle-knob"></div></div></div>
      <div class="settings-row"><div><div class="settings-label">Journaling Prompts</div><div class="settings-desc">Evening reminder to reflect</div></div><div class="toggle" onclick="this.classList.toggle('on')"><div class="toggle-knob"></div></div></div>
    </div>
    <div class="card mb-2">
      <div style="font-size:15px;font-weight:500;margin-bottom:1rem">Privacy</div>
      <div class="settings-row"><div><div class="settings-label">Anonymous Mode</div><div class="settings-desc">Hide identity in forum and appointments</div></div><div class="toggle" id="anon-toggle" onclick="this.classList.toggle('on')"><div class="toggle-knob"></div></div></div>
      <div class="settings-row"><div><div class="settings-label">Micro-Therapy Prompts</div><div class="settings-desc">Occasional reflection pop-ups</div></div><div class="toggle on" onclick="this.classList.toggle('on')"><div class="toggle-knob"></div></div></div>
    </div>
    <div class="card">
      <div style="font-size:15px;font-weight:500;margin-bottom:1rem">Account</div>
      <div class="settings-row"><div class="settings-label">Change Password</div><button class="btn btn-outline btn-sm" onclick="showToast('Password change email sent!')">Update</button></div>
      <div class="settings-row"><div><div class="settings-label">Export My Data</div><div class="settings-desc">Download all your data</div></div><button class="btn btn-outline btn-sm" onclick="showToast('Your data export is being prepared...')">Export</button></div>
      <div class="settings-row"><div><div class="settings-label" style="color:#ef4444">Delete Account</div><div class="settings-desc">Permanently remove all data</div></div><button class="btn btn-sm" style="background:var(--red-bg);color:var(--red-text);border:1px solid">Delete</button></div>
    </div>
  </div>

  <!-- ════ PRIVACY ════ -->
  <div id="page-privacy" class="page" style="max-width:700px;margin:0 auto">
    <div style="text-align:center;margin-bottom:2rem"><div style="font-size:48px;margin-bottom:0.75rem">🔒</div><h2 style="margin-bottom:0.5rem">Privacy & Consent Centre</h2><p style="font-size:14px;color:var(--text3)">Your mental health is personal. Here's exactly how we protect you.</p></div>
    <div class="privacy-section"><h3>🛡️ Data Encryption</h3><p>All your journal entries, mood logs, and chat histories are end-to-end encrypted using AES-256. Even our staff cannot read your personal content.</p></div>
    <div class="privacy-section"><h3>🎭 Anonymity</h3><p>You can use this platform completely anonymously. In anonymous mode, a random ID is generated — no name, email, or student ID is ever linked to your activity.</p></div>
    <div class="privacy-section"><h3>🏫 No Academic Penalties</h3><p>Nothing you share on this platform can be used academically. We do not share any data with faculty, administration, or any academic department.</p></div>
    <div class="privacy-section"><h3>📊 Data Usage</h3><p>Only aggregate, anonymised data may be used to improve campus mental health services. Your individual data is never shared. You can export or delete all your data at any time.</p></div>
    <div class="privacy-section"><h3>🤝 What We Share</h3><p>We only share information if there is immediate risk of serious harm to you or others, as legally required. This threshold is very high and rare.</p></div>
    <div class="privacy-section"><h3>✅ Your Consent</h3><p>By using this platform, you consent to these terms. You can withdraw consent and delete your account at any time. You are always in control.</p></div>
    <div style="background:linear-gradient(135deg,var(--p600),var(--p800));border-radius:var(--radius);padding:1.5rem;color:#fff;text-align:center;margin-top:1.5rem"><div style="font-size:24px;margin-bottom:8px">💜</div><div style="font-size:15px;font-weight:500;margin-bottom:8px">You are safe here</div><p style="font-size:13px;opacity:0.9;line-height:1.6">This space was built with love for students like you.</p></div>
  </div>

  <!-- ════ PROFILE ════ -->
  <div id="page-profile" class="page" style="max-width:600px;margin:0 auto">
    <div class="card" style="text-align:center;padding:2.5rem;margin-bottom:1.5rem">
      <div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,var(--p400),var(--p700));display:flex;align-items:center;justify-content:center;color:#fff;font-size:2rem;margin:0 auto 1rem">SA</div>
      <h2 style="margin-bottom:4px" id="profile-name">Student</h2>
      <p style="font-size:14px;color:var(--text3)" id="profile-email">student@college.edu</p>
      <span class="badge badge-purple" style="margin-top:8px">Student</span>
      <div style="display:flex;gap:2rem;justify-content:center;margin-top:1.5rem">
        <div style="text-align:center"><div style="font-size:1.5rem;font-weight:600;color:var(--p600)">12</div><div style="font-size:12px;color:var(--text3)">Journal entries</div></div>
        <div style="text-align:center"><div style="font-size:1.5rem;font-weight:600;color:var(--p600)">5</div><div style="font-size:12px;color:var(--text3)">Day streak</div></div>
        <div style="text-align:center"><div style="font-size:1.5rem;font-weight:600;color:var(--p600)">3</div><div style="font-size:12px;color:var(--text3)">Screenings done</div></div>
      </div>
    </div>
    <div class="card">
      <div style="font-size:15px;font-weight:500;margin-bottom:1rem">Edit Profile</div>
      <div class="input-group"><label class="input-label">Name</label><input class="input" type="text" id="edit-name" placeholder="Your name"></div>
      <div class="input-group"><label class="input-label">Preferred pronoun</label><select class="input"><option>He/Him</option><option>She/Her</option><option>They/Them</option><option>Prefer not to say</option></select></div>
      <div class="input-group"><label class="input-label">Department / Year</label><input class="input" type="text" placeholder="e.g. Computer Science, 2nd Year"></div>
      <button class="btn btn-primary" onclick="showToast('Profile updated ✅')">Save Changes</button>
    </div>
  </div>

  `;
}
