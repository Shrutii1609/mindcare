/* ═══════════════════════════════════════════
   forum.js — Peer Support Forum
═══════════════════════════════════════════ */

const FORUM_POSTS = [
  {
    author: 'Anonymous', avatar: 'A', time: '2h ago',
    tag: 'Anxiety', tagClass: 'badge-purple',
    title: 'Feeling overwhelmed with exams — how do you all cope?',
    preview: 'I\'ve been struggling with the pressure lately and just need to talk to someone who understands. Every time I open my textbook my heart races...',
    likes: 24, replies: 8, anon: true,
  },
  {
    author: 'Riya M.', avatar: 'RM', time: '5h ago',
    tag: 'Mindfulness', tagClass: 'badge-green',
    title: '5-minute morning routine that changed my anxiety levels',
    preview: 'Sharing what\'s been working for me — breathwork + gratitude journaling every day has made a huge difference in how I handle the day...',
    likes: 47, replies: 15, anon: false,
  },
  {
    author: 'Anonymous', avatar: 'A', time: 'Yesterday',
    tag: 'Sleep', tagClass: 'badge-amber',
    title: 'Can\'t sleep before presentations — any advice?',
    preview: 'This has been happening for months now. The night before any presentation I\'m awake till 3am going over things repeatedly...',
    likes: 19, replies: 12, anon: true,
  },
  {
    author: 'Karan S.', avatar: 'KS', time: '2 days ago',
    tag: 'Depression', tagClass: 'badge-red',
    title: 'Finally booked my first counselling session 🎉',
    preview: 'I was so scared to take this step but finally did it. The counsellor was so understanding. If you\'re on the fence, just do it...',
    likes: 92, replies: 28, anon: false,
  },
  {
    author: 'Anonymous', avatar: 'A', time: '3 days ago',
    tag: 'Relationships', tagClass: 'badge-blue',
    title: 'Long distance relationship while studying — how do you manage?',
    preview: 'My partner is in a different city and between studies and the emotional distance I\'m really struggling to maintain balance...',
    likes: 31, replies: 17, anon: true,
  },
];

function buildForumPosts() {
  const container = document.getElementById('forum-posts');
  if (!container) return;

  container.innerHTML = FORUM_POSTS.map((p, i) => `
    <div class="post-card" id="post-${i}">
      <div class="post-meta">
        <div class="post-avatar">${p.avatar}</div>
        <span class="post-author">${p.author}</span>
        ${p.anon ? '<span class="anon-chip" style="font-size:10px;">🎭 Anonymous</span>' : ''}
        <span class="post-time">${p.time}</span>
        <span class="badge ${p.tagClass}" style="margin-left:auto">${p.tag}</span>
      </div>
      <div class="post-title">${p.title}</div>
      <div class="post-preview">${p.preview}</div>
      <div class="post-actions">
        <span class="post-action" onclick="likePost(${i}, this)">❤️ ${p.likes} likes</span>
        <span class="post-action">💬 ${p.replies} replies</span>
        <span class="post-action">🔖 Save</span>
        <span class="post-action" style="margin-left:auto;color:var(--text3)" onclick="reportPost(${i})">⚑ Report</span>
      </div>
    </div>
  `).join('');
}

function likePost(idx, el) {
  FORUM_POSTS[idx].likes++;
  el.textContent = `❤️ ${FORUM_POSTS[idx].likes} likes`;
  el.style.color = 'var(--p500)';
}

function reportPost(idx) {
  showToast('Post reported. Our moderators will review it. 🙏');
}

function openCreatePost() {
  document.getElementById('create-post-modal').classList.add('open');
}

function submitPost() {
  const title = document.getElementById('post-title-input').value.trim();
  const body  = document.getElementById('post-content-input').value.trim();
  const cat   = document.getElementById('post-category').value;
  const anon  = document.getElementById('post-anon').checked;

  if (!title) { showToast('Please add a title ✍️'); return; }
  if (!body)  { showToast('Please write something in your post.'); return; }

  // Prepend to posts array
  FORUM_POSTS.unshift({
    author: anon ? 'Anonymous' : (state.user?.name || 'You'),
    avatar: anon ? 'A' : (state.user?.avatar || 'Y'),
    time: 'Just now',
    tag: cat, tagClass: 'badge-purple',
    title, preview: body,
    likes: 0, replies: 0, anon,
  });

  buildForumPosts();
  closeModal('create-post-modal');
  document.getElementById('post-title-input').value   = '';
  document.getElementById('post-content-input').value = '';
  showToast('Post published! 💜');
}

function joinGroup() {
  showToast('Joined! Session starts at 8 PM tonight 🙌');
}
