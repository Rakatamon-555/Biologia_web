/* =========================================================
   YAGUARÍ · Interactividad de la plataforma
   Panel demostrativo: todos los datos de monitoreo son ilustrativos.
   ========================================================= */

(() => {
  'use strict';

  /* ---------------------------------------------------------
     Utilidades
     --------------------------------------------------------- */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const pad2 = (value) => String(value).padStart(2, '0');

  const icon = (name, extraClass = '') =>
    `<svg class="icon${extraClass ? ' ' + extraClass : ''}" aria-hidden="true"><use href="#${name}"/></svg>`;

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[char]));

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReduced = () => motionQuery.matches;
  const smoothBehavior = () => (prefersReduced() ? 'auto' : 'smooth');

  let storage = null;
  try {
    storage = window.localStorage;
    const probe = '__yaguari_probe__';
    storage.setItem(probe, '1');
    storage.removeItem(probe);
  } catch (error) {
    storage = null;
  }

  /* ---------------------------------------------------------
     Toasts
     --------------------------------------------------------- */

  const toastWrap = $('#toastWrap');

  function showToast(message, iconName = 'i-check') {
    if (!toastWrap) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.innerHTML = `${icon(iconName)}<p>${escapeHtml(message)}</p>`;
    toastWrap.appendChild(toast);

    while (toastWrap.children.length > 3) {
      toastWrap.removeChild(toastWrap.firstElementChild);
    }

    const remove = () => {
      if (!toast.isConnected || toast.classList.contains('is-leaving')) return;
      toast.classList.add('is-leaving');
      window.setTimeout(() => toast.remove(), 320);
    };

    window.setTimeout(remove, 3600);
    toast.addEventListener('click', remove);
  }

  /* ---------------------------------------------------------
     Modal accesible
     --------------------------------------------------------- */

  const modal = $('#modal');
  const modalContent = $('#modalContent');
  const modalDialog = modal ? $('.modal__dialog', modal) : null;
  let lastFocusedElement = null;
  let modalOpen = false;

  if (modalDialog) modalDialog.setAttribute('tabindex', '-1');

  function getModalFocusable() {
    if (!modal) return [];
    return $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal)
      .filter((el) => !el.disabled && el.getClientRects().length > 0);
  }

  function openModal(html) {
    if (!modal || !modalContent) return;
    lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalContent.innerHTML = html;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    modalOpen = true;

    window.requestAnimationFrame(() => {
      const target = modalContent.querySelector('[data-autofocus]') || $('.modal__close', modal);
      if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
    });
  }

  function closeModal() {
    if (!modal || !modalOpen) return;
    modalOpen = false;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus({ preventScroll: true });
    }
    lastFocusedElement = null;

    window.setTimeout(() => {
      if (!modalOpen && modalContent) modalContent.innerHTML = '';
    }, 360);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      const closer = event.target.closest('[data-close-modal]');
      if (closer) {
        event.preventDefault();
        closeModal();
      }
    });
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* Continúa con el método alternativo */
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      textarea.style.pointerEvents = 'none';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      textarea.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  /* ---------------------------------------------------------
     Encabezado, progreso de lectura, menú móvil, scrollspy
     --------------------------------------------------------- */

  const header = $('#siteHeader');
  const scrollProgress = $('#scrollProgress');
  const backTop = $('#backTop');
  const navLinks = $$('.nav__link');
  const sectionIds = ['inicio', 'jaguar', 'monitoreo', 'mapa', 'amenazas', 'conservacion'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  const menuToggle = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');
  let menuOpen = false;

  function setMenu(open, { restoreFocus = false } = {}) {
    if (!menuToggle || !mobileMenu) return;
    menuOpen = open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
    document.body.classList.toggle('no-scroll', open);

    if (open) {
      const firstLink = $('.mobile-menu__link', mobileMenu);
      if (firstLink) window.setTimeout(() => firstLink.focus({ preventScroll: true }), 120);
    } else if (restoreFocus) {
      menuToggle.focus({ preventScroll: true });
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => setMenu(!menuOpen));

    $$('a', mobileMenu).forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href') || '';
        setMenu(false);
        if (!href.startsWith('#')) return;
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        event.preventDefault();
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: smoothBehavior(), block: 'start' });
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', href);
          }
        }, 40);
      });
    });

    window.addEventListener('resize', () => {
      if (menuOpen && window.innerWidth > 1024) setMenu(false);
    });
  }

  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (menuOpen && !mobileMenu.contains(link)) setMenu(false);
    });
  });

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: smoothBehavior() });
    });
  }

  function updateScrollSpy() {
    if (!sections.length) return;
    const threshold = (header ? header.offsetHeight : 72) + 120;
    let current = sections[0];

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= threshold) current = section;
    });

    const doc = document.documentElement;
    if (window.scrollY + window.innerHeight >= doc.scrollHeight - 6) {
      current = sections[sections.length - 1];
    }

    navLinks.forEach((link) => {
      const active = link.dataset.nav === current.id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  let scrollTicking = false;

  function handleScrollFrame() {
    const doc = document.documentElement;
    const y = window.scrollY || doc.scrollTop || 0;
    const scrollable = doc.scrollHeight - window.innerHeight;

    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (scrollProgress) {
      scrollProgress.style.width = `${scrollable > 0 ? clamp((y / scrollable) * 100, 0, 100) : 0}%`;
    }
    if (backTop) backTop.classList.toggle('is-visible', y > 620);

    // El botón volver arriba comparte esquina con los toasts: se oculta mientras haya avisos.
    if (backTop && toastWrap) {
      backTop.style.right = toastWrap.children.length ? 'auto' : '';
      backTop.style.left = toastWrap.children.length ? '20px' : '';
    }

    updateScrollSpy();
    scrollTicking = false;
  }

  function requestScrollFrame() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(handleScrollFrame);
  }

  window.addEventListener('scroll', requestScrollFrame, { passive: true });
  window.addEventListener('resize', requestScrollFrame);

  /* ---------------------------------------------------------
     Animaciones de aparición
     --------------------------------------------------------- */

  const revealElements = $$('.reveal');

  if ('IntersectionObserver' in window && !prefersReduced()) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  }

  /* ---------------------------------------------------------
     Onda decorativa del hero
     --------------------------------------------------------- */

  const heroWave = $('#heroWave');
  if (heroWave) {
    const total = 42;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < total; i += 1) {
      const span = document.createElement('span');
      const center = Math.abs((i - (total - 1) / 2) / ((total - 1) / 2));
      const envelope = 0.35 + 0.65 * (1 - center * center);
      const height = Math.round((8 + envelope * (18 + 14 * Math.abs(Math.sin(i * 0.55)))) * 10) / 10;
      span.style.height = `${height}px`;
      span.style.setProperty('--i', i);
      span.style.animationDelay = `${(-i * 0.04).toFixed(2)}s`;
      fragment.appendChild(span);
    }
    heroWave.appendChild(fragment);
  }

  /* ---------------------------------------------------------
     Pestañas de la sección "Conoce al jaguar"
     --------------------------------------------------------- */

  const jaguarTabs = $$('[data-jaguar-tab]');
  const jaguarPanels = $$('[data-jaguar-panel]');

  function activateJaguarTab(key, { focus = false } = {}) {
    jaguarTabs.forEach((tab) => {
      const active = tab.dataset.jaguarTab === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });

    jaguarPanels.forEach((panel) => {
      const active = panel.dataset.jaguarPanel === key;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  }

  if (jaguarTabs.length && jaguarPanels.length) {
    jaguarTabs.forEach((tab, index) => {
      const key = tab.dataset.jaguarTab;
      const panel = jaguarPanels.find((item) => item.dataset.jaguarPanel === key);
      if (panel) {
        panel.id = `jaguar-panel-${key}`;
        tab.setAttribute('aria-controls', panel.id);
        panel.setAttribute('aria-labelledby', tab.id || `jaguar-tab-${key}`);
        tab.id = tab.id || `jaguar-tab-${key}`;
      }

      tab.addEventListener('click', () => activateJaguarTab(key));
      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % jaguarTabs.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + jaguarTabs.length) % jaguarTabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = jaguarTabs.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        activateJaguarTab(jaguarTabs[nextIndex].dataset.jaguarTab, { focus: true });
      });
    });

    activateJaguarTab(jaguarTabs.find((tab) => tab.classList.contains('is-active'))?.dataset.jaguarTab || jaguarTabs[0].dataset.jaguarTab);
  }

  /* ---------------------------------------------------------
     Panel de monitoreo: pestañas de módulos
     --------------------------------------------------------- */

  const dashTabs = $$('[data-dash-tab]');
  const dashPanels = $$('[data-dash-panel]');
  const dashTitle = $('#dashTitle');
  const dashTitles = {
    movimientos: 'Movimientos',
    ubicacion: 'Ubicación',
    sonidos: 'Sonidos',
    actividad: 'Actividad',
    alertas: 'Alertas',
  };

  function activateDashTab(key, { focus = false, initial = false } = {}) {
    if (!dashTabs.some((tab) => tab.dataset.dashTab === key)) return;

    dashTabs.forEach((tab) => {
      const active = tab.dataset.dashTab === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });

    dashPanels.forEach((panel) => {
      const active = panel.dataset.dashPanel === key;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });

    if (dashTitle) dashTitle.textContent = dashTitles[key] || '';

    if (key !== 'sonidos' && !initial) resetSoundAll();
  }

  if (dashTabs.length && dashPanels.length) {
    dashTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateDashTab(tab.dataset.dashTab));
      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % dashTabs.length;
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (index - 1 + dashTabs.length) % dashTabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = dashTabs.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        activateDashTab(dashTabs[nextIndex].dataset.dashTab, { focus: true });
      });
    });

    activateDashTab(
      dashTabs.find((tab) => tab.classList.contains('is-active'))?.dataset.dashTab || 'movimientos',
      { initial: true }
    );
  }

  /* ---------------------------------------------------------
     Módulo de movimientos: escenario de ruta
     --------------------------------------------------------- */

  const routes = {
    camaras: {
      distance: '4,2 <small>km</small>',
      points: 5,
      duration: 6200,
      log: [
        { time: '18:40', title: 'Inicio del recorrido', text: 'Cerca del borde de bosque y una fuente de agua.' },
        { time: '19:15', title: 'Cruce de cañada', text: 'Paso por un corredor natural de vegetación.' },
        { time: '20:05', title: 'Marcaje territorial', text: 'Registro hipotético de un punto de marca.' },
        { time: '21:30', title: 'Descanso en cobertura', text: 'Pausa en un sector de bosque denso.' },
      ],
    },
    gps: {
      distance: '6,8 <small>km</small>',
      points: 4,
      duration: 6800,
      log: [
        { time: '21:10', title: 'Punto P1 · borde de bosque', text: 'Primera señal del escenario satelital.' },
        { time: '22:25', title: 'Punto P2 · quebrada', text: 'Desplazamiento por un corredor ripario.' },
        { time: '23:40', title: 'Punto P3 · bosque denso', text: 'Zona de descanso y cobertura.' },
        { time: '00:55', title: 'Punto P4 · retorno', text: 'Cierre del recorrido simulado.' },
      ],
    },
  };

  const routeDistance = $('#routeDistance');
  const routePoints = $('#routePoints');
  const routeLog = $('#routeLog');
  const routeMap = $('.route-map');
  const replayRouteBtn = $('#replayRoute');
  const routeModeButtons = $$('[data-route-mode] button');
  let activeRouteMode = 'camaras';
  let routeAnimation = null;

  function renderRouteLog(entries) {
    if (!routeLog) return;
    routeLog.innerHTML = entries
      .map(
        (entry) =>
          `<li><span class="log-time">${entry.time}</span><span class="log-dot"></span><div><strong>${entry.title}</strong><p>${entry.text}</p></div></li>`
      )
      .join('');
  }

  function resetReplayButton() {
    if (!replayRouteBtn) return;
    replayRouteBtn.innerHTML = `${icon('i-play')} Reproducir recorrido`;
  }

  function clearRouteMarks() {
    if (routeMap) routeMap.classList.remove('is-running');
    $$('.route-path.is-running').forEach((path) => path.classList.remove('is-running'));
    $$('#routeLog li').forEach((item) => {
      item.style.opacity = '';
      item.style.transition = '';
    });
  }

  function stopRouteAnimation({ restoreLog = true, announce = false } = {}) {
    if (routeAnimation) {
      window.cancelAnimationFrame(routeAnimation.raf);
      routeAnimation = null;
    }
    clearRouteMarks();
    resetReplayButton();
    if (restoreLog) $$('#routeLog li').forEach((item) => { item.style.opacity = ''; });
    if (announce) showToast('Recorrido detenido. Puedes reproducirlo de nuevo cuando quieras.', 'i-route');
  }

  function startRouteAnimation() {
    if (routeAnimation) {
      stopRouteAnimation({ announce: true });
      return;
    }
    if (!replayRouteBtn) return;

    const mode = activeRouteMode;
    const config = routes[mode];
    const pathGroup = $(`.route-path--${mode}`);
    const path = pathGroup ? $('.route-line', pathGroup) : null;
    const runner = pathGroup ? $('.route-runner', pathGroup) : null;
    const logItems = $$('#routeLog li');

    if (!path || !runner || !routeMap || typeof path.getTotalLength !== 'function' || prefersReduced()) {
      logItems.forEach((item) => { item.style.opacity = '1'; });
      showToast('Recorrido ilustrativo mostrado completo (animación reducida).', 'i-route');
      return;
    }

    clearRouteMarks();
    const length = path.getTotalLength();
    const startPoint = path.getPointAtLength(0);
    runner.setAttribute('cx', startPoint.x.toFixed(1));
    runner.setAttribute('cy', startPoint.y.toFixed(1));

    pathGroup.classList.add('is-running');
    routeMap.classList.add('is-running');
    replayRouteBtn.innerHTML = `${icon('i-pause')} Detener recorrido`;

    logItems.forEach((item, index) => {
      item.style.transition = 'opacity 0.35s ease';
      item.style.opacity = index === 0 ? '1' : '0.3';
    });

    const startedAt = performance.now();
    routeAnimation = { raf: 0 };
    const step = (now) => {
      if (!routeAnimation) return;
      const t = clamp((now - startedAt) / config.duration, 0, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const point = path.getPointAtLength(length * eased);
      runner.setAttribute('cx', point.x.toFixed(1));
      runner.setAttribute('cy', point.y.toFixed(1));

      if (logItems.length) {
        const activeIndex = Math.min(logItems.length - 1, Math.floor(t * logItems.length));
        logItems.forEach((item, index) => {
          item.style.opacity = index <= activeIndex ? '1' : '0.3';
        });
      }

      if (t < 1) {
        routeAnimation.raf = window.requestAnimationFrame(step);
      } else {
        routeAnimation = null;
        clearRouteMarks();
        resetReplayButton();
        showToast('Recorrido ilustrativo completado: es un escenario simulado, no un animal real.', 'i-route');
      }
    };
    routeAnimation.raf = window.requestAnimationFrame(step);
  }

  function setRouteMode(mode) {
    if (!routes[mode] || mode === activeRouteMode) return;
    stopRouteAnimation();
    activeRouteMode = mode;
    const config = routes[mode];

    routeModeButtons.forEach((button) => {
      const active = button.dataset.mode === mode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    $$('.route-path').forEach((group) => {
      group.classList.toggle('is-active', group.classList.contains(`route-path--${mode}`));
    });

    if (routeDistance) routeDistance.innerHTML = config.distance;
    if (routePoints) routePoints.textContent = String(config.points);
    renderRouteLog(config.log);
  }

  if (routeModeButtons.length) {
    routeModeButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.classList.contains('is-active')));
      button.addEventListener('click', () => setRouteMode(button.dataset.mode));
    });

    // Sincroniza las métricas iniciales con los puntos dibujados en el mapa.
    if (routeDistance) routeDistance.innerHTML = routes.camaras.distance;
    if (routePoints) routePoints.textContent = String(routes.camaras.points);

    if (replayRouteBtn) replayRouteBtn.addEventListener('click', startRouteAnimation);
  }

  /* ---------------------------------------------------------
     Módulo de ubicación: vista pública / técnica
     --------------------------------------------------------- */

  const privacyToggle = $('#privacyToggle');
  const privacyMap = $('#privacyMap');
  const privacyChip = $('#privacyChip');
  const privacyLegend = $('#privacyLegend');
  const privacyViews = {
    publico: {
      chip: 'Zonas amplias · sin coordenadas',
      legend: [
        ['legend-dot--gold', 'Área de presencia aproximada'],
        ['legend-dot--cream', 'Enlace ecológico'],
      ],
    },
    tecnico: {
      chip: 'Celdas de 5 × 5 km · acceso restringido',
      legend: [
        ['legend-dot--gold', 'Celda de privacidad'],
        ['legend-dot--cream', 'Punto validado (solo equipo)'],
      ],
    },
  };

  function setPrivacyView(view) {
    if (!privacyToggle || !privacyMap || !privacyViews[view]) return;

    $$('button', privacyToggle).forEach((button) => {
      const active = button.dataset.view === view;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    privacyMap.dataset.view = view;
    const info = privacyViews[view];

    if (privacyChip) {
      privacyChip.innerHTML = `${icon('i-lock')} ${escapeHtml(info.chip)}`;
    }
    if (privacyLegend) {
      privacyLegend.innerHTML = info.legend
        .map(([dotClass, label]) => `<span><i class="legend-dot ${dotClass}"></i> ${escapeHtml(label)}</span>`)
        .join('');
    }
  }

  if (privacyToggle) {
    $$('button', privacyToggle).forEach((button) => {
      button.addEventListener('click', () => setPrivacyView(button.dataset.view));
    });
    setPrivacyView('publico');
  }

  /* ---------------------------------------------------------
     Módulo de sonidos: visualización + audio sintético (Web Audio)
     --------------------------------------------------------- */

  const SOUND_DURATION = 6;
  const spectrogramEl = $('#spectrogram');
  const waveformEl = $('#waveform');
  const soundPlayBtn = $('#soundPlay');
  const soundVisual = $('.sound-visual');
  const soundPlayhead = $('#soundPlayhead');
  const soundProgress = $('#soundProgress');
  const soundTime = $('#soundTime');
  const analysisStatus = $('#analysisStatus');
  const analysisPattern = $('#analysisPattern');
  const analysisBand = $('#analysisBand');
  const analysisType = $('#analysisType');
  const analysisConfidence = $('#analysisConfidence');
  const analysisBars = $('.analysis-bars');

  const SPECTRO_COUNT = 56;
  const WAVE_COUNT = 68;
  const spectroBars = [];
  const waveBars = [];
  const spectroBase = [];
  const waveBase = [];

  const soundState = {
    ctx: null,
    sources: [],
    state: 'idle',
    base: 0,
    segStart: 0,
    elapsed: 0,
    raf: 0,
    finishTimer: 0,
    analysisTimer: 0,
    lastSpectroPaint: 0,
    playedBars: 0,
    warnedNoAudio: false,
  };

  function seededRandom(seed) {
    let state = seed >>> 0;
    return () => {
      state = (state * 1664525 + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  function signalEnvelope(x) {
    const centers = [0.16, 0.38, 0.58, 0.8];
    const widths = [0.05, 0.068, 0.058, 0.072];
    return centers.reduce((best, center, index) => {
      const value = Math.exp(-Math.pow((x - center) / widths[index], 2));
      return Math.max(best, value);
    }, 0);
  }

  function buildSoundVisuals() {
    if (!spectrogramEl || !waveformEl) return;
    const rng = seededRandom(2026);
    const spectroFragment = document.createDocumentFragment();
    const waveFragment = document.createDocumentFragment();

    for (let i = 0; i < SPECTRO_COUNT; i += 1) {
      const x = i / (SPECTRO_COUNT - 1);
      const envelope = signalEnvelope(x);
      const rumble = 7 * Math.exp(-Math.pow((x - 0.3) / 0.28, 2));
      const height = clamp(9 + envelope * 68 + rumble + rng() * 7, 8, 96);
      const opacity = clamp(0.34 + height / 150, 0.3, 0.95);
      spectroBase.push({ height, opacity });

      const span = document.createElement('span');
      span.style.setProperty('--h', `${height.toFixed(1)}%`);
      span.style.setProperty('--o', opacity.toFixed(2));
      spectroBars.push(span);
      spectroFragment.appendChild(span);
    }

    for (let i = 0; i < WAVE_COUNT; i += 1) {
      const x = i / (WAVE_COUNT - 1);
      const envelope = signalEnvelope(x);
      const grain = 0.52 + 0.48 * Math.abs(Math.sin(x * 118 + 0.6));
      const height = clamp(6 + envelope * grain * 86 + rng() * 6, 5, 100);
      waveBase.push(height);

      const span = document.createElement('span');
      span.style.setProperty('--h', `${height.toFixed(1)}%`);
      waveBars.push(span);
      waveFragment.appendChild(span);
    }

    spectrogramEl.appendChild(spectroFragment);
    waveformEl.appendChild(waveFragment);
  }

  function restoreSpectrogram() {
    spectroBars.forEach((span, index) => {
      const base = spectroBase[index];
      span.style.setProperty('--h', `${base.height.toFixed(1)}%`);
      span.style.setProperty('--o', base.opacity.toFixed(2));
    });
  }

  function paintSpectrogram(elapsed) {
    const phase = elapsed * 2.4;
    spectroBars.forEach((span, index) => {
      const base = spectroBase[index];
      const factor = 0.74 + 0.26 * Math.sin(phase * 3.1 + index * 0.55);
      const shimmer = 6 * Math.sin(phase * 5.3 + index * 1.7);
      const height = clamp(base.height * factor + shimmer, 6, 98);
      const opacity = clamp(base.opacity * (0.72 + 0.28 * Math.abs(Math.sin(phase * 1.7 + index * 0.3))), 0.2, 1);
      span.style.setProperty('--h', `${height.toFixed(1)}%`);
      span.style.setProperty('--o', opacity.toFixed(2));
    });
  }

  function setSoundButtonState(playing) {
    if (soundPlayBtn) soundPlayBtn.classList.toggle('is-playing', playing);
    if (soundVisual) soundVisual.classList.toggle('is-playing', playing);
  }

  function formatSoundTime(seconds) {
    return `00:${pad2(clamp(Math.floor(seconds), 0, SOUND_DURATION))}`;
  }

  function updateSoundUI(elapsed, { animate = false } = {}) {
    const progress = clamp(elapsed / SOUND_DURATION, 0, 1);

    if (soundProgress) soundProgress.style.width = `${(progress * 100).toFixed(2)}%`;
    if (soundTime) soundTime.textContent = formatSoundTime(elapsed);

    if (soundPlayhead && soundVisual) {
      const usable = Math.max(0, soundVisual.clientWidth - 20);
      soundPlayhead.style.left = `${(10 + usable * progress).toFixed(1)}px`;
    }

    const played = Math.round(progress * waveBars.length);
    if (played !== soundState.playedBars) {
      const from = Math.min(played, soundState.playedBars);
      const to = Math.max(played, soundState.playedBars);
      for (let i = from; i < to; i += 1) {
        if (waveBars[i]) waveBars[i].classList.toggle('is-played', i < played);
      }
      soundState.playedBars = played;
    }

    if (animate && spectrogramEl) {
      const now = performance.now();
      if (now - soundState.lastSpectroPaint > 95) {
        paintSpectrogram(elapsed);
        soundState.lastSpectroPaint = now;
      }
    }
  }

  function applySoundAnalysis() {
    if (!analysisStatus) return;
    analysisStatus.textContent = 'Demo completada';
    if (analysisPattern) analysisPattern.textContent = 'Vocalización grave';
    if (analysisBand) analysisBand.textContent = '40 – 120 Hz';
    if (analysisType) analysisType.textContent = 'Señal sintética';
    if (analysisConfidence) analysisConfidence.textContent = 'Demo · 86 %';
    if (analysisBars) analysisBars.classList.add('is-analyzed');
  }

  function resetSoundAnalysis() {
    if (analysisStatus) analysisStatus.textContent = 'En espera';
    if (analysisPattern) analysisPattern.textContent = 'Pulsa reproducir';
    if (analysisBand) analysisBand.textContent = '—';
    if (analysisType) analysisType.textContent = '—';
    if (analysisConfidence) analysisConfidence.textContent = '—';
    if (analysisBars) analysisBars.classList.remove('is-analyzed');
  }

  function destroySynth() {
    if (soundState.ctx) {
      try {
        soundState.ctx.close();
      } catch (error) {
        /* El contexto ya estaba cerrado */
      }
      soundState.ctx = null;
      soundState.sources = [];
    }
  }

  function createSynth() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;

    let ctx;
    try {
      ctx = new AudioCtor();
    } catch (error) {
      return null;
    }

    const now = ctx.currentTime;
    const duration = SOUND_DURATION;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.26, now + 0.4);
    master.gain.setValueAtTime(0.26, now + duration - 1);
    master.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    master.connect(ctx.destination);

    const pulse = ctx.createGain();
    pulse.gain.setValueAtTime(0.22, now);
    pulse.connect(master);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(250, now);
    lowpass.Q.value = 3;
    lowpass.connect(pulse);

    const am = ctx.createGain();
    am.gain.value = 0.55;
    am.connect(lowpass);

    const amLfo = ctx.createOscillator();
    amLfo.type = 'sawtooth';
    amLfo.frequency.value = 23;
    const amDepth = ctx.createGain();
    amDepth.gain.value = 0.36;
    amLfo.connect(amDepth);
    amDepth.connect(am.gain);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(76, now);
    osc1.frequency.exponentialRampToValueAtTime(50, now + 1.3);
    osc1.frequency.exponentialRampToValueAtTime(82, now + 2.7);
    osc1.frequency.exponentialRampToValueAtTime(47, now + 3.9);
    osc1.frequency.exponentialRampToValueAtTime(66, now + 5.2);
    osc1.frequency.exponentialRampToValueAtTime(52, now + duration);
    const gain1 = ctx.createGain();
    gain1.gain.value = 0.62;
    osc1.connect(gain1);
    gain1.connect(am);

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(114, now);
    osc2.frequency.exponentialRampToValueAtTime(75, now + 1.3);
    osc2.frequency.exponentialRampToValueAtTime(123, now + 2.7);
    osc2.frequency.exponentialRampToValueAtTime(70, now + 3.9);
    osc2.frequency.exponentialRampToValueAtTime(99, now + 5.2);
    osc2.frequency.exponentialRampToValueAtTime(78, now + duration);
    const gain2 = ctx.createGain();
    gain2.gain.value = 0.3;
    osc2.connect(gain2);
    gain2.connect(am);

    const wobble = ctx.createOscillator();
    wobble.frequency.value = 5.4;
    const wobbleGain = ctx.createGain();
    wobbleGain.gain.value = 3.6;
    wobble.connect(wobbleGain);
    wobbleGain.connect(osc1.frequency);
    wobbleGain.connect(osc2.frequency);

    // Ruido marrón filtrado: textura de aliento, no una grabación de campo.
    const noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    let lastSample = 0;
    for (let i = 0; i < noiseData.length; i += 1) {
      const white = Math.random() * 2 - 1;
      lastSample = (lastSample + 0.02 * white) / 1.02;
      noiseData[i] = lastSample * 3.2;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = 160;
    noiseFilter.Q.value = 0.7;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.5;
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(am);

    // Cuatro pulsos de energía distribuidos en los 6 segundos de la demo.
    [0.18, 0.42, 0.62, 0.82].forEach((fraction) => {
      const center = now + fraction * duration;
      const riseStart = Math.max(now, center - 0.32);
      pulse.gain.setValueAtTime(0.2, riseStart);
      pulse.gain.linearRampToValueAtTime(1, center);
      pulse.gain.linearRampToValueAtTime(0.24, center + 0.55);

      lowpass.frequency.setValueAtTime(240, riseStart);
      lowpass.frequency.linearRampToValueAtTime(520, center);
      lowpass.frequency.linearRampToValueAtTime(220, center + 0.6);
    });

    const sources = [osc1, osc2, amLfo, wobble, noise];
    sources.forEach((source) => {
      source.start(now);
      source.stop(now + duration + 0.05);
    });

    return { ctx, sources };
  }

  function currentSoundElapsed() {
    if (soundState.state !== 'playing') return soundState.elapsed;
    return Math.min(SOUND_DURATION, soundState.base + (performance.now() - soundState.segStart) / 1000);
  }

  function soundTick(now) {
    if (soundState.state !== 'playing') return;
    const elapsed = Math.min(SOUND_DURATION, soundState.base + (now - soundState.segStart) / 1000);
    updateSoundUI(elapsed, { animate: true });

    if (elapsed >= SOUND_DURATION) {
      finishSound();
      return;
    }
    soundState.raf = window.requestAnimationFrame(soundTick);
  }

  function finishSound() {
    window.cancelAnimationFrame(soundState.raf);
    soundState.raf = 0;
    window.clearTimeout(soundState.analysisTimer);
    soundState.state = 'finishing';
    soundState.elapsed = SOUND_DURATION;
    updateSoundUI(SOUND_DURATION);
    setSoundButtonState(false);
    if (soundPlayBtn) soundPlayBtn.setAttribute('aria-label', 'Reproducir audio sintético de demostración');
    destroySynth();
    applySoundAnalysis();

    window.clearTimeout(soundState.finishTimer);
    soundState.finishTimer = window.setTimeout(() => {
      if (soundState.state !== 'finishing') return;
      soundState.state = 'idle';
      soundState.base = 0;
      soundState.elapsed = 0;
      soundState.playedBars = 0;
      updateSoundUI(0);
      restoreSpectrogram();
    }, 320);
  }

  function startSound() {
    if (soundState.state === 'playing') {
      pauseSound();
      return;
    }

    window.clearTimeout(soundState.finishTimer);

    if (soundState.state === 'paused') {
      if (soundState.ctx) {
        try {
          soundState.ctx.resume();
        } catch (error) {
          /* La animación continúa aunque el audio no responda */
        }
      }
      soundState.segStart = performance.now();
      soundState.state = 'playing';
      setSoundButtonState(true);
      if (soundPlayBtn) soundPlayBtn.setAttribute('aria-label', 'Pausar audio sintético de demostración');
      soundState.raf = window.requestAnimationFrame(soundTick);
      return;
    }

    // Estado idle: se construye un grafo nuevo.
    destroySynth();
    const synth = createSynth();
    if (synth) {
      soundState.ctx = synth.ctx;
      soundState.sources = synth.sources;
    } else if (!soundState.warnedNoAudio) {
      soundState.warnedNoAudio = true;
      showToast('Tu navegador no habilitó el audio sintético; verás solo la animación de la señal.', 'i-info');
    }

    soundState.base = 0;
    soundState.segStart = performance.now();
    soundState.elapsed = 0;
    soundState.playedBars = 0;
    soundState.lastSpectroPaint = 0;
    soundState.state = 'playing';
    updateSoundUI(0, { animate: false });
    setSoundButtonState(true);
    if (soundPlayBtn) soundPlayBtn.setAttribute('aria-label', 'Pausar audio sintético de demostración');

    if (analysisStatus) analysisStatus.textContent = 'Analizando…';
    if (analysisBars) analysisBars.classList.remove('is-analyzed');
    window.clearTimeout(soundState.analysisTimer);
    soundState.analysisTimer = window.setTimeout(() => {
      if (soundState.state === 'playing' || soundState.state === 'paused') applySoundAnalysis();
    }, 650);

    soundState.raf = window.requestAnimationFrame(soundTick);
  }

  function pauseSound() {
    if (soundState.state !== 'playing') return;
    soundState.elapsed = currentSoundElapsed();
    soundState.base = soundState.elapsed;
    window.cancelAnimationFrame(soundState.raf);
    soundState.raf = 0;
    if (soundState.ctx) {
      try {
        soundState.ctx.suspend();
      } catch (error) {
        /* Sin suspensión: el temporizador visual se detiene igualmente */
      }
    }
    soundState.state = 'paused';
    setSoundButtonState(false);
    if (soundPlayBtn) soundPlayBtn.setAttribute('aria-label', 'Reanudar audio sintético de demostración');
    updateSoundUI(soundState.elapsed);
  }

  function resetSoundAll() {
    const wasActive = soundState.state !== 'idle';
    window.cancelAnimationFrame(soundState.raf);
    window.clearTimeout(soundState.finishTimer);
    window.clearTimeout(soundState.analysisTimer);
    soundState.raf = 0;
    destroySynth();
    soundState.state = 'idle';
    soundState.base = 0;
    soundState.elapsed = 0;
    soundState.playedBars = 0;
    setSoundButtonState(false);
    if (soundPlayBtn) soundPlayBtn.setAttribute('aria-label', 'Reproducir audio sintético de demostración');
    updateSoundUI(0);
    restoreSpectrogram();
    if (wasActive) resetSoundAnalysis();
  }

  buildSoundVisuals();

  if (soundPlayBtn) soundPlayBtn.addEventListener('click', startSound);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && soundState.state === 'playing') pauseSound();
  });

  /* ---------------------------------------------------------
     Módulo de actividad: reloj de 24 horas y barras
     --------------------------------------------------------- */

  const ACTIVITY_HOURS = [
    58, 50, 42, 36, 48, 78, 92, 80, 62, 44, 30, 22,
    18, 20, 26, 34, 52, 76, 94, 88, 74, 66, 62, 60,
  ];

  const activityClock = $('#activityClock');
  const activityBars = $('#activityBars');

  function activityLevel(value) {
    if (value >= 75) return 'high';
    if (value >= 45) return 'mid';
    return 'low';
  }

  function activityLevelLabel(level) {
    if (level === 'high') return 'Mayor actividad';
    if (level === 'mid') return 'Actividad media';
    return 'Descanso probable';
  }

  function buildActivityClock() {
    if (!activityClock) return;

    const cx = 190;
    const cy = 190;
    const baseRadius = 106;
    const maxBar = 58;
    let ticks = '';
    let bars = '';
    let labels = '';

    for (let hour = 0; hour < 24; hour += 1) {
      const major = hour % 3 === 0;
      const angle = (hour * 15 * Math.PI) / 180;
      const inner = major ? 164 : 168;
      const outer = 172;
      const x1 = (cx + Math.sin(angle) * inner).toFixed(1);
      const y1 = (cy - Math.cos(angle) * inner).toFixed(1);
      const x2 = (cx + Math.sin(angle) * outer).toFixed(1);
      const y2 = (cy - Math.cos(angle) * outer).toFixed(1);
      ticks += `<line class="clock-tick${major ? ' clock-tick--major' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    }

    ACTIVITY_HOURS.forEach((value, hour) => {
      const level = activityLevel(value);
      const height = Math.max(8, Math.round((value / 100) * maxBar));
      bars +=
        `<rect class="clock-bar clock-bar--${level}" data-hour="${hour}" x="-4" y="${-(baseRadius + height)}" width="8" height="${height}" rx="4" ` +
        `transform="translate(${cx} ${cy}) rotate(${hour * 15})"><title>${pad2(hour)}:00 · ${activityLevelLabel(level)} (ilustrativo)</title></rect>`;
    });

    [0, 6, 12, 18].forEach((hour) => {
      const angle = (hour * 15 * Math.PI) / 180;
      const radius = 187;
      const x = (cx + Math.sin(angle) * radius).toFixed(1);
      const y = (cy - Math.cos(angle) * radius + 3).toFixed(1);
      labels += `<text class="clock-label" x="${x}" y="${y}" text-anchor="middle">${pad2(hour)}</text>`;
    });

    activityClock.innerHTML = `
      <svg viewBox="0 0 380 380" role="img" aria-label="Reloj de actividad diaria del jaguar, patrón general ilustrativo">
        <circle class="clock-ring" cx="${cx}" cy="${cy}" r="172"/>
        <circle class="clock-ring clock-ring--inner" cx="${cx}" cy="${cy}" r="90"/>
        ${ticks}
        ${bars}
        ${labels}
        <g class="clock-icon" transform="translate(${cx} 148)">
          <path d="M0 17c-7.5 0-13-4.8-13-11 0-5 3.8-8 7.6-9.8C-3.5-4.8-1.8-6 0-6s3.5 1.2 5.4 2.2C13 4 13 9 13 9c0 6.2-5.5 8-13 8Z"/>
          <ellipse cx="-11" cy="-13" rx="3.4" ry="5" transform="rotate(-26 -11 -13)"/>
          <ellipse cx="-3.8" cy="-18" rx="3.4" ry="5" transform="rotate(-8 -3.8 -18)"/>
          <ellipse cx="3.8" cy="-18" rx="3.4" ry="5" transform="rotate(8 3.8 -18)"/>
          <ellipse cx="11" cy="-13" rx="3.4" ry="5" transform="rotate(26 11 -13)"/>
        </g>
        <text class="clock-label--center" x="${cx}" y="200" text-anchor="middle" data-clock-main>18–21 h</text>
        <text class="clock-sub" x="${cx}" y="218" text-anchor="middle" data-clock-sub>mayor actividad</text>
      </svg>`;

    const mainLabel = $('[data-clock-main]', activityClock);
    const subLabel = $('[data-clock-sub]', activityClock);

    const resetClockLabel = () => {
      if (mainLabel) mainLabel.textContent = '18–21 h';
      if (subLabel) subLabel.textContent = 'mayor actividad';
      $$('.clock-bar', activityClock).forEach((bar) => bar.classList.remove('is-highlighted'));
    };

    activityClock.addEventListener('pointerover', (event) => {
      const bar = event.target.closest('.clock-bar');
      if (!bar) return;
      const hour = Number(bar.dataset.hour);
      const level = activityLevel(ACTIVITY_HOURS[hour]);
      $$('.clock-bar', activityClock).forEach((item) => item.classList.toggle('is-highlighted', item === bar));
      if (mainLabel) mainLabel.textContent = `${pad2(hour)}:00`;
      if (subLabel) subLabel.textContent = activityLevelLabel(level);
    });

    activityClock.addEventListener('pointerleave', resetClockLabel);

    activityClock.addEventListener('click', (event) => {
      if (event.target.closest('.clock-bar')) {
        window.setTimeout(resetClockLabel, 2200);
      }
    });
  }

  function buildActivityBars() {
    if (!activityBars) return;
    const fragment = document.createDocumentFragment();

    ACTIVITY_HOURS.forEach((value, hour) => {
      const level = activityLevel(value);
      const wrap = document.createElement('div');
      wrap.className = 'activity-bar-wrap';
      wrap.dataset.level = level;
      wrap.setAttribute('title', `${pad2(hour)}:00 · ${activityLevelLabel(level)} (patrón ilustrativo)`);

      const bar = document.createElement('div');
      bar.className = 'activity-bar';
      bar.style.setProperty('--h', `${value}%`);

      const label = document.createElement('span');
      label.className = 'activity-bar-label';
      if (hour % 3 === 0) {
        label.textContent = pad2(hour);
      } else {
        label.textContent = '\u00A0';
        label.setAttribute('aria-hidden', 'true');
      }

      wrap.appendChild(bar);
      wrap.appendChild(label);
      fragment.appendChild(wrap);
    });

    activityBars.appendChild(fragment);
  }

  buildActivityClock();
  buildActivityBars();

  /* ---------------------------------------------------------
     Protocolos de alerta (ilustrativos)
     --------------------------------------------------------- */

  const protocols = {
    deforestacion: {
      icon: 'i-tree',
      name: 'Deforestación',
      title: 'Pérdida de cobertura arbórea',
      text: 'Escenario ilustrativo: los sensores remotos detectan una pérdida de bosque dentro de un área prioritaria. Antes de calificarla como una alerta real, el equipo debe verificarla con varias fuentes.',
      steps: [
        'Comparar imágenes satelitales de distintas fechas y confirmar que el cambio no sea una nube, una sombra o una variación estacional.',
        'Contrastar la detección con reportes de guardaparques, comunidades locales y autoridades ambientales.',
        'Identificar si el área coincide con territorios sensibles para el jaguar y priorizar la verificación en campo.',
        'Si se confirma la afectación, activar los canales institucionales competentes y documentar el caso sin exponer ubicaciones exactas.',
      ],
      note: 'Protocolo educativo ilustrativo. Una alerta real exige verificación técnica, protocolos institucionales y coordinación con las autoridades competentes.',
    },
    incendio: {
      icon: 'i-fire',
      name: 'Incendio forestal',
      title: 'Anomalía térmica en el bosque',
      text: 'Escenario ilustrativo: una anomalía de calor persistente aparece cerca de un sector con cobertura boscosa. La prioridad es confirmar el evento y proteger a las personas antes de intervenir.',
      steps: [
        'Confirmar la anomalía con más de una fuente satelital y revisar la dirección del viento y las condiciones del tiempo.',
        'Coordinar de inmediato con autoridades de gestión de riesgos, comunidades y cuerpos de respuesta.',
        'No exponer ubicaciones sensibles ni promover el ingreso de personas no autorizadas al área.',
        'Evaluar el impacto sobre el hábitat y documentar el evento para el seguimiento posterior.',
      ],
      note: 'Ante un incendio real, prioriza siempre la seguridad humana y sigue las indicaciones de las autoridades. Esta tarjeta es una demostración educativa.',
    },
    'actividad-humana': {
      icon: 'i-people',
      name: 'Actividad humana',
      title: 'Acceso no autorizado',
      text: 'Escenario ilustrativo: cámaras o reportes comunitarios sugieren presencia humana en una zona sensible. La respuesta debe cuidar la seguridad de las comunidades y evitar confrontaciones.',
      steps: [
        'Revisar los registros de cámaras y contrastarlos con información de guardaparques y comunidades.',
        'Priorizar la seguridad de las personas, los visitantes y la fauna antes de cualquier acción.',
        'Coordinar patrullajes comunitarios o institucionales según los protocolos locales.',
        'Documentar lo observado por canales oficiales, sin difundir coordenadas ni exponer a informantes.',
      ],
      note: 'La información sensible se comparte solo con el equipo autorizado y las autoridades competentes. No intervengas directamente ni pongas en riesgo tu seguridad.',
    },
  };

  function openProtocol(key, { simulated = false } = {}) {
    const protocol = protocols[key];
    if (!protocol) return;

    const stepItems = protocol.steps
      .map((step, index) => `<li><span>${pad2(index + 1)}</span><div>${escapeHtml(step)}</div></li>`)
      .join('');

    openModal(`
      <div class="modal-icon">${icon(protocol.icon)}</div>
      <span class="modal-kicker">${simulated ? 'Simulación · Protocolo ilustrativo' : 'Protocolo ilustrativo · Alerta'}</span>
      <h2 class="modal-title" id="modalTitle">${escapeHtml(protocol.title)}</h2>
      <p class="modal-text">${escapeHtml(protocol.text)}</p>
      <h3 class="modal-subhead">Pasos sugeridos</h3>
      <ol class="modal-list">${stepItems}</ol>
      <p class="modal-note">${icon('i-info')}<span>${escapeHtml(protocol.note)}</span></p>
      <div class="modal-actions">
        <button class="btn btn--gold" type="button" data-close-modal data-autofocus>Entendido</button>
        <button class="btn btn--outline" type="button" data-close-modal>Cerrar</button>
      </div>
    `);
  }

  const alertDemoBtn = $('#alertDemoBtn');
  const alertOrder = ['deforestacion', 'incendio', 'actividad-humana'];
  let alertCycle = 0;
  let alertOpenTimer = 0;

  $$('[data-alert]').forEach((button) => {
    button.addEventListener('click', () => openProtocol(button.dataset.alert));
  });

  if (alertDemoBtn) {
    alertDemoBtn.addEventListener('click', () => {
      const key = alertOrder[alertCycle % alertOrder.length];
      alertCycle += 1;
      const card = $(`[data-alert-card="${key}"]`);
      if (!card) return;

      $$('.alert-card.is-pulsing').forEach((item) => item.classList.remove('is-pulsing'));
      // Reinicia la animación aunque la tarjeta ya hubiera pulsado antes.
      void card.offsetWidth;
      card.classList.add('is-pulsing');
      window.setTimeout(() => card.classList.remove('is-pulsing'), 3000);

      showToast(`Alerta simulada (demo): ${protocols[key].name}. Abriendo protocolo ilustrativo…`, 'i-bell');
      window.clearTimeout(alertOpenTimer);
      alertOpenTimer = window.setTimeout(() => openProtocol(key, { simulated: true }), 900);
    });
  }

  /* ---------------------------------------------------------
     Mapa de conservación
     --------------------------------------------------------- */

  const zoneData = {
    'amazonia-norte': {
      kicker: 'Zona 01 · Prioridad muy alta',
      title: 'Amazonía norte',
      importance: 'Muy alta',
      intro:
        'Bosques húmedos de tierras bajas, ríos de aguas negras y grandes extensiones de dosel continuo: uno de los últimos paisajes realmente amplios para el jaguar en Ecuador.',
      habitat:
        'Bosques húmedos de tierras bajas, várzeas y bosques de tierra firme. Incluye paisajes como Cuyabeno y el norte de Yasuní, con gran continuidad de dosel y abundantes cuerpos de agua.',
      biodiversity:
        'Uno de los bosques más biodiversos del planeta: pecaríes, venados, caimanes, primates, cientos de aves y una enorme riqueza de árboles.',
      threats:
        'Expansión de la frontera agrícola y ganadera, vías de acceso, extracción forestal, minería y cacería de sus presas.',
      conservation:
        'Mantener la conectividad del bosque, fortalecer la vigilancia comunitaria y proteger las cabeceras de los ríos y los territorios de pueblos originarios.',
    },
    'amazonia-central': {
      kicker: 'Zona 02 · Prioridad alta',
      title: 'Amazonía central',
      importance: 'Alta',
      intro:
        'Bosques de tierra firme y ríos de gran caudal que conectan el centro de la Amazonía ecuatoriana con el piedemonte andino. Un mosaico clave para mantener la continuidad del hábitat del jaguar.',
      habitat:
        'Bosques húmedos de tierras bajas y terrazas altas, con franjas de vegetación ribereña a lo largo de ríos como el Napo y el Pastaza. La cobertura varía entre bloques bien conservados y áreas con presión agrícola.',
      biodiversity:
        'Hogar de pecaríes, venados, armadillos, caimanes y una gran diversidad de primates y aves. Los ríos y lagunas actúan como corredores naturales para muchas especies.',
      threats:
        'Deforestación por agricultura y ganadería, apertura de vías, extracción maderera, expansión de cultivos y caza de presas.',
      conservation:
        'Promover paisajes productivos compatibles con el bosque, proteger riberas y humedales, y apoyar el monitoreo comunitario participativo.',
    },
    'amazonia-sur': {
      kicker: 'Zona 03 · Prioridad alta',
      title: 'Amazonía sur',
      importance: 'Alta',
      intro:
        'Bosques de transición entre la Amazonía y los Andes del sur, con áreas protegidas, territorios indígenas y zonas de amortiguamiento que sostienen poblaciones de jaguar y sus presas.',
      habitat:
        'Bosques húmedos de tierras bajas y de pie de monte, con relieves ondulados, ríos de aguas rápidas y bosques de galería. Incluye paisajes como Sangay y sectores de las cuencas del Pastaza y Zamora.',
      biodiversity:
        'Gran riqueza de mamíferos, aves y anfibios; presas como pecaríes, venados y roedores grandes sostienen al jaguar. La transición altitudinal crea hábitats muy diversos.',
      threats:
        'Minería, apertura de vías, ampliación de la frontera agropecuaria, extracción forestal e incendios asociados a sequías.',
      conservation:
        'Consolidar áreas protegidas y sus zonas de amortiguamiento, fortalecer la vigilancia de pueblos y comunidades locales, y restaurar corredores riparios.',
    },
    piedemonte: {
      kicker: 'Zona 04 · Prioridad alta',
      title: 'Piedemonte andino',
      importance: 'Alta · conector',
      intro:
        'Franja de bosques montanos y submontanos que enlaza los Andes con la llanura amazónica. Funciona como corredor vertical y zona de tránsito para el jaguar y otras especies.',
      habitat:
        'Bosques siempreverdes de montaña y estribaciones, con pendientes pronunciadas, neblina frecuente y numerosos ríos que descienden hacia la Amazonía. La cobertura está fragmentada por carreteras, cultivos y asentamientos.',
      biodiversity:
        'Zona de alto endemismo y gran diversidad de aves, anfibios y mamíferos andino-amazónicos. Conecta poblaciones de fauna de tierras altas y bajas.',
      threats:
        'Fragmentación por vías y colonización, agricultura en ladera, ganadería, minería y pérdida de conectividad.',
      conservation:
        'Mantener corredores boscosos entre áreas protegidas, impulsar agricultura sostenible y planificar la infraestructura evitando cortar la conectividad.',
    },
    choco: {
      kicker: 'Zona 05 · Prioridad crítica',
      title: 'Chocó ecuatoriano',
      importance: 'Alta · población crítica',
      intro:
        'Bosques húmedos del noroccidente del país, entre Esmeraldas y las estribaciones occidentales. Aunque la información es limitada, se considera una de las poblaciones más amenazadas del jaguar en Ecuador.',
      habitat:
        'Selva húmeda tropical y premontana con lluvias intensas, ríos caudalosos y manglares asociados. La cobertura boscosa se encuentra muy reducida y fragmentada por actividades agropecuarias y palma aceitera.',
      biodiversity:
        'Ecosistema megadiverso y de alto endemismo, con especies como el pecarí de labio blanco, el venado de cola blanca y numerosas aves y anfibios.',
      threats:
        'Pérdida acelerada de bosque por agricultura, ganadería y palma aceitera; cacería, conflictos y atropellamientos en vías.',
      conservation:
        'Proteger y restaurar remanentes de bosque, conectar fragmentos mediante corredores, reducir el conflicto con ganadería preventiva y fortalecer el monitoreo local.',
    },
  };

  const zoneButtons = $$('[data-zone]');
  const zoneShapes = $$('[data-zone-shape]');
  const zoneMarkers = $$('[data-zone-marker]');
  const zoneMarkersLayer = $('.zone-markers');
  const atlasDetail = $('#atlasDetail');
  const detailFields = {
    kicker: $('#detailKicker'),
    title: $('#detailTitle'),
    intro: $('#detailIntro'),
    importance: $('#detailImportance'),
    habitat: $('#detailHabitat'),
    biodiversity: $('#detailBiodiversity'),
    threats: $('#detailThreats'),
    conservation: $('#detailConservation'),
  };
  let activeZone = 'amazonia-norte';
  let detailTimer = 0;

  if (zoneMarkersLayer) zoneMarkersLayer.classList.add('layer');

  function paintZoneDetail(key) {
    const data = zoneData[key];
    if (!data) return;
    Object.entries(detailFields).forEach(([field, element]) => {
      if (element && data[field] !== undefined) element.textContent = data[field];
    });
  }

  function selectZone(key, { focusButton = false, scrollDetail = false } = {}) {
    const data = zoneData[key];
    if (!data) return;
    const changed = key !== activeZone;
    activeZone = key;

    zoneButtons.forEach((button) => {
      const active = button.dataset.zone === key;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      if (active && focusButton) button.focus();
    });

    zoneShapes.forEach((shape) => {
      shape.classList.toggle('is-active', shape.dataset.zoneShape === key);
      shape.setAttribute('aria-pressed', String(shape.dataset.zoneShape === key));
    });

    zoneMarkers.forEach((marker) => {
      const active = marker.dataset.zoneMarker === key;
      marker.classList.toggle('is-active', active);
      marker.setAttribute('aria-pressed', String(active));
    });

    if (!changed) return;

    window.clearTimeout(detailTimer);
    if (!atlasDetail) return;

    if (prefersReduced()) {
      paintZoneDetail(key);
      atlasDetail.classList.remove('is-updating');
      if (scrollDetail) atlasDetail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    atlasDetail.classList.add('is-updating');
    detailTimer = window.setTimeout(() => {
      paintZoneDetail(key);
      atlasDetail.classList.remove('is-updating');
      if (scrollDetail && window.innerWidth <= 760) {
        atlasDetail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 170);
  }

  if (zoneButtons.length) {
    zoneButtons.forEach((button, index) => {
      button.addEventListener('click', () => selectZone(button.dataset.zone, { scrollDetail: false }));
      button.addEventListener('keydown', (event) => {
        let next = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % zoneButtons.length;
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + zoneButtons.length) % zoneButtons.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = zoneButtons.length - 1;
        if (next === null) return;
        event.preventDefault();
        selectZone(zoneButtons[next].dataset.zone, { focusButton: true });
      });
    });

    zoneShapes.forEach((shape) => {
      const key = shape.dataset.zoneShape;
      const data = zoneData[key];
      shape.setAttribute('tabindex', '0');
      shape.setAttribute('role', 'button');
      shape.setAttribute('aria-pressed', String(shape.classList.contains('is-active')));
      if (data) shape.setAttribute('aria-label', `Seleccionar ${data.title}`);
      shape.addEventListener('click', () => selectZone(key));
      shape.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        selectZone(key);
      });
    });

    zoneMarkers.forEach((marker) => {
      const key = marker.dataset.zoneMarker;
      marker.addEventListener('click', () => selectZone(key));
      marker.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectZone(key);
          return;
        }
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowDown' && event.key !== 'ArrowLeft' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        const index = zoneMarkers.indexOf(marker);
        const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
        const next = (index + direction + zoneMarkers.length) % zoneMarkers.length;
        selectZone(zoneMarkers[next].dataset.zoneMarker);
        zoneMarkers[next].focus();
      });
    });

    paintZoneDetail('amazonia-norte');
  }

  const mapZoomGroup = $('#mapZoom');
  const zoomInBtn = $('#mapZoomIn');
  const zoomOutBtn = $('#mapZoomOut');
  const zoomResetBtn = $('#mapZoomReset');
  const zoomState = { level: 1, min: 1, max: 2, step: 0.35 };

  function applyMapZoom() {
    if (!mapZoomGroup) return;
    mapZoomGroup.style.transform = `scale(${zoomState.level.toFixed(2)})`;
    [zoomInBtn, zoomOutBtn].forEach((button) => {
      if (!button) return;
      const atLimit =
        (button === zoomInBtn && zoomState.level >= zoomState.max - 0.001) ||
        (button === zoomOutBtn && zoomState.level <= zoomState.min + 0.001);
      button.setAttribute('aria-disabled', String(atLimit));
      button.style.opacity = atLimit ? '0.45' : '';
    });
  }

  function changeMapZoom(delta) {
    zoomState.level = clamp(
      Math.round((zoomState.level + delta) * 100) / 100,
      zoomState.min,
      zoomState.max
    );
    applyMapZoom();
  }

  if (zoomInBtn) zoomInBtn.addEventListener('click', () => changeMapZoom(zoomState.step));
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => changeMapZoom(-zoomState.step));
  if (zoomResetBtn) {
    zoomResetBtn.addEventListener('click', () => {
      zoomState.level = 1;
      applyMapZoom();
      showToast('Mapa restablecido a la vista general.', 'i-reset');
    });
  }
  applyMapZoom();

  const layerZonesToggle = $('#layerZonesToggle');
  const layerCorridorsToggle = $('#layerCorridorsToggle');
  const layerPressureToggle = $('#layerPressureToggle');
  const layerZones = $('#layerZones');
  const layerCorridors = $('#layerCorridors');
  const layerPressure = $('#layerPressure');

  if (layerZonesToggle) {
    layerZonesToggle.addEventListener('change', () => {
      const enabled = layerZonesToggle.checked;
      if (layerZones) layerZones.classList.toggle('is-hidden', !enabled);
      if (zoneMarkersLayer) zoneMarkersLayer.classList.toggle('is-hidden', !enabled);
    });
  }

  if (layerCorridorsToggle) {
    layerCorridorsToggle.addEventListener('change', () => {
      if (layerCorridors) layerCorridors.classList.toggle('is-hidden', !layerCorridorsToggle.checked);
    });
  }

  if (layerPressureToggle) {
    layerPressureToggle.addEventListener('change', () => {
      if (layerPressure) layerPressure.classList.toggle('is-visible', layerPressureToggle.checked);
      if (layerPressureToggle.checked) {
        showToast('Capa ilustrativa de presión humana: no representa datos reales ni ubicaciones exactas.', 'i-info');
      }
    });
  }

  /* ---------------------------------------------------------
     Amenazas: acordeones de impacto
     --------------------------------------------------------- */

  function updateThreatToggleLabel(button, open) {
    if (!button) return;
    const textNode = Array.from(button.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
    if (textNode) textNode.nodeValue = open ? 'Ocultar impacto ' : 'Ver impacto ';
  }

  $$('.threat-toggle').forEach((button) => {
    const card = button.closest('.threat-card');
    if (!card) return;

    button.addEventListener('click', () => {
      const willOpen = !card.classList.contains('is-open');

      if (willOpen) {
        $$('.threat-card.is-open').forEach((otherCard) => {
          if (otherCard === card) return;
          otherCard.classList.remove('is-open');
          const otherButton = $('.threat-toggle', otherCard);
          if (otherButton) {
            otherButton.setAttribute('aria-expanded', 'false');
            updateThreatToggleLabel(otherButton, false);
          }
        });
      }

      card.classList.toggle('is-open', willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
      updateThreatToggleLabel(button, willOpen);
    });
  });

  /* ---------------------------------------------------------
     Conservación: compromisos guardados solo en el navegador
     --------------------------------------------------------- */

  const actionItems = $$('#actionList [data-action]');
  const actionCount = $('#actionCount');
  const actionProgress = $('#actionProgress');
  const actionProgressBar = $('#actionProgressBar');
  const commitBtn = $('#commitBtn');
  const COMMIT_STORAGE_KEY = 'yaguari.compromisos.v1';
  const selectedActions = new Set();

  function readActionData(item) {
    return {
      key: item.dataset.action,
      title: ($('.action-item__body strong', item)?.textContent || '').trim(),
      description: ($('.action-item__body > span', item)?.textContent || '').trim(),
    };
  }

  function loadSelectedActions() {
    if (!storage) return;
    try {
      const raw = storage.getItem(COMMIT_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      const valid = new Set(actionItems.map((item) => item.dataset.action));
      parsed.forEach((key) => {
        if (valid.has(key)) selectedActions.add(key);
      });
    } catch (error) {
      /* Si el almacenamiento está dañado, se empieza de cero */
    }
  }

  function saveSelectedActions() {
    if (!storage) return;
    try {
      storage.setItem(COMMIT_STORAGE_KEY, JSON.stringify(Array.from(selectedActions)));
    } catch (error) {
      /* El navegador puede bloquear el almacenamiento: el sitio sigue funcionando */
    }
  }

  function updateCommitUI() {
    const total = actionItems.length;
    const count = selectedActions.size;

    actionItems.forEach((item) => {
      item.setAttribute('aria-pressed', String(selectedActions.has(item.dataset.action)));
    });

    if (actionCount) actionCount.textContent = `${count} de ${total}`;
    if (actionProgress) actionProgress.style.width = `${total ? (count / total) * 100 : 0}%`;
    if (actionProgressBar) {
      actionProgressBar.setAttribute('aria-valuenow', String(count));
      actionProgressBar.setAttribute('aria-valuemax', String(total));
    }
    if (commitBtn) commitBtn.disabled = count === 0;
  }

  function selectedActionData() {
    return actionItems
      .filter((item) => selectedActions.has(item.dataset.action))
      .map(readActionData);
  }

  function formatCommitDate() {
    try {
      return new Intl.DateTimeFormat('es-EC', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }).format(new Date());
    } catch (error) {
      return new Date().toLocaleDateString();
    }
  }

  function buildCommitSummary() {
    const selected = selectedActionData();
    const date = formatCommitDate();
    const lines = [
      'MI COMPROMISO CON EL JAGUAR · YAGUARÍ',
      `Fecha: ${date}`,
      '',
      `Asumo ${selected.length} de ${actionItems.length} compromisos:`,
      ...selected.map((item, index) => `${index + 1}. ${item.title}\n   ${item.description}`),
      '',
      'Cada huella cuenta. Cada bosque importa. Protejamos al jaguar.',
      'Demostración educativa · YAGUARÍ',
    ];
    return lines.join('\n');
  }

  function logoSvg() {
    return `<svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".5"/>
      <g fill="currentColor">
        <path d="M24 35.5c-5.2 0-9-3.4-9-7.7 0-3.6 2.7-5.7 5.3-6.8 1.3-.5 2.4-1.4 3.7-1.4s2.4.9 3.7 1.4c2.6 1.1 5.3 3.2 5.3 6.8 0 4.3-3.8 7.7-9 7.7Z"/>
        <ellipse cx="12.5" cy="22.5" rx="3.5" ry="4.8" transform="rotate(-28 12.5 22.5)"/>
        <ellipse cx="19" cy="14.5" rx="3.6" ry="4.8" transform="rotate(-10 19 14.5)"/>
        <ellipse cx="29" cy="14.5" rx="3.6" ry="4.8" transform="rotate(10 29 14.5)"/>
        <ellipse cx="35.5" cy="22.5" rx="3.5" ry="4.8" transform="rotate(28 35.5 22.5)"/>
      </g>
    </svg>`;
  }

  function openCommitModal() {
    const selected = selectedActionData();
    if (!selected.length) {
      showToast('Elige al menos un compromiso para continuar.', 'i-info');
      return;
    }

    const date = formatCommitDate();
    const list = selected
      .map((item) => `<li>${icon('i-check')}<span>${escapeHtml(item.title)}</span></li>`)
      .join('');

    openModal(`
      <div class="modal-icon">${icon('i-leaf')}</div>
      <span class="modal-kicker">Compromiso ciudadano</span>
      <h2 class="modal-title" id="modalTitle">Tu huella ya está sumando</h2>
      <p class="modal-text">Elegiste ${selected.length} de ${actionItems.length} acciones para proteger al jaguar y su hábitat. Este compromiso es simbólico y queda guardado únicamente en tu navegador.</p>
      <div class="commit-sheet">
        <div class="commit-sheet__top">
          <div class="commit-brand">
            ${logoSvg()}
            <div><strong>YAGUARÍ</strong><span>Conservación · Ecuador</span></div>
          </div>
          <div class="commit-seal">Y</div>
        </div>
        <h3>Mi compromiso con el jaguar</h3>
        <p>Guardado solo en este dispositivo. No se envía a ningún servidor ni se comparte con terceros.</p>
        <ul>${list}</ul>
        <div class="commit-sheet__foot"><span>Compromiso personal</span><span>${escapeHtml(date)}</span></div>
      </div>
      <p class="modal-note">${icon('i-info')}<span>Para convertir este compromiso en acción real, busca organizaciones locales, áreas protegidas y proyectos de ciencia comunitaria que trabajen en tu territorio.</span></p>
      <div class="modal-actions">
        <button class="btn btn--gold" type="button" data-copy-commit data-autofocus>${icon('i-copy')} Copiar resumen</button>
        <button class="btn btn--outline" type="button" data-close-modal>Seguir explorando</button>
      </div>
    `);
  }

  if (actionItems.length) {
    loadSelectedActions();

    actionItems.forEach((item) => {
      item.addEventListener('click', () => {
        const key = item.dataset.action;
        if (selectedActions.has(key)) selectedActions.delete(key);
        else selectedActions.add(key);
        saveSelectedActions();
        updateCommitUI();

        if (selectedActions.size === actionItems.length) {
          showToast('Has elegido las cinco acciones. Puedes asumir tu compromiso cuando quieras.', 'i-leaf');
        }
      });
    });

    if (commitBtn) commitBtn.addEventListener('click', openCommitModal);
    updateCommitUI();
  }

  if (modalContent) {
    modalContent.addEventListener('click', async (event) => {
      const copyBtn = event.target.closest('[data-copy-commit]');
      if (!copyBtn) return;
      const ok = await copyText(buildCommitSummary());
      showToast(
        ok
          ? 'Resumen copiado. Puedes guardarlo donde prefieras.'
          : 'No se pudo copiar automáticamente. Selecciona el texto del compromiso para guardarlo.',
        ok ? 'i-copy' : 'i-info'
      );
    });
  }

  /* ---------------------------------------------------------
     Teclado global: Escape y trampa de foco del modal
     --------------------------------------------------------- */

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modalOpen) {
        event.preventDefault();
        closeModal();
        return;
      }
      if (menuOpen) {
        event.preventDefault();
        setMenu(false, { restoreFocus: true });
      }
      return;
    }

    if (!modalOpen || event.key !== 'Tab') return;
    const focusable = getModalFocusable();
    if (!focusable.length) {
      event.preventDefault();
      if (modalDialog) modalDialog.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && (active === first || !modal.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ---------------------------------------------------------
     Arranque
     --------------------------------------------------------- */

  updateCommitUI();
  handleScrollFrame();
  window.addEventListener('load', requestScrollFrame);
})();
