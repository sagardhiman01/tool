/**
 * scriptGenerator.js
 * Generates tailored, viral-ready video/reel/shorts scripts in Hindi/Hinglish
 * specifically crafted for IdeaXShivam.
 */

function cleanText(str) {
  if (!str) return '';
  return str.replace(/<[^>]*>?/gm, '').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();
}

function extractKeyMetrics(title, summary) {
  const text = `${title} ${summary}`;
  
  // Look for budget numbers (e.g. ₹5,000 Crore, $2 Billion, 1000 km)
  const budgetMatch = text.match(/(₹|Rs\.?|\$)\s?[\d,.]+\s?(crore|cr|billion|million|trillion|lakh)?/i);
  const speedMatch = text.match(/\d+\s?(km\/h|kmph|mph|mach)/i);
  const distanceMatch = text.match(/\d+\s?(km|kilometer|meters|ft)/i);
  const yearMatch = text.match(/202[5-9]|203[0-5]/);

  return {
    budget: budgetMatch ? budgetMatch[0] : null,
    speed: speedMatch ? speedMatch[0] : null,
    distance: distanceMatch ? distanceMatch[0] : null,
    targetYear: yearMatch ? yearMatch[0] : '2026-2027'
  };
}

function generateScriptForArticle(article) {
  const title = cleanText(article.title);
  const summary = cleanText(article.summary || article.contentSnippet || title);
  const category = article.category || 'General Innovation';
  const metrics = extractKeyMetrics(title, summary);
  const isLevel1 = article.level === 1;

  // Clean title to get main topic name
  let topicClean = title.split(' - ')[0].split(' | ')[0];
  if (topicClean.length > 70) {
    topicClean = topicClean.substring(0, 67) + '...';
  }

  // Determine tone & context based on category
  let categoryKeyword = 'Mega Project';
  let categoryAction = 'banaya ja raha hai';
  let bRollIdea = 'High-definition 4K drone shots aur 3D engineering renders';

  if (category.includes('Railways')) {
    categoryKeyword = 'Railway Revolution';
    categoryAction = 'track par utaarne ki taiyari ho chuki hai';
    bRollIdea = 'Vande Bharat / Hydrogen Train high-speed rolling footage, driver cab view, and railway track Kavach sensors animation';
  } else if (category.includes('Space')) {
    categoryKeyword = 'ISRO Space Breakthrough';
    categoryAction = 'launch hone ja raha hai';
    bRollIdea = 'Rocket launch slow-motion fire exhaust, satellite deployment animation in Earth orbit, and ISRO mission control screen visuals';
  } else if (category.includes('Expressways') || category.includes('Infra')) {
    categoryKeyword = 'Mega Infrastructure';
    categoryAction = 'India mein record time par ban raha hai';
    bRollIdea = 'Drone aerial view of multi-lane expressway, tunnel boring machine drilling through mountains, and cable-stayed bridge view';
  } else if (category.includes('AI') || category.includes('Semiconductors')) {
    categoryKeyword = 'Deep Tech & Semiconductor Revolution';
    categoryAction = 'India ko tech superpower banane ja raha hai';
    bRollIdea = 'Silicon wafer fabrication cleanroom robots, glowing microchip circuitry 3D animation, and modern AI server racks';
  } else if (category.includes('Inventions') || category.includes('Science')) {
    categoryKeyword = 'Indigenous Indian Invention';
    categoryAction = 'IIT / CSIR ke scientists ne develop kar liya hai';
    bRollIdea = 'Laboratory testing footage, scientist examining prototype, before-vs-after comparison graphics with glowing HUD elements';
  } else if (category.includes('Clean Energy')) {
    categoryKeyword = 'Green Energy Super-Project';
    categoryAction = 'clean energy sector ko disrupt karne wala hai';
    bRollIdea = 'Endless solar panels in desert sunset, giant offshore wind turbines spinning, and green hydrogen plant glowing diagrams';
  }

  // 3 High-Energy Viral Hooks
  const hooks = [
    {
      type: "🔥 Shocking / Curiosity Hook",
      text: `India ne finally bana diya duniya ka pehla aisa system! Kya aapko pata hai ki "${topicClean}" ke aane se kya badalne wala hai?`,
      duration: "0-5 Seconds"
    },
    {
      type: "💰 Big Numbers & Scale Hook",
      text: `${metrics.budget ? metrics.budget + ' ke is mega project ne' : 'Is groundbreaking innovation ne'} sabhi bade countries ko shock kar diya hai! Dekhiye Bharat ka naya masterstroke!`,
      duration: "0-5 Seconds"
    },
    {
      type: "🇮🇳 National Pride & Future Vision Hook",
      text: `Ab Foreign technology par depend hone ki zarurat nahi! India ke engineers ne kar dikhaya ye bada kaarnama – "${topicClean}"!`,
      duration: "0-5 Seconds"
    }
  ];

  // 30-60s Reel / YouTube Short Script
  const shortScript = `
🎬 **[0:00 - 0:05] HOOK (High Energy Intro)**:
"Doston, India mein ek aur aisa mega development ho chuka hai jo aane wale time mein sab kuch badal dega!"
*(Text on Screen: 🚨 ${topicClean})*

💡 **[0:05 - 0:18] PART 1: The Core Story & Innovation**:
"${topicClean} ke bare mein latest updates aayi hain. Yeh project na sirf hamari country ke infrastructure/technology ko upgrade karega, balki isse direct public aur future industries ko massive benefit hoga."

⚙️ **[0:18 - 0:35] PART 2: Key Features & Engineering Power**:
- **Key Highlight 1:** Yeh indigenously designed & developed hai under Make-in-India.
- **Key Highlight 2:** ${metrics.budget ? `Project estimated budget: ${metrics.budget}.` : 'State-of-the-art futuristic technology ka use kiya gaya hai.'}
- **Key Highlight 3:** Iski testing aur deployment phase ${metrics.targetYear} tak ready karne ka plan hai.

🚀 **[0:35 - 0:50] PART 3: Future Impact & Why It Matters**:
"Socho iske complete hone ke baad travel time ghanto se minutes me kam ho jayega aur India global level par tech-independent ban jayega!"

📢 **[0:50 - 0:60] CTA (Call To Action)**:
"Aapko Bharat ki is nayi tarakki ke bare mein kya lagta hai? Comment karke zaroor batao aur aisi hi exclusive mega-project updates ke liye **IdeaXShivam** ko follow kar lo!"
`.trim();

  // Full YouTube / In-Depth Video Outline
  const fullVideoOutline = {
    titleIdea: `${topicClean} | India's Next Mega Project Explained | IdeaXShivam`,
    chapter1: `Introduction & Why this project is trending right now (${categoryKeyword})`,
    chapter2: `Complete Breakdown: Technical Specifications, Location & Timeline`,
    chapter3: `Comparison: India vs Global Standards (USA/China/Europe)`,
    chapter4: `Future Impact on Indian Economy & Common Citizens`,
    chapter5: `Official Verification & Final Verdict`
  };

  // Video Director Cues (B-Roll & Visuals)
  const bRollCues = [
    {
      time: "0:00 - 0:05",
      visual: "Fast glitch transition with big bold yellow headline + dynamic sound effect",
      audioTone: "High excitement, authoritative voice"
    },
    {
      time: "0:05 - 0:20",
      visual: bRollIdea,
      audioTone: "Engaging storytelling pace with upbeat background ambient tech music"
    },
    {
      time: "0:20 - 0:40",
      visual: "Split screen: Old traditional method vs New Innovative Technology, highlighting speed/efficiency stats",
      audioTone: "Confident, data-driven tone"
    },
    {
      time: "0:40 - 0:60",
      visual: "National flag branding / Map animation showing impact zone + Follow button animation",
      audioTone: "Inspiring conclusion with strong CTA"
    }
  ];

  return {
    hooks,
    shortScript,
    fullVideoOutline,
    bRollCues,
    meta: {
      category,
      isLevel1,
      sourceName: article.sourceName,
      officialSourceBadge: isLevel1 ? '🥇 Level 1 (Verified Official Direct)' : '🥈 Level 2 (Story Discovery)',
      metrics
    }
  };
}

module.exports = {
  generateScriptForArticle,
  extractKeyMetrics
};
