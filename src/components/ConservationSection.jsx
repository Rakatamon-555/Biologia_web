import { useSite } from '../context/SiteContext.jsx';
import { ACTIONS } from '../data/content.js';
import Icon from './Icon.jsx';
import SafeImage from './SafeImage.jsx';

const NOTES = [
  {
    icon: 'i-eye',
    title: 'Respeta la fauna',
    text: 'Observa a distancia, no alimentes animales silvestres y no publiques ubicaciones exactas de jaguares.',
  },
  {
    icon: 'i-leaf',
    title: 'Consume con conciencia',
    text: 'Evita productos vinculados a la deforestación y no compres animales silvestres ni partes de ellos.',
  },
];

export default function ConservationSection() {
  const { pledge, openReport } = useSite();
  const { selected, toggle, reset } = pledge;
  const complete = selected.length === ACTIONS.length;

  return (
    <section className="section action-section" id="conservacion" aria-labelledby="conservacion-title">
      <div className="action-section__bg" aria-hidden="true">
        <SafeImage src="/assets/jaguar-forest.jpg" fallback="/assets/amazon-mist.jpg" alt="" loading="lazy" />
      </div>
      <div className="action-section__veil" aria-hidden="true" />

      <div className="container">
        <header className="section-head section-head--light reveal">
          <div className="section-head__title">
            <p className="kicker kicker--gold"><span>05</span> Conservación</p>
            <h2 id="conservacion-title" className="display">Tú también puedes <em>protegerlo</em></h2>
          </div>
          <div className="section-head__aside">
            <p className="section-head__lead">
              La conservación no ocurre solo en los parques nacionales. También se construye en las decisiones
              cotidianas, en la forma en que consumimos y en lo que elegimos contar.
            </p>
            <span className="demo-ribbon">
              <i className="demo-ribbon__dot" aria-hidden="true" />
              Tu compromiso se guarda en este navegador
            </span>
          </div>
        </header>

        <div className="action-layout">
          <div className="action-collage reveal">
            <figure className="action-collage__photo">
              <SafeImage
                src="/assets/jaguar-walk.jpg"
                fallback="/assets/jaguar-swim.jpg"
                alt="Jaguar caminando entre la vegetación tropical de su hábitat"
              />
              <figcaption>El jaguar necesita bosque vivo · fotografía de referencia</figcaption>
            </figure>
            <blockquote className="action-collage__quote">
              <Icon name="i-quote" />
              <p>Proteger al jaguar es proteger el bosque entero.</p>
            </blockquote>
            <div className="action-collage__badge">
              <Icon name="i-leaf" />
              <div>
                <strong>{ACTIONS.length} compromisos</strong>
                <span>por el jaguar y su hogar</span>
              </div>
            </div>
          </div>

          <div className="action-panel reveal">
            <div className="action-panel__top">
              <div>
                <span className="panel-kicker">Compromiso personal</span>
                <h3>Mi compromiso YAGUARÍ</h3>
              </div>
              <strong>{selected.length} / {ACTIONS.length}</strong>
            </div>
            <div className="action-progress" aria-hidden="true">
              <span style={{ width: `${(selected.length / ACTIONS.length) * 100}%` }} />
            </div>

            <div className="action-list" role="group" aria-label="Acciones de mi compromiso YAGUARÍ">
              {ACTIONS.map((action) => {
                const active = selected.includes(action.key);
                return (
                  <button
                    key={action.key}
                    type="button"
                    className="action-item"
                    aria-pressed={active}
                    onClick={() => toggle(action.key)}
                  >
                    <span className="action-item__check" aria-hidden="true"><Icon name="i-check" /></span>
                    <span className="action-item__body">
                      <strong>{action.title}</strong>
                      <span>{action.description}</span>
                    </span>
                    <span className="action-item__num" aria-hidden="true">{action.num}</span>
                  </button>
                );
              })}
            </div>

            <div className="action-panel__foot">
              <p aria-live="polite">
                <Icon name="i-info" />
                <span>
                  {selected.length === 0
                    ? 'Marca las acciones que asumes. Se guardan solo en este navegador.'
                    : complete
                      ? '¡Compromiso completo! Sumaste 20 pts a tu huella de explorador.'
                      : `Has asumido ${selected.length} de ${ACTIONS.length} compromisos.`}
                </span>
              </p>
              <button type="button" className="btn btn--text action-reset" onClick={reset} disabled={selected.length === 0}>
                <Icon name="i-refresh" /> Reiniciar
              </button>
            </div>
          </div>
        </div>

        <div className="protect-extra reveal">
          {NOTES.map((note) => (
            <article className="protect-note" key={note.title}>
              <span className="protect-note__icon"><Icon name={note.icon} /></span>
              <div>
                <h3>{note.title}</h3>
                <p>{note.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="report-strip reveal">
          <span className="report-strip__icon"><Icon name="i-alert" /></span>
          <div>
            <strong>¿Viste una amenaza?</strong>
            <p>
              Reporta actividades ilegales a las autoridades y organizaciones locales. Nunca te enfrentes a personas
              armadas ni pongas en riesgo tu seguridad.
            </p>
          </div>
          <button type="button" className="btn btn--outline btn--sm" onClick={openReport}>
            Ver cómo reportar <Icon name="i-arrow" />
          </button>
        </div>
      </div>
    </section>
  );
}
