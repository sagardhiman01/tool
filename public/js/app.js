/**
 * app.js
 * IdeaXShivam Innovation & Mega-Project Intelligence Studio Frontend Logic
 */

// ==========================================
// 1. Audio Sound Effects Engine (Web Audio)
// ==========================================
class SoundFX {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
    }
  }

  playClick() {
    try {
      this.init();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, this.ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch (e) {}
  }

  playSuccess() {
    try {
      this.init();
      const now = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        gain.gain.setValueAtTime(0.1, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.2);
      });
    } catch (e) {}
  }

  playRefresh() {
    try {
      this.init();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, this.ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(900, this.ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.15);
    } catch (e) {}
  }
}

const sfx = new SoundFX();

// ==========================================
// 2. State Management
// ==========================================
let allArticles = [];
let topPicks = [];
let activeCategory = 'All';
let activeLevel = 'all';
let searchQuery = '';
let bookmarks = JSON.parse(localStorage.getItem('ideaxshivam_bookmarks') || '[]');
let currentSelectedArticle = null;
let currentGeneratedScript = null;

// ==========================================
// 3. DOM Elements
// ==========================================
const statTotal = document.getElementById('statTotal');
const statLevel1 = document.getElementById('statLevel1');
const statLevel2 = document.getElementById('statLevel2');
const statTime = document.getElementById('statTime');
const syncStatus = document.getElementById('syncStatus');

const topPicksGrid = document.getElementById('topPicksGrid');
const articlesGrid = document.getElementById('articlesGrid');
const displayedCount = document.getElementById('displayedCount');
const emptyState = document.getElementById('emptyState');

const categoryPills = document.getElementById('categoryPills');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const levelButtons = document.querySelectorAll('.level-btn');

const refreshBtn = document.getElementById('refreshBtn');
const topPicksBtn = document.getElementById('topPicksBtn');
const bookmarksBtn = document.getElementById('bookmarksBtn');
const bookmarkCount = document.getElementById('bookmarkCount');
const sourcesModalBtn = document.getElementById('sourcesModalBtn');

// Script Drawer Elements
const scriptDrawer = document.getElementById('scriptDrawer');
const scriptDrawerOverlay = document.getElementById('scriptDrawerOverlay');
const drawerCloseBtn = document.getElementById('drawerCloseBtn');
const drawerArticleTitle = document.getElementById('drawerArticleTitle');
const drawerMetaBar = document.getElementById('drawerMetaBar');
const reelScriptText = document.getElementById('reelScriptText');
const hooksContainer = document.getElementById('hooksContainer');
const brollTimeline = document.getElementById('brollTimeline');
const youtubeOutlineBox = document.getElementById('youtubeOutlineBox');
const copyReelBtn = document.getElementById('copyReelBtn');
const copyWhatsappBtn = document.getElementById('copyWhatsappBtn');

// Sources Modal
const sourcesModalOverlay = document.getElementById('sourcesModalOverlay');
const closeSourcesModalBtn = document.getElementById('closeSourcesModalBtn');
const level1SourceList = document.getElementById('level1SourceList');
const level2SourceList = document.getElementById('level2SourceList');

// Toast
const countdownTimer = document.getElementById('countdownTimer');
const autoSyncPill = document.getElementById('autoSyncPill');

// Auto-Sync Configuration (10 Minutes)
const AUTO_SYNC_INTERVAL_SEC = 10 * 60; // 600 seconds = 10 minutes
let countdownSeconds = AUTO_SYNC_INTERVAL_SEC;
let countdownIntervalId = null;

// ==========================================
// 4. Initial Fetch & Rendering
// ==========================================
async function initApp() {
  updateBookmarkBadge();
  await loadNewsData();
  loadSourcesData();
  startAutoSyncTimer();
  startKeepAlivePing();
}

function startAutoSyncTimer() {
  if (countdownIntervalId) clearInterval(countdownIntervalId);

  countdownIntervalId = setInterval(async () => {
    countdownSeconds--;

    if (countdownSeconds <= 0) {
      countdownSeconds = AUTO_SYNC_INTERVAL_SEC;
      updateCountdownDisplay();
      console.log('[Auto-Sync] 10-Minute interval reached. Hitting API to fetch latest updates...');
      showToast('⚡ 10-Minute Auto-Sync: Fetching fresh breaking news...');
      await loadNewsData(true);
    } else {
      updateCountdownDisplay();
    }
  }, 1000);
}

