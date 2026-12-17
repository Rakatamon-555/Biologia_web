import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SiteContext } from './context/SiteContext.jsx';
import { useRewards } from './hooks/useRewards.js';
import { NAV_ITEMS } from './data/content.js';
import { YAGUI_WELCOME } from './data/games.js';
import { readStorage, writeStorage } from './utils/storage.js';
import Sprite from './components/Sprite.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import JaguarSection from './components/JaguarSection.jsx';
import ExploreSection from './components/explore/ExploreSection.jsx';
import MonitoringSection from './components/monitoring/MonitoringSection.jsx';
import GamesSection from './components/games/GamesSection.jsx';
import ConservationSection from './components/ConservationSection.jsx';
import Footer from './components/Footer.jsx';
import ReportDialog from './components/ReportDialog.jsx';
import Yagui from './components/yagui/Yagui.jsx';
import Icon from './components/Icon.jsx';

const REMOVED_HISTORY_KEY = 'yaguari.monitoreo.import.v1';
const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function App() {
  const rewardsApi = useRewards();
  const { rewards, recordResult, recordActivity } = rewardsApi;

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // ----- YAGUI -----
  const [yaguiMood, setYaguiMood] = useState('feliz');
  const [yaguiDialogOpen, setYaguiDialogOpen] = useState(false);
  const [yaguiBubble, setYaguiBubble] = useState(null);
  const bubbleTimerRef = useRef(0);
  const toastIdRef = useRef(0);

  // Limpia registros de la sección Historial eliminada (importaciones locales antiguas).
  useEffect(() => {
    try {
      window.localStorage.removeItem(REMOVED_HISTORY_KEY);
    } catch {
      /* almacenamiento no disponible */
    }
  }, []);

  const showToast = useCallback((message, icon = 'i-info') => {
    toastIdRef.current += 1;
    const id = toastIdRef.current;
    setToasts((previous) => [...previous.slice(-2), { id, message, icon }]);
    window.setTimeout(() => {
      setToasts((previous) => previous.filter((toast) => toast.id !== id));
    }, 4200);
  }, []);

  // ----- Barra de progreso, cabecera y botón «volver arriba» -----
  useEffect(() => {
    const progressBar = document.getElementById('scroll-progress-bar');
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressBar) progressBar.style.width = `${Math.min(100, (scrollTop / max) * 100).toFixed(2)}%`;
      setScrolled(scrollTop > 36);
      setShowBackTop(scrollTop > 760);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // ----- Sección activa del menú -----
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // ----- Animación de aparición (reveal) -----
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('.reveal:not(.is-visible)'));
    if (!nodes.length) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  // ----- Bienvenida de YAGUI -----
  const say = useCallback((text, mood = 'feliz', { autoHide = true, duration = 7000 } = {}) => {
    window.clearTimeout(bubbleTimerRef.current);
    setYaguiMood(mood);
    setYaguiBubble({ id: Date.now(), text, mood });
    if (autoHide) {
      bubbleTimerRef.current = window.setTimeout(() => setYaguiBubble(null), duration);
    }
  }, []);

  const dismissBubble = useCallback(() => {
    window.clearTimeout(bubbleTimerRef.current);
    setYaguiBubble(null);
    try {
      window.sessionStorage.setItem('yaguari.yagui.greeted', '1');
    } catch {
      /* almacenamiento no disponible */
    }
  }, []);

  const openYagui = useCallback(() => {
    window.clearTimeout(bubbleTimerRef.current);
    setYaguiBubble(null);
    setYaguiDialogOpen(true);
    setYaguiMood('feliz');
    try {
      window.sessionStorage.setItem('yaguari.yagui.greeted', '1');
    } catch {
      /* almacenamiento no disponible */
    }
  }, []);

  const closeYagui = useCallback(() => {
    setYaguiDialogOpen(false);
    setYaguiMood('feliz');
  }, []);

  useEffect(() => {
    let alreadyGreeted = false;
    try {
      alreadyGreeted = window.sessionStorage.getItem('yaguari.yagui.greeted') === '1';
    } catch {
      alreadyGreeted = false;
    }
    if (alreadyGreeted) return undefined;
    const timer = window.setTimeout(() => {
      say(YAGUI_WELCOME, 'feliz', { duration: 14000 });
      try {
        window.sessionStorage.setItem('yaguari.yagui.greeted', '1');
      } catch {
        /* almacenamiento no disponible */
      }
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [say]);

  useEffect(() => () => window.clearTimeout(bubbleTimerRef.current), []);

  const openReport = useCallback(() => {
    setMenuOpen(false);
    setReportOpen(true);
  }, []);
  const closeReport = useCallback(() => setReportOpen(false), []);

  // ----- Compromisos de conservación (se conserva la funcionalidad de la web original) -----
  const [pledge, setPledge] = useState(() => {
    const stored = readStorage('yaguari.compromisos.v1', []);
    return Array.isArray(stored) ? stored.filter((item) => typeof item === 'string') : [];
  });

  const togglePledge = useCallback(
    (key) => {
      setPledge((previous) => {
        const exists = previous.includes(key);
        const next = exists ? previous.filter((item) => item !== key) : [...previous, key];
        writeStorage('yaguari.compromisos.v1', next);
        if (!exists && next.length === 5) {
          const result = recordActivity({
            key: 'compromiso-completo',
            points: 20,
            label: 'Asumiste los 5 compromisos de conservación',
            type: 'compromiso',
          });
          showToast(
            result.awarded
              ? '¡Compromiso completo! Sumaste 20 puntos a tu huella de explorador.'
              : '¡Gracias por asumir los cinco compromisos!',
            'i-heart'
          );
        }
        return next;
      });
    },
    [recordActivity, showToast]
  );

  const resetPledge = useCallback(() => {
    setPledge([]);
    writeStorage('yaguari.compromisos.v1', []);
    showToast('Compromisos reiniciados. Puedes volver a marcar tus acciones.', 'i-refresh');
  }, [showToast]);

  // Mantiene el estado guardado en localStorage sincronizado con la promesa de guardado.
  useEffect(() => {
    if (rewards?.badges === undefined) return;
    writeStorage('yaguari.juegos.v1', rewards);
  }, [rewards]);

  const siteValue = useMemo(
    () => ({
      showToast,
      openReport,
      rewards: rewardsApi,
      pledge: { selected: pledge, toggle: togglePledge, reset: resetPledge },
      yagui: {
        mood: yaguiMood,
        bubble: yaguiBubble,
        dialogOpen: yaguiDialogOpen,
        say,
        open: openYagui,
        close: closeYagui,
        dismissBubble,
        setMood: setYaguiMood,
      },
    }),
    [
      showToast,
      openReport,
      rewardsApi,
      pledge,
      togglePledge,
      resetPledge,
      yaguiMood,
      yaguiBubble,
      yaguiDialogOpen,
      say,
      openYagui,
      closeYagui,
      dismissBubble,
    ]
  );

  return (
    <SiteContext.Provider value={siteValue}>
      <Sprite />
      <div className="scroll-progress" aria-hidden="true"><span id="scroll-progress-bar" /></div>

      <Header
        scrolled={scrolled}
        activeSection={activeSection}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main id="contenido">
        <Hero />
        <JaguarSection />
        <MonitoringSection />
        <ExploreSection />
        <GamesSection />
        <ConservationSection />
      </main>

      <Footer />
      <ReportDialog open={reportOpen} onClose={closeReport} />

      <button
        type="button"
        className={`back-top${showBackTop ? ' is-visible' : ''}`}
        aria-label="Volver arriba"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <Icon name="i-arrow-up" />
      </button>

      <Yagui />

      <div className="toast-wrap" role="status" aria-live="polite" aria-atomic="false">
        {toasts.map((toast) => (
          <div className="toast" key={toast.id}>
            <Icon name={toast.icon} />
            <p>{toast.message}</p>
          </div>
        ))}
      </div>
    </SiteContext.Provider>
  );
}
