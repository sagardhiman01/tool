/**
 * sources.js
 * Curated list of Level 1 (Direct/Official) and Level 2 (Discovery/Research) sources
 * for IdeaXShivam - Innovation, Mega Projects, Inventions & Future Tech.
 */

const SOURCES = {
  // 🥇 Level 1: Direct / Official Government & Agency Sources
  level1: [
    {
      id: 'pib_all',
      name: 'PIB (Press Information Bureau)',
      category: 'Government & Schemes',
      type: 'rss',
      url: 'https://pib.gov.in/RssMain.aspx?ModId=6',
      fallbackUrl: 'https://news.google.com/rss/search?q=site:pib.gov.in+when:3d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 1,
      badge: 'Official Govt',
      icon: '🏛️'
    },
    {
      id: 'pib_railways',
      name: 'PIB - Ministry of Railways',
      category: 'Railways & Transit',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:pib.gov.in+"Railways"+OR+"Vande Bharat"+OR+"Kavach"+OR+"Hydrogen Train"+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 1,
      badge: 'Official Railways',
      icon: '🚅'
    },
    {
      id: 'pib_morth',
      name: 'PIB - MoRTH & NHAI',
      category: 'Expressways & Infra',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:pib.gov.in+"NHAI"+OR+"MoRTH"+OR+"Expressway"+OR+"Tunnel"+OR+"Bridge"+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 1,
      badge: 'Official Infra',
      icon: '🛣️'
    },
    {
      id: 'pib_meity',
      name: 'PIB - MeitY (Semiconductors & AI)',
      category: 'AI & Semiconductors',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:pib.gov.in+"MeitY"+OR+"Semiconductor"+OR+"Electronics"+OR+"IndiaAI"+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 1,
      badge: 'Official Tech',
      icon: '🤖'
    },
    {
      id: 'pib_dst_csir',
      name: 'PIB - DST & CSIR (Science & Inventions)',
      category: 'Inventions & Science',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:pib.gov.in+"Science and Technology"+OR+"CSIR"+OR+"indigenous"+OR+"innovation"+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 1,
      badge: 'Official Science',
      icon: '🔬'
    },
    {
      id: 'pib_aviation',
      name: 'PIB - Civil Aviation',
      category: 'Aviation & Aerospace',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:pib.gov.in+"Civil Aviation"+OR+"Airport"+OR+"UDAN"+OR+"Airports Authority"+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 1,
      badge: 'Official Aviation',
      icon: '✈️'
    },
    {
      id: 'isro_official',
      name: 'ISRO & Indian Space Missions',
      category: 'Space & Defense',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:isro.gov.in+OR+"ISRO"+OR+"IN-SPACe"+OR+"Gaganyaan"+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 1,
      badge: 'Official ISRO',
      icon: '🚀'
    },
    {
      id: 'pm_india',
      name: 'PM India / Cabinet Approvals',
      category: 'Mega Schemes & Approvals',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:pmindia.gov.in+OR+"Cabinet approves"+India+project+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 1,
      badge: 'Cabinet Approval',
      icon: '📜'
    }
  ],

  // 🥈 Level 2: Discovery, Startups, Research, Tech News & Deep Inventions
  level2: [
    {
      id: 'startuppedia',
      name: 'Startuppedia',
      category: 'Startups & Inventions',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:startuppedia.in+OR+"Startuppedia"+innovation+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 2,
      badge: 'Startups & Innovations',
      icon: '💡'
    },
    {
      id: 'yourstory_tech',
      name: 'YourStory (Deep Tech & Innovation)',
      category: 'Startups & Inventions',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:yourstory.com+"innovation"+OR+"deeptech"+OR+"invention"+OR+"clean energy"+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 2,
      badge: 'Startup Media',
      icon: '🦄'
    },
    {
      id: 'inc42',
      name: 'Inc42 (EV & Future Tech)',
      category: 'Startups & Inventions',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:inc42.com+"EV"+OR+"semiconductor"+OR+"clean energy"+OR+"deeptech"+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 2,
      badge: 'Startup & EV',
      icon: '⚡'
    },
    {
      id: 'et_infra_tech',
      name: 'Economic Times (Tech & Mega Infra)',
      category: 'Expressways & Infra',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:economictimes.indiatimes.com+"mega project"+OR+"semiconductor"+OR+"expressway"+OR+"hydrogen"+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 2,
      badge: 'Business Media',
      icon: '📊'
    },
    {
      id: 'businessline',
      name: 'The Hindu BusinessLine (Infra & Tech)',
      category: 'Railways & Transit',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:thehindubusinessline.com+"infrastructure"+OR+"railways"+OR+"ports"+OR+"green hydrogen"+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 2,
      badge: 'National Daily',
      icon: '📰'
    },
    {
      id: 'indian_express_tech',
      name: 'Indian Express (Science & Infra)',
      category: 'Inventions & Science',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:indianexpress.com+"technology"+OR+"infrastructure"+OR+"science"+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 2,
      badge: 'National Media',
      icon: '🔍'
    },
    {
      id: 'iit_csir_research',
      name: 'IIT & CSIR Innovation Lab Updates',
      category: 'Inventions & Science',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q="IIT"+OR+"IISc"+OR+"CSIR"+develops+OR+invents+OR+breakthrough+India+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 2,
      badge: 'Research Labs',
      icon: '🧪'
    },
    {
      id: 'reuters_india_tech',
      name: 'Reuters (Global & India Mega Tech)',
      category: 'AI & Semiconductors',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:reuters.com+India+"semiconductor"+OR+"nuclear"+OR+"hydrogen"+OR+"AI"+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 2,
      badge: 'Global Media',
      icon: '🌐'
    },
    {
      id: 'ibef_updates',
      name: 'IBEF (India Brand Equity Foundation)',
      category: 'Expressways & Infra',
      type: 'rss',
      url: 'https://news.google.com/rss/search?q=site:ibef.org+"infrastructure"+OR+"manufacturing"+OR+"renewable energy"+when:14d&hl=en-IN&gl=IN&ceid=IN:en',
      level: 2,
      badge: 'Industry Trends',
      icon: '📈'
    }
  ],

  // 🎯 Focused Real-Time Trending Topic Queries for IdeaXShivam
  customCuratedQueries: [
    {
      query: 'India "Hydrogen train" OR "bullet train" OR "high speed rail" OR "Kavach system" when:7d',
      category: 'Railways & Transit',
      subCategory: 'Future Railways'
    },
    {
      query: 'India "semiconductor fab" OR "chip plant" OR "Tata semiconductor" OR "Micron" when:7d',
      category: 'AI & Semiconductors',
      subCategory: 'Semiconductors'
    },
    {
      query: 'India "expressway" OR "Zojila tunnel" OR "underwater tunnel" OR "sea bridge" OR "mega bridge" when:7d',
      category: 'Expressways & Infra',
      subCategory: 'Mega Infrastructure'
    },
    {
      query: 'ISRO "Gaganyaan" OR "test flight" OR "new rocket" OR "space station" OR "satellite" when:7d',
      category: 'Space & Defense',
      subCategory: 'Space Tech'
    },
    {
      query: 'India "green hydrogen" OR "nuclear reactor" OR "solar park" OR "small modular reactor" when:7d',
      category: 'Clean Energy & Inventions',
      subCategory: 'Green Energy'
    },
    {
      query: 'India "indigenous invention" OR "new patent" OR "developed by IIT" OR "developed by CSIR" when:7d',
      category: 'Inventions & Science',
      subCategory: 'Indigenous Tech'
    },
    {
      query: 'India "Noida International Airport" OR "Navi Mumbai Airport" OR "seaplane" OR "drone delivery" when:7d',
      category: 'Aviation & Aerospace',
      subCategory: 'Aviation & Drones'
    }
  ]
};

module.exports = SOURCES;