function resetAutoSyncTimer() {
  countdownSeconds = AUTO_SYNC_INTERVAL_SEC;
  updateCountdownDisplay();
}

function updateCountdownDisplay() {
  if (!countdownTimer) return;
  const mins = Math.floor(countdownSeconds / 60);
  const secs = countdownSeconds % 60;
  countdownTimer.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Background Keep-Alive (Hits API every 2 minutes to keep activity alive)
function startKeepAlivePing() {
  setInterval(async () => {
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      console.log(`[Keep-Alive Ping] Server alive. Uptime: ${data.uptimeSeconds}s, Total stories: ${data.totalArticles}`);
    } catch (e) {
      console.warn('[Keep-Alive Ping] Ping failed:', e);
    }
  }, 2 * 60 * 1000); // 2 minutes
}

async function loadNewsData(forceRefresh = false) {
  try {
    if (forceRefresh) {
      sfx.playRefresh();
      resetAutoSyncTimer();
      refreshBtn.querySelector('.spin-icon').classList.add('spinning');
      syncStatus.textContent = 'Fetching Live Feeds...';
      showToast('🔄 Extracting latest feeds from PIB, ISRO, Railways, Startuppedia...');
      
      const refreshRes = await fetch('/api/news/refresh', { method: 'POST' });
      const refreshData = await refreshRes.json();
      refreshBtn.querySelector('.spin-icon').classList.remove('spinning');
    }

    const res = await fetch('/api/news/daily');
    const data = await res.json();

    if (data.success) {
      allArticles = data.articles || [];
      topPicks = data.topPicks || [];

      // Update stats
      statTotal.textContent = data.totalAvailable || allArticles.length;
      statLevel1.textContent = data.level1Count || allArticles.filter(a => a.level === 1).length;
      statLevel2.textContent = data.level2Count || allArticles.filter(a => a.level === 2).length;
      statTime.textContent = data.lastUpdated || 'Live Synced';
      syncStatus.textContent = 'Live Feeds Synced';

      renderTopPicks();
      filterAndRenderArticles();

      if (forceRefresh) {
        sfx.playSuccess();
        showToast('✅ Feeds refreshed! Top innovation topics updated.');
      }
    }
  } catch (err) {
    console.error('Failed to load news data:', err);
    syncStatus.textContent = 'Sync Offline (Fallback Active)';
    showToast('⚠️ Offline fallback active. Seed topics loaded.');
  }
}

