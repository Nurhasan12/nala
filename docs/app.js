(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-ready');

  // 0. Bilingual EN / ID Translations (persisted in localStorage, auto-detected on first visit)
  const translations = {
    en: {
      skip: 'Skip to content',
      'aria.language': 'Language',
      'aria.theme': 'Toggle color theme',
      'nav.demo': 'Live Demo',
      'nav.highlights': 'Highlights',
      'nav.widgets': '7 Widgets',
      'nav.privacy': 'Privacy',
      'nav.download': 'Download',
      'nav.cta': 'Download v1.2.1',
      'hero.badge': 'New in v1.2.1 · Free Native App · macOS 14+ · EN & ID',
      'hero.title1': 'Your MacBook notch,',
      'hero.title2': 'finally alive.',
      'hero.subtitle': '<strong>Nala</strong> brings an expressive Dynamic Island, Spotify, Apple Music &amp; <strong>YouTube browser synced lyrics</strong>, an offline <strong>File Shelf</strong> (AirDrop, Remove Background, JPG/PNG, Compress, OCR &amp; PDF), Focus Chronograph, and <strong>7 Liquid Glass desktop widgets</strong> — built native to stay light on memory, quiet at idle, and gentle on battery.',
      'hero.download': 'Download Nala v1.2.1',
      'hero.meta': 'Free · Universal Mac',
      'hero.releases': 'Release Notes',
      'demo.tab.music': 'Music',
      'demo.tab.shelf': 'Shelf',
      'demo.tab.focus': 'Focus',
      'demo.tab.notes': 'Notes',
      'demo.tab.copy': 'Copy',
      'demo.util.ocr': 'Scan Screen Text (OCR)',
      'demo.util.mirror': 'Quick Camera Mirror (Stays Open)',
      'demo.util.pin': 'Pin open',
      'demo.util.close': 'Close',
      'demo.mirror.badge': 'Mirror Active · Stays Open',
      'demo.mirror.off': 'Turn Off',
      'demo.shelf.selected': '2 selected',
      'demo.shelf.toolbar': 'File Shelf actions',
      'demo.tool.ocr': 'Extract Text (OCR)',
      'demo.tool.rmbg': 'Remove Background (PNG)',
      'demo.tool.convert': 'Convert JPG / PNG',
      'demo.tool.compress': 'Compress File',
      'demo.tool.pdf': 'Merge to PDF',
      'demo.tool.share': 'Share / AirDrop',
      'demo.focus.oneThing': '✓ One Thing',
      'demo.focus.task': 'Ship Nala v1.2.1',
      'demo.focus.nextPrayer': '🌙 Next Prayer',
      'demo.notes.todo': 'To-Do Deadlines',
      'demo.notes.pad': 'Quick Note',
      'demo.notes.alert': 'H-15m Alert',
      'demo.notes.task1': 'Submit Final Report',
      'demo.notes.meta1': 'Today · 21:30',
      'demo.notes.task2': '○ Review release checklist',
      'demo.notes.placeholder': 'Jot down a quick note or idea...',
      'demo.copy.item1': '"Meeting notes — v1.2.1 launch approved"',
      'demo.copy.item2': '#38BDF8 — Picked with Nala Color Picker',
      'demo.callout.initial': 'Hover the notch above or test Nala v1.2.1 features below',
      'demo.tour.pause': 'Pause Tour',
      'demo.tour.play': 'Play Tour',
      'trigger.lyrics': '🎵 Closed Lyrics',
      'trigger.face': '😊 8 Emotions',
      'trigger.screenshot': '🖼 Screenshot ⌘⇧4',
      'trigger.rmbg': '✂️ Remove BG',
      'trigger.ocr': '🔍 Offline OCR',
      'trigger.mirror': '📷 Quick Mirror',
      'trigger.prayer': '🌙 Prayer Banner',
      'trigger.charger': '⚡ Charger',
      'trigger.airpods': '🎧 Audio',
      'trigger.toggle': '🪟 Expand Glass',
      'pillar.1.title': '100% Native',
      'pillar.1.desc': 'Built purely with SwiftUI, AppKit, and WidgetKit — zero heavy web wrapper.',
      'pillar.2.title': 'Quiet at Idle',
      'pillar.2.desc': 'Event-driven design that sleeps when the notch is closed with no needless background work.',
      'pillar.3.title': 'Memory-Conscious',
      'pillar.3.desc': 'Heavy tools like OCR and Remove Background release memory immediately once done.',
      'pillar.4.title': 'Offline & Private',
      'pillar.4.desc': 'No accounts, no personal tracking — file tools, prayer schedules, and clipboard stay on your Mac.',
      'highlights.eyebrow': "WHAT'S NEW IN V1.2.1 · SIGNATURE DESIGN",
      'highlights.title': 'Every interaction feels alive — and gentle on battery.',
      'highlights.lead': 'Designed to stay out of your way until you need it: hover directly into the physical notch to expand, and let Nala sleep quietly the moment it closes.',
      'highlights.pause': 'Pause Showcase',
      'highlights.play': 'Play Showcase',
      'card1.chip': '8 Expressive Emotions · Compact Wings',
      'card1.badge': 'Companion Character',
      'card1.title': '8 Contextual Emotions & Activity Wings',
      'card1.desc': 'Subtle reactions for Wake, Proud, Focused, Peaceful, Sleepy, Alert, Curious file-drag tracking, and Music Wink — plus compact countdown wings whenever Pomodoro, Timer, or Stopwatch is running.',
      'card2.chip': 'Open & Closed-Notch Synced Lyrics',
      'card2.badge': 'Spotify · Apple Music · Browser YouTube',
      'card2.title': 'Synced Lyrics Everywhere — Even in Your Browser',
      'card2.desc': 'Follow real-time lyrics and playback controls for Spotify, Apple Music, and YouTube / YouTube Music in Safari, Chrome, Arc, Brave, and Edge — with automatic ad detection, seek sync, and closed-notch lyric strip.',
      'card3.slot': 'Shelf · AirDrop · Remove BG · PDF',
      'card3.chip': '1-Click Multi-Select · Offline File Tools',
      'card3.badge': 'All-in-One File Shelf',
      'card3.title': 'Snap, Clean, Convert & Share in One Click',
      'card3.desc': 'New screenshots land straight in the notch — ready for native Share / AirDrop, offline Background Removal (PNG), JPG/PNG conversion, 3-level image & PDF compression, PDF merging, and text extraction (OCR).',
      'card4.badge': 'Calm Utilities & Persistent Mirror',
      'card4.title': 'Quick Mirror, Smart Alerts & Instant Tools',
      'card4.desc': 'Keep Quick Camera Mirror open before meetings until you turn it off, pick screen #HEX colors, scan screen text, and receive calm icon pulses for Copy, Charger, Audio devices, Prayer Time, and To-Do deadlines.',
      'widgets.eyebrow': 'WIDGETKIT · OBSIDIAN LIQUID GLASS',
      'widgets.title': '7 Liquid Glass Desktop Widgets.',
      'widgets.lead': 'Crafted with dark frosted Liquid Glass surfaces, crisp hairline highlights, and bilingual English & Bahasa Indonesia support across every widget.',
      'w1.tag': '100% Offline',
      'w1.title': 'Prayer Times (Kemenag RI & Global)',
      'w1.desc': 'Accurate offline solar calculation right on your Mac — Hijri date support, 30+ Indonesian & global cities, and a gentle prayer banner beneath the notch when prayer time arrives.',
      'w2.tag': 'Ring Chronograph',
      'w2.title': 'Pomodoro, Timer & Stopwatch',
      'w2.desc': 'Precision ring gauge with flexible Focus/Break presets, countdown timer, stopwatch with laps, and a synced desktop widget.',
      'w3.tag': 'Deadlines + Heatmap',
      'w3.title': 'To-Do Deadlines, One Thing & Habits',
      'w3.desc': 'Pin your daily One Thing, schedule deadline reminders with H-15m notch alerts, and track daily habits on a visual heatmap.',
      'w4.tag': 'Liquid Glass',
      'w4.title': 'Countdown & Year Dot-Matrix',
      'w4.desc': 'Track important dates inside Obsidian Liquid Glass alongside a minimalist 52-week dot-matrix view of the year.',
      'w5.tag': 'System Gauges',
      'w5.title': 'Battery, Disk, RAM & Uptime',
      'w5.desc': 'Clean circular gauges updated at your chosen interval, with a one-tap refresh button whenever you want a live snapshot.',
      'w6.tag': 'Customizable',
      'w6.title': 'Daily Quotes & Mini Calendar',
      'w6.desc': 'Curated and personal quotes with instant shuffle, plus a crisp Gregorian & Hijri monthly calendar with milestone markers.',
      'w7.tag': 'Privacy-First · Offline',
      'w7.title': 'Private by Design — Zero Accounts, Zero Personal Data',
      'w7.desc': 'OCR text extraction, background removal, image/PDF compression, and prayer calculations run completely offline on your Mac. Clipboard history stays in temporary memory only and automatically skips sensitive entries from password managers.',
      'dl.eyebrow': 'FREE FOR MACOS · APPLE SILICON & INTEL',
      'dl.title': 'Download Nala v1.2.1',
      'dl.meta': 'Universal Binary (Apple Silicon & Intel) · macOS 14.0 Sonoma or newer · English & Bahasa Indonesia',
      'dl.dmg': 'Download Nala-macOS.dmg',
      'dl.all': 'All Releases & Checksums',
      'dl.fastBadge': 'Recommended · Verified SHA256 Installer',
      'dl.fastDesc': 'Open <strong>Terminal</strong> (<code>⌘ Space</code> → type <code>Terminal</code>), paste once &amp; press Enter — downloads the latest Nala release, verifies SHA256, installs to Applications, registers all 7 widgets, and launches automatically:',
      'dl.copy': 'Copy',
      'dl.copied': 'Copied',
      'dl.manualLabel': 'Or install manually from <code>.dmg</code>',
      'dl.step1': 'Open <code>Nala-macOS.dmg</code> and drag <strong>Nala.app</strong> into your <strong>Applications</strong> folder.',
      'dl.step2': 'Because Nala is distributed free without paid Apple notarization, run this once in Terminal if macOS warns on first launch:',
      'dl.step3': 'Launch <strong>Nala</strong> — hover your top notch to expand, and right-click Desktop → <em>Edit Widgets...</em> → search <strong>Nala</strong>.',
      'footer.brand': 'Nala — Built natively for macOS'
    },
    id: {
      skip: 'Langsung ke konten',
      'aria.language': 'Bahasa',
      'aria.theme': 'Ganti tema warna',
      'nav.demo': 'Demo Langsung',
      'nav.highlights': 'Unggulan',
      'nav.widgets': '7 Widget',
      'nav.privacy': 'Privasi',
      'nav.download': 'Unduh',
      'nav.cta': 'Unduh v1.2.1',
      'hero.badge': 'Baru di v1.2.1 · Aplikasi Native Gratis · macOS 14+ · ID & EN',
      'hero.title1': 'Notch MacBook kamu,',
      'hero.title2': 'kini jauh lebih hidup.',
      'hero.subtitle': '<strong>Nala</strong> menghadirkan Dynamic Island ekspresif, <strong>lirik tersinkronisasi Spotify, Apple Music &amp; YouTube browser</strong>, <strong>File Shelf offline</strong> (AirDrop, Hapus Background, JPG/PNG, Kompres, OCR &amp; PDF), Fokus Chronograph, dan <strong>7 Widget Desktop Liquid Glass</strong> — dibangun native agar ringan di memori, tenang saat idle, dan hemat baterai.',
      'hero.download': 'Unduh Nala v1.2.1',
      'hero.meta': 'Gratis · Universal Mac',
      'hero.releases': 'Catatan Rilis',
      'demo.tab.music': 'Musik',
      'demo.tab.shelf': 'Shelf',
      'demo.tab.focus': 'Fokus',
      'demo.tab.notes': 'Catatan',
      'demo.tab.copy': 'Copy',
      'demo.util.ocr': 'Scan Teks Layar (OCR)',
      'demo.util.mirror': 'Cermin Kamera Cepat (Tetap Terbuka)',
      'demo.util.pin': 'Pin terbuka',
      'demo.util.close': 'Tutup',
      'demo.mirror.badge': 'Cermin Aktif · Tetap Terbuka',
      'demo.mirror.off': 'Matikan',
      'demo.shelf.selected': '2 dipilih',
      'demo.shelf.toolbar': 'Alat File Shelf',
      'demo.tool.ocr': 'Ambil Teks (OCR)',
      'demo.tool.rmbg': 'Hapus Background (PNG)',
      'demo.tool.convert': 'Konversi JPG / PNG',
      'demo.tool.compress': 'Kompres File',
      'demo.tool.pdf': 'Gabung jadi PDF',
      'demo.tool.share': 'Bagikan / AirDrop',
      'demo.focus.oneThing': '✓ One Thing',
      'demo.focus.task': 'Rilis Nala v1.2.1',
      'demo.focus.nextPrayer': '🌙 Sholat Berikutnya',
      'demo.notes.todo': 'To-Do Deadline',
      'demo.notes.pad': 'Catatan Cepat',
      'demo.notes.alert': 'Pengingat H-15m',
      'demo.notes.task1': 'Kirim Laporan Akhir',
      'demo.notes.meta1': 'Hari ini · 21:30',
      'demo.notes.task2': '○ Cek ulang daftar rilis',
      'demo.notes.placeholder': 'Tulis catatan cepat atau ide di sini...',
      'demo.copy.item1': '"Catatan rapat — rilis v1.2.1 disetujui"',
      'demo.copy.item2': '#38BDF8 — Diambil dengan Color Picker Nala',
      'demo.callout.initial': 'Arahkan kursor ke poni di atas atau coba fitur Nala v1.2.1 di bawah',
      'demo.tour.pause': 'Jeda Tur',
      'demo.tour.play': 'Putar Tur',
      'trigger.lyrics': '🎵 Lirik Poni',
      'trigger.face': '😊 8 Ekspresi',
      'trigger.screenshot': '🖼 Screenshot ⌘⇧4',
      'trigger.rmbg': '✂️ Hapus BG',
      'trigger.ocr': '🔍 OCR Offline',
      'trigger.mirror': '📷 Cermin Cepat',
      'trigger.prayer': '🌙 Pengingat Sholat',
      'trigger.charger': '⚡ Charger',
      'trigger.airpods': '🎧 Audio',
      'trigger.toggle': '🪟 Buka Poni',
      'pillar.1.title': '100% Native',
      'pillar.1.desc': 'Dibangun murni dengan SwiftUI, AppKit, dan WidgetKit — tanpa pembungkus web berat.',
      'pillar.2.title': 'Tenang Saat Idle',
      'pillar.2.desc': 'Berbasis event yang tidur saat poni tertutup tanpa proses latar belakang yang sia-sia.',
      'pillar.3.title': 'Irit Memori',
      'pillar.3.desc': 'Alat berat seperti OCR dan Hapus Background langsung melepas memori begitu selesai.',
      'pillar.4.title': 'Offline & Privat',
      'pillar.4.desc': 'Tanpa akun dan tanpa pelacakan pribadi — olah file, jadwal sholat, dan clipboard tetap di Mac kamu.',
      'highlights.eyebrow': 'YANG BARU DI V1.2.1 · DESAIN KHAS',
      'highlights.title': 'Setiap interaksi terasa hidup — dan tetap ramah baterai.',
      'highlights.lead': 'Dirancang agar tidak mengganggu kerja: arahkan kursor tepat ke area poni atas untuk membuka, dan biarkan Nala kembali diam begitu ditutup.',
      'highlights.pause': 'Jeda Animasi',
      'highlights.play': 'Putar Animasi',
      'card1.chip': '8 Ekspresi Karakter · Sayap Aktivitas',
      'card1.badge': 'Karakter Pendamping',
      'card1.title': '8 Ekspresi Kontekstual & Sayap Aktivitas',
      'card1.desc': 'Reaksi lembut untuk Wake, Proud, Focused, Peaceful, Sleepy, Alert, mata Curious saat menyeret file, dan Music Wink — ditambah sayap hitung mundur ringkas saat Pomodoro, Timer, atau Stopwatch aktif.',
      'card2.chip': 'Lirik Tersinkronisasi Poni Terbuka & Tertutup',
      'card2.badge': 'Spotify · Apple Music · YouTube Browser',
      'card2.title': 'Lirik Tersinkronisasi di Mana Saja — Termasuk Browser',
      'card2.desc': 'Ikuti lirik berjalan dan kontrol pemutaran untuk Spotify, Apple Music, serta YouTube & YouTube Music di Safari, Chrome, Arc, Brave, dan Edge — lengkap dengan deteksi iklan otomatis, sinkronisasi seek, dan lirik di poni tertutup.',
      'card3.slot': 'Shelf · AirDrop · Hapus BG · PDF',
      'card3.chip': 'Multi-Pilih 1 Klik · Olah File Offline',
      'card3.badge': 'File Shelf Serba Bisa',
      'card3.title': 'Tangkap, Olah, Konversi & Bagikan Sekali Klik',
      'card3.desc': 'Screenshot baru langsung masuk ke poni — siap untuk Bagikan / AirDrop native, Hapus Background offline (PNG), Konversi JPG/PNG, Kompres gambar & PDF 3 tingkat, Gabung PDF, hingga ambil teks (OCR).',
      'card4.badge': 'Utilitas Tenang & Cermin Tetap Terbuka',
      'card4.title': 'Cermin Cepat, Pengingat Halus & Alat Instan',
      'card4.desc': 'Mode Cermin Kamera tetap terbuka sebelum meeting sampai kamu matikan, ambil warna #HEX layar, scan teks layar, serta notifikasi ikon halus untuk Copy, Charger, Perangkat Audio, Waktu Sholat, dan Deadline To-Do.',
      'widgets.eyebrow': 'WIDGETKIT · OBSIDIAN LIQUID GLASS',
      'widgets.title': '7 Widget Desktop Liquid Glass.',
      'widgets.lead': 'Dirancang dengan permukaan kaca gelap Obsidian Liquid Glass yang tajam serta dukungan penuh Bahasa Indonesia dan English di semua widget.',
      'w1.tag': '100% Offline',
      'w1.title': 'Jadwal Sholat (Kemenag RI & Global)',
      'w1.desc': 'Perhitungan astronomis lokal akurat di Mac kamu — lengkap dengan tanggal Hijriah, 30+ kota Indonesia & dunia, serta pengingat lembut tepat di bawah poni saat waktu sholat tiba.',
      'w2.tag': 'Ring Chronograph',
      'w2.title': 'Pomodoro, Timer & Stopwatch',
      'w2.desc': 'Cincin fokus presisi dengan preset Fokus/Istirahat fleksibel, timer cepat, stopwatch dengan lap, serta widget desktop tersinkronisasi.',
      'w3.tag': 'Deadline + Heatmap',
      'w3.title': 'To-Do Deadline, One Thing & Habit',
      'w3.desc': 'Sematkan prioritas utama harian (One Thing), atur pengingat deadline H-15m di poni, dan catat kebiasaan di heatmap visual.',
      'w4.tag': 'Liquid Glass',
      'w4.title': 'Countdown & Matriks Tahun',
      'w4.desc': 'Pantau tanggal penting bergaya Obsidian Liquid Glass bersama visualisasi matriks 52 minggu perjalanan tahun.',
      'w5.tag': 'Indikator Sistem',
      'w5.title': 'Baterai, Disk, RAM & Uptime',
      'w5.desc': 'Indikator melingkar bersih yang diperbarui sesuai interval pilihanmu, lengkap dengan tombol segarkan 1-klik kapan saja.',
      'w6.tag': 'Bisa Dikustomisasi',
      'w6.title': 'Kutipan Harian & Kalender Mini',
      'w6.desc': 'Kutipan pilihan dan catatan pribadi dengan acak instan, plus kalender bulanan Masehi & Hijriah lengkap dengan penanda target.',
      'w7.tag': 'Utamakan Privasi · Offline',
      'w7.title': 'Privat Sejak Awal — Tanpa Akun, Tanpa Data Pribadi',
      'w7.desc': 'Ekstraksi teks OCR, hapus background, kompres/konversi file, dan jadwal sholat berjalan 100% offline di Mac kamu. Riwayat clipboard hanya ada di memori sementara dan otomatis melewati data rahasia dari password manager.',
      'dl.eyebrow': 'GRATIS UNTUK MACOS · APPLE SILICON & INTEL',
      'dl.title': 'Unduh Nala v1.2.1',
      'dl.meta': 'Universal Binary (Apple Silicon & Intel) · macOS 14.0 Sonoma ke atas · Bahasa Indonesia & English',
      'dl.dmg': 'Unduh Nala-macOS.dmg',
      'dl.all': 'Semua Rilis & Checksum',
      'dl.fastBadge': 'Direkomendasikan · Verifikasi SHA256 Otomatis',
      'dl.fastDesc': 'Buka <strong>Terminal</strong> (<code>⌘ Space</code> → ketik <code>Terminal</code>), tempel sekali lalu tekan Enter — otomatis mengunduh Nala terbaru, verifikasi SHA256, pasang ke Applications, daftarkan ke-7 widget, lalu langsung dibuka:',
      'dl.copy': 'Salin',
      'dl.copied': 'Tersalin',
      'dl.manualLabel': 'Atau pasang manual dari <code>.dmg</code>',
      'dl.step1': 'Buka <code>Nala-macOS.dmg</code> lalu seret <strong>Nala.app</strong> ke folder <strong>Applications</strong>.',
      'dl.step2': 'Karena Nala dibagikan gratis tanpa notarization berbayar Apple, jalankan perintah ini satu kali di Terminal bila macOS menampilkan peringatan saat pertama dibuka:',
      'dl.step3': 'Jalankan <strong>Nala</strong> — arahkan kursor ke poni atas untuk membuka, lalu klik kanan Desktop → <em>Edit Widgets...</em> → cari <strong>Nala</strong>.',
      'footer.brand': 'Nala — Dibangun native untuk macOS'
    }
  };

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem('nala-lang');
      if (saved === 'en' || saved === 'id') return saved;
    } catch {}
    return (navigator.language || '').toLowerCase().startsWith('id') ? 'id' : 'en';
  }

  let currentLang = detectInitialLang();
  const langButtons = document.querySelectorAll('.lang-btn');

  function t(key) {
    return translations[currentLang]?.[key] ?? translations.en[key] ?? key;
  }

  function applyLanguage(lang) {
    currentLang = lang === 'id' ? 'id' : 'en';
    document.documentElement.lang = currentLang;
    try { localStorage.setItem('nala-lang', currentLang); } catch {}

    langButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === currentLang));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const val = t(el.dataset.i18nHtml);
      if (val) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const val = t(el.dataset.i18nAria);
      if (val) el.setAttribute('aria-label', val);
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const val = t(el.dataset.i18nTitle);
      if (val) {
        if (el.hasAttribute('interestfor')) {
          const tip = document.getElementById(el.getAttribute('interestfor'));
          if (tip) tip.textContent = val;
        } else {
          el.setAttribute('title', val);
        }
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (val) el.setAttribute('placeholder', val);
    });

    updateTourButtonLabel();
    syncShowcaseMotionState(false);
    updateShelfSelectionStatus();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // 1. Two-state Theme Toggle (Modern Web Guidance: system default vs explicit opposite override)
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggleBtn = document.getElementById('theme-toggle');

  function applyStoredScheme() {
    try {
      metaScheme.content = localStorage.getItem('color-scheme') ?? 'light dark';
    } catch {
      metaScheme.content = 'light dark';
    }
  }

  themeToggleBtn?.addEventListener('click', () => {
    const systemIsDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const systemScheme = systemIsDark ? 'dark' : 'light';
    let stored = null;
    try { stored = localStorage.getItem('color-scheme'); } catch {}
    const rendered = (stored === 'dark' || stored === 'light') ? stored : systemScheme;
    const target = rendered === 'dark' ? 'light' : 'dark';

    if (target === systemScheme) {
      try { localStorage.removeItem('color-scheme'); } catch {}
      metaScheme.content = 'light dark';
    } else {
      try { localStorage.setItem('color-scheme', target); } catch {}
      metaScheme.content = target;
    }
  });

  window.addEventListener('storage', (e) => {
    if (e.key === 'color-scheme') applyStoredScheme();
  });

  // 2. Copy Button (Invoker Commands + progressive fallback + accessible status bubble)
  const copyTimers = new WeakMap();
  let lastAnnounced = '';

  function reportCopy(button, ok) {
    const tip = button.nextElementSibling;
    clearTimeout(copyTimers.get(button));
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');

    let message = ok ? t('dl.copied') : (currentLang === 'id' ? 'Gagal menyalin' : 'Copy failed');
    if (message === lastAnnounced) message += '\u00A0';
    lastAnnounced = message;

    if (tip) tip.textContent = '';
    void button.offsetWidth;
    button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    requestAnimationFrame(() => {
      if (tip) tip.textContent = message;
    });

    copyTimers.set(button, setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      if (tip) tip.textContent = '';
    }, 2000));
  }

  async function runCopy(button, target) {
    const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      reportCopy(button, true);
    } catch {
      reportCopy(button, false);
    }
  }

  if ('CommandEvent' in window) {
    document.addEventListener('command', (event) => {
      if (event.command === '--copy') runCopy(event.source, event.target);
    }, true);
  } else {
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command="--copy"]');
      if (!button) return;
      const target = document.getElementById(button.getAttribute('commandfor'));
      if (target) runCopy(button, target);
    });
  }

  // 3. Interactive Nala Dynamic Notch Playground + Guided Live Tour
  const notch = document.getElementById('nala-notch');
  const wingLeft = document.getElementById('wing-left');
  const wingRight = document.getElementById('wing-right');
  const bannerText = document.getElementById('notch-banner-text');
  const bannerDot = document.getElementById('notch-banner-dot');
  const ocrBtn = document.getElementById('notch-ocr-btn');
  const mirrorBtn = document.getElementById('notch-mirror-btn');
  const mirrorOverlay = document.getElementById('demo-mirror-overlay');
  const mirrorOffBtn = document.getElementById('demo-mirror-off');
  const notchPanelsEl = document.getElementById('notch-panels');
  const pinBtn = document.getElementById('notch-pin-btn');
  const closeBtn = document.getElementById('notch-close-btn');
  const tablist = document.querySelector('.notch-tabs');
  const tabs = Array.from(document.querySelectorAll('.ntab'));
  const panels = document.querySelectorAll('.npanel');
  const calloutTag = document.getElementById('callout-tag');
  const calloutText = document.getElementById('callout-text');
  const tourToggleBtn = document.getElementById('tour-toggle-btn');
  const triggerButtons = document.querySelectorAll('[data-trigger]');

  let isPinned = false;
  let isMirrorActive = false;
  let toastTimeout = null;
  let faceTimeout = null;
  let tourRunning = !prefersReducedMotion;
  let tourTimer = null;
  let tourStep = 0;

  function setCallout(tag, textEn, textId) {
    if (calloutTag) calloutTag.textContent = tag;
    if (calloutText) calloutText.textContent = currentLang === 'id' ? (textId || textEn) : textEn;
  }

  function highlightTrigger(name) {
    triggerButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.trigger === name));
  }

  function clearNotchTimers() {
    clearTimeout(toastTimeout);
    clearTimeout(faceTimeout);
  }

  function setMirrorMode(active) {
    isMirrorActive = active;
    mirrorBtn?.setAttribute('aria-pressed', String(active));
    if (mirrorOverlay) mirrorOverlay.hidden = !active;
    if (notchPanelsEl) notchPanelsEl.hidden = active;
  }

  function setNotchState(state) {
    clearNotchTimers();
    if (state !== 'expanded' && isMirrorActive) {
      setMirrorMode(false);
    }
    if (state !== 'toast' && state !== 'face' && state !== 'banner' && state !== 'lyrics') {
      wingLeft.innerHTML = '';
      wingRight.innerHTML = '';
    }
    notch.dataset.state = state;
  }

  function selectTab(target) {
    if (isMirrorActive) setMirrorMode(false);
    tabs.forEach((tEl) => {
      const active = tEl.dataset.tab === target;
      tEl.classList.toggle('is-active', active);
      tEl.setAttribute('aria-selected', String(active));
    });
    panels.forEach((p) => {
      const active = p.dataset.panel === target;
      p.classList.toggle('is-active', active);
      p.hidden = !active;
    });
  }

  function openNotch(tabName) {
    if (tabName) selectTab(tabName);
    setNotchState('expanded');
  }

  function closeNotch(withFace = true) {
    isPinned = false;
    pinBtn?.classList.remove('is-pinned');
    pinBtn?.setAttribute('aria-pressed', 'false');
    setMirrorMode(false);
    setNotchState('closed');
    if (withFace) {
      faceTimeout = setTimeout(() => showFaceBlink(false), 320);
    }
  }

  function showFaceBlink(happy = false) {
    isPinned = false;
    pinBtn?.classList.remove('is-pinned');
    pinBtn?.setAttribute('aria-pressed', 'false');
    setMirrorMode(false);
    clearNotchTimers();
    if (happy) {
      wingLeft.innerHTML = '<span class="nala-happy-eye"></span>';
      wingRight.innerHTML = '<span class="nala-happy-eye"></span>';
    } else {
      wingLeft.innerHTML = '<span class="nala-eye"></span>';
      wingRight.innerHTML = '<span class="nala-eye"></span>';
    }
    notch.dataset.state = 'face';

    if (!happy) {
      const eyes = () => notch.querySelectorAll('.nala-eye');
      const blink = (delay) => setTimeout(() => {
        eyes().forEach((e) => e.classList.add('is-blinking'));
        setTimeout(() => eyes().forEach((e) => e.classList.remove('is-blinking')), 105);
      }, delay);
      blink(260);
      blink(900);
    }

    faceTimeout = setTimeout(() => {
      if (notch.dataset.state === 'face') setNotchState('closed');
    }, 2000);
  }

  function showMicroToast(leftHTML, rightHTML, duration = 2100) {
    isPinned = false;
    pinBtn?.classList.remove('is-pinned');
    pinBtn?.setAttribute('aria-pressed', 'false');
    setMirrorMode(false);
    clearNotchTimers();
    wingLeft.innerHTML = leftHTML;
    wingRight.innerHTML = rightHTML;
    notch.dataset.state = 'toast';
    toastTimeout = setTimeout(() => {
      if (notch.dataset.state === 'toast') setNotchState('closed');
    }, duration);
  }

  function showChinBanner(leftHTML, rightHTML, message, accentColor = '#2dd4bf', duration = 2700, stateName = 'banner') {
    isPinned = false;
    pinBtn?.classList.remove('is-pinned');
    pinBtn?.setAttribute('aria-pressed', 'false');
    setMirrorMode(false);
    clearNotchTimers();
    wingLeft.innerHTML = leftHTML;
    wingRight.innerHTML = rightHTML;
    if (bannerText) {
      bannerText.textContent = message;
      bannerText.style.color = accentColor;
    }
    if (bannerDot) {
      bannerDot.style.background = accentColor;
      bannerDot.style.boxShadow = `0 0 8px ${accentColor}`;
    }
    notch.dataset.state = stateName;
    toastTimeout = setTimeout(() => {
      if (notch.dataset.state === stateName) setNotchState('closed');
    }, duration);
  }

  let emotionCycle = 0;

  function triggerDemoAction(action, fromUser = false) {
    if (fromUser) stopAutoTour();
    highlightTrigger(action);

    switch (action) {
      case 'toggle':
        if (notch.dataset.state === 'expanded') {
          setCallout('FACE PEEK', 'Closing the notch triggers a subtle blink & smile reaction', 'Menutup poni memicu kedipan & senyuman lembut');
          closeNotch(true);
        } else {
          isPinned = true;
          pinBtn?.classList.add('is-pinned');
          pinBtn?.setAttribute('aria-pressed', 'true');
          openNotch('music');
          setCallout('DYNAMIC ISLAND', 'Smooth frosted glass morph with 5 quick tabs & utility buttons', 'Transisi kaca gelap mulus dengan 5 tab cepat & utilitas instan');
        }
        break;
      case 'lyrics':
        setCallout(
          'CLOSED LYRICS',
          'Live synced lyrics right beneath the closed notch for Spotify, Apple Music & YouTube Browser',
          'Lirik tersinkronisasi tampil rapi di bawah poni tertutup untuk Spotify, Apple Music & YouTube Browser'
        );
        showChinBanner(
          '<span class="demo-eq-bars" style="color:#f87171;height:12px"><i></i><i></i><i></i></span>',
          '<span style="color:#f87171;font-size:0.78rem">▶</span>',
          '♪ Building something light, fast & clean',
          '#f8fafc',
          2800,
          'lyrics'
        );
        break;
      case 'face': {
        const happy = emotionCycle % 2 === 1;
        emotionCycle += 1;
        setCallout(
          happy ? 'PROUD (^ ◡ ^)' : '8 EMOTIONS',
          happy
            ? 'Celebrate completing your One Thing with cheerful ^ ◡ ^ eyes'
            : '8 contextual expressions — Wake, Proud, Focused, Peaceful, Sleepy, Alert, Curious & Music Wink',
          happy
            ? 'Rayakan saat One Thing selesai dengan mata ceria ^ ◡ ^'
            : '8 ekspresi kontekstual — Wake, Proud, Focused, Peaceful, Sleepy, Alert, Curious & Music Wink'
        );
        showFaceBlink(happy);
        break;
      }
      case 'screenshot':
        setCallout(
          '⌘⇧4 SCREENSHOT',
          'Captured instantly with a mini thumbnail & check — auto-added to File Shelf',
          'Langsung tertangkap dengan thumbnail mini + centang — otomatis masuk File Shelf'
        );
        showMicroToast('<span class="toast-thumb">🖼</span>', '<span class="toast-check">✓</span>', 2300);
        break;
      case 'rmbg':
        openNotch('shelf');
        triggerShelfRemoveBg();
        break;
      case 'ocr':
        setCallout(
          'OFFLINE OCR',
          'Extracts text from screen regions or Shelf images completely offline to clipboard',
          'Ambil teks dari layar atau gambar Shelf 100% offline langsung ke clipboard'
        );
        showChinBanner(
          '<span style="color:#38bdf8">🔍</span>',
          '<span class="toast-check">✓</span>',
          currentLang === 'id' ? 'Teks layar disalin ke Clipboard' : 'Screen text copied to Clipboard',
          '#67e8f9',
          2500
        );
        break;
      case 'mirror':
        openNotch();
        setMirrorMode(true);
        setCallout(
          'QUICK MIRROR',
          'Stays open even when your cursor leaves the notch — until you turn Mirror off',
          'Poni tetap terbuka walau kursor keluar poni — sampai kamu matikan mode cermin'
        );
        break;
      case 'charger':
        setCallout(
          'CHARGER EVENT',
          'Subtle battery pulse on plug/unplug with no background polling',
          'Notifikasi baterai halus saat colok/cabut charger tanpa polling'
        );
        showMicroToast('<span style="color:#4ade80">⚡</span>', '<span class="toast-pct">88%</span>', 2200);
        break;
      case 'airpods':
        setCallout(
          'AUDIO CONNECTED',
          'Clean wing pulse when AirPods or external audio devices connect',
          'Ikon singkat saat AirPods atau perangkat audio tersambung'
        );
        showMicroToast('<span>🎧</span>', '<span class="toast-check">✓</span>', 2100);
        break;
      case 'prayer':
        setCallout(
          'PRAYER BANNER',
          '100% offline prayer schedule shows a gentle reminder beneath the notch',
          'Jadwal sholat 100% offline menampilkan pengingat lembut tepat di bawah poni'
        );
        showChinBanner(
          '<span style="color:#2dd4bf">🌙</span>',
          '<span style="color:#5eead4">18:08</span>',
          currentLang === 'id' ? 'Waktunya Sholat Maghrib' : 'Time for Maghrib Prayer',
          '#5eead4',
          2800
        );
        break;
    }
  }

  // Auto-Guided Live Tour showcasing v1.2.0 highlights
  const tourSequence = [
    { run: () => triggerDemoAction('lyrics', false), wait: 2900 },
    { run: () => triggerDemoAction('face', false), wait: 2300 },
    { run: () => triggerDemoAction('screenshot', false), wait: 2200 },
    {
      run: () => {
        highlightTrigger('rmbg');
        openNotch('shelf');
        setCallout(
          'FILE SHELF V1.2',
          'Clean icon toolbar: OCR, Remove BG, Convert JPG/PNG, Compress, Merge PDF & AirDrop',
          'Toolbar ikon ringkas: OCR, Hapus BG, Konversi JPG/PNG, Kompres, Gabung PDF & AirDrop'
        );
      },
      wait: 3200
    },
    {
      run: () => {
        highlightTrigger('toggle');
        openNotch('music');
        setMusicSource(true);
        setCallout(
          'YOUTUBE LYRICS',
          'Synced lyrics & controls for YouTube / YouTube Music right from your browser',
          'Lirik tersinkronisasi & kontrol YouTube / YouTube Music langsung dari browser'
        );
      },
      wait: 3000
    },
    {
      run: () => {
        highlightTrigger('toggle');
        openNotch('focus');
        setCallout(
          'FOCUS CHRONOGRAPH',
          'Pomodoro, Timer & Stopwatch with compact closed-notch countdown wings',
          'Pomodoro, Timer & Stopwatch dengan sayap hitung mundur ringkas saat poni tertutup'
        );
      },
      wait: 2800
    },
    { run: () => triggerDemoAction('prayer', false), wait: 2800 }
  ];

  function updateTourButtonLabel() {
    if (!tourToggleBtn) return;
    tourToggleBtn.textContent = tourRunning ? t('demo.tour.pause') : t('demo.tour.play');
  }

  function runNextTourStep() {
    if (!tourRunning) return;
    const current = tourSequence[tourStep];
    current.run();
    tourStep = (tourStep + 1) % tourSequence.length;
    tourTimer = setTimeout(runNextTourStep, current.wait);
  }

  function startAutoTour() {
    if (tourRunning) return;
    tourRunning = true;
    updateTourButtonLabel();
    runNextTourStep();
  }

  function stopAutoTour() {
    tourRunning = false;
    clearTimeout(tourTimer);
    updateTourButtonLabel();
  }

  tourToggleBtn?.addEventListener('click', () => {
    if (tourRunning) stopAutoTour();
    else startAutoTour();
  });

  if (tourRunning) {
    tourTimer = setTimeout(runNextTourStep, 900);
  }

  notch?.addEventListener('mouseenter', () => {
    stopAutoTour();
    if (notch.dataset.state !== 'expanded') {
      openNotch();
      setCallout(
        'INTERACTIVE',
        'Explore all 5 tabs inside Nala — move cursor out to see the blink & smile',
        'Jelajahi ke-5 tab Nala — geser kursor keluar untuk melihat reaksi kedip & senyum'
      );
    }
  });

  notch?.addEventListener('mouseleave', () => {
    if (notch.dataset.state === 'expanded' && !isPinned && !isMirrorActive) {
      closeNotch(true);
    }
  });

  notch?.addEventListener('click', () => {
    stopAutoTour();
    if (notch.dataset.state !== 'expanded') openNotch();
  });

  ocrBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    triggerDemoAction('ocr', true);
  });

  mirrorBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    const next = !isMirrorActive;
    if (next) openNotch();
    setMirrorMode(next);
    if (next) {
      setCallout(
        'QUICK MIRROR',
        'Mirror active — notch stays open even when your cursor moves away',
        'Mode cermin aktif — poni tetap terbuka walau kursor keluar dari poni'
      );
    } else {
      setCallout('MIRROR OFF', 'Camera stopped cleanly — auto-close restored', 'Kamera dimatikan — auto-tutup normal aktif kembali');
    }
  });

  mirrorOffBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setMirrorMode(false);
    setCallout('MIRROR OFF', 'Camera stopped cleanly — auto-close restored', 'Kamera dimatikan — auto-tutup normal aktif kembali');
  });

  pinBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    isPinned = !isPinned;
    pinBtn.classList.toggle('is-pinned', isPinned);
    pinBtn.setAttribute('aria-pressed', String(isPinned));
  });

  closeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    closeNotch(true);
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', (e) => {
      e.stopPropagation();
      stopAutoTour();
      selectTab(tab.dataset.tab);
    });
  });

  // Keyboard arrow navigation for Notch tablist (WAI-ARIA tabs pattern)
  tablist?.addEventListener('keydown', (e) => {
    const idx = tabs.indexOf(document.activeElement);
    if (idx === -1) return;
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;
    if (nextIdx !== -1) {
      e.preventDefault();
      stopAutoTour();
      tabs[nextIdx].focus();
      selectTab(tabs[nextIdx].dataset.tab);
    }
  });

  // Music Tab: Play/Pause + Spotify <-> YouTube Browser Source Switcher
  const playBtn = document.getElementById('demo-play-btn');
  const lyricLine = document.getElementById('demo-lyric-line');
  const eqBars = document.getElementById('demo-eq-bars');
  const musicArt = document.getElementById('demo-music-art');
  const sourceBtn = document.getElementById('demo-source-btn');
  const musicTitle = document.getElementById('demo-music-title');
  const musicArtist = document.getElementById('demo-music-artist');
  let demoPlaying = true;
  let isYouTubeSource = false;

  function setMusicSource(youtube) {
    isYouTubeSource = youtube;
    musicArt?.classList.toggle('is-youtube', youtube);
    sourceBtn?.classList.toggle('is-youtube', youtube);
    if (sourceBtn) sourceBtn.textContent = youtube ? '• YouTube (Chrome)' : '• Spotify';
    if (musicTitle) musicTitle.textContent = youtube ? 'Lofi Hip Hop Radio — Beats to Study' : 'Midnight Focus';
    if (musicArtist) musicArtist.textContent = youtube ? 'YouTube Browser' : 'Lo-Fi Beats';
  }

  sourceBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    setMusicSource(!isYouTubeSource);
    setCallout(
      isYouTubeSource ? 'YOUTUBE BROWSER' : 'SPOTIFY',
      isYouTubeSource
        ? 'Synced lyrics & controls for YouTube / YouTube Music right in Safari, Chrome, Arc, Brave or Edge'
        : 'Spotify live seek sync & automatic ad detection with synced lyrics',
      isYouTubeSource
        ? 'Lirik tersinkronisasi & kontrol YouTube / YouTube Music langsung di Safari, Chrome, Arc, Brave atau Edge'
        : 'Sinkronisasi seek cepat Spotify & deteksi iklan otomatis dengan lirik berjalan'
    );
  });

  playBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    demoPlaying = !demoPlaying;
    playBtn.textContent = demoPlaying ? '❚❚' : '▶';
    eqBars?.classList.toggle('is-paused', !demoPlaying);
    if (lyricLine) {
      lyricLine.textContent = demoPlaying
        ? 'Building something light, fast & clean'
        : (currentLang === 'id' ? 'Dijeda — klik ▶ untuk lanjut' : 'Paused — click ▶ to resume');
    }
  });

  // Focus Tab: Pomodoro / Timer / Stopwatch Switcher
  const focusModes = {
    pomodoro: { time: '25:00', sub: '±5m · Break 5m', offset: 48, color: '#38bdf8' },
    timer:    { time: '15:00', sub: 'Quick Timer · ±5m', offset: 96, color: '#a78bfa' },
    stopwatch:{ time: '04:12.6', sub: 'Lap #2 · Running', offset: 142, color: '#2dd4bf' }
  };
  const focusModeBtns = document.querySelectorAll('[data-fmode]');
  const demoFocusTime = document.getElementById('demo-focus-time');
  const demoFocusSub = document.getElementById('demo-focus-sub');
  const demoRingProg = document.getElementById('demo-ring-prog');

  focusModeBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      stopAutoTour();
      const spec = focusModes[btn.dataset.fmode];
      if (!spec) return;
      focusModeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (demoFocusTime) demoFocusTime.textContent = spec.time;
      if (demoFocusSub) demoFocusSub.textContent = spec.sub;
      if (demoRingProg) {
        demoRingProg.style.strokeDashoffset = String(spec.offset);
        demoRingProg.style.stroke = spec.color;
      }
      setCallout(
        'FOCUS CHRONOGRAPH',
        `Switched to ${btn.textContent} mode with closed-notch countdown wings`,
        `Beralih ke mode ${btn.textContent} dengan indikator ringkas di sayap poni`
      );
    });
  });

  // Notes / To-Do Switcher
  const noteSegBtns = document.querySelectorAll('[data-nseg]');
  const demoTodoView = document.getElementById('demo-todo-view');
  const demoPadView = document.getElementById('demo-pad-view');

  noteSegBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      stopAutoTour();
      const target = btn.dataset.nseg;
      noteSegBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (demoTodoView) demoTodoView.hidden = target !== 'todo';
      if (demoPadView) demoPadView.hidden = target !== 'note';
    });
  });

  // File Shelf v1.2.0: 1-Click Card Selection + Style 2 Icon Toolbar + Dark-Glass Mini Popovers
  const shelfCardsEl = document.getElementById('demo-shelf-cards');
  const shelfCardBtns = Array.from(document.querySelectorAll('.shelf-card'));
  const shelfStatusEl = document.getElementById('demo-shelf-status');
  const shelfPopoverEl = document.getElementById('demo-shelf-popover');
  const shelfOcrBtn = document.getElementById('demo-shelf-ocr');
  const shelfRmbgBtn = document.getElementById('demo-shelf-rmbg');
  const shelfConvertBtn = document.getElementById('demo-shelf-convert');
  const shelfCompressBtn = document.getElementById('demo-shelf-compress');
  const shelfMergeBtn = document.getElementById('demo-shelf-merge');
  const shelfShareBtn = document.getElementById('demo-shelf-share');
  const name1 = document.getElementById('demo-name-1');
  const size1 = document.getElementById('demo-size-1');
  const size2 = document.getElementById('demo-size-2');
  const size3 = document.getElementById('demo-size-3');
  let openShelfPopover = null;

  function updateShelfSelectionStatus() {
    if (!shelfStatusEl) return;
    const count = shelfCardBtns.filter((c) => c.classList.contains('is-selected')).length;
    if (count > 0) {
      shelfStatusEl.textContent = currentLang === 'id' ? `${count} dipilih` : `${count} selected`;
    } else {
      shelfStatusEl.textContent = currentLang === 'id' ? '3 item · klik pilih' : '3 items · click to select';
    }
  }

  function pulseSelectedCards() {
    shelfCardsEl?.querySelectorAll('.shelf-card.is-selected').forEach((card) => {
      card.classList.add('is-pulse');
      setTimeout(() => card.classList.remove('is-pulse'), 360);
    });
  }

  function closeShelfPopover() {
    openShelfPopover = null;
    if (shelfPopoverEl) {
      shelfPopoverEl.hidden = true;
      shelfPopoverEl.innerHTML = '';
    }
    shelfConvertBtn?.setAttribute('aria-expanded', 'false');
    shelfCompressBtn?.setAttribute('aria-expanded', 'false');
  }

  function showShelfPopover(kind) {
    if (openShelfPopover === kind) {
      closeShelfPopover();
      return;
    }
    openShelfPopover = kind;
    shelfConvertBtn?.setAttribute('aria-expanded', String(kind === 'convert'));
    shelfCompressBtn?.setAttribute('aria-expanded', String(kind === 'compress'));
    if (!shelfPopoverEl) return;

    if (kind === 'convert') {
      const label = currentLang === 'id' ? 'Konversi' : 'Convert';
      shelfPopoverEl.innerHTML = `
        <span class="shelf-pop-label">${label}</span>
        <button type="button" class="shelf-pop-opt" data-convert="JPG">JPG</button>
        <button type="button" class="shelf-pop-opt" data-convert="PNG">PNG</button>
      `;
    } else {
      const label = currentLang === 'id' ? 'Kompres' : 'Compress';
      const lSmall = currentLang === 'id' ? 'Kecil' : 'Small';
      const lMed = currentLang === 'id' ? 'Sedang' : 'Medium';
      const lHigh = currentLang === 'id' ? 'Tinggi' : 'High';
      shelfPopoverEl.innerHTML = `
        <span class="shelf-pop-label">${label}</span>
        <button type="button" class="shelf-pop-opt" data-compress="small">${lSmall}</button>
        <button type="button" class="shelf-pop-opt is-default" data-compress="medium">${lMed}</button>
        <button type="button" class="shelf-pop-opt" data-compress="high">${lHigh}</button>
      `;
    }
    shelfPopoverEl.hidden = false;
  }

  function triggerShelfRemoveBg() {
    closeShelfPopover();
    pulseSelectedCards();
    if (name1) name1.textContent = 'Screenshot_nobg.png';
    if (size1) size1.textContent = '920 KB';
    setCallout(
      'REMOVE BG',
      'Background removed completely offline — saved as transparent PNG in Shelf',
      'Background dihapus 100% offline — langsung jadi PNG transparan di Shelf'
    );
  }

  shelfCardBtns.forEach((card) => {
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      stopAutoTour();
      const next = !card.classList.contains('is-selected');
      card.classList.toggle('is-selected', next);
      card.setAttribute('aria-pressed', String(next));
      updateShelfSelectionStatus();
    });
  });

  shelfOcrBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeShelfPopover();
    triggerDemoAction('ocr', true);
  });

  shelfRmbgBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    triggerShelfRemoveBg();
  });

  shelfConvertBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    showShelfPopover('convert');
  });

  shelfCompressBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    showShelfPopover('compress');
  });

  shelfPopoverEl?.addEventListener('click', (e) => {
    e.stopPropagation();
    const convBtn = e.target.closest('[data-convert]');
    if (convBtn) {
      const fmt = convBtn.dataset.convert;
      closeShelfPopover();
      pulseSelectedCards();
      if (name1) name1.textContent = `Screenshot.${fmt.toLowerCase()}`;
      setCallout(
        `CONVERT → ${fmt}`,
        `Converted image offline to ${fmt} (with crisp white flattening for JPG)`,
        `Gambar berhasil dikonversi offline ke ${fmt} langsung di File Shelf`
      );
      return;
    }
    const compBtn = e.target.closest('[data-compress]');
    if (compBtn) {
      const lvl = compBtn.dataset.compress;
      const map = {
        small:  { s1: '310 KB', s2: '590 KB', s3: '190 KB', en: 'Small', id: 'Kecil' },
        medium: { s1: '520 KB', s2: '940 KB', s3: '295 KB', en: 'Medium', id: 'Sedang' },
        high:   { s1: '890 KB', s2: '1.4 MB', s3: '420 KB', en: 'High', id: 'Tinggi' }
      }[lvl];
      closeShelfPopover();
      pulseSelectedCards();
      if (map) {
        if (size1) size1.textContent = map.s1;
        if (size2) size2.textContent = map.s2;
        if (size3) size3.textContent = map.s3;
        setCallout(
          `COMPRESS (${currentLang === 'id' ? map.id.toUpperCase() : map.en.toUpperCase()})`,
          `Compressed images & PDFs at ${map.en} quality while keeping PDF text sharp`,
          `Kompres gambar & PDF kualitas ${map.id} dengan teks PDF tetap tajam`
        );
      }
    }
  });

  shelfMergeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    closeShelfPopover();
    pulseSelectedCards();
    setCallout(
      'MERGE PDF',
      'Combined selected images & PDFs cleanly into a single PDF file',
      'Menggabungkan gambar & PDF terpilih menjadi satu file PDF rapi'
    );
  });

  shelfShareBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    closeShelfPopover();
    pulseSelectedCards();
    setCallout(
      'SHARE / AIRDROP',
      'Opens native macOS Share / AirDrop picker for your selected Shelf items',
      'Membuka menu Share / AirDrop native macOS untuk item terpilih di Shelf'
    );
  });

  // Modern Web Guidance: Roving-tabindex fallback for toolbar ONLY when native `focusgroup` is unsupported
  const shelfToolbar = document.querySelector('[role="toolbar"]');
  if (shelfToolbar && !('focusGroup' in HTMLElement.prototype)) {
    const items = Array.from(shelfToolbar.querySelectorAll('button'));
    items.forEach((b, i) => { b.tabIndex = i === 0 ? 0 : -1; });
    shelfToolbar.addEventListener('focusin', ({ target }) => {
      if (items.includes(target)) {
        items.forEach((b) => { b.tabIndex = b === target ? 0 : -1; });
      }
    });
    shelfToolbar.addEventListener('keydown', (e) => {
      const idx = items.indexOf(document.activeElement);
      if (idx === -1) return;
      const rtl = getComputedStyle(shelfToolbar).direction === 'rtl';
      let next = -1;
      if (e.key === 'ArrowRight') next = (idx + (rtl ? -1 : 1) + items.length) % items.length;
      else if (e.key === 'ArrowLeft') next = (idx + (rtl ? 1 : -1) + items.length) % items.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = items.length - 1;
      if (next !== -1) {
        e.preventDefault();
        items[next].focus();
      }
    });
  }

  // Modern Web Guidance: Progressive upgrade of icon-only toolbar tooltips to native popover="hint" + interestfor
  if ('interestForElement' in HTMLButtonElement.prototype && CSS.supports('position-area', 'block-end')) {
    document.querySelectorAll('[role="toolbar"] button[title]').forEach((b, i) => {
      const tip = document.createElement('div');
      tip.id = `nala-tb-tip-${i}`;
      tip.className = 'nala-hint';
      tip.setAttribute('popover', 'hint');
      tip.textContent = b.title;
      b.setAttribute('interestfor', tip.id);
      b.removeAttribute('title');
      document.body.append(tip);
    });
  }

  triggerButtons.forEach((btn) => {
    btn.addEventListener('click', () => triggerDemoAction(btn.dataset.trigger, true));
  });

  // 4. Showcase Card 4: Calm Hardware Pulse Cycler + Pause/Resume Control (WCAG 2.2.2)
  const showcaseGrid = document.getElementById('anim-showcase-grid');
  const showcaseMotionBtn = document.getElementById('showcase-motion-btn');
  const cardToastPill = document.getElementById('card-toast-pill');
  const cardToastLeft = document.getElementById('card-toast-left');
  const cardToastRight = document.getElementById('card-toast-right');
  const cardToastLabel = document.getElementById('card-toast-label');

  const cardToasts = [
    { l: '🌙', r: '18:08', en: 'Prayer Time · Subtle Chin Banner', id: 'Waktu Sholat · Banner Halus' },
    { l: '🔍', r: '✓', en: 'Offline OCR · Text Copied', id: 'OCR Offline · Teks Disalin' },
    { l: '📷', r: '●', en: 'Quick Mirror · Stays Open', id: 'Cermin Cepat · Tetap Terbuka' },
    { l: '🖼', r: '✓', en: '⌘⇧4 Screenshot · Added to Shelf', id: '⌘⇧4 Screenshot · Masuk ke Shelf' },
    { l: '⚡', r: '88%', en: 'Charger Event · Battery Status', id: 'Event Charger · Status Baterai' },
    { l: '🎧', r: '✓', en: 'Audio Device · Connected', id: 'Perangkat Audio · Tersambung' },
    { l: '🎨', r: '✓', en: '#HEX Picked · Copied to Clipboard', id: 'Warna #HEX · Disalin ke Clipboard' }
  ];
  let cardToastIdx = 0;
  let showcasePaused = prefersReducedMotion;
  let cardToastInterval = null;

  function renderCurrentCardToast() {
    const item = cardToasts[cardToastIdx];
    if (cardToastLeft) cardToastLeft.textContent = item.l;
    if (cardToastRight) cardToastRight.textContent = item.r;
    if (cardToastLabel) cardToastLabel.textContent = currentLang === 'id' ? item.id : item.en;
  }

  function stepCardToast() {
    if (showcasePaused) return;
    cardToastIdx = (cardToastIdx + 1) % cardToasts.length;
    renderCurrentCardToast();
    cardToastPill?.classList.add('is-popping');
    setTimeout(() => cardToastPill?.classList.remove('is-popping'), 280);
  }

  function syncShowcaseMotionState(restartInterval = true) {
    showcaseGrid?.classList.toggle('is-paused', showcasePaused);
    if (showcaseMotionBtn) {
      showcaseMotionBtn.textContent = showcasePaused ? t('highlights.play') : t('highlights.pause');
    }
    renderCurrentCardToast();
    if (restartInterval) {
      clearInterval(cardToastInterval);
      if (!showcasePaused) {
        cardToastInterval = setInterval(stepCardToast, 2100);
      }
    }
  }

  showcaseMotionBtn?.addEventListener('click', () => {
    showcasePaused = !showcasePaused;
    syncShowcaseMotionState(true);
  });

  // 5. Scroll Reveal for Cards (compositor opacity + translateY; skipped when reduced motion)
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 6. Auto-adapt GitHub URLs when hosted on GitHub Pages (<user>.github.io/<repo>)
  if (location.hostname.endsWith('.github.io')) {
    const user = location.hostname.replace('.github.io', '');
    const repo = location.pathname.split('/').filter(Boolean)[0] || 'nala';
    const base = `https://github.com/${user}/${repo}`;
    document.getElementById('github-repo-link')?.setAttribute('href', `${base}/releases`);
    document.getElementById('footer-github-link')?.setAttribute('href', `${base}/releases`);
    document.getElementById('all-releases-link')?.setAttribute('href', `${base}/releases`);
    document.getElementById('dmg-download-link')?.setAttribute('href', `${base}/releases/latest/download/Nala-macOS.dmg`);
    const installCmd = document.getElementById('install-cmd');
    if (installCmd) {
      installCmd.textContent = `curl -fsSL https://raw.githubusercontent.com/${user}/${repo}/main/scripts/install.sh | bash`;
    }
  }

  // Apply initial language & sync dynamic labels
  applyLanguage(currentLang);
  syncShowcaseMotionState(true);
})();
