/* ==========================================================================
   শুভ নববর্ষ ২০২৭ — Interactive Bengali New Year Wishing App
   Pure Vanilla JS · Canvas Fireworks & Fanush · Web Audio · Card Export
   ========================================================================== */

(() => {
  "use strict";

  const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  const toBn = (val) => String(val).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
  const pad2 = (n) => String(Math.max(0, Math.floor(n))).padStart(2, "0");

  // Smart target year: before Jan 1 -> upcoming year (e.g., Dec 31 2026 -> 2027).
  // On/after Jan 1 -> celebrate the current year.
  const nowInitial = new Date();
  const TARGET_YEAR = nowInitial.getMonth() === 11 ? nowInitial.getFullYear() + 1 : nowInitial.getFullYear();
  const TARGET_YEAR_BN = toBn(TARGET_YEAR);
  const MIDNIGHT_MS = new Date(TARGET_YEAR, 0, 1, 0, 0, 0, 0).getTime();

  const DEFAULT_SENDER = "Rakib Mahamud";
  const STORAGE_KEY_NAME = "hny_visitor_name";
  const STORAGE_KEY_LANTERNS = "hny_lantern_count";
  const STORAGE_KEY_LAST_WISH = "hny_last_wish";
  const STORAGE_KEY_THEME = "hny_theme";
  const STORAGE_KEY_RES = "hny_resolutions";

  const THEMES = [
    {
      id: "gold",
      label: "ফানুস গোল্ড",
      bgStops: ["#05091a", "#0f173a", "#24193b", "#411f30"],
      accent: "#f6b63b",
      accentSoft: "#ffe89e",
      accentEnd: "#ff8b66",
      fireworks: [
        ["#fff5d1", "#f6b63b", "#ff8c42"],
        ["#ffe2ec", "#fb7185", "#f43f5e"],
        ["#fff3d6", "#fde047", "#f59e0b"],
        ["#e6fff5", "#6ee7b7", "#34d399"],
      ],
    },
    {
      id: "rose",
      label: "রোজ ফেস্ট",
      bgStops: ["#0d0514", "#210e2d", "#37153a", "#5c1f38"],
      accent: "#fb7185",
      accentSoft: "#ffe4ea",
      accentEnd: "#ffd166",
      fireworks: [
        ["#ffe4ea", "#fb7185", "#f43f5e"],
        ["#fff5d1", "#ffd166", "#f59e0b"],
        ["#fce7f3", "#f9a8d4", "#e879f9"],
        ["#fff8ed", "#fda4af", "#fb7185"],
      ],
    },
    {
      id: "emerald",
      label: "পান্না রাত",
      bgStops: ["#030c0e", "#08222a", "#10323a", "#19433d"],
      accent: "#34d399",
      accentSoft: "#d1fae5",
      accentEnd: "#fde047",
      fireworks: [
        ["#e6fff5", "#6ee7b7", "#10b981"],
        ["#fff5d1", "#fde047", "#f59e0b"],
        ["#cffafe", "#67e8f9", "#34d399"],
        ["#fef9c3", "#a7f3d0", "#34d399"],
      ],
    },
  ];

  const MOOD_LABELS = {
    heartfelt: "✦ আন্তরিক শুভেচ্ছা",
    friends: "✦ বন্ধুত্বের আড্ডা",
    poetic: "✦ কাব্যিক বার্তা",
    blessing: "✦ দোয়া ও শুভকামনা",
  };

  const WISH_BANK = {
    heartfelt: [
      (n) =>
        `প্রিয় ${n}, বিদায়ী বছরের সব ক্লান্তি আর না-পাওয়ার গল্প পেছনে ফেলে ${TARGET_YEAR_BN} হয়ে উঠুক তোমার জীবনের সবচেয়ে সুন্দর অধ্যায়। প্রতিটি সকাল তোমার জন্য নিয়ে আসুক প্রশান্তি আর নতুন আশা।`,
      (n) =>
        `${n}, নতুন বছর মানেই নতুন করে স্বপ্ন দেখার সাহস। দোয়া করি ${TARGET_YEAR_BN}-এ তোমার মুখে সবসময় সেই মিষ্টি হাসিটা লেগে থাকুক, আর প্রতিটি দিন ভরে থাকুক ভালোবাসায়।`,
      (n) =>
        `নতুন বছরের এই শুভ লগ্নে তোমার জন্য অগাধ শুভেচ্ছা, ${n}! তোমার পরিশ্রম, তোমার সততা আর তোমার স্বপ্নগুলো এবার যেন ডানা মেলে আকাশ ছোঁয়।`,
    ],
    friends: [
      (n) =>
        `ওহে প্রিয় বন্ধু ${n}! ${TARGET_YEAR_BN}-এ আরও বেশি আড্ডা, আরও বেশি চা-কফি, আর অগুনতি পাগলামি জমা হোক আমাদের স্মৃতির ঝুলিতে। সারাজীবন এভাবেই পাশে থেকো!`,
      (n) =>
        `${n}, পুরনো বছরের সব ভুলত্রুটি ভুলে নতুন বছরে চলো আবার শুরু করি নতুন গল্প। তোমার প্রতিটি প্ল্যান সফল হোক, আর আমাদের বন্ধুত্ব আরও মজবুত হোক ${TARGET_YEAR_BN}-এ!`,
      (n) =>
        `শুভ নববর্ষ ${n}! তুমি শুধু একজন বন্ধু নও, অনেক কঠিন সময়ের ভরসার জায়গা। নতুন বছরটা তোমার জীবনে নিয়ে আসুক শুধু ভালো খবর আর দারুণ সব সারপ্রাইজ!`,
    ],
    poetic: [
      (n) =>
        `রাতের আকাশে ফানুস উড়ছে,\nআতশবাজির আলোয় মন ভরছে—\nপ্রিয় ${n}, ${TARGET_YEAR_BN}-এর প্রতিটি ভোর,\nরাঙিয়ে দিক তোমার স্বপ্নের ডোর।`,
      (n) =>
        `নতুন পাতায় লিখবো আবার,\nহাসি-গানের নতুন খাতা;\n${n}, তোমার পথের প্রতিটি মোড়ে,\nঝরে পড়ুক সুখের পাতা।`,
      (n) =>
        `পুরনো চাঁদ বিদায় নেবে,\nনতুন সূর্য দেবে আলো;\nনতুন বছরে তোমায় ঘিরে,\nপ্রিয় ${n}, সব হোক ভালো।`,
    ],
    blessing: [
      (n) =>
        `আল্লাহর রহমতে ${TARGET_YEAR_BN} বছরটা তোমার ও তোমার পরিবারের সবার জন্য হয়ে উঠুক সুস্থতা, বরকত আর প্রশান্তির বছর, ${n}। প্রতিটি ভালো ইচ্ছা যেন কবুল হয়।`,
      (n) =>
        `${n}, নতুন বছরে তোমার প্রতিটি পদক্ষেপ হোক কল্যাণময়। বিপদ-আপদ দূরে থাকুক, ঘরে থাকুক শান্তি, আর তোমার জীবনে নেমে আসুক অফুরন্ত রহমত।`,
      (n) =>
        `শুভ নববর্ষ ${n}! মন প্রাণ দিয়ে দোয়া করি—নতুন বছর তোমার জন্য বয়ে আনুক নিরাপদ পথচলা, নেক হায়াত, আর মনের মতো সুন্দর ভবিষ্যৎ।`,
    ],
  };

  const GIFT_MESSAGES = {
    health: (n) => `প্রিয় ${n}, ${TARGET_YEAR_BN}-এ তোমার শরীর ও মন থাকুক একদম সুস্থ, সতেজ আর চনমনে!`,
    success: (n) => `${n}, তুমি যে স্বপ্নটা লুকিয়ে রেখেছো, এই বছরেই তা সত্যি হয়ে উঠুক দারুণ সাফল্যে!`,
    joy: (n) => `${n}, সারা বছর ধরে জমে থাকুক প্রাণখোলা হাসি, সুন্দর ভ্রমণ আর দারুণ বন্ধুত্বের আড্ডা!`,
  };

  // DOM References
  const canvas = document.getElementById("sky-canvas");
  const ctx = canvas.getContext("2d");

  const entryScreen = document.getElementById("entry-screen");
  const entryYearBadge = document.getElementById("entry-year-badge");
  const entryPersonalizedBadge = document.getElementById("entry-personalized-badge");
  const entryPersonalizedFrom = document.getElementById("entry-personalized-from");
  const entryTitle = document.getElementById("entry-title");
  const entrySubtitle = document.getElementById("entry-subtitle");
  const entryForm = document.getElementById("entry-form");
  const entryFormFields = document.getElementById("entry-form-fields");
  const nameInput = document.getElementById("name-input");
  const inputWrap = nameInput.closest(".input-wrap");
  const entryError = document.getElementById("entry-error");
  const enterBtnText = document.getElementById("enter-btn-text");
  const switchNameBtn = document.getElementById("switch-name-btn");

  const celebrationScreen = document.getElementById("celebration-screen");
  const changeNameBtn = document.getElementById("change-name-btn");
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const fireworkBurstBtn = document.getElementById("firework-burst-btn");
  const soundToggleBtn = document.getElementById("sound-toggle-btn");
  const soundIconOn = document.getElementById("sound-icon-on");
  const soundIconOff = document.getElementById("sound-icon-off");

  const countdownPill = document.getElementById("countdown-pill");
  const countdownLabel = document.getElementById("countdown-label");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");
  const newYearLivePill = document.getElementById("newyear-live-pill");
  const liveYearText = document.getElementById("live-year-text");

  const senderBanner = document.getElementById("sender-banner");
  const senderBannerText = document.getElementById("sender-banner-text");

  const yearDisplay = document.getElementById("year-display");
  const heroNameEl = document.getElementById("hero-name");
  const heroTitleEl = document.getElementById("hero-title");

  const moodTabs = Array.from(document.querySelectorAll(".mood-tab"));
  const wishQuoteTag = document.getElementById("wish-quote-tag");
  const wishTextEl = document.getElementById("wish-text");
  const wishSignatureEl = document.getElementById("wish-signature");
  const nextWishBtn = document.getElementById("next-wish-btn");
  const copyWishBtn = document.getElementById("copy-wish-btn");
  const reactionBtns = Array.from(document.querySelectorAll(".reaction-btn"));
  const emojiBurstLayer = document.getElementById("emoji-burst-layer");

  const giftCards = Array.from(document.querySelectorAll(".gift-card"));
  const giftMsgHealth = document.getElementById("gift-msg-health");
  const giftMsgSuccess = document.getElementById("gift-msg-success");
  const giftMsgJoy = document.getElementById("gift-msg-joy");

  const lanternForm = document.getElementById("lantern-form");
  const lanternWishInput = document.getElementById("lantern-wish-input");
  const lanternCountBadge = document.getElementById("lantern-count-badge");
  const lastWishNote = document.getElementById("last-wish-note");
  const wishChips = Array.from(document.querySelectorAll(".wish-chip"));

  const resChips = Array.from(document.querySelectorAll(".res-chip"));
  const resCountBadge = document.getElementById("res-count-badge");

  const downloadCardBtn = document.getElementById("download-card-btn");
  const shareToInput = document.getElementById("share-to-input");
  const shareFromInput = document.getElementById("share-from-input");
  const shareLinkPreview = document.getElementById("share-link-preview");
  const copyLinkBtn = document.getElementById("copy-link-btn");
  const whatsappShareBtn = document.getElementById("whatsapp-share-btn");
  const nativeShareBtn = document.getElementById("native-share-btn");

  const finaleBtn = document.getElementById("finale-btn");
  const footerSignoff = document.getElementById("footer-signoff");

  const cardModal = document.getElementById("card-modal");
  const cardPreviewImg = document.getElementById("card-preview-img");
  const cardModalDownload = document.getElementById("card-modal-download");
  const cardModalShare = document.getElementById("card-modal-share");
  const cardModalClose = document.getElementById("card-modal-close");
  const ratioTabs = Array.from(document.querySelectorAll(".ratio-tab"));

  const toastEl = document.getElementById("toast");

  // Application State
  const urlParams = new URLSearchParams(window.location.search);
  const sanitizeName = (str) => String(str || "").replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, 40);
  const sanitizeWish = (str) => String(str || "").replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, 60);

  const paramTo = sanitizeName(urlParams.get("to") || urlParams.get("name"));
  const paramFrom = sanitizeName(urlParams.get("from") || urlParams.get("by"));

  let visitorName = paramTo || "";
  let senderName = paramFrom || DEFAULT_SENDER;
  let isGiftMode = Boolean(paramTo);
  let activeMood = "heartfelt";
  let wishIndex = 0;
  let lanternCount = Number(safeStorageGet(STORAGE_KEY_LANTERNS) || 0) || 0;
  let lastWishText = sanitizeWish(safeStorageGet(STORAGE_KEY_LAST_WISH));
  let selectedResolutions = loadSavedResolutions();
  let currentThemeIndex = Math.max(0, THEMES.findIndex((t) => t.id === safeStorageGet(STORAGE_KEY_THEME)));
  let cardRatio = "post";
  let lastCardDataUrl = "";
  let soundEnabled = true;
  let enteredCelebration = false;
  let midnightTriggered = Date.now() >= MIDNIGHT_MS;
  let lastUrgentSec = null;
  let toastTimer = null;

  function loadSavedResolutions() {
    try {
      const parsed = JSON.parse(safeStorageGet(STORAGE_KEY_RES) || "[]");
      return Array.isArray(parsed) ? parsed.slice(0, 3).map((x) => sanitizeWish(x)).filter(Boolean) : [];
    } catch {
      return [];
    }
  }

  function getActiveTheme() {
    return THEMES[currentThemeIndex] || THEMES[0];
  }

  function applyTheme(index, notify = false) {
    currentThemeIndex = ((index % THEMES.length) + THEMES.length) % THEMES.length;
    const t = getActiveTheme();
    document.documentElement.setAttribute("data-theme", t.id);
    safeStorageSet(STORAGE_KEY_THEME, t.id);
    FIREWORK_PALETTES = t.fireworks;
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) themeColorMeta.setAttribute("content", t.bgStops[1]);
    if (notify) {
      showToast(`থিম: ${t.label} ✨`);
      explodeFirework(width * 0.5, height * 0.24, t.fireworks[0], true);
      playChime(783.99, 0.032, 0.6);
    }
  }

  function safeStorageGet(k) {
    try { return localStorage.getItem(k); } catch { return null; }
  }
  function safeStorageSet(k, v) {
    try { localStorage.setItem(k, String(v)); } catch {}
  }

  function vibrate(pattern) {
    if (navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch {}
    }
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // Sync dynamic year text everywhere
  document.title = `শুভ নববর্ষ ${TARGET_YEAR_BN} — বিশেষ শুভেচ্ছা`;
  entryYearBadge.textContent = `${TARGET_YEAR_BN} • নববর্ষের আয়োজন`;
  yearDisplay.textContent = TARGET_YEAR_BN;
  yearDisplay.setAttribute("aria-label", TARGET_YEAR_BN);
  heroTitleEl.textContent = `শুভ নববর্ষ ${TARGET_YEAR_BN}!`;
  countdownLabel.textContent = `${TARGET_YEAR_BN} আসতে আর মাত্র`;

  // Initialize Entry Screen (gift link vs open link)
  function setupEntryScreen() {
    if (isGiftMode && visitorName) {
      entryPersonalizedBadge.hidden = false;
      entryPersonalizedFrom.textContent = senderName
        ? `💌 ${senderName} তোমার জন্য শুভেচ্ছা পাঠিয়েছে`
        : "🎁 তোমার জন্য একটি বিশেষ শুভেচ্ছা";
      entryTitle.textContent = "";
      const nameSpan = document.createElement("span");
      nameSpan.className = "gold-text";
      nameSpan.textContent = visitorName;
      entryTitle.append(nameSpan, document.createTextNode(", তৈরি তো?"));
      entrySubtitle.textContent = senderName
        ? `${senderName}-এর পাঠানো ${TARGET_YEAR_BN}-এর বিশেষ বাংলা শুভেচ্ছা আর ফানুসের উৎসব তোমার অপেক্ষায়!`
        : `${TARGET_YEAR_BN}-এর বিশেষ বাংলা শুভেচ্ছা, ফানুস আর আতশবাজির উৎসব তোমার অপেক্ষায়!`;
      entryFormFields.hidden = true;
      enterBtnText.textContent = "শুভেচ্ছা খুলুন";
      switchNameBtn.hidden = false;
      nameInput.value = visitorName;
    } else {
      entryPersonalizedBadge.hidden = false;
      entryPersonalizedFrom.textContent = `💌 ${senderName}-এর পক্ষ থেকে বিশেষ শুভেচ্ছা`;
      entryTitle.textContent = "";
      entryTitle.append(document.createTextNode("নতুন বছরের "));
      const span = document.createElement("span");
      span.className = "gold-text";
      span.textContent = "শুভেচ্ছা";
      entryTitle.append(span);
      entrySubtitle.textContent =
        `তোমার নাম এখানে দাও—তোমার নাম ধরেই সাজানো হয়েছে ${senderName}-এর এই বিশেষ নববর্ষের আয়োজন।`;
      entryFormFields.hidden = false;
      enterBtnText.textContent = "শুভেচ্ছা গ্রহণ করো";
      switchNameBtn.hidden = true;
      const saved = sanitizeName(safeStorageGet(STORAGE_KEY_NAME));
      if (saved && !nameInput.value) nameInput.value = saved;
    }
  }

  setupEntryScreen();

  switchNameBtn.addEventListener("click", () => {
    isGiftMode = false;
    nameInput.value = "";
    setupEntryScreen();
    setTimeout(() => nameInput.focus(), 60);
  });

  // ==========================================================================
  // WEB AUDIO ENGINE (Gentle Festive Music-Box Chime + Soft Firework Pops)
  // ==========================================================================
  let audioCtx = null;
  let noiseBuffer = null;
  let melodyTimer = null;
  let melodyStep = 0;

  // Warm pentatonic celesta notes (Hz)
  const MELODY_NOTES = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 523.25];

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        audioCtx = new AC();
        // Pre-build short noise buffer for realistic distant firework crackle
        const sampleRate = audioCtx.sampleRate;
        noiseBuffer = audioCtx.createBuffer(1, sampleRate * 0.45, sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleRate * 0.14));
        }
      } catch {
        return null;
      }
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playChime(freq = 659.25, gainPeak = 0.038, duration = 1.25) {
    const ac = ensureAudio();
    if (!ac || ac.state !== "running") return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const osc2 = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    const g2 = ac.createGain();
    g2.gain.setValueAtTime(0.22, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(ac.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  function playFireworkPop(intensity = 0.8) {
    const ac = ensureAudio();
    if (!ac || ac.state !== "running" || !noiseBuffer) return;
    const now = ac.currentTime;

    // Soft bass thump
    const thump = ac.createOscillator();
    const tg = ac.createGain();
    thump.type = "sine";
    thump.frequency.setValueAtTime(140, now);
    thump.frequency.exponentialRampToValueAtTime(38, now + 0.16);
    tg.gain.setValueAtTime(0.08 * intensity, now);
    tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    thump.connect(tg);
    tg.connect(ac.destination);
    thump.start(now);
    thump.stop(now + 0.25);

    // Filtered crackle tail
    const src = ac.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ac.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(950 + Math.random() * 900, now);
    filter.Q.setValueAtTime(0.9, now);
    const ng = ac.createGain();
    ng.gain.setValueAtTime(0.06 * intensity, now);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    src.connect(filter);
    filter.connect(ng);
    ng.connect(ac.destination);
    src.start(now);
  }

  function playEntryFanfare() {
    if (!soundEnabled) return;
    ensureAudio();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      setTimeout(() => playChime(freq, 0.055, 1.4), i * 110);
    });
  }

  function startAmbientMelody() {
    if (melodyTimer || !soundEnabled) return;
    soundToggleBtn.classList.add("is-playing");
    melodyTimer = setInterval(() => {
      if (!soundEnabled || document.hidden || !enteredCelebration) return;
      const note = MELODY_NOTES[melodyStep % MELODY_NOTES.length];
      melodyStep += 1;
      playChime(note, 0.022, 1.5);
    }, 920);
  }

  function stopAmbientMelody() {
    clearInterval(melodyTimer);
    melodyTimer = null;
    soundToggleBtn.classList.remove("is-playing");
  }

  themeToggleBtn.addEventListener("click", () => {
    applyTheme(currentThemeIndex + 1, true);
    vibrate(15);
  });

  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.setAttribute("aria-pressed", String(soundEnabled));
    soundIconOn.hidden = !soundEnabled;
    soundIconOff.hidden = soundEnabled;
    if (soundEnabled) {
      ensureAudio();
      playChime(783.99, 0.045, 0.8);
      startAmbientMelody();
      showToast("সাউন্ড চালু হয়েছে 🔊");
    } else {
      stopAmbientMelody();
      showToast("সাউন্ড বন্ধ করা হয়েছে 🔇");
    }
  });

  // ==========================================================================
  // CANVAS ENGINE: TWINKLING STARS, FIREWORKS, FANUSH LANTERNS & CONFETTI
  // ==========================================================================
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let dpr = 1;

  const stars = [];
  const bokeh = [];
  const shootingStars = [];
  const shockwaves = [];
  const rockets = [];
  const particles = [];
  const confetti = [];
  const lanterns = [];

  let FIREWORK_PALETTES = THEMES[0].fireworks;
  applyTheme(currentThemeIndex, false);

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Regenerate stars proportionally
    stars.length = 0;
    const starCount = Math.min(130, Math.floor((width * height) / 7200));
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        r: Math.random() * 1.45 + 0.35,
        a: Math.random() * 0.7 + 0.25,
        twinkleSpeed: Math.random() * 0.025 + 0.008,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.65,
      });
    }

    // Soft floating golden bokeh orbs for depth
    bokeh.length = 0;
    const bokehCount = width < 520 ? 12 : 20;
    for (let i = 0; i < bokehCount; i++) {
      bokeh.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 16 + Math.random() * 34,
        vy: 0.12 + Math.random() * 0.22,
        a: 0.025 + Math.random() * 0.045,
        warm: Math.random() > 0.35,
      });
    }
  }

  function spawnShootingStar() {
    if (prefersReducedMotion) return;
    shootingStars.push({
      x: Math.random() * width * 0.75,
      y: Math.random() * height * 0.32,
      vx: 7.5 + Math.random() * 4.5,
      vy: 3.2 + Math.random() * 2.1,
      len: 70 + Math.random() * 55,
      alpha: 0.95,
    });
  }

  function spawnAmbientLantern(yOverride) {
    const scale = 0.55 + Math.random() * 0.65;
    lanterns.push({
      x: Math.random() * width,
      y: typeof yOverride === "number" ? yOverride : height + 40 + Math.random() * 60,
      vy: 0.34 + Math.random() * 0.42,
      swayAmp: 0.35 + Math.random() * 0.45,
      swaySpeed: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      scale,
      alpha: 0.48 + Math.random() * 0.35,
      label: null,
      special: false,
    });
  }

  function spawnWishLantern(wishText, ownerName) {
    const label = ownerName ? `${ownerName}: ${wishText}` : wishText;
    lanterns.push({
      x: width * (0.28 + Math.random() * 0.44),
      y: height + 36,
      vy: 1.05,
      swayAmp: 0.65,
      swaySpeed: 0.015,
      phase: Math.random() * Math.PI * 2,
      scale: 1.38,
      alpha: 0.98,
      label,
      special: true,
    });
  }

  function launchRocket(targetX, targetY, palette = null, quiet = false) {
    const startX = targetX !== undefined
      ? Math.max(40, Math.min(width - 40, targetX + (Math.random() * 60 - 30)))
      : width * (0.14 + Math.random() * 0.72);
    const goalX = targetX !== undefined ? targetX : startX + (Math.random() * 80 - 40);
    const goalY = targetY !== undefined ? targetY : height * (0.12 + Math.random() * 0.34);

    rockets.push({
      x: startX,
      y: height + 8,
      vx: (goalX - startX) * 0.028,
      vy: -Math.max(9.5, (height - goalY) * 0.028 + 3.2),
      goalY,
      color: (palette || FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)])[0],
      palette: palette || FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)],
      quiet,
      trail: [],
    });
  }

  function explodeFirework(x, y, palette, quiet = false) {
    const colors = palette || FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
    const count = prefersReducedMotion ? 18 : Math.min(72, width < 520 ? 48 : 66);
    const styleRoll = Math.random();
    const hasRing = styleRoll > 0.62;
    const isWillow = styleRoll < 0.28;

    for (let i = 0; i < count; i++) {
      const angle = hasRing ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.08 : Math.random() * Math.PI * 2;
      const speed = hasRing ? 2.6 + Math.random() * 1.4 : isWillow ? 1.5 + Math.random() * 3.1 : 1.1 + Math.random() * 4.4;
      const color = isWillow ? colors[0] : colors[i % colors.length];
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: isWillow ? 0.009 + Math.random() * 0.008 : 0.012 + Math.random() * 0.014,
        size: isWillow ? 2.0 + Math.random() * 1.6 : 1.7 + Math.random() * 2.1,
        color,
        gravity: isWillow ? 0.068 : 0.045,
        flicker: isWillow || Math.random() > 0.55,
      });
    }

    // Expanding luminous shockwave ring on major bursts
    if (!prefersReducedMotion) {
      shockwaves.push({
        x,
        y,
        r: 6,
        maxR: width < 520 ? 78 : 108,
        alpha: 0.42,
        color: colors[0],
      });
    }

    // Bright soft flash core
    particles.push({
      x, y, vx: 0, vy: 0, alpha: 0.65, decay: 0.06, size: 22, color: colors[0], gravity: 0, flash: true,
    });

    if (!quiet && enteredCelebration) {
      playFireworkPop(0.75);
    }
  }

  function spawnConfettiBurst(count = 70) {
    if (prefersReducedMotion) return;
    const colors = ["#ffe28a", "#f59e0b", "#fb7185", "#fff8ed", "#6ee7b7"];
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
      const speed = 4 + Math.random() * 8;
      confetti.push({
        x: width * 0.5 + (Math.random() * 90 - 45),
        y: height * 0.42,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        color: colors[i % colors.length],
        alpha: 1,
        decay: 0.008 + Math.random() * 0.007,
      });
    }
  }

  function triggerSalvo(rounds = 5) {
    for (let i = 0; i < rounds; i++) {
      setTimeout(() => {
        const x = width * (0.14 + Math.random() * 0.72);
        const y = height * (0.12 + Math.random() * 0.34);
        launchRocket(x, y, null, i > 2);
      }, i * 240);
    }
  }

  function drawLantern(l) {
    ctx.save();
    ctx.translate(l.x, l.y);
    const tilt = Math.sin(l.phase) * 0.065;
    ctx.rotate(tilt);
    ctx.scale(l.scale, l.scale);
    ctx.globalAlpha = l.alpha;

    // Warm halo
    const glow = ctx.createRadialGradient(0, -6, 2, 0, -6, 28);
    glow.addColorStop(0, "rgba(255, 224, 140, 0.52)");
    glow.addColorStop(0.45, "rgba(245, 158, 11, 0.18)");
    glow.addColorStop(1, "rgba(245, 158, 11, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -6, 28, 0, Math.PI * 2);
    ctx.fill();

    // Lantern body
    const bodyGrad = ctx.createLinearGradient(0, -22, 0, 10);
    bodyGrad.addColorStop(0, "#fff4c2");
    bodyGrad.addColorStop(0.55, "#ffb638");
    bodyGrad.addColorStop(1, "#c84624");
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(-9, -18);
    ctx.quadraticCurveTo(0, -24, 9, -18);
    ctx.lineTo(7, 6);
    ctx.quadraticCurveTo(0, 10, -7, 6);
    ctx.closePath();
    ctx.fill();

    // Flame inside
    ctx.fillStyle = "#fffde8";
    ctx.beginPath();
    ctx.ellipse(0, 5, 2.3, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Special wish label pill
    if (l.special && l.label) {
      ctx.rotate(-tilt);
      ctx.font = '600 10.5px "Hind Siliguri", sans-serif';
      const maxW = 148;
      let text = l.label;
      if (ctx.measureText(text).width > maxW) {
        text = text.slice(0, 22) + "…";
      }
      const tw = ctx.measureText(text).width;
      const bw = tw + 14;
      ctx.fillStyle = "rgba(10, 14, 34, 0.78)";
      ctx.strokeStyle = "rgba(255, 224, 148, 0.55)";
      ctx.lineWidth = 0.8;
      roundRectPath(ctx, -bw / 2, 13, bw, 19, 9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fff5d1";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 0, 22.8);
    }

    ctx.restore();
  }

  function roundRectPath(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  let autoLaunchTimer = 0;
  let shootingStarTimer = 0;

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);

    // 0. Soft drifting golden/rose bokeh depth orbs
    for (let i = 0; i < bokeh.length; i++) {
      const b = bokeh[i];
      b.y -= b.vy;
      if (b.y < -b.r * 2) {
        b.y = height + b.r;
        b.x = Math.random() * width;
      }
      const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      g.addColorStop(0, b.warm ? `rgba(255, 208, 108, ${b.a})` : `rgba(251, 113, 133, ${b.a * 0.85})`);
      g.addColorStop(1, "rgba(255, 208, 108, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 1. Twinkling stars
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.phase += s.twinkleSpeed;
      const tw = 0.55 + 0.45 * Math.sin(s.phase);
      ctx.globalAlpha = s.a * tw;
      ctx.fillStyle = s.warm ? "#ffecc2" : "#dbeafe";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 1.5 Shooting stars
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const ss = shootingStars[i];
      const grad = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.len, ss.y - ss.len * (ss.vy / ss.vx));
      grad.addColorStop(0, `rgba(255, 245, 205, ${ss.alpha})`);
      grad.addColorStop(1, "rgba(255, 210, 120, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(ss.x - ss.len, ss.y - ss.len * (ss.vy / ss.vx));
      ctx.stroke();

      ss.x += ss.vx;
      ss.y += ss.vy;
      ss.alpha -= 0.02;
      if (ss.alpha <= 0 || ss.x > width + ss.len || ss.y > height) {
        shootingStars.splice(i, 1);
      }
    }

    // 2. Rising sky lanterns
    for (let i = lanterns.length - 1; i >= 0; i--) {
      const l = lanterns[i];
      l.phase += l.swaySpeed;
      l.y -= l.vy;
      l.x += Math.sin(l.phase) * l.swayAmp;
      drawLantern(l);
      if (l.y < -90) {
        lanterns.splice(i, 1);
        if (!l.special) spawnAmbientLantern();
      }
    }

    // 3. Rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 9) r.trail.shift();

      r.x += r.vx;
      r.y += r.vy;
      r.vy += 0.095;

      // Draw rocket trail
      for (let t = 0; t < r.trail.length; t++) {
        const pt = r.trail[t];
        ctx.globalAlpha = (t / r.trail.length) * 0.65;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.8 * (t / r.trail.length) + 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (r.y <= r.goalY || r.vy >= -0.6) {
        explodeFirework(r.x, r.y, r.palette, r.quiet);
        rockets.splice(i, 1);
      }
    }

    // 4. Expanding shockwave rings
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.r += (sw.maxR - sw.r) * 0.14 + 1.4;
      sw.alpha -= 0.02;
      ctx.globalAlpha = Math.max(0, sw.alpha);
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.stroke();
      if (sw.alpha <= 0 || sw.r >= sw.maxR) shockwaves.splice(i, 1);
    }

    // 4.5 Firework sparks
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      if (p.flash) {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * (1.8 - p.alpha));
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, "rgba(255, 220, 140, 0)");
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1.8 - p.alpha), 0, Math.PI * 2);
        ctx.fill();
      } else {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.vy += p.gravity;
        const flick = p.flicker && Math.random() > 0.72 ? 0.35 : 1;
        ctx.globalAlpha = Math.max(0, p.alpha * flick);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      p.alpha -= p.decay;
      if (p.alpha <= 0) particles.splice(i, 1);
    }

    // 5. Confetti
    for (let i = confetti.length - 1; i >= 0; i--) {
      const c = confetti[i];
      c.x += c.vx;
      c.y += c.vy;
      c.vx *= 0.985;
      c.vy += 0.14;
      c.rot += c.vRot;
      c.alpha -= c.decay;
      ctx.save();
      ctx.globalAlpha = Math.max(0, c.alpha);
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size * 0.55);
      ctx.restore();
      if (c.alpha <= 0 || c.y > height + 30) confetti.splice(i, 1);
    }

    ctx.globalAlpha = 1;

    // Periodic ambient fireworks & occasional shooting stars
    if (!prefersReducedMotion && !document.hidden) {
      autoLaunchTimer += 1;
      const interval = enteredCelebration ? 110 : 160;
      if (autoLaunchTimer >= interval) {
        autoLaunchTimer = 0;
        launchRocket(undefined, undefined, null, !enteredCelebration);
      }
      shootingStarTimer += 1;
      if (shootingStarTimer >= 360) {
        shootingStarTimer = 0;
        spawnShootingStar();
      }
    }

    requestAnimationFrame(renderFrame);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Seed initial ambient sky lanterns
  const ambientCount = width < 520 ? 6 : 10;
  for (let i = 0; i < ambientCount; i++) {
    spawnAmbientLantern(Math.random() * height);
  }
  // Launch one welcoming distant firework
  setTimeout(() => launchRocket(width * 0.25, height * 0.22, null, true), 500);
  setTimeout(() => launchRocket(width * 0.78, height * 0.2, null, true), 1100);
  requestAnimationFrame(renderFrame);

  // Tap anywhere on the night sky canvas to burst a firework!
  canvas.addEventListener("pointerdown", (e) => {
    if (enteredCelebration) ensureAudio();
    explodeFirework(e.clientX, e.clientY, null, !enteredCelebration);
    vibrate(15);
  });

  // ==========================================================================
  // ENTRY -> CELEBRATION TRANSITION
  // ==========================================================================
  function enterWithName(name) {
    visitorName = sanitizeName(name);
    safeStorageSet(STORAGE_KEY_NAME, visitorName);

    populateCelebration(visitorName);
    playEntryFanfare();
    vibrate([25, 35, 50]);

    entryScreen.classList.add("is-leaving");
    setTimeout(() => {
      entryScreen.hidden = true;
      entryScreen.classList.remove("is-leaving");

      celebrationScreen.hidden = false;
      celebrationScreen.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => {
        celebrationScreen.classList.add("is-visible");
      });

      window.scrollTo({ top: 0, behavior: "instant" });
      enteredCelebration = true;
      spawnConfettiBurst(85);
      triggerSalvo(6);
      startAmbientMelody();
      updateCountdown();
    }, 360);
  }

  entryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const candidate = isGiftMode && visitorName ? visitorName : sanitizeName(nameInput.value);
    if (!candidate) {
      entryError.textContent = "আগে তোমার নামটি এখানে দাও তো! 😊";
      entryError.hidden = false;
      inputWrap.classList.remove("is-invalid");
      void inputWrap.offsetWidth;
      inputWrap.classList.add("is-invalid");
      nameInput.focus();
      vibrate(40);
      return;
    }
    entryError.hidden = true;
    inputWrap.classList.remove("is-invalid");
    enterWithName(candidate);
  });

  nameInput.addEventListener("input", () => {
    if (!entryError.hidden && nameInput.value.trim()) {
      entryError.hidden = true;
      inputWrap.classList.remove("is-invalid");
    }
  });

  changeNameBtn.addEventListener("click", () => {
    enteredCelebration = false;
    isGiftMode = false;
    celebrationScreen.classList.remove("is-visible");
    celebrationScreen.hidden = true;
    celebrationScreen.setAttribute("aria-hidden", "true");

    entryScreen.hidden = false;
    setupEntryScreen();
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(() => nameInput.focus(), 80);
  });

  fireworkBurstBtn.addEventListener("click", () => {
    ensureAudio();
    triggerSalvo(4);
    spawnConfettiBurst(40);
    vibrate(20);
  });

  finaleBtn.addEventListener("click", () => {
    ensureAudio();
    triggerSalvo(8);
    spawnConfettiBurst(95);
    vibrate([25, 40, 25, 40, 60]);
    showToast(`আতশবাজির উৎসব শুরু হলো, ${visitorName}! 🎆`);
  });

  // ==========================================================================
  // PERSONALIZED CONTENT (WISHES, GIFTS, SHARE LINK, COUNTDOWN)
  // ==========================================================================
  function populateCelebration(name) {
    heroNameEl.textContent = name;

    if (senderName) {
      senderBanner.hidden = false;
      senderBannerText.textContent = `${senderName} তোমাকে এই বিশেষ শুভেচ্ছাটি পাঠিয়েছে`;
      footerSignoff.textContent = `ভালোবাসা ও শুভেচ্ছায় — ${senderName} (শুভ হোক তোমার ${TARGET_YEAR_BN}, ${name})`;
    } else {
      senderBanner.hidden = true;
      footerSignoff.textContent = `ভালোবাসা ও আন্তরিক শুভেচ্ছায় — শুভ হোক তোমার ${TARGET_YEAR_BN}, ${name}`;
    }

    wishIndex = 0;
    renderWish(false);

    // Populate gift cards and reset flip state
    giftMsgHealth.textContent = GIFT_MESSAGES.health(name);
    giftMsgSuccess.textContent = GIFT_MESSAGES.success(name);
    giftMsgJoy.textContent = GIFT_MESSAGES.joy(name);
    giftCards.forEach((card) => {
      card.classList.remove("is-open");
      card.setAttribute("aria-pressed", "false");
    });

    // Sky lantern counter & last remembered wish
    lanternCountBadge.textContent = `${toBn(lanternCount)}টি উড়েছে`;
    if (lastWishText) {
      lastWishNote.textContent = `সর্বশেষ ওড়ানো ফানুস: “${lastWishText}”`;
      lastWishNote.hidden = false;
    } else {
      lastWishNote.hidden = true;
    }

    // Sync resolution chip states
    syncResolutionChips();

    // Pre-fill sender name in share form with current sender (Rakib Mahamud by default)
    if (!shareFromInput.value) {
      shareFromInput.value = senderName || DEFAULT_SENDER;
    }
    updateSharePreview();
  }

  function renderWish(animate = true) {
    const list = WISH_BANK[activeMood];
    const fn = list[wishIndex % list.length];
    const fullText = fn(visitorName || "বন্ধু");
    const sig = senderName
      ? `— তোমার শুভাকাঙ্ক্ষী, ${senderName}`
      : `— শুভ নববর্ষ ${TARGET_YEAR_BN}, প্রিয় ${visitorName || "বন্ধু"}`;

    if (animate) {
      wishTextEl.classList.add("is-switching");
      setTimeout(() => {
        wishQuoteTag.textContent = MOOD_LABELS[activeMood];
        wishTextEl.textContent = fullText;
        wishTextEl.style.whiteSpace = "pre-line";
        wishSignatureEl.textContent = sig;
        wishTextEl.classList.remove("is-switching");
      }, 190);
    } else {
      wishQuoteTag.textContent = MOOD_LABELS[activeMood];
      wishTextEl.textContent = fullText;
      wishTextEl.style.whiteSpace = "pre-line";
      wishSignatureEl.textContent = sig;
    }
  }

  moodTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mood = tab.dataset.mood;
      if (mood === activeMood) return;
      activeMood = mood;
      wishIndex = 0;
      moodTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderWish(true);
      playChime(659.25, 0.032, 0.65);
    });
  });

  nextWishBtn.addEventListener("click", () => {
    wishIndex = (wishIndex + 1) % WISH_BANK[activeMood].length;
    renderWish(true);
    explodeFirework(width * (0.3 + Math.random() * 0.4), height * 0.28, FIREWORK_PALETTES[0], true);
    playChime(783.99, 0.035, 0.7);
  });

  // Copy active Bengali wish text with signature
  copyWishBtn.addEventListener("click", async () => {
    const wishCopy = `${wishTextEl.textContent}\n\n${wishSignatureEl.textContent}`;
    try {
      await navigator.clipboard.writeText(wishCopy);
      showToast("শুভেচ্ছা বার্তাটি কপি হয়েছে! 📋");
    } catch {
      const temp = document.createElement("textarea");
      temp.value = wishCopy;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand("copy");
        showToast("শুভেচ্ছা বার্তাটি কপি হয়েছে! 📋");
      } catch {
        showToast("বার্তাটি কপি করা যায়নি, আবার চেষ্টা করো।");
      }
      document.body.removeChild(temp);
    }
    playChime(783.99, 0.03, 0.55);
    vibrate(15);
  });

  // Floating emoji reaction fountain
  function launchEmojiFountain(emoji, originX, originY) {
    if (!emojiBurstLayer) return;
    const count = prefersReducedMotion ? 4 : 10;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "floating-emoji";
      el.textContent = emoji;
      el.style.left = `${originX + (Math.random() * 44 - 22)}px`;
      el.style.top = `${originY}px`;
      el.style.setProperty("--dx", `${(Math.random() - 0.5) * 140}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 42}deg`);
      el.style.animationDelay = `${i * 55}ms`;
      emojiBurstLayer.appendChild(el);
      setTimeout(() => el.remove(), 2200);
    }
  }

  reactionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const emoji = btn.dataset.emoji || "❤️";
      const rect = btn.getBoundingClientRect();
      launchEmojiFountain(emoji, rect.left + rect.width / 2, rect.top);
      ensureAudio();
      playChime(880, 0.04, 0.85);
      vibrate([15, 25]);
      showToast(`ধন্যবাদ ${visitorName}! তোমার ${emoji} পৌঁছে গেল ${senderName}-এর কাছে!`);
    });
  });

  // Gift Cards flip interaction
  giftCards.forEach((card) => {
    card.addEventListener("click", () => {
      const willOpen = !card.classList.contains("is-open");
      card.classList.toggle("is-open", willOpen);
      card.setAttribute("aria-pressed", String(willOpen));
      if (willOpen) {
        const rect = card.getBoundingClientRect();
        explodeFirework(rect.left + rect.width / 2, rect.top + rect.height / 3, FIREWORK_PALETTES[Math.floor(Math.random() * 2)], true);
        playChime(880, 0.04, 0.9);
        vibrate(20);
      }
    });
  });

  // Sky lantern wish launcher
  wishChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      lanternWishInput.value = chip.dataset.wish || "";
      lanternWishInput.focus();
    });
  });

  lanternForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const wish = sanitizeWish(lanternWishInput.value) || "সব স্বপ্ন পূরণ হোক";
    lanternCount += 1;
    lastWishText = wish;
    safeStorageSet(STORAGE_KEY_LANTERNS, lanternCount);
    safeStorageSet(STORAGE_KEY_LAST_WISH, wish);
    lanternCountBadge.textContent = `${toBn(lanternCount)}টি উড়েছে`;
    lastWishNote.textContent = `সর্বশেষ ওড়ানো ফানুস: “${wish}”`;
    lastWishNote.hidden = false;

    spawnWishLantern(wish, visitorName);
    lanternWishInput.value = "";
    playChime(587.33, 0.04, 1.3);
    setTimeout(() => playChime(880, 0.035, 1.4), 140);
    vibrate([20, 30]);
    showToast(`তোমার ফানুস আকাশে উড়েছে, ${visitorName}! 🏮`);
  });

  // 2027 Mini Resolution Picker
  function syncResolutionChips() {
    resCountBadge.textContent = `${toBn(selectedResolutions.length)}/${toBn(3)}`;
    resChips.forEach((chip) => {
      const active = selectedResolutions.includes(chip.dataset.res);
      chip.classList.toggle("is-selected", active);
      chip.setAttribute("aria-pressed", String(active));
    });
  }

  resChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const val = chip.dataset.res;
      if (!val) return;
      const idx = selectedResolutions.indexOf(val);
      if (idx >= 0) {
        selectedResolutions.splice(idx, 1);
      } else {
        if (selectedResolutions.length >= 3) {
          showToast("সর্বোচ্চ ৩টি সংকল্প বেছে নিতে পারবে! ✨");
          vibrate(30);
          return;
        }
        selectedResolutions.push(val);
        playChime(783.99, 0.035, 0.65);
      }
      safeStorageSet(STORAGE_KEY_RES, JSON.stringify(selectedResolutions));
      syncResolutionChips();
      vibrate(15);
    });
  });

  // Countdown (Dec 31 before midnight) OR Live Celebration Pill (on/after Jan 1)
  function updateCountdown() {
    const remaining = MIDNIGHT_MS - Date.now();
    if (remaining <= 0) {
      countdownPill.hidden = true;
      countdownPill.classList.remove("is-urgent");
      const elapsedSec = Math.max(0, Math.floor((Date.now() - MIDNIGHT_MS) / 1000));
      const days = Math.floor(elapsedSec / 86400);
      const hrs = Math.floor((elapsedSec % 86400) / 3600);
      const mins = Math.floor((elapsedSec % 3600) / 60);
      const secs = elapsedSec % 60;
      newYearLivePill.hidden = false;
      if (days === 0) {
        liveYearText.textContent = `${TARGET_YEAR_BN}-এর প্রথম দিন • ${toBn(pad2(hrs))}:${toBn(pad2(mins))}:${toBn(pad2(secs))} চলছে 🎉`;
      } else {
        liveYearText.textContent = `স্বাগতম ${TARGET_YEAR_BN} • দিন ${toBn(days + 1)} চলছে ✨`;
      }

      if (!midnightTriggered) {
        midnightTriggered = true;
        spawnConfettiBurst(130);
        triggerSalvo(12);
        playEntryFanfare();
        showToast(`স্বাগতম ${TARGET_YEAR_BN}! শুভ নববর্ষ ${visitorName || ""}! 🎆`);
      }
      return;
    }

    newYearLivePill.hidden = true;
    // Only show countdown within 24 hours of midnight so it's ultra relevant
    if (remaining <= 24 * 60 * 60 * 1000) {
      countdownPill.hidden = false;
      const totalSec = Math.ceil(remaining / 1000);
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      cdHours.textContent = toBn(pad2(hrs));
      cdMins.textContent = toBn(pad2(mins));
      cdSecs.textContent = toBn(pad2(secs));

      const isUrgent = totalSec <= 60;
      countdownPill.classList.toggle("is-urgent", isUrgent);
      if (totalSec <= 10 && totalSec > 0 && lastUrgentSec !== totalSec) {
        lastUrgentSec = totalSec;
        if (enteredCelebration) {
          playChime(523.25 + (10 - totalSec) * 45, 0.04, 0.55);
          explodeFirework(width * (0.2 + Math.random() * 0.6), height * 0.22, FIREWORK_PALETTES[0], true);
        }
      }
    } else {
      countdownPill.hidden = true;
      countdownPill.classList.remove("is-urgent");
    }
  }

  setInterval(updateCountdown, 1000);
  updateCountdown();

  // ==========================================================================
  // PERSONALIZED LINK SHARING
  // ==========================================================================
  function buildShareUrl() {
    const base = window.location.origin === "null"
      ? window.location.href.split("?")[0]
      : `${window.location.origin}${window.location.pathname}`;
    const params = new URLSearchParams();
    const to = sanitizeName(shareToInput.value);
    const from = sanitizeName(shareFromInput.value);
    if (to) params.set("to", to);
    if (from) params.set("from", from);
    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
  }

  function updateSharePreview() {
    const base = window.location.origin === "null"
      ? window.location.href.split("?")[0]
      : `${window.location.origin}${window.location.pathname}`;
    const to = sanitizeName(shareToInput.value);
    const from = sanitizeName(shareFromInput.value);
    const parts = [];
    if (to) parts.push(`to=${to}`);
    if (from) parts.push(`from=${from}`);
    shareLinkPreview.textContent = parts.length ? `${base}?${parts.join("&")}` : base;
  }

  shareToInput.addEventListener("input", updateSharePreview);
  shareFromInput.addEventListener("input", updateSharePreview);

  function getShareMessage() {
    const to = sanitizeName(shareToInput.value);
    const url = buildShareUrl();
    if (to) {
      return `প্রিয় ${to}, তোমার জন্য নতুন বছর ${TARGET_YEAR_BN}-এর একটি বিশেষ শুভেচ্ছা পাঠিয়েছি! ✨ লিংকে ঢুকে তোমার নাম দিয়ে খুলে দেখো:\n${url}`;
    }
    return `নতুন বছর ${TARGET_YEAR_BN}-এর শুভেচ্ছা! ✨ লিংকে ঢুকে তোমার নাম লিখে প্রবেশ করো:\n${url}`;
  }

  copyLinkBtn.addEventListener("click", async () => {
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      showToast("লিংক কপি হয়েছে! এখন বন্ধুকে পাঠিয়ে দাও 📋");
    } catch {
      const temp = document.createElement("textarea");
      temp.value = url;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand("copy");
        showToast("লিংক কপি হয়েছে! 📋");
      } catch {
        showToast("উপরের লিংকটি চেপে ধরে কপি করো।");
      }
      document.body.removeChild(temp);
    }
    vibrate(15);
  });

  whatsappShareBtn.addEventListener("click", () => {
    const text = encodeURIComponent(getShareMessage());
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  });

  nativeShareBtn.addEventListener("click", async () => {
    const url = buildShareUrl();
    const to = sanitizeName(shareToInput.value);
    const title = `শুভ নববর্ষ ${TARGET_YEAR_BN}`;
    const text = to
      ? `প্রিয় ${to}, তোমার জন্য নতুন বছরের একটি বিশেষ শুভেচ্ছা!`
      : `নতুন বছর ${TARGET_YEAR_BN}-এর শুভেচ্ছা!`;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    copyLinkBtn.click();
  });

  // ==========================================================================
  // 1080×1350 DOWNLOADABLE BENGALI GREETING CARD GENERATOR
  // ==========================================================================
  function wrapCanvasText(c, text, maxWidth) {
    const lines = [];
    const paragraphs = String(text).split("\n");
    for (const para of paragraphs) {
      const words = para.split(" ");
      let line = "";
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (c.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = word;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
    }
    return lines;
  }

  function drawCardFirework(c, cx, cy, radius, color) {
    c.save();
    for (let i = 0; i < 24; i++) {
      const angle = (Math.PI * 2 * i) / 24;
      const len = radius * (i % 2 === 0 ? 1 : 0.62);
      c.strokeStyle = color;
      c.globalAlpha = i % 2 === 0 ? 0.65 : 0.4;
      c.lineWidth = i % 2 === 0 ? 3 : 2;
      c.beginPath();
      c.moveTo(cx + Math.cos(angle) * 14, cy + Math.sin(angle) * 14);
      c.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
      c.stroke();
    }
    const g = c.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.65);
    g.addColorStop(0, "rgba(255, 240, 185, 0.35)");
    g.addColorStop(1, "rgba(255, 240, 185, 0)");
    c.globalAlpha = 1;
    c.fillStyle = g;
    c.beginPath();
    c.arc(cx, cy, radius * 0.65, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawCardLantern(c, cx, cy, s) {
    c.save();
    c.translate(cx, cy);
    c.scale(s, s);
    const halo = c.createRadialGradient(0, -10, 4, 0, -10, 62);
    halo.addColorStop(0, "rgba(255, 224, 140, 0.5)");
    halo.addColorStop(1, "rgba(255, 180, 50, 0)");
    c.fillStyle = halo;
    c.beginPath();
    c.arc(0, -10, 62, 0, Math.PI * 2);
    c.fill();

    const grad = c.createLinearGradient(0, -36, 0, 20);
    grad.addColorStop(0, "#fff5c8");
    grad.addColorStop(0.55, "#ffb638");
    grad.addColorStop(1, "#c84624");
    c.fillStyle = grad;
    c.beginPath();
    c.moveTo(-20, -30);
    c.quadraticCurveTo(0, -42, 20, -30);
    c.lineTo(15, 14);
    c.quadraticCurveTo(0, 22, -15, 14);
    c.closePath();
    c.fill();
    c.restore();
  }

  async function generateGreetingCardDataUrl(ratio = cardRatio) {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const t = getActiveTheme();
    const isStory = ratio === "story";
    const W = 1080;
    const H = isStory ? 1920 : 1350;
    const yOff = isStory ? 210 : 0;
    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const c = off.getContext("2d");

    // Rich themed midnight gradient
    const bg = c.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, t.bgStops[0]);
    bg.addColorStop(0.5, t.bgStops[1]);
    bg.addColorStop(0.84, t.bgStops[2]);
    bg.addColorStop(1, t.bgStops[3]);
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);

    // Subtle stars
    for (let i = 0; i < (isStory ? 190 : 140); i++) {
      c.globalAlpha = 0.2 + Math.random() * 0.65;
      c.fillStyle = i % 3 === 0 ? t.accentSoft : "#ffffff";
      c.beginPath();
      c.arc(Math.random() * W, Math.random() * H * 0.82, Math.random() * 2.4 + 0.6, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;

    // Subtle golden alpona halo behind hero year
    c.save();
    c.translate(W / 2, 345 + yOff);
    c.strokeStyle = "rgba(255, 224, 148, 0.17)";
    c.lineWidth = 2;
    c.setLineDash([8, 12]);
    c.beginPath();
    c.arc(0, 0, 215, 0, Math.PI * 2);
    c.stroke();
    c.setLineDash([]);
    c.strokeStyle = "rgba(255, 224, 148, 0.11)";
    c.beginPath();
    c.arc(0, 0, 175, 0, Math.PI * 2);
    c.stroke();
    c.restore();

    // Soft bokeh circles
    for (let i = 0; i < 16; i++) {
      const bx = 90 + Math.random() * (W - 180);
      const by = 110 + Math.random() * (H - 220);
      const br = 24 + Math.random() * 48;
      const bgOrb = c.createRadialGradient(bx, by, 0, bx, by, br);
      bgOrb.addColorStop(0, "rgba(255, 208, 108, 0.085)");
      bgOrb.addColorStop(1, "rgba(255, 208, 108, 0)");
      c.fillStyle = bgOrb;
      c.beginPath();
      c.arc(bx, by, br, 0, Math.PI * 2);
      c.fill();
    }

    // Subtle bottom skyline silhouette inside the card
    c.save();
    c.fillStyle = "rgba(4, 7, 20, 0.55)";
    const baseLine = H - 50;
    c.beginPath();
    c.moveTo(48, baseLine);
    c.lineTo(48, baseLine - 48);
    c.lineTo(130, baseLine - 48);
    c.lineTo(130, baseLine - 82);
    c.lineTo(165, baseLine - 108);
    c.lineTo(200, baseLine - 82);
    c.lineTo(200, baseLine - 56);
    c.lineTo(340, baseLine - 56);
    c.lineTo(340, baseLine - 94);
    c.lineTo(420, baseLine - 94);
    c.lineTo(420, baseLine - 50);
    c.lineTo(660, baseLine - 50);
    c.lineTo(660, baseLine - 86);
    c.lineTo(760, baseLine - 86);
    c.lineTo(760, baseLine - 58);
    c.lineTo(890, baseLine - 58);
    c.lineTo(890, baseLine - 98);
    c.lineTo(950, baseLine - 98);
    c.lineTo(950, baseLine - 52);
    c.lineTo(W - 48, baseLine - 52);
    c.lineTo(W - 48, baseLine);
    c.closePath();
    c.fill();
    c.restore();

    // Fireworks & lanterns (cleanly around the central card area)
    drawCardFirework(c, 190, 225 + (isStory ? 90 : 0), 125, t.fireworks[0][1]);
    drawCardFirework(c, 900, 245 + (isStory ? 110 : 0), 140, t.fireworks[1][1]);
    drawCardFirework(c, 935, H - 150, 68, t.fireworks[3] ? t.fireworks[3][1] : "#6ee7b7");
    drawCardLantern(c, 145, 480 + yOff, 0.85);
    drawCardLantern(c, 935, 465 + yOff, 1.0);
    drawCardLantern(c, 150, H - 170, 0.68);

    // Double ornate border
    c.strokeStyle = "rgba(255, 224, 148, 0.45)";
    c.lineWidth = 3;
    roundRectPath(c, 48, 48, W - 96, H - 96, 36);
    c.stroke();
    c.strokeStyle = "rgba(255, 224, 148, 0.22)";
    c.lineWidth = 1.5;
    roundRectPath(c, 68, 68, W - 136, H - 136, 26);
    c.stroke();

    // Kicker
    c.textAlign = "center";
    c.fillStyle = t.accentSoft;
    c.font = '600 32px "Cormorant Garamond", Georgia, serif';
    c.fillText("✦   HAPPY NEW YEAR   ✦", W / 2, 185 + yOff);

    // Hero year
    const yearGrad = c.createLinearGradient(260, 220 + yOff, 820, 420 + yOff);
    yearGrad.addColorStop(0, t.accentSoft);
    yearGrad.addColorStop(0.5, t.accent);
    yearGrad.addColorStop(1, t.accentEnd);
    c.fillStyle = yearGrad;
    c.font = '400 220px "Tiro Bangla", "Hind Siliguri", serif';
    c.fillText(TARGET_YEAR_BN, W / 2, 415 + yOff);

    // Personalized greeting
    const name = visitorName || "বন্ধু";
    c.fillStyle = "#dfd0b8";
    c.font = '500 44px "Hind Siliguri", sans-serif';
    c.fillText(`প্রিয় ${name},`, W / 2, 535 + yOff);

    c.fillStyle = "#fff8ed";
    c.font = '400 72px "Tiro Bangla", "Hind Siliguri", serif';
    c.fillText(`শুভ নববর্ষ ${TARGET_YEAR_BN}!`, W / 2, 632 + yOff);

    // Translucent wish box
    const boxY = 695 + yOff;
    const boxH = selectedResolutions.length ? 330 : 370;
    c.fillStyle = "rgba(11, 17, 40, 0.82)";
    c.strokeStyle = "rgba(255, 224, 148, 0.42)";
    c.lineWidth = 2;
    roundRectPath(c, 118, boxY, W - 236, boxH, 28);
    c.fill();
    c.stroke();

    // Active wish message
    const wishRaw = WISH_BANK[activeMood][wishIndex % WISH_BANK[activeMood].length](name);
    c.fillStyle = "#fff5e4";
    c.font = `400 ${selectedResolutions.length ? 35 : 38}px "Tiro Bangla", "Hind Siliguri", serif`;
    const lines = wrapCanvasText(c, wishRaw, W - 320);
    const lineHeight = selectedResolutions.length ? 52 : 58;
    const totalH = lines.length * lineHeight;
    let textY = boxY + (boxH - totalH) / 2 + (selectedResolutions.length ? 34 : 38);
    for (const line of lines) {
      c.fillText(line, W / 2, textY);
      textY += lineHeight;
    }

    // Optional selected 2027 resolutions pill row (clamped cleanly inside border)
    if (selectedResolutions.length) {
      const resY = boxY + boxH + 62;
      c.fillStyle = t.accentSoft;
      c.font = '600 24px "Hind Siliguri", sans-serif';
      c.fillText(`✦ ${TARGET_YEAR_BN}-এর সংকল্প: ${selectedResolutions.join(" • ")}`, W / 2, resY, W - 170);
    }

    // Footer signature
    const signY = H - (isStory ? 260 : 175);
    const signText = senderName
      ? `ভালোবাসা ও শুভেচ্ছায় — ${senderName}`
      : `ভালোবাসা ও আন্তরিক শুভেচ্ছায়`;
    c.fillStyle = t.accentSoft;
    c.font = '600 34px "Hind Siliguri", sans-serif';
    c.fillText(signText, W / 2, signY);

    c.fillStyle = "rgba(223, 208, 184, 0.72)";
    c.font = '400 24px "Hind Siliguri", sans-serif';
    c.fillText(`নতুন বছর ${TARGET_YEAR_BN} • সুখ, শান্তি ও স্বপ্নপূরণের বছর`, W / 2, signY + 54);

    return off.toDataURL("image/png");
  }

  async function refreshModalCard(ratio = cardRatio) {
    cardRatio = ratio;
    ratioTabs.forEach((t) => {
      const active = t.dataset.ratio === ratio;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    lastCardDataUrl = await generateGreetingCardDataUrl(ratio);
    cardPreviewImg.src = lastCardDataUrl;
    cardModalDownload.href = lastCardDataUrl;
    cardModalDownload.setAttribute("download", `shubho-noboborsho-${TARGET_YEAR}-${ratio}.png`);
  }

  downloadCardBtn.addEventListener("click", async () => {
    downloadCardBtn.disabled = true;
    const oldText = downloadCardBtn.firstElementChild.textContent;
    downloadCardBtn.firstElementChild.textContent = "কার্ড তৈরি হচ্ছে...";
    try {
      await refreshModalCard(cardRatio);
      cardModal.hidden = false;
      document.body.classList.add("modal-open");
      playChime(659.25, 0.04, 0.9);
    } catch {
      showToast("কার্ড তৈরি করতে সমস্যা হয়েছে, আবার চেষ্টা করো।");
    } finally {
      downloadCardBtn.disabled = false;
      downloadCardBtn.firstElementChild.textContent = oldText;
    }
  });

  ratioTabs.forEach((tab) => {
    tab.addEventListener("click", async () => {
      if (tab.dataset.ratio === cardRatio) return;
      try {
        await refreshModalCard(tab.dataset.ratio);
        playChime(783.99, 0.028, 0.5);
      } catch {}
    });
  });

  cardModalShare.addEventListener("click", async () => {
    if (!lastCardDataUrl) return;
    try {
      const res = await fetch(lastCardDataUrl);
      const blob = await res.blob();
      const file = new File([blob], `shubho-noboborsho-${TARGET_YEAR}-${cardRatio}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `শুভ নববর্ষ ${TARGET_YEAR_BN}`,
          text: `${senderName}-এর পক্ষ থেকে নতুন বছর ${TARGET_YEAR_BN}-এর শুভেচ্ছা!`,
        });
        return;
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
    cardModalDownload.click();
    showToast("ইমেজটি সেভ করা হচ্ছে—এখন যেকোনো জায়গায় শেয়ার করো! 📸");
  });

  function closeCardModal() {
    cardModal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  cardModalClose.addEventListener("click", closeCardModal);
  cardModal.querySelector("[data-close-modal]").addEventListener("click", closeCardModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !cardModal.hidden) closeCardModal();
  });
})();