// ==========================================
// 5. Render Top 5 Hero Picks
// ==========================================
function renderTopPicks() {
  if (!topPicks || topPicks.length === 0) {
    topPicksGrid.innerHTML = '<p style="color:var(--text-muted);">No top picks available right now.</p>';
    return;
  }

  topPicksGrid.innerHTML = topPicks.map((article, idx) => {
    const isBookmarked = bookmarks.some(b => b.title === article.title);
    return `
      <div class="hero-pick-card">
        <div>
          <div class="card-top-meta">
            <span class="category-tag">${article.icon || '⚡'} ${article.category}</span>
            <span class="viral-score-tag">🔥 ${article.impactScore}% Viral</span>
          </div>

          <h3 class="hero-card-title">${escapeHtml(article.title)}</h3>
          <p class="hero-card-summary">${escapeHtml(article.summary || article.title)}</p>
          
          <div class="source-badge-pill ${article.level === 1 ? 'level-1' : 'level-2'}">
            ${article.level === 1 ? '🥇 ' : '🥈 '} ${article.sourceName} • ${article.badge}
          </div>
        </div>

        <div class="card-actions-bar">
          <button class="btn btn-generate-script" onclick="openScriptStudio('${article.id}')">
            🎬 Script Reel (30-60s)
          </button>
          <a href="${article.link}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm" title="View Source Link">
            🔗
          </a>
          <button class="btn btn-glass btn-sm" onclick="toggleBookmark('${article.id}')" title="Save Topic">
            ${isBookmarked ? '⭐' : '☆'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// ==========================================
// 6. Filter & Render Main Articles Grid
// ==========================================
function filterAndRenderArticles() {
  let filtered = [...allArticles];

  // Category filter
  if (activeCategory !== 'All') {
    filtered = filtered.filter(a => a.category.toLowerCase().includes(activeCategory.toLowerCase()));
  }

  // Level filter
  if (activeLevel === '1') {
    filtered = filtered.filter(a => a.level === 1);
  } else if (activeLevel === '2') {
    filtered = filtered.filter(a => a.level === 2);
  }

  // Search filter
  if (searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(a => 
      a.title.toLowerCase().includes(q) || 
      (a.summary && a.summary.toLowerCase().includes(q)) ||
      a.sourceName.toLowerCase().includes(q)
    );
  }

  displayedCount.textContent = filtered.length;

  if (filtered.length === 0) {
    articlesGrid.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';

  articlesGrid.innerHTML = filtered.map(article => {
    const isBookmarked = bookmarks.some(b => b.title === article.title);
    return `
      <div class="article-card ${article.level === 1 ? 'level-1-border' : 'level-2-border'}">
        <div>
          <div class="card-top-meta">
            <span class="category-tag">${article.icon || '📰'} ${article.category}</span>
            <span class="viral-score-tag">⚡ ${article.impactScore}%</span>
          </div>

          <h4 class="article-title">${escapeHtml(article.title)}</h4>
          <p class="article-summary">${escapeHtml(article.summary || article.title)}</p>
        </div>

        <div>
          <div class="article-meta-footer">
            <span class="source-name">${article.level === 1 ? '🥇 ' : '🥈 '} ${escapeHtml(article.sourceName)}</span>
            <span>${timeAgo(article.pubDate)}</span>
          </div>

          <div class="card-actions-bar">
            <button class="btn btn-primary btn-sm btn-generate-script" onclick="openScriptStudio('${article.id}')">
              🎬 Create Reel Script
            </button>
            <a href="${article.link}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm" title="View Source">
              🔗 Source
            </a>
            <button class="btn btn-glass btn-sm" onclick="toggleBookmark('${article.id}')" title="Bookmark">
              ${isBookmarked ? '⭐' : '☆'}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ==========================================
// 7. Script Studio Drawer Logic
// ==========================================
async function openScriptStudio(articleId) {
  sfx.playClick();

  const article = allArticles.find(a => a.id === articleId) || topPicks.find(a => a.id === articleId);
  if (!article) return;

  currentSelectedArticle = article;
  drawerArticleTitle.textContent = article.title;

  drawerMetaBar.innerHTML = `
    <span class="source-badge-pill ${article.level === 1 ? 'level-1' : 'level-2'}">
      ${article.level === 1 ? '🥇 Level 1 (Verified Official Direct)' : '🥈 Level 2 (Story Discovery)'} : ${article.sourceName}
    </span>
    <span class="category-tag">${article.icon || '⚡'} ${article.category}</span>
    <span class="viral-score-tag">🔥 ${article.impactScore}% Impact Score</span>
    <a href="${article.link}" target="_blank" class="btn btn-glass btn-sm" style="margin-left:auto;">🔗 Official Source</a>
  `;

  // Fetch or generate script
  reelScriptText.textContent = 'Generating viral Hinglish script & B-Roll cues...';
  scriptDrawerOverlay.classList.add('active');
  scriptDrawer.classList.add('active');

  try {
    const res = await fetch('/api/news/generate-script', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ article })
    });

    const data = await res.json();
    if (data.success && data.scriptPackage) {
      currentGeneratedScript = data.scriptPackage;
      populateScriptData(data.scriptPackage);
      sfx.playSuccess();
    }
  } catch (err) {
    console.error('Error generating script:', err);
    reelScriptText.textContent = 'Failed to generate script. Please try again.';
  }
}

