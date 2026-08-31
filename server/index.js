/**
 * index.js
 * Express server providing REST API and serving the IdeaXShivam Intelligence Studio Dashboard.
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const { extractAllFeeds, getCache } = require('./extractor');
const { generateScriptForArticle } = require('./scriptGenerator');
const SOURCES = require('./sources');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Initialize extractor cache on server startup
extractAllFeeds().catch(err => console.error('[Server] Initial feed fetch error:', err));

// 1. GET /api/news/daily - Full list of filtered/categorized daily topics
app.get('/api/news/daily', async (req, res) => {
  try {
    const { category, level, search, minScore } = req.query;
    let data = getCache();

    if (!data.articles || data.articles.length === 0) {
      data = await extractAllFeeds();
    }

    let filtered = [...data.articles];

    if (category && category !== 'All') {
      filtered = filtered.filter(a => a.category.toLowerCase().includes(category.toLowerCase()));
    }

    if (level) {
      const targetLevel = parseInt(level, 10);
      filtered = filtered.filter(a => a.level === targetLevel);
    }

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(a => 
        a.title.toLowerCase().includes(q) || 
        (a.summary && a.summary.toLowerCase().includes(q)) ||
        a.sourceName.toLowerCase().includes(q)
      );
    }

    if (minScore) {
      const scoreThreshold = parseInt(minScore, 10);
      filtered = filtered.filter(a => a.impactScore >= scoreThreshold);
    }

    res.json({
      success: true,
      lastUpdated: data.lastUpdatedFormatted,
      totalAvailable: data.totalCount,
      filteredCount: filtered.length,
      level1Count: data.level1Count,
      level2Count: data.level2Count,
      topPicks: data.topPicks,
      articles: filtered,
      categories: Object.keys(data.categories || {})
    });
  } catch (err) {
    console.error('[API /api/news/daily] Error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 2. GET /api/news/top-picks - Top 3-5 picks specifically for IdeaXShivam daily upload
app.get('/api/news/top-picks', async (req, res) => {
  try {
    let data = getCache();
    if (!data.topPicks || data.topPicks.length === 0) {
      data = await extractAllFeeds();
    }

    // Attach generated script preview to top picks
    const enrichedPicks = data.topPicks.map(article => ({
      ...article,
      scriptPackage: generateScriptForArticle(article)
    }));

    res.json({
      success: true,
      lastUpdated: data.lastUpdatedFormatted,
      topPicks: enrichedPicks
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 3. POST /api/news/refresh - Force re-fetch from all live sources
app.post('/api/news/refresh', async (req, res) => {
  try {
    const freshData = await extractAllFeeds(true);
    res.json({
      success: true,
      message: 'Feeds refreshed successfully from all Level 1 and Level 2 sources!',
      totalCount: freshData.totalCount,
      lastUpdated: freshData.lastUpdatedFormatted
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 4. POST /api/news/generate-script - Generate custom script for any article
app.post('/api/news/generate-script', (req, res) => {
  try {
    const { article } = req.body;
    if (!article || !article.title) {
      return res.status(400).json({ success: false, error: 'Article object with title is required.' });
    }

    const scriptPackage = generateScriptForArticle(article);
    res.json({
      success: true,
      scriptPackage
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 5. GET /api/sources - List of all configured official & discovery sources
app.get('/api/sources', (req, res) => {
  res.json({
    success: true,
    sources: SOURCES
  });
});

// Health check and keepalive endpoint
app.get('/api/health', (req, res) => {
  const data = getCache();
  res.json({
    status: 'online',
    uptimeSeconds: Math.floor(process.uptime()),
    lastSync: data.lastUpdatedFormatted || 'Pending initial sync',
    totalArticles: data.totalCount || 0
  });
});

// Auto-sync & Keep-Alive Engine (Runs every 10 minutes)
const AUTO_SYNC_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes

setInterval(async () => {
  const timeStr = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' });
  console.log(`\n[Auto-Sync @ ${timeStr}] ⏰ 10-Minute interval triggered: Scraping fresh Level 1 & Level 2 feeds...`);
  try {
    const freshData = await extractAllFeeds(true);
    console.log(`[Auto-Sync @ ${timeStr}] ✅ Successfully updated feeds! (${freshData.totalCount} active topics)`);
  } catch (err) {
    console.error(`[Auto-Sync @ ${timeStr}] ⚠️ Auto-sync error:`, err.message);
  }
}, AUTO_SYNC_INTERVAL_MS);

app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 IdeaXShivam News & Innovation Intelligence Engine`);
  console.log(`📡 Server running at: http://localhost:${PORT}`);
  console.log(`⏰ Auto-Sync Active: Fresh feeds will be scraped every 10 minutes.`);
  console.log(`======================================================\n`);
});

