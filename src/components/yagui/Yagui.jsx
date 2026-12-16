import { useCallback, useEffect, useRef, useState } from 'react';
import { useSite } from '../../context/SiteContext.jsx';
import { YAGUI_TIPS, YAGUI_WELCOME } from '../../data/games.js';
import Icon from '../Icon.jsx';
import YaguiMascot from './YaguiMascot.jsx';

const MOOD_LABELS = {
  feliz: 'Feliz',
  sorprendido: 'Sorprendido',
  pensativo: 'Pensativo',
  emocionado: 'Emocionado',
};

export default function Yagui() {
  const { yagui } = useSite();
  const { mood, bubble, dialogOpen, open, close, dismissBubble, say, setMood } = yagui;

  const [blinking, setBlinking] = useState(false);
  const [tipIndex, setTipIndex] = useState(-1);
  const closeRef = useRef(null);
  const panelRef = useRef(null);

  // Parpadeo periódico de YAGUI
  useEffect(() => {
    let blinkTimer = 0;
    let openTimer = 0;
    let cancelled = false;

    const schedule = () => {
      if (cancelled) return;
      blinkTimer = window.setTimeout(
        () => {
          setBlinking(true);
          openTimer = window.setTimeout(() => {
            setBlinking(false);
            schedule();
          }, 175);
        },
        2600 + Math.random() * 2400
      );
    };
    schedule();
    return () => {
      cancelled = true;
      window.clearTimeout(blinkTimer);
      window.clearTimeout(openTimer);
    };
  }, []);

  // Al cerrar el diálogo se reinicia el recorrido de consejos
  useEffect(() => {
    if (!dialogOpen) setTipIndex(-1);
  }, [dialogOpen]);

  // Accesibilidad y foco del cuadro de diálogo
  useEffect(() => {
    if (!dialogOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 70);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        close();
        return;
      }
      if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [dialogOpen, close]);

  const activeTip = tipIndex >= 0 ? YAGUI_TIPS[tipIndex] : null;
  const activeMood = activeTip ? activeTip.mood : 'feliz';
  const activeText = activeTip ? activeTip.text : YAGUI_WELCOME;
  const fabMood = dialogOpen ? activeMood : bubble?.mood || mood;

  const nextTip = useCallback(() => {
    setTipIndex((previous) => {
      const next = previous + 1 >= YAGUI_TIPS.length ? 0 : previous + 1;
      setMood(YAGUI_TIPS[next].mood);
      return next;
    });
  }, [setMood]);

  const goTo = useCallback(
    (id, message, nextMood) => {
      close();
      window.setTimeout(() => {
        const target = document.getElementById(id);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        say(message, nextMood);
      }, 200);
    },
    [close, say]
  );

  return (
    <div className={`yagui${dialogOpen ? ' is-dialog-open' : ''}`}>
      {bubble && !dialogOpen && (
        <div className="yagui-bubble" role="status" aria-live="polite">
          <p>{bubble.text}</p>
          <div className="yagui-bubble__actions">
            <button type="button" className="btn btn--gold btn--sm" onClick={open}>
              ¡Vamos!
            </button>
            <button
              type="button"
              className="yagui-bubble__close"
              onClick={dismissBubble}
              aria-label="Cerrar mensaje de Yagui"
            >
              <Icon name="i-close" />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className={`yagui-fab${bubble && !dialogOpen ? ' is-greeting' : ''} yagui-fab--${fabMood}`}
        onClick={open}
        aria-label="Hablar con Yagui, tu guía explorador"
        aria-haspopup="dialog"
        aria-expanded={dialogOpen}
      >
        <span className="yagui-fab__halo" aria-hidden="true" />
        <YaguiMascot mood={fabMood} blinking={blinking} className="yagui-fab__art" />
        <span className="yagui-fab__tag" aria-hidden="true">Yagui</span>
      </button>

      {dialogOpen && (
        <div className="yagui-dialog" role="presentation">
          <div className="yagui-dialog__backdrop" onClick={close} />
          <div
            className="yagui-dialog__panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="yagui-dialog-title"
          >
            <div className="yagui-dialog__stage">
              <span className="yagui-dialog__glow" aria-hidden="true" />
              <YaguiMascot mood={activeMood} blinking={blinking} className="yagui-dialog__mascot" />
              <span className="yagui-dialog__mood">
                <i aria-hidden="true" /> {MOOD_LABELS[activeMood]}
              </span>
            </div>

            <div className="yagui-dialog__content">
              <button
                ref={closeRef}
                type="button"
                className="yagui-dialog__close"
                onClick={close}
                aria-label="Cerrar diálogo de Yagui"
              >
                <Icon name="i-close" />
              </button>

              <span className="yagui-dialog__kicker"><Icon name="i-paw" /> Tu guía explorador</span>
              <h2 id="yagui-dialog-title">Yagui</h2>
              <p className="yagui-dialog__role">Cachorro de jaguar · Curioso profesional</p>

              <div className="yagui-dialog__bubble" aria-live="polite">
                <span className="yagui-dialog__quote" aria-hidden="true"><Icon name="i-quote" /></span>
                <p key={tipIndex}>{activeText}</p>
              </div>

              <div className="yagui-dialog__meta">
                <span>{tipIndex < 0 ? 'Mensaje de bienvenida' : `Consejo ${tipIndex + 1} de ${YAGUI_TIPS.length}`}</span>
                <span className="yagui-dialog__dots" aria-hidden="true">
                  {YAGUI_TIPS.map((tip, index) => (
                    <i key={tip.text.length + index} className={index === tipIndex ? 'is-active' : ''} />
                  ))}
                </span>
              </div>

              <div className="yagui-dialog__actions">
                <button type="button" className="btn btn--gold btn--sm" onClick={nextTip}>
                  <Icon name="i-sparkles" /> Otro consejo
                </button>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() =>
                    goTo(
                      'explora',
                      '¡Vamos a explorar el hogar del jaguar! Elige una parada y toca las pistas para descubrir sus secretos.',
                      'emocionado'
                    )
                  }
                >
                  <Icon name="i-compass" /> Llévame a explorar
                </button>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() =>
                    goTo(
                      'juegos',
                      '¿Te animas a un juego? ¡Cada acierto suma puntos para tu huella de explorador!',
                      'emocionado'
                    )
                  }
                >
                  <Icon name="i-puzzle" /> A jugar
                </button>
              </div>

              <button type="button" className="yagui-dialog__link" onClick={close}>
                Seguir explorando por mi cuenta
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