function populateScriptData(pkg) {
  // Tab 1: Reel script
  reelScriptText.textContent = pkg.shortScript;

  // Tab 2: Hooks
  hooksContainer.innerHTML = pkg.hooks.map((h, i) => `
    <div class="hook-item">
      <div class="hook-type">
        <span>${h.type}</span>
        <button class="btn btn-glass btn-sm" onclick="copyText('${escapeQuotes(h.text)}')">📋 Copy Hook</button>
      </div>
      <div class="hook-text">"${escapeHtml(h.text)}"</div>
    </div>
  `).join('');

  // Tab 3: B-Roll
  brollTimeline.innerHTML = pkg.bRollCues.map(cue => `
    <div class="broll-item">
      <div class="broll-time">${cue.time}</div>
      <div>
        <div class="broll-visual"><strong>Visual Cue:</strong> ${escapeHtml(cue.visual)}</div>
        <div class="broll-tone">🎙️ <strong>Voice Tone:</strong> ${escapeHtml(cue.audioTone)}</div>
      </div>
    </div>
  `).join('');

  // Tab 4: YouTube
  youtubeOutlineBox.innerHTML = `
    <div style="background:rgba(0,0,0,0.3); border:1px solid var(--border-glass); border-radius:12px; padding:18px;">
      <h4 style="color:var(--accent-gold); margin-bottom:12px;">📌 Suggested Title:</h4>
      <p style="font-size:15px; font-weight:700; color:#fff; margin-bottom:16px;">${escapeHtml(pkg.fullVideoOutline.titleIdea)}</p>
      
      <h4 style="color:var(--accent-cyan); margin-bottom:12px;">📑 Video Chapter Structure:</h4>
      <ul style="list-style:none; line-height:2; font-size:13px; color:#cbd5e1;">
        <li>🔹 <strong>00:00 - Chapter 1:</strong> ${escapeHtml(pkg.fullVideoOutline.chapter1)}</li>
        <li>🔹 <strong>02:00 - Chapter 2:</strong> ${escapeHtml(pkg.fullVideoOutline.chapter2)}</li>
        <li>🔹 <strong>04:30 - Chapter 3:</strong> ${escapeHtml(pkg.fullVideoOutline.chapter3)}</li>
        <li>🔹 <strong>07:00 - Chapter 4:</strong> ${escapeHtml(pkg.fullVideoOutline.chapter4)}</li>
        <li>🔹 <strong>09:30 - Chapter 5:</strong> ${escapeHtml(pkg.fullVideoOutline.chapter5)}</li>
      </ul>
    </div>
  `;
}

function closeScriptStudio() {
  sfx.playClick();
  scriptDrawerOverlay.classList.remove('active');
  scriptDrawer.classList.remove('active');
}

// ==========================================
// 8. Studio Tab Switching
// ==========================================
document.querySelectorAll('.studio-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    sfx.playClick();
    document.querySelectorAll('.studio-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

    tab.classList.add('active');
    const targetId = tab.getAttribute('data-tab');
    document.getElementById(targetId).classList.add('active');
  });
});

// ==========================================
// 9. Bookmarks System
// ==========================================
function toggleBookmark(articleId) {
  sfx.playClick();
  const article = allArticles.find(a => a.id === articleId) || topPicks.find(a => a.id === articleId);
  if (!article) return;

  const idx = bookmarks.findIndex(b => b.title === article.title);
  if (idx > -1) {
    bookmarks.splice(idx, 1);
    showToast('🗑️ Removed from Saved topics.');
  } else {
    bookmarks.push(article);
    showToast('⭐ Saved topic for your video schedule!');
  }

  localStorage.setItem('ideaxshivam_bookmarks', JSON.stringify(bookmarks));
  updateBookmarkBadge();
  renderTopPicks();
  filterAndRenderArticles();
}

function updateBookmarkBadge() {
  bookmarkCount.textContent = bookmarks.length;
}

// Show only saved topics
bookmarksBtn.addEventListener('click', () => {
  sfx.playClick();
  if (bookmarks.length === 0) {
    showToast('ℹ️ No saved topics yet. Click the star (☆) on any story to save it.');
    return;
  }
  allArticles = [...bookmarks];
  activeCategory = 'All';
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  document.querySelector('.pill[data-category="All"]').classList.add('active');
  filterAndRenderArticles();
  showToast(`📁 Displaying ${bookmarks.length} saved topics.`);
});

