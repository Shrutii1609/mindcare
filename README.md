# 💜 MindfulCampus — Digital Mental Health Web App

A complete, production-grade mental health & psychological support web application
for college students. Built with vanilla HTML, CSS, and JavaScript — no build tools
required. Just open `index.html` in a browser or use VS Code Live Server.

---

## 📁 Project Structure

```
mindfulcampus/
│
├── index.html              ← Main entry point
│
├── css/
│   ├── variables.css       ← Design tokens, colour palette, theme vars
│   ├── base.css            ← Reset, typography, utility classes
│   ├── layout.css          ← App shell, sidebar, topbar, responsive
│   ├── components.css      ← Buttons, cards, inputs, badges, chat, modals
│   ├── pages.css           ← Page-specific styles (landing, screening, etc.)
│   └── animations.css      ← Keyframes & transitions
│
├── js/
│   ├── state.js            ← Central application state object
│   ├── theme.js            ← Dark / light mode toggle
│   ├── router.js           ← Client-side page navigation
│   ├── pages.js            ← Renders all page HTML into the DOM
│   ├── auth.js             ← Login, register, anonymous mode, logout
│   ├── chat.js             ← MindBot AI chat + crisis detection
│   ├── mood.js             ← Mood tracker + Chart.js graphs
│   ├── screening.js        ← PHQ-9 & GAD-7 with scoring + gauge
│   ├── breathing.js        ← Breathing exercise timer (Box / 4-7-8 / 5-4-3-2-1)
│   ├── journal.js          ← Private journal with guided prompts
│   ├── habits.js           ← Wellness habits & streak tracking
│   ├── calendar.js         ← Appointment calendar & slot booking
│   ├── forum.js            ← Peer forum posts, likes, create post
│   ├── resources.js        ← Resource hub with search & filters
│   ├── admin.js            ← Admin dashboard Chart.js charts
│   ├── utils.js            ← Toast, modal, greeting, micro-therapy prompts
│   └── app.js              ← Bootstrap — runs on DOMContentLoaded
│
└── README.md
```

---

## 🚀 How to Run in VS Code

### Option 1 — Live Server (recommended)

1. Install the **Live Server** extension in VS Code
   (search `ritwickdey.LiveServer` in Extensions)
2. Open the `mindfulcampus/` folder in VS Code
3. Right-click `index.html` → **Open with Live Server**
4. Your browser opens at `http://127.0.0.1:5500`

### Option 2 — Direct file open

1. Double-click `index.html`
2. It opens directly in your browser — all features work without a server

---

## 🔐 Demo Login Credentials

| Role       | How to log in                                    |
|------------|--------------------------------------------------|
| Student    | Any email + any password → Sign In               |
| Admin      | Register with role = Admin → gets admin nav      |
| Counsellor | Register with role = Counsellor → gets panel     |
| Anonymous  | Click "Continue Anonymously" on landing/login    |

All data is stored in memory (no backend required for the demo).

---

## ✨ Features

| Feature                        | Status |
|--------------------------------|--------|
| Landing page                   | ✅     |
| Login / Register / Anonymous   | ✅     |
| Dark mode (purple night theme) | ✅     |
| Dashboard with stats & charts  | ✅     |
| AI Support Chat (MindBot)      | ✅     |
| Crisis detection & alert       | ✅     |
| PHQ-9 Screening                | ✅     |
| GAD-7 Screening                | ✅     |
| Screening results gauge        | ✅     |
| Mood tracker + emoji log       | ✅     |
| Weekly / monthly mood charts   | ✅     |
| Private journal                | ✅     |
| Guided journal prompts         | ✅     |
| Box breathing timer            | ✅     |
| 4-7-8 breathing guide          | ✅     |
| 5-4-3-2-1 grounding            | ✅     |
| Wellness habits & streaks      | ✅     |
| Appointment calendar           | ✅     |
| Time slot picker               | ✅     |
| Psychoeducational resources    | ✅     |
| Multi-language resources       | ✅     |
| Peer forum with posts          | ✅     |
| Anonymous posting              | ✅     |
| Create post modal              | ✅     |
| Group session cards            | ✅     |
| Campus map & helplines         | ✅     |
| Admin dashboard charts         | ✅     |
| Admin smart alerts             | ✅     |
| Counsellor panel               | ✅     |
| Settings (dark mode, notifs)   | ✅     |
| Privacy & consent page         | ✅     |
| Profile page                   | ✅     |
| Micro-therapy prompts          | ✅     |
| Toast notifications            | ✅     |
| Responsive (mobile friendly)   | ✅     |
| Role-based nav (admin/counsellor)| ✅   |

---

## 🎨 Design System

| Token         | Value                        |
|---------------|------------------------------|
| Primary       | `#9333ea` (purple-500)       |
| Dark accent   | `#6d28d9` (purple-700)       |
| Light bg      | `#faf7ff`                    |
| Night mode bg | `#0f0a1a`                    |
| Font (heading)| Playfair Display             |
| Font (body)   | DM Sans                      |
| Border radius | 16px (cards), 10px (inputs)  |

---

## 🔮 Adding a Real Backend

This frontend is ready to connect to a Node.js + Express backend:

1. Replace `loginUser()` in `auth.js` with an `axios.post('/auth/login')` call
2. Store the JWT token in `localStorage`
3. Add an `axios` interceptor that sends `Authorization: Bearer <token>` headers
4. Replace `FORUM_POSTS`, `RESOURCES`, `HABITS_DATA` etc. with API fetches

Suggested API routes (matching the spec):
```
POST   /auth/register
POST   /auth/login
POST   /auth/anonymous
POST   /chat/respond
POST   /screening/phq9
POST   /screening/gad7
GET    /mood/history
POST   /mood/add
GET    /journal/list
POST   /journal/new
GET    /appointments/list
POST   /appointments/create
GET    /forum/posts
POST   /forum/posts
GET    /resources
GET    /admin/metrics
GET    /admin/alerts
```

---

## 📦 External Dependencies (CDN, no install needed)

| Library   | Version | Purpose              |
|-----------|---------|----------------------|
| Chart.js  | 4.4.1   | All charts & graphs  |
| DM Sans   | Google  | Body font            |
| Playfair Display | Google | Heading font  |

---

## 🌐 Browser Support

Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

---

## 💜 About

MindfulCampus was designed to be a safe, stigma-free space for college students.
Every design decision — from the calming purple palette to the anonymous mode —
was made with student wellbeing at the centre.

**Remember**: This app is a first-aid tool, not a replacement for professional help.
If you or someone you know is in crisis, please call:
- iCall (TISS): **9152987821**
- Vandrevala Foundation: **1860-2662-345**
- NIMHANS: **080-46110007**
