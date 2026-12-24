(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-ready');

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

    let message = ok ? 'Copied' : 'Copy failed';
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
  let toastTimeout = null;
  let faceTimeout = null;
  let tourRunning = !prefersReducedMotion;
  let tourTimer = null;
  let tourStep = 0;

  function setCallout(tag, text) {
    if (calloutTag) calloutTag.textContent = tag;
    if (calloutText) calloutText.textContent = text;
  }

  function highlightTrigger(name) {
    triggerButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.trigger === name));
  }

  function clearNotchTimers() {
    clearTimeout(toastTimeout);
    clearTimeout(faceTimeout);
  }

  function setNotchState(state) {
    clearNotchTimers();
    if (state !== 'toast' && state !== 'face' && state !== 'banner') {
      wingLeft.innerHTML = '';
      wingRight.innerHTML = '';
    }
    notch.dataset.state = state;
  }

  function selectTab(target) {
    tabs.forEach((t) => {
      const active = t.dataset.tab === target;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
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
    setNotchState('closed');
    if (withFace) {
      faceTimeout = setTimeout(() => showFaceBlink(false), 320);
    }
  }

  function showFaceBlink(happy = false) {
    isPinned = false;
    pinBtn?.classList.remove('is-pinned');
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
    clearNotchTimers();
    wingLeft.innerHTML = leftHTML;
    wingRight.innerHTML = rightHTML;
    notch.dataset.state = 'toast';
    toastTimeout = setTimeout(() => {
      if (notch.dataset.state === 'toast') setNotchState('closed');
    }, duration);
  }

  function showChinBanner(leftHTML, rightHTML, message, accentColor = '#2dd4bf', duration = 2700) {
    isPinned = false;
    pinBtn?.classList.remove('is-pinned');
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
    notch.dataset.state = 'banner';
    toastTimeout = setTimeout(() => {
      if (notch.dataset.state === 'banner') setNotchState('closed');
    }, duration);
  }

  function triggerDemoAction(action, fromUser = false) {
    if (fromUser) stopAutoTour();
    highlightTrigger(action);

    switch (action) {
      case 'toggle':
        if (notch.dataset.state === 'expanded') {
          setCallout('FACE PEEK', 'Closing the notch triggers a cute occasional double-blink & smile');
          closeNotch(true);
        } else {
          isPinned = true;
          pinBtn?.classList.add('is-pinned');
          openNotch('music');
          setCallout('FROSTED GLASS', 'Smooth spring morph into native frosted dark glass with 5 quick tabs');
        }
        break;
      case 'face':
        setCallout('BLINK & SMILE', 'Eyes appear on left & right wings with an animated smile curve below');
        showFaceBlink(false);
        break;
      case 'happy':
        setCallout('CELEBRATION', 'Finish your daily One Thing and Nala cheers with happy ^ ◡ ^ eyes');
        showFaceBlink(true);
        break;
      case 'screenshot':
        setCallout('⌘⇧4 SCREENSHOT', 'Detected in ~0.1s via kernel kqueue — thumbnail + ✓, auto-saved to File Shelf');
        showMicroToast('<span class="toast-thumb">🖼</span>', '<span class="toast-check">✓</span>', 2300);
        break;
      case 'ocr':
        setCallout('🔍 OFFLINE OCR', 'Apple Vision extracts text from screen or Shelf images (ID & EN) straight to clipboard');
        showChinBanner('<span style="color:#38bdf8">🔍</span>', '<span class="toast-check">✓</span>', 'OCR text copied to Clipboard', '#67e8f9', 2500);
        break;
      case 'copy':
        setCallout('⌘C CLIPBOARD', 'Icon-only clipboard pulse when you copy text — history kept in RAM only');
        showMicroToast('<span style="color:#38bdf8">📋</span>', '<span class="toast-check">✓</span>', 1800);
        break;
      case 'charger':
        setCallout('⚡ CHARGER EVENT', 'Hardware IOKit callback shows bolt + battery % with 0% background polling');
        showMicroToast('<span style="color:#4ade80">⚡</span>', '<span class="toast-pct">88%</span>', 2200);
        break;
      case 'airpods':
        setCallout('🎧 AUDIO CONNECTED', 'CoreAudio detects AirPods & headphones automatically (no Bluetooth prompt)');
        showMicroToast('<span>🎧</span>', '<span class="toast-check">✓</span>', 2100);
        break;
      case 'prayer':
        setCallout('🌙 PRAYER BANNER', '100% offline prayer schedule shows a gentle "Waktunya Sholat …" banner below the notch');
        showChinBanner('<span style="color:#2dd4bf">🌙</span>', '<span style="color:#5eead4">18:08</span>', 'Waktunya Sholat Maghrib', '#5eead4', 2800);
        break;
      case 'color': {
        const palette = ['#38BDF8', '#2DD4BF', '#818CF8', '#F472B6', '#FBBF24'];
        const hex = palette[Math.floor(Math.random() * palette.length)];
        setCallout('🎨 #HEX EYEDROPPER', `Picked ${hex} with native NSColorSampler — copied straight to clipboard`);
        showMicroToast(`<span class="toast-swatch" style="background:${hex}"></span>`, '<span class="toast-check">✓</span>', 2200);
        break;
      }
    }
  }

  // Auto-Guided Live Tour (plays through signature v1.0.0 animations & tabs)
  const tourSequence = [
    { run: () => triggerDemoAction('face', false), wait: 2400 },
    { run: () => triggerDemoAction('screenshot', false), wait: 2300 },
    { run: () => triggerDemoAction('ocr', false), wait: 2600 },
    { run: () => triggerDemoAction('prayer', false), wait: 2900 },
    {
      run: () => {
        highlightTrigger('toggle');
        openNotch('shelf');
        setCallout('FILE SHELF STUDIO', 'Offline Vision OCR, Image/PDF compression (3 qualities) & Merge to 1 PDF');
      },
      wait: 3000
    },
    {
      run: () => {
        highlightTrigger('toggle');
        openNotch('focus');
        setCallout('FOCUS CHRONOGRAPH', 'Switch Pomodoro (±5m), Quick Timer & Stopwatch right inside the notch');
      },
      wait: 2900
    },
    {
      run: () => {
        highlightTrigger('toggle');
        openNotch('notes');
        setCallout('DEADLINES & NOTES', 'Set manual To-Do deadline times with H-15m alerts or jot Quick Notes');
      },
      wait: 2800
    },
    { run: () => triggerDemoAction('happy', false), wait: 2400 }
  ];

  function updateTourButtonLabel() {
    if (!tourToggleBtn) return;
    tourToggleBtn.textContent = tourRunning ? 'Pause Tour' : 'Play Tour';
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
    if (tourRunning) {
      stopAutoTour();
    } else {
      startAutoTour();
    }
  });

  if (tourRunning) {
    updateTourButtonLabel();
    tourTimer = setTimeout(runNextTourStep, 900);
  } else {
    updateTourButtonLabel();
  }

  notch?.addEventListener('mouseenter', () => {
    stopAutoTour();
    if (notch.dataset.state !== 'expanded') {
      openNotch();
      setCallout('INTERACTIVE', 'Explore all 5 tabs inside Nala — move cursor out to see the blink & smile');
    }
  });

  notch?.addEventListener('mouseleave', () => {
    if (notch.dataset.state === 'expanded' && !isPinned) closeNotch(true);
  });

  notch?.addEventListener('click', () => {
    stopAutoTour();
    if (notch.dataset.state !== 'expanded') openNotch();
  });

  ocrBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    triggerDemoAction('ocr', true);
  });

  pinBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    isPinned = !isPinned;
    pinBtn.classList.toggle('is-pinned', isPinned);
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

  // Interactive Focus Chronograph mode switcher inside Notch demo
  const focusModes = {
    pomodoro: { time: '25:00', sub: '±5m · Break 5m', offset: 48, color: '#38bdf8' },
    timer:    { time: '15:00', sub: 'Quick Timer · ±5m', offset: 96, color: '#a78bfa' },
    stopwatch:{ time: '04:12', sub: 'Lap #2 · Running', offset: 142, color: '#2dd4bf' }
  };
  const focusModeBtns = document.querySelectorAll('[data-fmode]');
  const demoFocusTime = document.getElementById('demo-focus-time');
  const demoFocusSub = document.getElementById('demo-focus-sub');
  const demoRingProg = document.getElementById('demo-ring-prog');

  focusModeBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      stopAutoTour();
      const mode = btn.dataset.fmode;
      const spec = focusModes[mode];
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
      setCallout('FOCUS CHRONOGRAPH', `Switched to ${btn.textContent} mode — adjust intervals in 5-minute steps`);
    });
  });

  // Interactive Notes / To-Do Deadlines switcher inside Notch demo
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

  // Interactive File Shelf toolbar inside Notch demo (Quality cycle, Compress, OCR, Merge PDF)
  const shelfQualBtn = document.getElementById('demo-shelf-quality');
  const shelfCompressBtn = document.getElementById('demo-shelf-compress');
  const shelfOcrBtn = document.getElementById('demo-shelf-ocr');
  const shelfMergeBtn = document.getElementById('demo-shelf-merge');
  const shelfCardsEl = document.getElementById('demo-shelf-cards');
  const size1 = document.getElementById('demo-size-1');
  const size2 = document.getElementById('demo-size-2');
  const size3 = document.getElementById('demo-size-3');
  const qualitySteps = [
    { label: 'Low',  s1: '310 KB', s2: '590 KB', s3: '190 KB' },
    { label: 'Med',  s1: '520 KB', s2: '940 KB', s3: '295 KB' },
    { label: 'High', s1: '890 KB', s2: '1.4 MB', s3: '420 KB' }
  ];
  let qualIdx = 1;

  shelfQualBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    qualIdx = (qualIdx + 1) % qualitySteps.length;
    shelfQualBtn.textContent = qualitySteps[qualIdx].label;
  });

  shelfCompressBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    const q = qualitySteps[qualIdx];
    shelfCardsEl?.querySelectorAll('.shelf-card').forEach((card) => {
      card.classList.add('is-pulse');
      setTimeout(() => card.classList.remove('is-pulse'), 360);
    });
    if (size1) size1.textContent = q.s1;
    if (size2) size2.textContent = q.s2;
    if (size3) size3.textContent = q.s3;
    setCallout(`COMPRESS (${q.label.toUpperCase()})`, `Compressed images & PDFs at ${q.label} quality while keeping PDF vector text crisp`);
  });

  shelfOcrBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    triggerDemoAction('ocr', true);
  });

  shelfMergeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    stopAutoTour();
    shelfCardsEl?.querySelectorAll('.shelf-card').forEach((card) => {
      card.classList.add('is-pulse');
      setTimeout(() => card.classList.remove('is-pulse'), 360);
    });
    setCallout('MERGE PDF', 'Combined images & PDFs cleanly into a single PDF via native PDFKit');
  });

  triggerButtons.forEach((btn) => {
    btn.addEventListener('click', () => triggerDemoAction(btn.dataset.trigger, true));
  });

  // Live Play/Pause demo inside Music tab
  const playBtn = document.getElementById('demo-play-btn');
  const lyricLine = document.getElementById('demo-lyric-line');
  let demoPlaying = true;
  playBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    demoPlaying = !demoPlaying;
    playBtn.textContent = demoPlaying ? '❚❚' : '▶';
    if (lyricLine) {
      lyricLine.textContent = demoPlaying
        ? 'Building something light, fast & clean'
        : 'Paused — click ▶ to resume';
    }
  });

  // 4. Showcase Card 2: Icon-Only Micro-Toast Cycler + Pause/Resume Control (WCAG 2.2.2)
  const showcaseGrid = document.getElementById('anim-showcase-grid');
  const showcaseMotionBtn = document.getElementById('showcase-motion-btn');
  const cardToastPill = document.getElementById('card-toast-pill');
  const cardToastLeft = document.getElementById('card-toast-left');
  const cardToastRight = document.getElementById('card-toast-right');
  const cardToastLabel = document.getElementById('card-toast-label');

  const cardToasts = [
    { l: '🔍', r: '✓', label: 'Offline Vision OCR · Text Copied' },
    { l: '🌙', r: '18:08', label: 'Waktunya Sholat Maghrib · Chin Alert' },
    { l: '🖼', r: '✓', label: '⌘⇧4 Screenshot · Thumbnail + ✓' },
    { l: '📋', r: '✓', label: '⌘C Copy · Icon-Only Pulse' },
    { l: '⚡', r: '88%', label: 'Charger Plugged · IOKit Event' },
    { l: '🎧', r: '✓', label: 'AirPods Connected · CoreAudio' },
    { l: '🎨', r: '✓', label: '#HEX Sampled · Swatch + ✓' }
  ];
  let cardToastIdx = 0;
  let showcasePaused = prefersReducedMotion;
  let cardToastInterval = null;

  function stepCardToast() {
    if (showcasePaused) return;
    cardToastIdx = (cardToastIdx + 1) % cardToasts.length;
    const item = cardToasts[cardToastIdx];
    if (cardToastLeft) cardToastLeft.textContent = item.l;
    if (cardToastRight) cardToastRight.textContent = item.r;
    if (cardToastLabel) cardToastLabel.textContent = item.label;
    cardToastPill?.classList.add('is-popping');
    setTimeout(() => cardToastPill?.classList.remove('is-popping'), 280);
  }

  function syncShowcaseMotionState() {
    showcaseGrid?.classList.toggle('is-paused', showcasePaused);
    if (showcaseMotionBtn) {
      showcaseMotionBtn.textContent = showcasePaused ? 'Play Showcase' : 'Pause Showcase';
    }
    clearInterval(cardToastInterval);
    if (!showcasePaused) {
      cardToastInterval = setInterval(stepCardToast, 2100);
    }
  }

  showcaseMotionBtn?.addEventListener('click', () => {
    showcasePaused = !showcasePaused;
    syncShowcaseMotionState();
  });
  syncShowcaseMotionState();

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
})();