// ==========================================
// 10. Load Sources Modal
// ==========================================
async function loadSourcesData() {
  try {
    const res = await fetch('/api/sources');
    const data = await res.json();
    if (data.success && data.sources) {
      level1SourceList.innerHTML = data.sources.level1.map(s => `
        <li class="source-list-item">
          <span>${s.icon || '🏛️'} <strong>${s.name}</strong></span>
          <span style="color:var(--accent-gold); font-size:11px;">${s.badge}</span>
        </li>
      `).join('');

      level2SourceList.innerHTML = data.sources.level2.map(s => `
        <li class="source-list-item">
          <span>${s.icon || '💡'} <strong>${s.name}</strong></span>
          <span style="color:var(--accent-cyan); font-size:11px;">${s.badge}</span>
        </li>
      `).join('');
    }
  } catch (e) {}
}

// ==========================================
// 11. Event Listeners
// ==========================================

// Category Filter Pills
categoryPills.addEventListener('click', (e) => {
  if (e.target.classList.contains('pill')) {
    sfx.playClick();
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    e.target.classList.add('active');
    activeCategory = e.target.getAttribute('data-category');
    filterAndRenderArticles();
  }
});

// Source Level Toggles
levelButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    sfx.playClick();
    levelButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeLevel = btn.getAttribute('data-level');
    filterAndRenderArticles();
  });
});

// Search input
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
  filterAndRenderArticles();
});

clearSearchBtn.addEventListener('click', () => {
  sfx.playClick();
  searchInput.value = '';
  searchQuery = '';
  clearSearchBtn.style.display = 'none';
  filterAndRenderArticles();
});

// Refresh button
refreshBtn.addEventListener('click', () => loadNewsData(true));

// Top Picks jump button
topPicksBtn.addEventListener('click', () => {
  sfx.playClick();
  document.getElementById('topPicksSection').scrollIntoView({ behavior: 'smooth' });
  showToast('⭐ Viewing Today\'s Top 5 Editor\'s Picks.');
});

// Sources Modal
sourcesModalBtn.addEventListener('click', () => {
  sfx.playClick();
  sourcesModalOverlay.classList.add('active');
});

closeSourcesModalBtn.addEventListener('click', () => {
  sfx.playClick();
  sourcesModalOverlay.classList.remove('active');
});

sourcesModalOverlay.addEventListener('click', (e) => {
  if (e.target === sourcesModalOverlay) {
    sourcesModalOverlay.classList.remove('active');
  }
});

// Drawer close
drawerCloseBtn.addEventListener('click', closeScriptStudio);
scriptDrawerOverlay.addEventListener('click', closeScriptStudio);

// Copy Reel Script
copyReelBtn.addEventListener('click', () => {
  if (!currentGeneratedScript) return;
  copyText(currentGeneratedScript.shortScript);
});

// Copy WhatsApp Format
copyWhatsappBtn.addEventListener('click', () => {
  if (!currentGeneratedScript || !currentSelectedArticle) return;
  const whatsappText = `
🚨 *IdeaXShivam Topic Alert* 🚨
*Topic:* ${currentSelectedArticle.title}
*Category:* ${currentSelectedArticle.category}
*Source:* ${currentSelectedArticle.sourceName} (${currentSelectedArticle.level === 1 ? 'Level 1 Official' : 'Level 2 Discovery'})
*Official Link:* ${currentSelectedArticle.link}

🔥 *Viral Hook:*
"${currentGeneratedScript.hooks[0].text}"

📱 *Reel Script:*
${currentGeneratedScript.shortScript}
  `.trim();
  copyText(whatsappText);
});

// ==========================================
// 12. Utility Functions
// ==========================================
function copyText(text) {
  sfx.playClick();
  navigator.clipboard.writeText(text).then(() => {
    sfx.playSuccess();
    showToast('📋 Copied to clipboard!');
  }).catch(() => {
    showToast('⚠️ Failed to copy. Please manually copy the text.');
  });
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = msg;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function timeAgo(dateString) {
  if (!dateString) return 'Recent';
  const now = new Date();
  const past = new Date(dateString);
  const diffHours = Math.floor((now - past) / (1000 * 60 * 60));
  if (diffHours < 1) return 'Just Now';
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

function escapeQuotes(str) {
  if (!str) return '';
  return str.replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

// Start application
document.addEventListener('DOMContentLoaded', initApp);
