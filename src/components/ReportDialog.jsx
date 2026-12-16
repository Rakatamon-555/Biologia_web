import { useEffect, useRef } from 'react';
import Icon from './Icon.jsx';

const STEPS = [
  {
    num: '01',
    title: 'Registra información general',
    text: 'Provincia, tipo de actividad, fecha aproximada y una descripción. Evita acercarte o interferir.',
  },
  {
    num: '02',
    title: 'Contacta a las autoridades',
    text: 'ECU 911, Ministerio del Ambiente, gobiernos locales o guardaparques de la zona.',
  },
  {
    num: '03',
    title: 'Protege la información',
    text: 'No publiques coordenadas ni fotografías que permitan localizar al jaguar o a personas en riesgo.',
  },
];

export default function ReportDialog({ open, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 80);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])'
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
  }, [open, onClose]);

  return (
    <div
      className={`modal${open ? ' is-open' : ''}`}
      id="report-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-title"
      aria-hidden={!open}
    >
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__dialog" ref={dialogRef}>
        <button ref={closeRef} className="modal__close" type="button" onClick={onClose} aria-label="Cerrar ventana">
          <Icon name="i-close" />
        </button>
        <span className="modal-icon"><Icon name="i-alert" /></span>
        <span className="modal-kicker">Canales oficiales</span>
        <h2 className="modal-title" id="report-title">¿Cómo reportar una amenaza?</h2>
        <p className="modal-text">
          Tu seguridad es primero. No te enfrentes a personas armadas, no ingreses a zonas peligrosas y no difundas
          la ubicación exacta de un animal.
        </p>

        <h3 className="modal-subhead">Pasos generales</h3>
        <ol className="modal-list">
          {STEPS.map((step) => (
            <li key={step.num}>
              <span>{step.num}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="modal-actions">
          <a className="btn btn--gold btn--sm" href="https://www.ecu911.gob.ec/" target="_blank" rel="noopener noreferrer">
            ECU 911 <Icon name="i-external" />
          </a>
          <a className="btn btn--outline btn--sm" href="https://www.ambiente.gob.ec/" target="_blank" rel="noopener noreferrer">
            Ministerio del Ambiente <Icon name="i-external" />
          </a>
        </div>

        <p className="modal-note">
          <Icon name="i-info" />
          <span>YAGUARÍ es un prototipo educativo y no recibe denuncias reales. Esta guía es informativa.</span>
        </p>
      </div>
    </div>
  );
}
