/* ═══════════════════════════════════════════
   auth.js — Authentication
═══════════════════════════════════════════ */

function doLogin() {
  const email = document.getElementById('login-email').value || 'student@college.edu';
  const name  = email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  loginUser({ name, email, role: 'student', anon: false, avatar: name.slice(0, 2).toUpperCase() });
}

function doRegister() {
  const name  = document.getElementById('reg-name').value  || 'Student';
  const email = document.getElementById('reg-email').value || 'student@college.edu';
  const role  = document.getElementById('reg-role').value;
  loginUser({ name, email, role, anon: false, avatar: name.slice(0, 2).toUpperCase() });
}

function startAnonymous() {
  const id = 'Anon' + Math.random().toString(36).substr(2, 6).toUpperCase();
  loginUser({ name: id, email: 'anonymous@mindfulcampus', role: 'student', anon: true, avatar: '🎭' });
}

function loginUser(user) {
  state.user = user;

  // Update sidebar UI
  document.getElementById('sidebar-name').textContent   = user.name;
  document.getElementById('sidebar-avatar').textContent = user.anon ? '🎭' : user.avatar;
  document.getElementById('profile-name').textContent   = user.name;
  document.getElementById('profile-email').textContent  = user.email;
  if (document.getElementById('edit-name')) {
    document.getElementById('edit-name').value = user.name;
  }

  // Anon mode
  if (user.anon) {
    document.getElementById('anon-chip').style.display  = 'inline-flex';
    document.getElementById('role-text').style.display  = 'none';
    const anonToggle = document.getElementById('anon-toggle');
    if (anonToggle) anonToggle.classList.add('on');
  }

  // Role-based access
  if (user.role === 'admin') {
    document.getElementById('admin-section').style.display  = 'block';
    document.getElementById('admin-nav').style.display      = 'flex';
    document.getElementById('counsellor-nav').style.display = 'flex';
    document.getElementById('sidebar-role-badge').innerHTML = '<span class="badge badge-red">Admin</span>';
  } else if (user.role === 'counsellor') {
    document.getElementById('counsellor-nav').style.display = 'flex';
    document.getElementById('sidebar-role-badge').innerHTML = '<span class="badge badge-blue">Counsellor</span>';
  }

  setWelcomeGreeting();
  navigate('dashboard');
  showToast('💜 Welcome to MindfulCampus, ' + (user.anon ? 'friend' : user.name.split(' ')[0]) + '!');
}

function doLogout() {
  state.user = null;
  navigate('landing');
}

function switchAuthTab(tab) {
  document.getElementById('signin-form').style.display = tab === 'signin' ? 'block' : 'none';
  document.getElementById('signup-form').style.display = tab === 'signup' ? 'block' : 'none';
  document.querySelectorAll('#login-tabs .tab').forEach((t, i) => {
    t.classList.toggle('active', (i === 0 && tab === 'signin') || (i === 1 && tab === 'signup'));
  });
}
