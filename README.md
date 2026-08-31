# 🚀 IdeaXShivam — Daily Innovation & Mega-Project Intelligence Studio

An automated, real-time news extraction, curation, and script generation platform built specifically for the **IdeaXShivam** brand (covering Inventions, Innovations, Mega Infrastructure, High-Speed Railways, Space Missions, Deep Tech & Breakthrough Developments in India and globally).

---

## 🌟 Key Capabilities

### 1. 🥇 Level 1 — Direct & Official Government / Agency Feeds
- **PIB (Press Information Bureau)**: All central ministries (Infrastructure, Road Transport, Railways, PMO, Civil Aviation, MeitY, DST).
- **ISRO**: Rockets, satellites, Gaganyaan, space station, IN-SPACe, private space ecosystem.
- **Indian Railways**: Hydrogen trains, Kavach system, Vande Bharat, high-speed rail corridors, dedicated freight corridors.
- **MoRTH & NHAI**: Expressways, mountain tunnels (e.g. Zojila, Atal), mega sea bridges, multi-modal logistics parks.
- **Ministry of Civil Aviation**: Mega airports (Noida/Jewar, Navi Mumbai), seaplanes, drone corridors.
- **DST & CSIR**: Indigenous science breakthroughs, patents, national laboratory inventions.
- **MeitY**: Semiconductor fabs, AI compute clusters, digital public infrastructure.
- **PM India / Cabinet Approvals**: National mega-projects and policy approvals.

### 2. 🥈 Level 2 — Story Discovery, Startups & Research Media
- **Startuppedia**: Disruptive Indian inventions & startup breakthroughs.
- **YourStory & Inc42**: Deep-tech startups, electric vehicles, green energy, robotics.
- **Economic Times & BusinessLine**: Mega project tracking, infrastructure investments, logistics.
- **IIT & CSIR Lab Feeds**: Cutting-edge laboratory inventions and university research.
- **Reuters**: Global mega-tech and international deals.

### 3. 🎬 Creator Studio & Automated Script Generation
For every extracted topic, 1-click generates:
- **3 High-Energy Viral Hooks** (Curiosity Hook, Big Stat Hook, National Pride Hook).
- **30–60s Hindi/Hinglish Reel/Shorts Script** with structured timestamps `[0:00-0:05]`, `[0:05-0:18]`, `[0:18-0:35]`, `[0:35-0:50]`, `[0:50-0:60]`.
- **Director's Visual & B-Roll Cues** (e.g. "Drone shot of construction", "3D render of hydrogen engine").
- **YouTube Full Video Chapter Structure**.
- **1-Click Copy** to Clipboard, WhatsApp format, or Teleprompter view.

### 4. 🔥 Editor's Daily Top 5 Viral Radar
- Intelligent impact scoring (0–100%) that weights budget scale, uniqueness (First in India / First in World), and viral hook potential to shortlist the **Top 5 Must-Cover Topics of the day**.

### 5. ⏰ 10-Minute Auto-Sync & Keep-Alive Engine
- **Automatic Background Feed Extraction**: Har 10 minute me server background me PIB, ISRO, Railways aur Startuppedia se fresh updates scrape karta hai.
- **Frontend Live Countdown**: Web interface me second-by-second countdown chalta hai jo har 10 minute me automatically API hit karke breaking topics refresh karta hai.
- **Continuous Activity Ping**: Har 2 minute me `/api/health` keep-alive ping chalta hai jisse server aur web session active rehte hain.

---

## 🚀 How to Run

### Method 1: Double-click (Windows)
Double-click [`start.bat`](file:///c:/Users/User/Desktop/workflow/start.bat) to start the server and automatically launch the dashboard in your default browser.

### Method 2: Command Line
```bash
npm install
npm start
```
Then open: **`http://localhost:3000`** in your browser.

---

## 📡 API Endpoints

- `GET /api/news/daily` — Get full list of extracted topics with filtering options (`?category=...&level=1/2&search=...`).
- `GET /api/news/top-picks` — Get curated Top 5 daily picks with pre-generated scripts.
- `POST /api/news/refresh` — Trigger a live real-time crawl across all Level 1 and Level 2 feeds.
- `POST /api/news/generate-script` — Generate custom Hindi/Hinglish script and B-roll cues for any news article.
- `GET /api/sources` — View all monitored Level 1 and Level 2 sources.
