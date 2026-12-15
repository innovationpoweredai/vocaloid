/* ==========================================================================
   twintail.in (vocaloid.in) — 50 Modular Features Engine
   Zero-dependency ES6 module; safe across all 8 static pages.
   ========================================================================== */
(function () {
  "use strict";

  const FALLBACK_IMG = "assets/images/twintail-album.jpg";

  const FEATURE_CATALOG = [
    { id: 1, cat: "Navigation", name: "Top Scroll Progress Bar", desc: "Real-time reading progress indicator along the top edge." },
    { id: 2, cat: "Navigation", name: "Command Palette (Ctrl+K / / )", desc: "Instant keyboard launcher for pages, characters, glossary, and tools." },
    { id: 3, cat: "Navigation", name: "Back-to-Top Floating Pill", desc: "One-click smooth scroll back to top after scrolling 320px." },
    { id: 4, cat: "Theming", name: "4-Theme Switcher", desc: "Switch between Sakura Pink, Miku Cyan, Midnight Synth, and High Contrast." },
    { id: 5, cat: "Accessibility", name: "Font Size Scale (A- / A / A+)", desc: "Persisted reading size multiplier across all site pages." },
    { id: 6, cat: "Accessibility", name: "Reduced-Motion Override", desc: "Pause animations and transitions globally with one click." },
    { id: 7, cat: "UI", name: "Toast Notification Stack", desc: "Non-blocking live feedback for copies, theme switches, and synth actions." },
    { id: 8, cat: "Branding", name: "Floating Miku Mascot Companion", desc: "Collapsible mascot dock with Vocaloid trivia and quick actions." },
    { id: 9, cat: "Accessibility", name: "Keyboard Shortcuts Modal (?)", desc: "Interactive cheat-sheet for global and synth hotkeys." },
    { id: 10, cat: "Navigation", name: "Global Quick-Nav Pill Bar", desc: "Cross-links all 8 pages from any screen, including Bot and Music Player." },
    { id: 11, cat: "Live", name: "Live IST Clock Pill", desc: "Real-time Asia/Kolkata clock synced for Indian community meetups." },
    { id: 12, cat: "Resilience", name: "Offline / Network Banner", desc: "Graceful live banner if visitor internet connectivity drops." },
    { id: 13, cat: "Synth", name: "Web Audio Mini-Synth (C4–C5)", desc: "13-key polyphonic synthesizer playable via mouse, touch, or keyboard." },
    { id: 14, cat: "Synth", name: "4 Voice Synth Presets", desc: "Miku Sine-Lead, Rin Chiptune Square, Luka Warm Saw, Kaito Soft Triangle." },
    { id: 15, cat: "Synth", name: "Octave Switcher (-1 / 0 / +1)", desc: "Shift playable synth range across C3 to C6." },
    { id: 16, cat: "Synth", name: "Demo Riff Sequencer", desc: "One-click playable synth riffs including Twintail Anthem and Arpeggio." },
    { id: 17, cat: "Synth", name: "Canvas Audio Visualizer", desc: "Real-time glowing bar/waveform canvas reactive to synth playback." },
    { id: 18, cat: "Music", name: "Tap-Tempo BPM Calculator", desc: "Tap rhythmically to measure any song's BPM live." },
    { id: 19, cat: "Music", name: "Web Audio Metronome", desc: "Adjustable 60–200 BPM click track synced to tap tempo." },
    { id: 20, cat: "Synth", name: "4-Pad Anime Chord Matrix", desc: "Instant I–V–vi–IV chord progression pads for jamming." },
    { id: 21, cat: "Synth", name: "Live Vibrato / Pitch Modulation", desc: "Adjustable LFO vibrato depth for expressive synth leads." },
    { id: 22, cat: "Synth", name: "Step Note Recorder & Replay", desc: "Records your played synth notes and replays them on demand." },
    { id: 23, cat: "Catalog", name: "Virtual Singer Roster (6 Cards)", desc: "Profiles for Miku, Rin & Len, Luka, KAITO, MEIKO, and Kasane Teto." },
    { id: 24, cat: "Catalog", name: "Roster Engine & Era Filters", desc: "Filter singers by Crypton, UTAU/SynthV, Classic V1–V2, and Modern." },
    { id: 25, cat: "Catalog", name: "Voice-Tone Motif Preview", desc: "Plays a unique Web Audio signature chime for each virtual singer." },
    { id: 26, cat: "Personalization", name: "Favorites / Bookmark System", desc: "Save favorite virtual singers and tracks to localStorage." },
    { id: 27, cat: "Music", name: "Essential Listening Showcase", desc: "Curated searchable tracks tagged by mood (Energy, Chill, Rock, Electro)." },
    { id: 28, cat: "Knowledge", name: "Searchable Vocaloid Glossary", desc: "Instant search over VOCALOID, UTAU, SynthV, Piapro, MMD, and Producer terms." },
    { id: 29, cat: "Interactive", name: "Vocaloid Trivia Quiz + Best Score", desc: "5-question challenge with persisted local high-score tracking." },
    { id: 30, cat: "Creative", name: "Random Synth Prompt Wheel", desc: "Generates random BPM, musical key, and track mood inspiration." },
    { id: 31, cat: "Community", name: "Animated Community Stats Strip", desc: "Highlights community pages, virtual singers, events, and tools." },
    { id: 32, cat: "Community", name: "Track / Art Submission Formatter", desc: "Formats clean Discord showcase posts and copies to clipboard." },
    { id: 33, cat: "Community", name: "Live Community Poll", desc: "Vote on next listening night themes with persisted progress bars." },
    { id: 34, cat: "Social", name: "One-Click Page & Link Share", desc: "Uses native Web Share API with clean clipboard fallback." },
    { id: 35, cat: "Knowledge", name: "FAQ Live Filter Integration", desc: "Instant filtering over existing FAQ sections when present." },
    { id: 36, cat: "Global", name: "JST / UTC / EST to IST Converter", desc: "Convert international Vocaloid concert times straight to IST." },
    { id: 37, cat: "Gallery", name: "14-Piece Curated Artwork Gallery", desc: "Showcases user uploads, custom illustrations, and online artworks." },
    { id: 38, cat: "Gallery", name: "Artwork Category Filters", desc: "Filter artworks by Mascot, Concerts, Studio, and Community." },
    { id: 39, cat: "Gallery", name: "Keyboard Lightbox + Zoom", desc: "Inspect full-res art with Left/Right arrows, Zoom, and Esc." },
    { id: 40, cat: "Performance", name: "Lazy-Loading & Broken-Img Fallback", desc: "Auto lazy-loading plus graceful local artwork fallback on image errors." },
    { id: 41, cat: "Design", name: "Click-to-Copy Brand Palette", desc: "Copy Twintail & Miku hex colors (#d92570, #00f2ea, #ff9933, #138808)." },
    { id: 42, cat: "Events", name: "Monday Music Night Countdown", desc: "Live Days/Hours/Minutes/Seconds timer to next 8:00 PM IST session." },
    { id: 43, cat: "Events", name: ".ICS Calendar Invite Generator", desc: "Downloads a real calendar event file for Monday Music Night." },
    { id: 44, cat: "Community", name: "Quick Discord & Posting Tips", desc: "Surfaces community etiquette and quick links alongside discussions." },
    { id: 45, cat: "Branding", name: "Custom Tricolor Favicon Everywhere", desc: "Unified favicon.webp icon across all HTML pages and callback." },
    { id: 46, cat: "SEO", name: "Fixed Hero Banner & OG Previews", desc: "Wired hero-banner.webp to repair missing hero.png metadata." },
    { id: 47, cat: "PWA", name: "Web App Manifest (manifest.webmanifest)", desc: "Enables mobile home-screen install and app shortcuts." },
    { id: 48, cat: "Music", name: "Music Player Queue Presets & Status", desc: "Enhances musicplay.html with quick preset chips and live feedback." },
    { id: 49, cat: "Print", name: "Print-Optimized Stylesheet", desc: "Clean ink-friendly layout when printing Terms, Bot docs, or Guides." },
    { id: 50, cat: "Accessibility", name: "Skip-Link & 50-Feature Explorer", desc: "Keyboard skip-to-content plus interactive catalog of all 50 tools." }
  ];

  const ARTWORKS = [
    { id: "art-hero", cat: "Mascot & Brand", title: "Classroom Miku — Hero Banner", source: "Twintail Upload", src: "assets/images/hero-banner.webp" },
    { id: "art-mascot", cat: "Mascot & Brand", title: "Miku Mascot Cutout", source: "Twintail Upload", src: "assets/images/mascot-miku.webp" },
    { id: "art-crest", cat: "Mascot & Brand", title: "Twintail India Tricolor Crest", source: "Twintail Favicon", src: "assets/images/favicon.webp" },
    { id: "art-stage", cat: "Concerts & Stage", title: "Holographic Mandala Stage", source: "Twintail Original", src: "assets/images/stage-concert.jpg" },
    { id: "art-studio", cat: "Studio & Synth", title: "Dusk Vocaloid Producer Desk", source: "Twintail Original", src: "assets/images/synth-studio.jpg" },
    { id: "art-album", cat: "Mascot & Brand", title: "Twintail Editorial Cover", source: "Twintail Original", src: "assets/images/twintail-album.jpg" },
    { id: "art-ac1", cat: "Concerts & Stage", title: "Starlight Virtual Stage", source: "AlphaCoders Archive", src: "https://images8.alphacoders.com/908/thumb-1920-908218.jpg" },
    { id: "art-ac2", cat: "Studio & Synth", title: "Cyan Horizon Portrait", source: "AlphaCoders Archive", src: "https://images2.alphacoders.com/130/thumb-1920-1309213.png" },
    { id: "art-ac3", cat: "Concerts & Stage", title: "Neon Frequency Live", source: "AlphaCoders Archive", src: "https://images.alphacoders.com/787/thumb-1920-787153.jpg" },
    { id: "art-ac4", cat: "Studio & Synth", title: "Electric Harmony Keyvisual", source: "AlphaCoders Archive", src: "https://images2.alphacoders.com/131/thumb-1920-1314842.jpg" },
    { id: "art-ev1", cat: "Community Nights", title: "Monday Listening Night Poster", source: "Twintail Archive", src: "https://iili.io/fPZO8Je.png" },
    { id: "art-hl1", cat: "Community Nights", title: "Listening Night Capture #1", source: "Twintail Archive", src: "https://iili.io/fPpEykG.jpg" },
    { id: "art-hl2", cat: "Community Nights", title: "Listening Night Capture #2", source: "Twintail Archive", src: "https://iili.io/fPphdfp.jpg" },
    { id: "art-hl3", cat: "Community Nights", title: "Listening Night Capture #3", source: "Twintail Archive", src: "https://iili.io/fPpNYmX.jpg" }
  ];

  const CHARACTERS = [
    { id: "miku", name: "Hatsune Miku", group: "Crypton", era: "Classic V1–V2", year: "2007", color: "#39c5bb", bpm: "130–175 BPM", img: "assets/images/mascot-miku.webp", notes: [523.25, 659.25, 783.99, 1046.5], desc: "Iconic turquoise twintail virtual singer powering pop, rock, and electronic hits." },
    { id: "rinlen", name: "Kagamine Rin & Len", group: "Crypton", era: "Classic V1–V2", year: "2007", color: "#ffa500", bpm: "140–190 BPM", img: "assets/images/stage-concert.jpg", notes: [587.33, 739.99, 880.0], desc: "Energetic twin vocal duo known for fast rock, chiptune, and dramatic duets." },
    { id: "luka", name: "Megurine Luka", group: "Crypton", era: "Classic V1–V2", year: "2009", color: "#f472b6", bpm: "95–135 BPM", img: "https://images2.alphacoders.com/130/thumb-1920-1309213.png", notes: [440.0, 554.37, 659.25], desc: "Bilingual Japanese/English voicebank famed for jazz, city-pop, and emotional ballads." },
    { id: "kaito", name: "KAITO", group: "Crypton", era: "Classic V1–V2", year: "2006", color: "#2563eb", bpm: "100–145 BPM", img: "https://images8.alphacoders.com/908/thumb-1920-908218.jpg", notes: [329.63, 392.0, 493.88], desc: "Warm male vocal synthesis pioneer from classic ballad to symphonic rock." },
    { id: "meiko", name: "MEIKO", group: "Crypton", era: "Classic V1–V2", year: "2004", color: "#dc2626", bpm: "110–150 BPM", img: "https://images.alphacoders.com/787/thumb-1920-787153.jpg", notes: [349.23, 440.0, 523.25], desc: "Trailblazing Japanese VOCALOID vocalist with punchy rock and acoustic power." },
    { id: "teto", name: "Kasane Teto", group: "UTAU / SynthV", era: "Modern", year: "2008 / 2023", color: "#e11d48", bpm: "135–185 BPM", img: "assets/images/synth-studio.jpg", notes: [493.88, 622.25, 739.99], desc: "Beloved UTAU chimera icon reborn with ultra-expressive Synthesizer V AI vocals." }
  ];

  const TRACKS = [
    { id: "t1", title: "Cyber Monsoon (Community Vibe)", artist: "twintail.in Rotation", mood: "Electronic", bpm: "148 BPM", query: "Hatsune Miku electronic mix" },
    { id: "t2", title: "Senbonzakura Classic", artist: "Kurousa-P feat. Miku", mood: "High Energy", bpm: "154 BPM", query: "Senbonzakura Hatsune Miku" },
    { id: "t3", title: "Meltdown / Roshin Yuukai", artist: "iroha(sasaki) feat. Rin", mood: "Rock", bpm: "160 BPM", query: "Roshin Yuukai Kagamine Rin" },
    { id: "t4", title: "Just Be Friends", artist: "Dixie Flatline feat. Luka", mood: "Chill / Lo-Fi", bpm: "126 BPM", query: "Just Be Friends Megurine Luka" },
    { id: "t5", title: "World Is Mine", artist: "ryo (supercell) feat. Miku", mood: "High Energy", bpm: "165 BPM", query: "World is Mine Hatsune Miku" },
    { id: "t6", title: "Monochrome Dusk Session", artist: "Monday Night Picks", mood: "Chill / Lo-Fi", bpm: "96 BPM", query: "Vocaloid chill lofi mix" }
  ];

  const GLOSSARY = [
    { term: "VOCALOID", def: "Yamaha's singing voice synthesizer engine allowing producers to type lyrics and melodies for virtual singers." },
    { term: "UTAU", def: "Freeware Japanese singing synthesizer tool famous for community-recorded voicebanks like Kasane Teto." },
    { term: "Synthesizer V", def: "Modern cross-platform AI vocal synth by Dreamtonics delivering hyper-natural pitch and breath control." },
    { term: "Producer (-P)", def: "Honorific suffix added to Vocaloid song creators' names (e.g., ryo-P, Deco*27, Mitchie M)." },
    { term: "Piapro", def: "Crypton Future Media's creative platform for sharing CC BY-NC Vocaloid music, lyrics, and illustrations." },
    { term: "Tuning", def: "Editing pitch bends, vibrato, and dynamics in the DAW/piano roll so a synthetic voice sounds expressive." },
    { term: "MMD (MikuMikuDance)", def: "Free 3D animation software widely used by fans to choreograph music videos for virtual singers." },
    { term: "Voicebank (VB)", def: "Recorded phonetic audio library representing a specific character's singing tone and language." }
  ];

  const QUIZ_BANK = [
    { q: "Which year was Hatsune Miku originally released for VOCALOID2?", opts: ["2004", "2007", "2010", "2013"], ans: 1 },
    { q: "Which virtual singer famously started as an April Fools' UTAU voicebank before getting a Synthesizer V AI bank?", opts: ["Megurine Luka", "MEIKO", "Kasane Teto", "IA"], ans: 2 },
    { q: "What does the '-P' suffix after a Vocaloid artist's name usually stand for?", opts: ["Performer", "Producer", "Piano", "Piapro"], ans: 1 },
    { q: "When does twintail.in host its weekly Discord listening session?", opts: ["Monday 8:00 PM IST", "Friday 5:00 PM IST", "Sunday 9:00 AM IST", "Wednesday Midnight IST"], ans: 0 },
    { q: "Which Crypton voicebank was the first bilingual Japanese + English VOCALOID2 release?", opts: ["KAITO", "Kagamine Len", "Megurine Luka", "Hatsune Miku"], ans: 2 }
  ];

  const MASCOT_TIPS = [
    "Press Ctrl+K (or /) anywhere on twintail.in to open the Command Palette!",
    "Tap keys A through K on your keyboard to play the Mini Vocaloid Synth!",
    "Monday Music Nights run every Monday at 8:00 PM IST on our Discord.",
    "Press ? anytime to view all keyboard shortcuts.",
    "Try switching between Sakura Pink, Miku Cyan, Midnight Synth, and High Contrast themes!"
  ];

  const PALETTE_SWATCHES = [
    { name: "Twintail Pink", hex: "#d92570" },
    { name: "Miku Cyan", hex: "#00f2ea" },
    { name: "Deep Ink", hex: "#27121d" },
    { name: "Manga Paper", hex: "#fff8f4" },
    { name: "India Saffron", hex: "#ff9933" },
    { name: "India Green", hex: "#138808" }
  ];

  const NAV_PAGES = [
    { label: "Home", href: "index.html" },
    { label: "Events", href: "events.html" },
    { label: "Highlights", href: "highlights.html" },
    { label: "Community", href: "community.html" },
    { label: "Music", href: "musicplay.html" },
    { label: "Bot ToS", href: "bot.html" },
    { label: "Mobile", href: "mobile.html" },
    { label: "T&C", href: "t&c.html" }
  ];

  /* ---------------- Storage Helpers ---------------- */
  function lsGet(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch (_) {
      return fallback;
    }
  }

  function lsSet(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  /* ---------------- Toast System (Feature #7) ---------------- */
  function toast(msg) {
    let stack = document.getElementById("tw-toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "tw-toast-stack";
      document.body.appendChild(stack);
    }
    const el = document.createElement("div");
    el.className = "tw-toast";
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(function () {
      el.remove();
    }, 2600);
  }

  /* ---------------- Theme, Scale, Reduced Motion (#4, #5, #6) ---------------- */
  const THEMES = ["sakura", "cyan", "midnight", "contrast"];
  function applyTheme(theme) {
    const t = THEMES.includes(theme) ? theme : "sakura";
    if (t === "sakura") document.documentElement.removeAttribute("data-tw-theme");
    else document.documentElement.setAttribute("data-tw-theme", t);
    lsSet("tw_theme", t);
    document.querySelectorAll("[data-tw-set-theme]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-tw-set-theme") === t);
    });
  }

  function applyScale(scale) {
    const s = ["sm", "md", "lg"].includes(scale) ? scale : "md";
    document.documentElement.setAttribute("data-tw-scale", s);
    lsSet("tw_scale", s);
    document.querySelectorAll("[data-tw-set-scale]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-tw-set-scale") === s);
    });
  }

  function applyMotion(reduced) {
    if (reduced) document.documentElement.setAttribute("data-tw-reduced-motion", "1");
    else document.documentElement.removeAttribute("data-tw-reduced-motion");
    lsSet("tw_reduced_motion", !!reduced);
    const btn = document.getElementById("tw-motion-btn");
    if (btn) btn.classList.toggle("is-active", !!reduced);
  }

  /* ---------------- Web Audio Synth Engine (#13-#22, #25) ---------------- */
  let audioCtx = null;
  let analyser = null;
  let synthWave = "sine";
  let octaveOffset = 0;
  let vibratoDepth = 4;
  let recordedNotes = [];
  let isRecording = false;
  let metroTimer = null;
  let tapTimes = [];
  let currentBpm = 135;

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      analyser.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playFreq(freq, dur, waveOverride) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = waveOverride || synthWave;
    osc.frequency.setValueAtTime(freq, now);

    if (vibratoDepth > 0) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 5.5;
      lfoGain.gain.value = vibratoDepth;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(now);
      lfo.stop(now + (dur || 0.35));
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (dur || 0.35));
    osc.connect(gain);
    gain.connect(analyser || ctx.destination);
    osc.start(now);
    osc.stop(now + (dur || 0.36));

    if (isRecording) {
      recordedNotes.push({ freq: freq, delay: recordedNotes.length * 220 });
    }
  }

  function playMotif(freqs) {
    freqs.forEach(function (f, i) {
      setTimeout(function () { playFreq(f, 0.28); }, i * 160);
    });
  }

  function startVisualizerLoop() {
    const canvas = document.getElementById("tw-synth-canvas");
    if (!canvas) return;
    const c = canvas.getContext("2d");
    function draw() {
      requestAnimationFrame(draw);
      const w = canvas.width;
      const h = canvas.height;
      c.fillStyle = "#07080d";
      c.fillRect(0, 0, w, h);
      if (!analyser) {
        c.fillStyle = "rgba(0,242,234,0.28)";
        for (let i = 0; i < 24; i++) {
          const bh = 8 + Math.sin(Date.now() * 0.003 + i * 0.4) * 5;
          c.fillRect(i * (w / 24) + 2, h - bh - 4, w / 24 - 4, bh);
        }
        return;
      }
      const data = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(data);
      const step = Math.max(1, Math.floor(data.length / 28));
      for (let i = 0; i < 28; i++) {
        const val = data[i * step] || 0;
        const barH = Math.max(6, (val / 255) * (h - 14));
        c.fillStyle = i % 2 === 0 ? "#d92570" : "#00f2ea";
        c.fillRect(i * (w / 28) + 2, h - barH - 4, w / 28 - 4, barH);
      }
    }
    draw();
  }

  /* ---------------- Countdown & ICS (#42, #43) ---------------- */
  function getNextMonday8PMIST() {
    const now = new Date();
    const istOffsetMin = 330;
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const istNow = new Date(utcMs + istOffsetMin * 60000);
    const day = istNow.getDay(); // 1 = Monday
    let daysUntil = (1 - day + 7) % 7;
    if (daysUntil === 0 && istNow.getHours() >= 21) daysUntil = 7;
    const targetIST = new Date(istNow);
    targetIST.setDate(istNow.getDate() + daysUntil);
    targetIST.setHours(20, 0, 0, 0);
    const diffMs = targetIST.getTime() - istNow.getTime();
    return { diffMs: Math.max(0, diffMs), targetIST: targetIST };
  }

  function formatCountdownParts(ms) {
    const totalSec = Math.floor(ms / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return { d: d, h: h, m: m, s: s };
  }

  function downloadICS() {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//twintail.in//Monday Music Night//EN",
      "BEGIN:VEVENT",
      "SUMMARY:Monday Music Night | twintail.in",
      "DESCRIPTION:Weekly Indian Vocaloid & Virtual Singer Discord listening session at 8:00 PM IST.",
      "LOCATION:https://discord.gg/3jhAzkhpvz",
      "RRULE:FREQ=WEEKLY;BYDAY=MO",
      "DTSTART;TZID=Asia/Kolkata:20261221T200000",
      "DURATION:PT1H",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "twintail-monday-music-night.ics";
    a.click();
    toast("Downloaded .ics calendar invite!");
  }

  /* ---------------- Lightbox Modal (#39) ---------------- */
  let lbIndex = 0;
  function openLightbox(idx) {
    lbIndex = ((idx % ARTWORKS.length) + ARTWORKS.length) % ARTWORKS.length;
    const item = ARTWORKS[lbIndex];
    const modal = document.getElementById("tw-lightbox-modal");
    if (!modal) return;
    const img = modal.querySelector("img");
    img.src = item.src;
    img.alt = item.title;
    img.classList.remove("is-zoomed");
    modal.querySelector("#tw-lb-title").textContent = item.title + " — " + item.source;
    openModal("tw-lightbox-modal");
  }

  /* ---------------- Modals (#2, #9, #32, #39, #50) ---------------- */
  function openModal(id) {
    document.querySelectorAll(".tw-modal-backdrop").forEach(function (m) {
      m.classList.remove("is-open");
    });
    const el = document.getElementById(id);
    if (el) {
      el.classList.add("is-open");
      document.body.classList.add("tw-modal-open");
      const inp = el.querySelector("input");
      if (inp) setTimeout(function () { inp.focus(); }, 30);
    }
  }

  function closeAllModals() {
    document.querySelectorAll(".tw-modal-backdrop").forEach(function (m) {
      m.classList.remove("is-open");
    });
    document.body.classList.remove("tw-modal-open");
  }

  function renderCmdResults(query) {
    const list = document.getElementById("tw-cmd-list");
    if (!list) return;
    const q = (query || "").trim().toLowerCase();
    const items = [];
    NAV_PAGES.forEach(function (p) {
      items.push({ title: "Go to " + p.label, tag: "Page", act: function () { window.location.href = p.href; } });
    });
    CHARACTERS.forEach(function (c) {
      items.push({ title: c.name + " (" + c.group + ")", tag: "Singer", act: function () { playMotif(c.notes); toast("Playing " + c.name + " motif"); } });
    });
    FEATURE_CATALOG.forEach(function (f) {
      items.push({ title: "#" + f.id + " " + f.name, tag: f.cat, act: function () { closeAllModals(); openModal("tw-catalog-modal"); } });
    });
    items.push({ title: "Cycle Visual Theme (Sakura / Cyan / Midnight / Contrast)", tag: "Theme", act: function () {
      const cur = lsGet("tw_theme", "sakura");
      const nxt = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
      applyTheme(nxt);
      toast("Theme: " + nxt);
    }});
    items.push({ title: "Open 50-Feature Explorer", tag: "Catalog", act: function () { openModal("tw-catalog-modal"); } });
    items.push({ title: "Download Monday Night .ICS Calendar", tag: "Event", act: downloadICS });

    const filtered = items.filter(function (it) {
      return !q || it.title.toLowerCase().includes(q) || it.tag.toLowerCase().includes(q);
    }).slice(0, 14);

    list.innerHTML = "";
    filtered.forEach(function (it) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tw-cmd-item";
      btn.innerHTML = "<span></span><span class='tw-cmd-tag'></span>";
      btn.children[0].textContent = it.title;
      btn.children[1].textContent = it.tag;
      btn.addEventListener("click", function () {
        closeAllModals();
        it.act();
      });
      list.appendChild(btn);
    });
  }

  /* ---------------- Global Chrome Injection ---------------- */
  function injectGlobalChrome() {
    if (document.getElementById("tw-scroll-progress")) return;

    // Skip link (#50)
    const skip = document.createElement("a");
    skip.href = "#twintail-studio";
    skip.className = "tw-skip-link";
    skip.textContent = "Skip to Studio & Tools";
    document.body.prepend(skip);

    // Scroll progress (#1)
    const prog = document.createElement("div");
    prog.id = "tw-scroll-progress";
    document.body.prepend(prog);

    // Offline banner (#12)
    const off = document.createElement("div");
    off.id = "tw-offline-banner";
    off.textContent = "Offline Mode — Cached tools still active";
    document.body.prepend(off);
    window.addEventListener("offline", function () { off.classList.add("is-visible"); });
    window.addEventListener("online", function () { off.classList.remove("is-visible"); toast("Back online!"); });

    // Bottom-left Quick Nav + IST clock (#10, #11)
    const qnav = document.createElement("div");
    qnav.className = "tw-quick-nav";
    const curFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    NAV_PAGES.forEach(function (p) {
      const a = document.createElement("a");
      a.href = p.href;
      a.textContent = p.label;
      if (curFile === p.href.toLowerCase() || (curFile === "" && p.href === "index.html")) a.classList.add("is-active");
      qnav.appendChild(a);
    });
    const istSpan = document.createElement("span");
    istSpan.className = "tw-ist-pill";
    istSpan.id = "tw-ist-clock";
    qnav.appendChild(istSpan);
    document.body.appendChild(qnav);

    // Floating Right Dock + Mascot (#2, #3, #4, #8, #34, #50)
    const dock = document.createElement("div");
    dock.className = "tw-dock";
    dock.innerHTML =
      "<div class='tw-mascot-widget'>" +
        "<div class='tw-mascot-bubble' id='tw-mascot-bubble'>" +
          "<strong>MIKU COMPANION // TWINTAIL.IN</strong>" +
          "<div id='tw-mascot-text'></div>" +
          "<div class='tw-mascot-actions'>" +
            "<button type='button' class='tw-mini-btn' id='tw-mascot-tip'>Next Tip</button>" +
            "<button type='button' class='tw-mini-btn' id='tw-mascot-chime'>Chime ♪</button>" +
            "<button type='button' class='tw-mini-btn' id='tw-mascot-catalog'>50 Features</button>" +
          "</div>" +
        "</div>" +
        "<button type='button' class='tw-mascot-avatar' id='tw-mascot-toggle' title='Toggle Mascot Guide'>" +
          "<img src='assets/images/mascot-miku.webp' alt='Miku Mascot'>" +
        "</button>" +
      "</div>" +
      "<div class='tw-dock-pills'>" +
        "<button type='button' class='tw-pill-btn' id='tw-open-cmd' title='Command Palette (Ctrl+K)'>⌘K Search</button>" +
        "<button type='button' class='tw-pill-btn' id='tw-cycle-theme' title='Switch Theme (T)'>Theme</button>" +
        "<button type='button' class='tw-pill-btn is-accent' id='tw-open-features'>50 Features</button>" +
        "<button type='button' class='tw-pill-btn' id='tw-back-top' title='Back to top'>↑ Top</button>" +
      "</div>";
    document.body.appendChild(dock);

    // Modals: Command Palette, Shortcuts, 50-Feature Catalog, Lightbox, Submit Post
    const modalsWrap = document.createElement("div");
    modalsWrap.innerHTML =
      "<div class='tw-modal-backdrop' id='tw-cmd-modal'>" +
        "<div class='tw-modal-card'>" +
          "<div class='tw-modal-header'><h3>Command Palette (Ctrl+K)</h3><button type='button' class='tw-close-x' data-tw-close>×</button></div>" +
          "<input type='text' class='tw-cmd-input' id='tw-cmd-input' placeholder='Search pages, singers, themes, or features...'>" +
          "<div class='tw-cmd-list' id='tw-cmd-list'></div>" +
        "</div>" +
      "</div>" +
      "<div class='tw-modal-backdrop' id='tw-shortcuts-modal'>" +
        "<div class='tw-modal-card'>" +
          "<div class='tw-modal-header'><h3>Keyboard Shortcuts</h3><button type='button' class='tw-close-x' data-tw-close>×</button></div>" +
          "<div class='tw-cmd-list'>" +
            "<div class='tw-cmd-item'><span>Open Command Palette</span><span class='tw-cmd-tag'>Ctrl+K or /</span></div>" +
            "<div class='tw-cmd-item'><span>Cycle Visual Theme</span><span class='tw-cmd-tag'>T</span></div>" +
            "<div class='tw-cmd-item'><span>Scroll to Top</span><span class='tw-cmd-tag'>G</span></div>" +
            "<div class='tw-cmd-item'><span>Play Mini-Synth Notes (C4–C5)</span><span class='tw-cmd-tag'>A W S E D F T G Y H U J K</span></div>" +
            "<div class='tw-cmd-item'><span>Show Shortcuts / Close Modal</span><span class='tw-cmd-tag'>? / Esc</span></div>" +
          "</div>" +
        "</div>" +
      "</div>" +
      "<div class='tw-modal-backdrop' id='tw-catalog-modal'>" +
        "<div class='tw-modal-card'>" +
          "<div class='tw-modal-header'><h3>All 50 Features on twintail.in</h3><button type='button' class='tw-close-x' data-tw-close>×</button></div>" +
          "<input type='text' class='tw-cmd-input' id='tw-catalog-filter' placeholder='Filter all 50 features by name or category...'>" +
          "<div class='tw-cmd-list' id='tw-catalog-list'></div>" +
        "</div>" +
      "</div>" +
      "<div class='tw-modal-backdrop' id='tw-lightbox-modal'>" +
        "<div class='tw-modal-card'>" +
          "<div class='tw-modal-header'><h3 id='tw-lb-title'>Artwork</h3><button type='button' class='tw-close-x' data-tw-close>×</button></div>" +
          "<img src='' alt='' class='tw-lightbox-img' id='tw-lb-img'>" +
          "<div class='tw-card-foot' style='margin-top:14px'>" +
            "<div class='tw-btn-group'>" +
              "<button type='button' class='tw-btn' id='tw-lb-prev'>← Prev</button>" +
              "<button type='button' class='tw-btn' id='tw-lb-next'>Next →</button>" +
              "<button type='button' class='tw-btn' id='tw-lb-zoom'>Toggle Zoom</button>" +
            "</div>" +
            "<span class='tw-kicker' style='margin:0'>Keys: ← / → / Esc</span>" +
          "</div>" +
        "</div>" +
      "</div>";
    document.body.appendChild(modalsWrap);

    // Wire Global Chrome Listeners
    document.getElementById("tw-mascot-text").textContent = MASCOT_TIPS[0];
    let tipIdx = 0;
    document.getElementById("tw-mascot-toggle").addEventListener("click", function () {
      document.getElementById("tw-mascot-bubble").classList.toggle("is-open");
    });
    document.getElementById("tw-mascot-tip").addEventListener("click", function () {
      tipIdx = (tipIdx + 1) % MASCOT_TIPS.length;
      document.getElementById("tw-mascot-text").textContent = MASCOT_TIPS[tipIdx];
    });
    document.getElementById("tw-mascot-chime").addEventListener("click", function () {
      playMotif([523.25, 659.25, 783.99, 1046.5]);
    });
    document.getElementById("tw-mascot-catalog").addEventListener("click", function () {
      openModal("tw-catalog-modal");
    });
    document.getElementById("tw-open-cmd").addEventListener("click", function () {
      renderCmdResults("");
      openModal("tw-cmd-modal");
    });
    document.getElementById("tw-open-features").addEventListener("click", function () {
      openModal("tw-catalog-modal");
    });
    document.getElementById("tw-cycle-theme").addEventListener("click", function () {
      const cur = lsGet("tw_theme", "sakura");
      const nxt = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
      applyTheme(nxt);
      toast("Theme switched to " + nxt);
    });
    document.getElementById("tw-back-top").addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.querySelectorAll("[data-tw-close]").forEach(function (b) {
      b.addEventListener("click", closeAllModals);
    });
    document.querySelectorAll(".tw-modal-backdrop").forEach(function (bd) {
      bd.addEventListener("click", function (e) {
        if (e.target === bd) closeAllModals();
      });
    });

    const cmdInput = document.getElementById("tw-cmd-input");
    cmdInput.addEventListener("input", function () { renderCmdResults(cmdInput.value); });

    const catFilter = document.getElementById("tw-catalog-filter");
    function renderCatalog(q) {
      const list = document.getElementById("tw-catalog-list");
      const needle = (q || "").trim().toLowerCase();
      list.innerHTML = "";
      FEATURE_CATALOG.filter(function (f) {
        return !needle || f.name.toLowerCase().includes(needle) || f.cat.toLowerCase().includes(needle) || f.desc.toLowerCase().includes(needle);
      }).forEach(function (f) {
        const row = document.createElement("div");
        row.className = "tw-cmd-item";
        row.innerHTML = "<div><strong></strong><div style='font-size:0.78rem;opacity:0.78'></div></div><span class='tw-cmd-tag'></span>";
        row.querySelector("strong").textContent = "#" + f.id + " — " + f.name;
        row.querySelector("div > div").textContent = f.desc;
        row.querySelector(".tw-cmd-tag").textContent = f.cat;
        list.appendChild(row);
      });
    }
    renderCatalog("");
    catFilter.addEventListener("input", function () { renderCatalog(catFilter.value); });

    document.getElementById("tw-lb-prev").addEventListener("click", function () { openLightbox(lbIndex - 1); });
    document.getElementById("tw-lb-next").addEventListener("click", function () { openLightbox(lbIndex + 1); });
    document.getElementById("tw-lb-zoom").addEventListener("click", function () {
      document.getElementById("tw-lb-img").classList.toggle("is-zoomed");
    });

    window.addEventListener("scroll", function () {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0;
      prog.style.width = pct + "%";
      document.getElementById("tw-back-top").classList.toggle("is-visible", window.scrollY > 320);
    }, { passive: true });

    function updateIST() {
      try {
        const str = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
        istSpan.textContent = "IST " + str;
      } catch (_) {}
    }
    updateIST();
    setInterval(updateIST, 15000);
  }

  /* ---------------- Studio Mount (#twintail-studio on index.html) ---------------- */
  function mountStudioHub() {
    const root = document.getElementById("twintail-studio");
    if (!root) return;

    const favs = new Set(lsGet("tw_favs", []));
    const votes = lsGet("tw_poll", { synthv: 14, classic: 22, indiefusion: 19 });
    let userVoted = lsGet("tw_user_voted", null);
    let quizIdx = 0;
    let quizScore = 0;
    let bestScore = lsGet("tw_quiz_best", 0);

    root.className = "tw-studio container";
    root.innerHTML =
      // Banner (#46 hero-banner.webp)
      "<div class='tw-studio-banner'>" +
        "<div>" +
          "<span class='tw-kicker'>TWINTAIL.IN // INTERACTIVE STUDIO HUB</span>" +
          "<h2>50 Community Tools, Virtual Singer Roster & Artwork Archive</h2>" +
          "<p>Play the live Web Audio synthesizer, explore curated Vocaloid artworks, preview singer voice motifs, convert concert timezones to IST, and customize your experience.</p>" +
          "<div class='tw-btn-group'>" +
            "<button type='button' class='tw-btn is-active' id='tw-hub-cmd'>Open Command Palette (Ctrl+K)</button>" +
            "<button type='button' class='tw-btn' id='tw-hub-shortcuts'>Keyboard Shortcuts (?)</button>" +
            "<button type='button' class='tw-btn' id='tw-hub-share'>Share twintail.in</button>" +
          "</div>" +
        "</div>" +
        "<div class='tw-banner-art'>" +
          "<img src='assets/images/hero-banner.webp' alt='twintail.in Featured Miku Artwork'>" +
        "</div>" +
      "</div>" +

      // Stats Strip (#31)
      "<div class='tw-stats-grid'>" +
        "<div class='tw-stat-card'><div class='tw-stat-num'>50+</div><div class='tw-stat-label'>Built-in Interactive Features</div></div>" +
        "<div class='tw-stat-card'><div class='tw-stat-num'>14</div><div class='tw-stat-label'>Curated Community Artworks</div></div>" +
        "<div class='tw-stat-card'><div class='tw-stat-num' id='tw-fav-count'>" + favs.size + "</div><div class='tw-stat-label'>Saved Favorites (Local)</div></div>" +
        "<div class='tw-stat-card'><div class='tw-stat-num' id='tw-best-quiz'>" + bestScore + "/5</div><div class='tw-stat-label'>Best Trivia Score</div></div>" +
      "</div>" +

      // Accessibility & Theme Toolbar (#4, #5, #6, #41)
      "<div class='tw-toolbar'>" +
        "<div class='tw-btn-group'>" +
          "<span class='tw-kicker' style='margin:0 6px 0 0'>Theme:</span>" +
          "<button type='button' class='tw-btn' data-tw-set-theme='sakura'>Sakura</button>" +
          "<button type='button' class='tw-btn' data-tw-set-theme='cyan'>Miku Cyan</button>" +
          "<button type='button' class='tw-btn' data-tw-set-theme='midnight'>Midnight</button>" +
          "<button type='button' class='tw-btn' data-tw-set-theme='contrast'>Contrast</button>" +
        "</div>" +
        "<div class='tw-btn-group'>" +
          "<span class='tw-kicker' style='margin:0 6px 0 0'>Text:</span>" +
          "<button type='button' class='tw-btn' data-tw-set-scale='sm'>A-</button>" +
          "<button type='button' class='tw-btn' data-tw-set-scale='md'>A</button>" +
          "<button type='button' class='tw-btn' data-tw-set-scale='lg'>A+</button>" +
          "<button type='button' class='tw-btn' id='tw-motion-btn'>Reduce Motion</button>" +
        "</div>" +
      "</div>" +

      // Mini-Synth Panel (#13-#22)
      "<div class='tw-panel' id='tw-synth-panel'>" +
        "<div class='tw-panel-head'>" +
          "<div><span class='tw-kicker'>WEB AUDIO SYNTHESIZER</span><h3>Playable Mini Vocaloid Keyboard & Visualizer</h3></div>" +
          "<div class='tw-btn-group'>" +
            "<button type='button' class='tw-btn is-active' data-wave='sine'>Miku Sine</button>" +
            "<button type='button' class='tw-btn' data-wave='square'>Rin 8-Bit</button>" +
            "<button type='button' class='tw-btn' data-wave='sawtooth'>Luka Saw</button>" +
            "<button type='button' class='tw-btn' data-wave='triangle'>Kaito Soft</button>" +
          "</div>" +
        "</div>" +
        "<div class='tw-synth-grid'>" +
          "<div>" +
            "<div class='tw-piano' id='tw-piano'></div>" +
            "<div class='tw-btn-group' style='margin-top:10px'>" +
              "<button type='button' class='tw-btn' id='tw-oct-down'>Oct -1</button>" +
              "<span class='tw-kicker' id='tw-oct-label' style='margin:0 6px'>Octave: 4</span>" +
              "<button type='button' class='tw-btn' id='tw-oct-up'>Oct +1</button>" +
              "<button type='button' class='tw-btn' id='tw-demo-riff'>▶ Demo Riff</button>" +
              "<button type='button' class='tw-btn' id='tw-rec-btn'>● Record</button>" +
              "<button type='button' class='tw-btn' id='tw-replay-btn'>↻ Replay</button>" +
            "</div>" +
          "</div>" +
          "<div class='tw-visualizer-box'>" +
            "<canvas id='tw-synth-canvas' width='360' height='110'></canvas>" +
            "<div class='tw-btn-group'>" +
              "<button type='button' class='tw-btn' id='tw-tap-bpm'>Tap BPM: <span id='tw-bpm-val'>135</span></button>" +
              "<button type='button' class='tw-btn' id='tw-metro-btn'>Metronome: Off</button>" +
              "<button type='button' class='tw-btn' id='tw-pad-chord'>Chord Pad ♪</button>" +
            "</div>" +
            "<label style='font-size:0.76rem;font-family:var(--tw-font-mono)'>Vibrato Depth: <input type='range' id='tw-vibrato' min='0' max='18' value='4' style='vertical-align:middle'></label>" +
          "</div>" +
        "</div>" +
      "</div>" +

      // Character Roster (#23-#26)
      "<div class='tw-panel'>" +
        "<div class='tw-panel-head'>" +
          "<div><span class='tw-kicker'>VIRTUAL SINGERS</span><h3>Character Roster & Voice-Tone Chimes</h3></div>" +
          "<div class='tw-btn-group' id='tw-char-filters'>" +
            "<button type='button' class='tw-btn is-active' data-char-filter='All'>All</button>" +
            "<button type='button' class='tw-btn' data-char-filter='Crypton'>Crypton</button>" +
            "<button type='button' class='tw-btn' data-char-filter='UTAU / SynthV'>UTAU / SynthV</button>" +
            "<button type='button' class='tw-btn' data-char-filter='Favorites'>♥ Favorites</button>" +
          "</div>" +
        "</div>" +
        "<div class='tw-cards-3' id='tw-char-grid'></div>" +
      "</div>" +

      // Curated Artwork Gallery (#37-#41)
      "<div class='tw-panel'>" +
        "<div class='tw-panel-head'>" +
          "<div><span class='tw-kicker'>CURATED VISUALS</span><h3>Community & Internet Artwork Gallery</h3></div>" +
          "<div class='tw-btn-group' id='tw-art-filters'>" +
            "<button type='button' class='tw-btn is-active' data-art-filter='All'>All (14)</button>" +
            "<button type='button' class='tw-btn' data-art-filter='Mascot & Brand'>Mascot & Brand</button>" +
            "<button type='button' class='tw-btn' data-art-filter='Concerts & Stage'>Concerts</button>" +
            "<button type='button' class='tw-btn' data-art-filter='Studio & Synth'>Studio</button>" +
            "<button type='button' class='tw-btn' data-art-filter='Community Nights'>Events</button>" +
          "</div>" +
        "</div>" +
        "<div class='tw-cards-3' id='tw-art-grid'></div>" +
        "<div style='margin-top:16px'>" +
          "<span class='tw-kicker'>CLICK-TO-COPY BRAND PALETTE</span>" +
          "<div class='tw-swatch-row' id='tw-swatches'></div>" +
        "</div>" +
      "</div>" +

      // Track Showcase & Countdown + IST Converter (#27, #36, #42, #43)
      "<div class='tw-cards-2' style='margin-bottom:24px'>" +
        "<div class='tw-panel' style='margin:0'>" +
          "<div class='tw-panel-head'><div><span class='tw-kicker'>ESSENTIAL LISTENING</span><h3>Curated Track Picks</h3></div></div>" +
          "<input type='text' class='tw-cmd-input' id='tw-track-search' placeholder='Filter tracks by title, artist, or mood...'>" +
          "<div class='tw-cmd-list' id='tw-track-list'></div>" +
        "</div>" +
        "<div class='tw-panel' style='margin:0'>" +
          "<div class='tw-panel-head'><div><span class='tw-kicker'>WEEKLY DISCORD SESSION</span><h3>Monday Music Night Countdown (IST)</h3></div></div>" +
          "<div class='tw-countdown-grid' id='tw-hub-countdown'></div>" +
          "<div class='tw-btn-group' style='margin-bottom:14px'>" +
            "<button type='button' class='tw-btn is-active' id='tw-hub-ics'>Download .ICS Calendar</button>" +
            "<button type='button' class='tw-btn' id='tw-wheel-btn'>Spin Synth Inspiration</button>" +
          "</div>" +
          "<div id='tw-wheel-out' style='font-family:var(--tw-font-mono);font-size:0.8rem;color:var(--tw-muted);margin-bottom:12px'></div>" +
          "<span class='tw-kicker'>CONCERT TIMEZONE → IST CONVERTER</span>" +
          "<div class='tw-btn-group'>" +
            "<input type='time' id='tw-tz-time' value='19:00' class='tw-btn' style='padding:6px 10px'>" +
            "<select id='tw-tz-src' class='tw-btn'><option value='9'>JST (Tokyo)</option><option value='0'>UTC</option><option value='-5'>EST (New York)</option></select>" +
            "<span id='tw-tz-result' class='tw-kicker' style='margin:0'>IST: 15:30</span>" +
          "</div>" +
        "</div>" +
      "</div>" +

      // Glossary, Trivia Quiz, Poll & Submission Formatter (#28, #29, #32, #33)
      "<div class='tw-cards-2'>" +
        "<div class='tw-panel' style='margin:0'>" +
          "<div class='tw-panel-head'><div><span class='tw-kicker'>KNOWLEDGE BASE</span><h3>Vocaloid & Synth Glossary</h3></div></div>" +
          "<input type='text' class='tw-cmd-input' id='tw-glossary-search' placeholder='Search terms (UTAU, Piapro, Tuning...)'>" +
          "<div class='tw-cmd-list' id='tw-glossary-list'></div>" +
        "</div>" +
        "<div class='tw-panel' style='margin:0'>" +
          "<div class='tw-panel-head'><div><span class='tw-kicker'>INTERACTIVE QUIZ & COMMUNITY POLL</span><h3>Test Your Synth Knowledge</h3></div></div>" +
          "<div id='tw-quiz-box' style='margin-bottom:18px'></div>" +
          "<span class='tw-kicker'>COMMUNITY POLL: NEXT LISTENING NIGHT THEME</span>" +
          "<div id='tw-poll-box'></div>" +
          "<div style='margin-top:16px'>" +
            "<span class='tw-kicker'>DISCORD TRACK / ART SUBMISSION FORMATTER</span>" +
            "<div class='tw-btn-group' style='margin-top:6px'>" +
              "<input type='text' id='tw-sub-title' placeholder='Song / Art Title' class='tw-btn' style='flex:1'>" +
              "<button type='button' class='tw-btn is-active' id='tw-sub-copy'>Copy Discord Post</button>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>";

    // Wire Theme/Scale/Motion buttons
    root.querySelectorAll("[data-tw-set-theme]").forEach(function (b) {
      b.addEventListener("click", function () {
        applyTheme(b.getAttribute("data-tw-set-theme"));
        toast("Theme: " + b.textContent);
      });
    });
    root.querySelectorAll("[data-tw-set-scale]").forEach(function (b) {
      b.addEventListener("click", function () {
        applyScale(b.getAttribute("data-tw-set-scale"));
        toast("Text size: " + b.textContent);
      });
    });
    document.getElementById("tw-motion-btn").addEventListener("click", function () {
      applyMotion(!lsGet("tw_reduced_motion", false));
      toast("Motion preference updated");
    });

    document.getElementById("tw-hub-cmd").addEventListener("click", function () {
      renderCmdResults("");
      openModal("tw-cmd-modal");
    });
    document.getElementById("tw-hub-shortcuts").addEventListener("click", function () {
      openModal("tw-shortcuts-modal");
    });
    document.getElementById("tw-hub-share").addEventListener("click", function () {
      if (navigator.share) {
        navigator.share({ title: "twintail.in", url: window.location.href }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href);
        toast("Copied link to clipboard!");
      }
    });

    // Build Mini-Synth Keys (#13-#22)
    const KEYS = [
      { note: "C", f: 261.63, k: "a", sharp: false },
      { note: "C#", f: 277.18, k: "w", sharp: true },
      { note: "D", f: 293.66, k: "s", sharp: false },
      { note: "D#", f: 311.13, k: "e", sharp: true },
      { note: "E", f: 329.63, k: "d", sharp: false },
      { note: "F", f: 349.23, k: "f", sharp: false },
      { note: "F#", f: 369.99, k: "t", sharp: true },
      { note: "G", f: 392.0, k: "g", sharp: false },
      { note: "G#", f: 415.3, k: "y", sharp: true },
      { note: "A", f: 440.0, k: "h", sharp: false },
      { note: "A#", f: 466.16, k: "u", sharp: true },
      { note: "B", f: 493.88, k: "j", sharp: false },
      { note: "C5", f: 523.25, k: "k", sharp: false }
    ];
    const piano = document.getElementById("tw-piano");
    const keyEls = {};
    KEYS.forEach(function (item) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tw-key" + (item.sharp ? " is-sharp" : "");
      btn.innerHTML = "<span>" + item.note + "</span><small style='opacity:0.6'>" + item.k.toUpperCase() + "</small>";
      btn.addEventListener("pointerdown", function () {
        const mult = Math.pow(2, octaveOffset);
        playFreq(item.f * mult, 0.36);
        btn.classList.add("is-playing");
        setTimeout(function () { btn.classList.remove("is-playing"); }, 180);
      });
      piano.appendChild(btn);
      keyEls[item.k] = { btn: btn, f: item.f };
    });

    root.querySelectorAll("[data-wave]").forEach(function (b) {
      b.addEventListener("click", function () {
        synthWave = b.getAttribute("data-wave");
        root.querySelectorAll("[data-wave]").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        toast("Synth Voice: " + b.textContent);
      });
    });

    document.getElementById("tw-oct-down").addEventListener("click", function () {
      octaveOffset = Math.max(-1, octaveOffset - 1);
      document.getElementById("tw-oct-label").textContent = "Octave: " + (4 + octaveOffset);
    });
    document.getElementById("tw-oct-up").addEventListener("click", function () {
      octaveOffset = Math.min(2, octaveOffset + 1);
      document.getElementById("tw-oct-label").textContent = "Octave: " + (4 + octaveOffset);
    });
    document.getElementById("tw-vibrato").addEventListener("input", function (e) {
      vibratoDepth = Number(e.target.value) || 0;
    });
    document.getElementById("tw-demo-riff").addEventListener("click", function () {
      playMotif([523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 1046.5]);
      toast("Playing Twintail Demo Riff ♪");
    });
    document.getElementById("tw-rec-btn").addEventListener("click", function (e) {
      isRecording = !isRecording;
      if (isRecording) {
        recordedNotes = [];
        e.target.classList.add("is-active");
        e.target.textContent = "■ Stop Rec";
        toast("Recording synth notes...");
      } else {
        e.target.classList.remove("is-active");
        e.target.textContent = "● Record";
        toast("Recorded " + recordedNotes.length + " notes");
      }
    });
    document.getElementById("tw-replay-btn").addEventListener("click", function () {
      if (!recordedNotes.length) { toast("Play & record a few notes first!"); return; }
      recordedNotes.forEach(function (n) {
        setTimeout(function () { playFreq(n.freq, 0.3); }, n.delay);
      });
    });
    document.getElementById("tw-tap-bpm").addEventListener("click", function () {
      const now = Date.now();
      tapTimes.push(now);
      if (tapTimes.length > 5) tapTimes.shift();
      if (tapTimes.length >= 2) {
        let sum = 0;
        for (let i = 1; i < tapTimes.length; i++) sum += tapTimes[i] - tapTimes[i - 1];
        currentBpm = Math.min(200, Math.max(60, Math.round(60000 / (sum / (tapTimes.length - 1)))));
        document.getElementById("tw-bpm-val").textContent = currentBpm;
      }
    });
    document.getElementById("tw-metro-btn").addEventListener("click", function (e) {
      if (metroTimer) {
        clearInterval(metroTimer);
        metroTimer = null;
        e.target.classList.remove("is-active");
        e.target.textContent = "Metronome: Off";
      } else {
        metroTimer = setInterval(function () { playFreq(980, 0.05, "square"); }, Math.round(60000 / currentBpm));
        e.target.classList.add("is-active");
        e.target.textContent = "Metronome: " + currentBpm;
      }
    });
    let chordStep = 0;
    const CHORDS = [[261.63, 329.63, 392.0], [196.0, 246.94, 293.66], [220.0, 261.63, 329.63], [174.61, 220.0, 261.63]];
    document.getElementById("tw-pad-chord").addEventListener("click", function () {
      CHORDS[chordStep % CHORDS.length].forEach(function (f) { playFreq(f, 0.55); });
      chordStep++;
    });
    startVisualizerLoop();

    // Render Characters (#23-#26)
    function renderChars(filter) {
      const grid = document.getElementById("tw-char-grid");
      grid.innerHTML = "";
      CHARACTERS.filter(function (c) {
        if (filter === "All") return true;
        if (filter === "Favorites") return favs.has(c.id);
        return c.group === filter || c.era === filter;
      }).forEach(function (c) {
        const card = document.createElement("div");
        card.className = "tw-card";
        card.innerHTML =
          "<div class='tw-card-media'>" +
            "<img src='" + c.img + "' alt='" + c.name + "' loading='lazy'>" +
            "<span class='tw-card-badge' style='border:1px solid " + c.color + "'>" + c.group + " • " + c.year + "</span>" +
          "</div>" +
          "<div class='tw-card-body'>" +
            "<h4>" + c.name + "</h4>" +
            "<p>" + c.desc + "</p>" +
            "<div class='tw-card-foot'>" +
              "<button type='button' class='tw-btn tw-voice-btn'>♪ Voice Tone</button>" +
              "<button type='button' class='tw-btn tw-fav-btn'>" + (favs.has(c.id) ? "♥ Saved" : "♡ Save") + "</button>" +
            "</div>" +
          "</div>";
        card.querySelector("img").addEventListener("error", function (ev) { ev.target.src = FALLBACK_IMG; });
        card.querySelector(".tw-voice-btn").addEventListener("click", function () {
          playMotif(c.notes);
          toast("Playing " + c.name + " motif (" + c.bpm + ")");
        });
        card.querySelector(".tw-fav-btn").addEventListener("click", function (ev) {
          if (favs.has(c.id)) favs.delete(c.id);
          else favs.add(c.id);
          lsSet("tw_favs", Array.from(favs));
          ev.target.textContent = favs.has(c.id) ? "♥ Saved" : "♡ Save";
          document.getElementById("tw-fav-count").textContent = favs.size;
          toast(favs.has(c.id) ? "Saved " + c.name : "Removed " + c.name);
        });
        grid.appendChild(card);
      });
    }
    renderChars("All");
    document.getElementById("tw-char-filters").addEventListener("click", function (e) {
      const f = e.target.getAttribute("data-char-filter");
      if (!f) return;
      document.querySelectorAll("[data-char-filter]").forEach(function (b) { b.classList.toggle("is-active", b === e.target); });
      renderChars(f);
    });

    // Render Artwork Gallery (#37-#41)
    function renderArt(filter) {
      const grid = document.getElementById("tw-art-grid");
      grid.innerHTML = "";
      ARTWORKS.forEach(function (a, idx) {
        if (filter !== "All" && a.cat !== filter) return;
        const card = document.createElement("div");
        card.className = "tw-card";
        card.innerHTML =
          "<div class='tw-card-media'>" +
            "<img src='" + a.src + "' alt='" + a.title + "' loading='lazy'>" +
            "<span class='tw-card-badge'>" + a.cat + "</span>" +
          "</div>" +
          "<div class='tw-card-body'>" +
            "<h4>" + a.title + "</h4>" +
            "<p>Source: " + a.source + "</p>" +
          "</div>";
        card.querySelector("img").addEventListener("error", function (ev) { ev.target.src = FALLBACK_IMG; });
        card.querySelector(".tw-card-media").addEventListener("click", function () { openLightbox(idx); });
        grid.appendChild(card);
      });
    }
    renderArt("All");
    document.getElementById("tw-art-filters").addEventListener("click", function (e) {
      const f = e.target.getAttribute("data-art-filter");
      if (!f) return;
      document.querySelectorAll("[data-art-filter]").forEach(function (b) { b.classList.toggle("is-active", b === e.target); });
      renderArt(f);
    });

    const swatchRow = document.getElementById("tw-swatches");
    PALETTE_SWATCHES.forEach(function (sw) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tw-swatch";
      btn.innerHTML = "<span class='tw-swatch-dot' style='background:" + sw.hex + "'></span><span>" + sw.name + " (" + sw.hex + ")</span>";
      btn.addEventListener("click", function () {
        if (navigator.clipboard) navigator.clipboard.writeText(sw.hex);
        toast("Copied " + sw.hex);
      });
      swatchRow.appendChild(btn);
    });

    // Tracks (#27)
    function renderTracks(q) {
      const list = document.getElementById("tw-track-list");
      const needle = (q || "").trim().toLowerCase();
      list.innerHTML = "";
      TRACKS.filter(function (t) {
        return !needle || t.title.toLowerCase().includes(needle) || t.artist.toLowerCase().includes(needle) || t.mood.toLowerCase().includes(needle);
      }).forEach(function (t) {
        const a = document.createElement("a");
        a.className = "tw-cmd-item";
        a.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(t.query);
        a.target = "_blank";
        a.rel = "noopener";
        a.innerHTML = "<div><strong>" + t.title + "</strong><div style='font-size:0.75rem;opacity:0.75'>" + t.artist + " • " + t.bpm + "</div></div><span class='tw-cmd-tag'>" + t.mood + "</span>";
        list.appendChild(a);
      });
    }
    renderTracks("");
    document.getElementById("tw-track-search").addEventListener("input", function (e) { renderTracks(e.target.value); });

    // Hub Countdown & TZ Converter & Spin Wheel (#30, #36, #42, #43)
    function tickHubCountdown() {
      const box = document.getElementById("tw-hub-countdown");
      if (!box) return;
      const p = formatCountdownParts(getNextMonday8PMIST().diffMs);
      box.innerHTML =
        "<div class='tw-cd-box'><div class='tw-cd-val'>" + p.d + "</div><div class='tw-cd-lbl'>Days</div></div>" +
        "<div class='tw-cd-box'><div class='tw-cd-val'>" + p.h + "</div><div class='tw-cd-lbl'>Hours</div></div>" +
        "<div class='tw-cd-box'><div class='tw-cd-val'>" + p.m + "</div><div class='tw-cd-lbl'>Mins</div></div>" +
        "<div class='tw-cd-box'><div class='tw-cd-val'>" + p.s + "</div><div class='tw-cd-lbl'>Secs</div></div>";
    }
    tickHubCountdown();
    setInterval(tickHubCountdown, 1000);
    document.getElementById("tw-hub-ics").addEventListener("click", downloadICS);

    document.getElementById("tw-wheel-btn").addEventListener("click", function () {
      const moods = ["Neon Synthpop", "Shibuya Jazz-Pop", "High-BPM Vocalo-Rock", "Rainy Monsoon Lo-Fi", "Desi-Synth Fusion"];
      const keys = ["C Major", "A Minor", "F# Minor", "D Major", "Eb Major"];
      const pick = moods[Math.floor(Math.random() * moods.length)] + " • " + keys[Math.floor(Math.random() * keys.length)] + " • " + (110 + Math.floor(Math.random() * 65)) + " BPM";
      document.getElementById("tw-wheel-out").textContent = "Prompt: " + pick;
      playMotif([440, 554.37, 659.25]);
    });

    function convertToIST() {
      const val = document.getElementById("tw-tz-time").value || "19:00";
      const srcOffset = Number(document.getElementById("tw-tz-src").value);
      const parts = val.split(":").map(Number);
      const mins = (parts[0] * 60 + parts[1]) + (5.5 - srcOffset) * 60;
      const norm = ((mins % 1440) + 1440) % 1440;
      const hh = String(Math.floor(norm / 60)).padStart(2, "0");
      const mm = String(norm % 60).padStart(2, "0");
      document.getElementById("tw-tz-result").textContent = "IST: " + hh + ":" + mm;
    }
    document.getElementById("tw-tz-time").addEventListener("input", convertToIST);
    document.getElementById("tw-tz-src").addEventListener("change", convertToIST);
    convertToIST();

    // Glossary (#28)
    function renderGlossary(q) {
      const list = document.getElementById("tw-glossary-list");
      const needle = (q || "").trim().toLowerCase();
      list.innerHTML = "";
      GLOSSARY.filter(function (g) {
        return !needle || g.term.toLowerCase().includes(needle) || g.def.toLowerCase().includes(needle);
      }).forEach(function (g) {
        const div = document.createElement("div");
        div.className = "tw-cmd-item";
        div.innerHTML = "<div><strong>" + g.term + "</strong><div style='font-size:0.8rem;opacity:0.8'>" + g.def + "</div></div>";
        list.appendChild(div);
      });
    }
    renderGlossary("");
    document.getElementById("tw-glossary-search").addEventListener("input", function (e) { renderGlossary(e.target.value); });

    // Quiz (#29)
    function renderQuiz() {
      const box = document.getElementById("tw-quiz-box");
      if (quizIdx >= QUIZ_BANK.length) {
        if (quizScore > bestScore) {
          bestScore = quizScore;
          lsSet("tw_quiz_best", bestScore);
          document.getElementById("tw-best-quiz").textContent = bestScore + "/5";
        }
        box.innerHTML = "<p><strong>Score: " + quizScore + " / " + QUIZ_BANK.length + "</strong> (Best: " + bestScore + "/5)</p><button type='button' class='tw-btn is-active' id='tw-quiz-restart'>Play Again</button>";
        document.getElementById("tw-quiz-restart").addEventListener("click", function () { quizIdx = 0; quizScore = 0; renderQuiz(); });
        return;
      }
      const item = QUIZ_BANK[quizIdx];
      box.innerHTML = "<p style='margin:0 0 8px;font-weight:700'>Q" + (quizIdx + 1) + "/5: " + item.q + "</p><div class='tw-quiz-options'></div>";
      const opts = box.querySelector(".tw-quiz-options");
      item.opts.forEach(function (opt, idx) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tw-btn";
        b.textContent = opt;
        b.addEventListener("click", function () {
          if (idx === item.ans) { quizScore++; toast("Correct! ♪"); playFreq(783.99, 0.2); }
          else { toast("Answer: " + item.opts[item.ans]); playFreq(246.94, 0.2); }
          quizIdx++;
          renderQuiz();
        });
        opts.appendChild(b);
      });
    }
    renderQuiz();

    // Poll (#33)
    function renderPoll() {
      const box = document.getElementById("tw-poll-box");
      const total = votes.synthv + votes.classic + votes.indiefusion;
      const opts = [
        { key: "classic", label: "Classic 2007–2013 Hits" },
        { key: "synthv", label: "Modern SynthV & UTAU" },
        { key: "indiefusion", label: "Indian Producer Night" }
      ];
      box.innerHTML = "";
      opts.forEach(function (o) {
        const pct = total ? Math.round((votes[o.key] / total) * 100) : 0;
        const row = document.createElement("div");
        row.style.marginTop = "8px";
        row.innerHTML = "<button type='button' class='tw-btn" + (userVoted === o.key ? " is-active" : "") + "' style='width:100%;text-align:left;display:flex;justify-content:space-between'><span>" + o.label + "</span><span>" + pct + "%</span></button><div class='tw-poll-bar'><div class='tw-poll-fill' style='width:" + pct + "%'></div></div>";
        row.querySelector("button").addEventListener("click", function () {
          if (userVoted) { toast("You already voted!"); return; }
          votes[o.key]++;
          userVoted = o.key;
          lsSet("tw_poll", votes);
          lsSet("tw_user_voted", o.key);
          renderPoll();
          toast("Vote recorded!");
        });
        box.appendChild(row);
      });
    }
    renderPoll();

    // Discord Formatter (#32)
    document.getElementById("tw-sub-copy").addEventListener("click", function () {
      const t = (document.getElementById("tw-sub-title").value || "Untitled Vocaloid Track").trim();
      const post = "**[twintail.in Showcase]** " + t + "\nShared via twintail.in Studio Hub • #vocaloid-india";
      if (navigator.clipboard) navigator.clipboard.writeText(post);
      toast("Copied formatted Discord showcase post!");
    });

    // Global Synth Keyboard Shortcut Handler (#13)
    document.addEventListener("keydown", function (e) {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      const entry = keyEls[(e.key || "").toLowerCase()];
      if (entry && !e.ctrlKey && !e.metaKey && !e.altKey) {
        playFreq(entry.f * Math.pow(2, octaveOffset), 0.32);
        entry.btn.classList.add("is-playing");
        setTimeout(function () { entry.btn.classList.remove("is-playing"); }, 160);
      }
    });
  }

  /* ---------------- Page-Specific Upgrades (highlights, events, musicplay, community) ---------------- */
  function enhanceSubpages() {
    // Highlights extra gallery (#37)
    const hlExtra = document.getElementById("tw-gallery-extra");
    if (hlExtra) {
      hlExtra.className = "tw-studio container";
      hlExtra.innerHTML =
        "<div class='tw-panel'>" +
          "<div class='tw-panel-head'><div><span class='tw-kicker'>EXPANDED ART ARCHIVE</span><h3>Additional Community & Internet Artworks</h3></div></div>" +
          "<div class='tw-cards-3' id='tw-hl-grid'></div>" +
        "</div>";
      const grid = document.getElementById("tw-hl-grid");
      ARTWORKS.slice(0, 10).forEach(function (a, idx) {
        const card = document.createElement("div");
        card.className = "tw-card";
        card.innerHTML = "<div class='tw-card-media'><img src='" + a.src + "' alt='" + a.title + "' loading='lazy'><span class='tw-card-badge'>" + a.cat + "</span></div><div class='tw-card-body'><h4>" + a.title + "</h4><p>" + a.source + "</p></div>";
        card.querySelector("img").addEventListener("error", function (ev) { ev.target.src = FALLBACK_IMG; });
        card.querySelector(".tw-card-media").addEventListener("click", function () { openLightbox(idx); });
        grid.appendChild(card);
      });
    }

    // Events live countdown + ICS (#42, #43)
    const evMount = document.getElementById("tw-event-countdown");
    if (evMount) {
      evMount.className = "tw-panel";
      evMount.style.marginTop = "24px";
      evMount.innerHTML =
        "<div class='tw-panel-head'><div><span class='tw-kicker'>LIVE COUNTDOWN</span><h3>Next Monday Music Night (8:00 PM IST)</h3></div>" +
        "<button type='button' class='tw-btn is-active' id='tw-ev-ics'>Download .ICS Calendar</button></div>" +
        "<div class='tw-countdown-grid' id='tw-ev-cd-grid'></div>";
      document.getElementById("tw-ev-ics").addEventListener("click", downloadICS);
      function tickEv() {
        const p = formatCountdownParts(getNextMonday8PMIST().diffMs);
        document.getElementById("tw-ev-cd-grid").innerHTML =
          "<div class='tw-cd-box'><div class='tw-cd-val'>" + p.d + "</div><div class='tw-cd-lbl'>Days</div></div>" +
          "<div class='tw-cd-box'><div class='tw-cd-val'>" + p.h + "</div><div class='tw-cd-lbl'>Hours</div></div>" +
          "<div class='tw-cd-box'><div class='tw-cd-val'>" + p.m + "</div><div class='tw-cd-lbl'>Mins</div></div>" +
          "<div class='tw-cd-box'><div class='tw-cd-val'>" + p.s + "</div><div class='tw-cd-lbl'>Secs</div></div>";
      }
      tickEv();
      setInterval(tickEv, 1000);
    }

    // Music player preset chips (#48)
    if (window.location.pathname.toLowerCase().includes("musicplay")) {
      const box = document.createElement("div");
      box.className = "tw-panel";
      box.style.margin = "24px auto";
      box.style.maxWidth = "640px";
      box.innerHTML =
        "<span class='tw-kicker'>QUICK QUEUE PRESETS</span>" +
        "<h3 style='margin:0 0 10px'>Copy Track Query to Player</h3>" +
        "<div class='tw-btn-group' id='tw-music-presets'></div>";
      document.body.appendChild(box);
      const wrap = document.getElementById("tw-music-presets");
      TRACKS.forEach(function (t) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tw-btn";
        b.textContent = t.title;
        b.addEventListener("click", function () {
          const inp = document.querySelector("input[type='text'], #song, #query");
          if (inp) inp.value = t.query;
          toast("Loaded: " + t.title);
        });
        wrap.appendChild(b);
      });
    }

      // Auto FAQ Live Filter (#35)
      const faqList = document.querySelector(".faq-list");
      if (faqList && !document.getElementById("tw-faq-filter")) {
        const faqSearch = document.createElement("input");
        faqSearch.type = "text";
        faqSearch.id = "tw-faq-filter";
        faqSearch.className = "tw-cmd-input";
        faqSearch.placeholder = "Filter FAQ questions...";
        faqList.parentNode.insertBefore(faqSearch, faqList);
        faqSearch.addEventListener("input", function () {
          const q = faqSearch.value.trim().toLowerCase();
          faqList.querySelectorAll(".faq-item").forEach(function (item) {
            item.style.display = !q || item.textContent.toLowerCase().includes(q) ? "" : "none";
          });
        });
      }

    // Community quick posting tips (#44)
    if (window.location.pathname.toLowerCase().includes("community")) {
      const tipBox = document.createElement("div");
      tipBox.className = "tw-panel container";
      tipBox.style.margin = "24px auto";
      tipBox.innerHTML =
        "<span class='tw-kicker'>COMMUNITY GUIDELINES & QUICK LINKS</span>" +
        "<h3 style='margin:0 0 8px'>Share Art, Covers & Synth Tips</h3>" +
        "<p style='margin:0 0 12px;color:var(--tw-muted)'>Keep discussions welcoming, credit original Vocaloid producers & illustrators, and join live Monday 8:00 PM IST listening nights on Discord.</p>" +
        "<div class='tw-btn-group'>" +
          "<a class='tw-btn is-active' href='https://discord.gg/3jhAzkhpvz' target='_blank' rel='noopener'>Join Discord</a>" +
          "<a class='tw-btn' href='events.html'>View Events</a>" +
          "<a class='tw-btn' href='highlights.html'>Browse Highlights</a>" +
        "</div>";
      document.body.appendChild(tipBox);
    }

    // Auto lazy-load + fallback on all existing page images (#40)
    document.querySelectorAll("img").forEach(function (img) {
      if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
      img.addEventListener("error", function () {
        if (!img.dataset.twFallback) {
          img.dataset.twFallback = "1";
          img.src = FALLBACK_IMG;
        }
      });
    });
  }

  /* ---------------- Global Keyboard Shortcuts (#2, #9, #39) ---------------- */
  function setupHotkeys() {
    document.addEventListener("keydown", function (e) {
      const activeModal = document.querySelector(".tw-modal-backdrop.is-open");
      if (e.key === "Escape" && activeModal) {
        closeAllModals();
        return;
      }
      if (activeModal && activeModal.id === "tw-lightbox-modal") {
        if (e.key === "ArrowLeft") openLightbox(lbIndex - 1);
        if (e.key === "ArrowRight") openLightbox(lbIndex + 1);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        renderCmdResults("");
        openModal("tw-cmd-modal");
        return;
      }
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (e.key === "/") {
        e.preventDefault();
        renderCmdResults("");
        openModal("tw-cmd-modal");
      } else if (e.key === "?") {
        openModal("tw-shortcuts-modal");
      } else if (e.key.toLowerCase() === "t" && !e.ctrlKey && !e.metaKey) {
        const cur = lsGet("tw_theme", "sakura");
        const nxt = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
        applyTheme(nxt);
        toast("Theme: " + nxt);
      } else if (e.key.toLowerCase() === "g" && !e.ctrlKey && !e.metaKey) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  /* ---------------- Boot ---------------- */
  function init() {
    applyTheme(lsGet("tw_theme", "sakura"));
    applyScale(lsGet("tw_scale", "md"));
    applyMotion(lsGet("tw_reduced_motion", false));
    injectGlobalChrome();
    mountStudioHub();
    enhanceSubpages();
    setupHotkeys();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
