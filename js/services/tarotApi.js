// Tarot API Handling, Local Asset Loader & High-Res SVG Generator for MysticDeck

function generateTarotCardSVG(cardName, isReversed) {
  const cleanName = cardName.replace(/\(.*?\)/g, "").trim();
  const orientationText = isReversed ? "REVERSED" : "UPRIGHT";
  const lowerName = cleanName.toLowerCase();
  
  let suitIcon = "";

  if (lowerName.includes("pentacle") || lowerName.includes("coin")) {
    suitIcon = `<polygon points="0,-45 13,-14 45,-14 19,6 29,38 0,18 -29,38 -19,6 -45,-14 -13,-14" fill="#FFE099" stroke="#C8ADC0" stroke-width="1.5"/>`;
  } else if (lowerName.includes("cup")) {
    suitIcon = `
      <path d="M -30,-30 L 30,-30 L 25,10 C 20,30 -20,30 -25,10 Z" fill="#FFE099" stroke="#C8ADC0" stroke-width="1.5"/>
      <rect x="-6" y="25" width="12" height="25" fill="#FFE099"/>
      <ellipse cx="0" cy="50" rx="20" ry="6" fill="#FFE099"/>
    `;
  } else if (lowerName.includes("sword")) {
    suitIcon = `
      <path d="M 0,-55 L 8,-10 L 4,30 L -4,30 L -8,-10 Z" fill="#FFE099"/>
      <rect x="-22" y="12" width="44" height="6" rx="3" fill="#C8ADC0"/>
      <rect x="-5" y="18" width="10" height="25" fill="#FFE099"/>
      <circle cx="0" cy="47" r="6" fill="#FFE099"/>
    `;
  } else if (lowerName.includes("wand") || lowerName.includes("rod") || lowerName.includes("stave")) {
    suitIcon = `
      <rect x="-5" y="-50" width="10" height="95" rx="5" fill="#FFE099"/>
      <circle cx="0" cy="-45" r="10" fill="#C8ADC0"/>
      <path d="M -15,-20 Q -5,-30 0,-20 Q 5,-30 15,-20" stroke="#FFE099" stroke-width="2" fill="none"/>
      <path d="M -15,10 Q -5,0 0,10 Q 5,0 15,10" stroke="#FFE099" stroke-width="2" fill="none"/>
    `;
  } else {
    suitIcon = `
      <path d="M 0,-50 L 12,-12 L 50,0 L 12,12 L 0,50 L -12,12 L -50,0 L -12,-12 Z" fill="#FFE099" fill-opacity="0.9"/>
      <path d="M -10,-12 A 15 15 0 1 0 12 10 A 12 12 0 1 1 -10 -12 Z" fill="#543A7E"/>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 500" width="300" height="500">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#543A7E"/>
        <stop offset="60%" stop-color="#382159"/>
        <stop offset="100%" stop-color="#25291C"/>
      </linearGradient>
    </defs>

    <rect width="300" height="500" rx="18" fill="url(#bgGrad)" stroke="#FFE099" stroke-width="4"/>
    <rect x="12" y="12" width="276" height="476" rx="12" fill="none" stroke="#C8ADC0" stroke-width="1.5" stroke-dasharray="6,4"/>

    <circle cx="26" cy="26" r="3.5" fill="#FFE099"/>
    <circle cx="274" cy="26" r="3.5" fill="#FFE099"/>
    <circle cx="26" cy="474" r="3.5" fill="#FFE099"/>
    <circle cx="274" cy="474" r="3.5" fill="#FFE099"/>

    <g transform="translate(150, 205)">
      <circle r="78" fill="#543A7E" fill-opacity="0.6" stroke="#FFE099" stroke-width="2"/>
      <circle r="68" fill="none" stroke="#C8ADC0" stroke-width="1" stroke-dasharray="4,4"/>
      ${suitIcon}
    </g>

    <path d="M 40,75 Q 150,25 260,75" stroke="#FFE099" stroke-width="1.5" fill="none"/>
    <path d="M 40,335 Q 150,385 260,335" stroke="#FFE099" stroke-width="1.5" fill="none"/>

    <rect x="20" y="402" width="260" height="62" rx="12" fill="#25291C" stroke="#FFE099" stroke-width="2"/>
    <text x="150" y="431" font-family="Poppins, sans-serif" font-size="14" font-weight="700" fill="#FFE099" text-anchor="middle">${cleanName}</text>
    <text x="150" y="450" font-family="Poppins, sans-serif" font-size="10" font-weight="600" fill="#C8ADC0" text-anchor="middle" letter-spacing="2">✦ ${orientationText} ✦</text>
  </svg>`;

  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

const LOCAL_TAROT_DECK = [
  {
    name_short: "ar00",
    name: "The Fool",
    upright: {
      summary: "New beginnings, innocence, spontaneous energy, and taking a leap of faith.",
      career: "Exciting new projects or career path. A great time to embrace new opportunities with optimism.",
      relationship: "A fresh romantic adventure or honest emotional opening. Approach love with an open heart.",
      wellbeing: "Free your mind from excessive anxiety. Allow yourself to learn through trial and growth."
    },
    reversed: {
      summary: "Recklessness, fear of taking a step forward, or feeling hesitant.",
      career: "Avoid impulsive decisions without careful planning. Double-check important details.",
      relationship: "Hesitation or emotional reservations. Communicate gently and openly.",
      wellbeing: "Do not let the fear of making mistakes paralyze your personal peace."
    }
  },
  {
    name_short: "pe09",
    name: "Nine of Pentacles",
    upright: {
      summary: "Abundance, self-reliance, financial independence, and rewarding accomplishments.",
      career: "Enjoying the fruits of your hard work. Confidence and independence in your studies or career.",
      relationship: "Self-love, healthy independence within partnerships, and mutual appreciation.",
      wellbeing: "Treat yourself to peaceful moments. You have worked hard and deserve comfort."
    },
    reversed: {
      summary: "Overworking, feeling financially ungrounded, or superficial independence.",
      career: "Be cautious with overspending or burnout. Rebalance your work and personal life.",
      relationship: "Ensure you are not isolating yourself emotionally from those who care about you.",
      wellbeing: "Slow down and ground yourself. True abundance comes from inner contentment."
    }
  }
];

function getTarotCardImagePath(cardName) {
  const cleanName = cardName.replace(/\(.*?\)/g, "").trim();
  const filename = cleanName.toLowerCase().replace(/[^a-z0-9]/g, '') + '.jpg';
  return `assets/cards/${filename}`;
}

function getLocalizedCardContent(nameShort, cardName, isReversed, lang = "en", fallbackSummary = "") {
  const meaningsDb = (typeof window !== "undefined" && window.ArcanaTarotMeanings) ? window.ArcanaTarotMeanings : null;
  const meaningsIdDb = (typeof window !== "undefined" && window.ArcanaTarotMeaningsID) ? window.ArcanaTarotMeaningsID : null;

  const matched = meaningsDb ? meaningsDb.findCardMeaning(nameShort, cardName) : null;
  const canonicalShort = matched ? matched.name_short : (nameShort ? String(nameShort).toLowerCase() : "");
  const displayName = matched ? matched.name : cardName;
  const orientationKey = isReversed ? "reversed" : "upright";

  let details = null;
  if (lang === "id" && meaningsIdDb && canonicalShort && meaningsIdDb[canonicalShort]) {
    details = meaningsIdDb[canonicalShort][orientationKey];
  } else if (matched) {
    details = matched[orientationKey];
  }

  const isIndonesian = lang === "id";
  const orientationLabel = isReversed
    ? (isIndonesian ? "Terbalik" : "Reversed")
    : (isIndonesian ? "Tegak" : "Upright");

  if (details) {
    return {
      name_short: canonicalShort || nameShort || "unknown",
      name: displayName,
      orientationLabel,
      summary: details.summary,
      reflection: {
        career: details.career,
        relationship: details.relationship,
        wellbeing: details.wellbeing
      }
    };
  }

  return {
    name_short: canonicalShort || nameShort || "unknown",
    name: displayName,
    orientationLabel,
    summary: fallbackSummary || (isReversed
      ? (isIndonesian ? "Refleksi untuk meninjau hal yang membutuhkan perhatian dan ketenangan." : "A reflection to review areas needing mindfulness and care.")
      : (isIndonesian ? "Energi positif dan peluang yang bisa kamu sambut hari ini." : "Positive energy and opportunities available to embrace today.")),
    reflection: {
      career: isReversed
        ? (isIndonesian ? `${displayName} terbalik mengajakmu melambat dan memeriksa rencana dengan cermat.` : `${displayName} reversed invites you to slow down and review your plans carefully before acting.`)
        : (isIndonesian ? `${displayName} tegak mendorong fokus tenang dan langkah terarah menuju tujuanmu.` : `${displayName} upright encourages steady focus and thoughtful action toward your goals.`),
      relationship: isReversed
        ? (isIndonesian ? "Dengarkan dengan saksama dan perjelas harapan sebelum menarik kesimpulan." : "Listen closely and clarify unspoken expectations before drawing conclusions.")
        : (isIndonesian ? "Komunikasi jujur dan terbuka memperkuat empati serta saling pengertian hari ini." : "Open, honest communication strengthens empathy and understanding today."),
      wellbeing: isReversed
        ? (isIndonesian ? "Biarkan perasaanmu muncul perlahan tanpa menghakimi diri terlalu keras." : "Allow your emotions to surface gently without harsh self-judgment.")
        : (isIndonesian ? "Tetap hadir di saat ini dan hargai kemajuan kecil yang sudah kamu capai." : "Stay present and appreciate the small progress you have already made.")
    }
  };
}

async function fetchDailyTarotCard(lang = "en") {
  const isReversed = Math.random() < 0.5;
  const orientation = isReversed ? "reversed" : "upright";
  const meaningsDb = (typeof window !== "undefined" && window.ArcanaTarotMeanings) ? window.ArcanaTarotMeanings : null;

  try {
    const response = await fetch("https://tarotapi.dev/api/v1/cards/random?n=1", {
      method: "GET",
      headers: { "Accept": "application/json" }
    });

    if (!response.ok) {
      throw new Error(`Tarot API Server Error: HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!data || !data.cards || data.cards.length === 0) {
      throw new Error("Empty Tarot API response.");
    }

    const cardData = data.cards[0];
    const apiFallbackSummary = isReversed ? (cardData.meaning_rev || "") : (cardData.meaning_up || "");
    const localized = getLocalizedCardContent(cardData.name_short, cardData.name, isReversed, lang, apiFallbackSummary);

    const imagePath = getTarotCardImagePath(localized.name);
    const cardImageSVG = generateTarotCardSVG(localized.name, isReversed);

    return {
      success: true,
      card: {
        name_short: localized.name_short,
        name: localized.name,
        orientation: orientation,
        orientationLabel: localized.orientationLabel,
        isReversed: isReversed,
        image: imagePath,
        svgFallback: cardImageSVG,
        fallbackSummary: apiFallbackSummary,
        summary: localized.summary,
        reflection: localized.reflection
      },
      source: "TarotAPI.dev"
    };

  } catch (error) {
    console.warn("⚠️ Using Local Deck:", error.message);
    const fallbackDeck = (meaningsDb && meaningsDb.cards && meaningsDb.cards.length > 0)
      ? meaningsDb.cards
      : LOCAL_TAROT_DECK;
    const randomIndex = Math.floor(Math.random() * fallbackDeck.length);
    const localCard = fallbackDeck[randomIndex];
    const localized = getLocalizedCardContent(localCard.name_short, localCard.name, isReversed, lang);
    const imagePath = getTarotCardImagePath(localized.name);
    const cardImageSVG = generateTarotCardSVG(localized.name, isReversed);

    return {
      success: true,
      card: {
        name_short: localized.name_short,
        name: localized.name,
        orientation: orientation,
        orientationLabel: localized.orientationLabel,
        isReversed: isReversed,
        image: imagePath,
        svgFallback: cardImageSVG,
        fallbackSummary: "",
        summary: localized.summary,
        reflection: localized.reflection
      },
      source: "Local Deck"
    };
  }
}

window.ArcanaTarotApi = {
  fetchDailyTarotCard,
  getLocalizedCardContent,
  generateTarotCardSVG,
  getTarotCardImagePath
};
