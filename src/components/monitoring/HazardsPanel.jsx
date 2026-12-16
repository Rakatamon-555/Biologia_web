import { useMemo, useState } from 'react';
import { HAZARDS, RISK_META, RISK_SUMMARY } from '../../data/monitoring.js';
import Icon from '../Icon.jsx';

const FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'alto', label: 'Riesgo alto' },
  { id: 'moderado', label: 'Riesgo moderado' },
  { id: 'bajo', label: 'Riesgo bajo' },
];

export default function HazardsPanel({ onShowOnMap }) {
  const [filter, setFilter] = useState('todos');
  const [openIds, setOpenIds] = useState([]);

  const counts = useMemo(() => {
    const base = { todos: HAZARDS.length, alto: 0, moderado: 0, bajo: 0 };
    HAZARDS.forEach((hazard) => {
      base[hazard.risk] += 1;
    });
    return base;
  }, []);

  const filtered = filter === 'todos' ? HAZARDS : HAZARDS.filter((hazard) => hazard.risk === filter);

  const toggleProtocol = (id) => {
    setOpenIds((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id]
    );
  };

  return (
    <div className="hazards-panel">
      <div className="hazards-head">
        <div>
          <span className="panel-kicker">Alertas informativas · escenarios simulados</span>
          <h4>Posibles peligros para el jaguar y su hábitat</h4>
          <p>
            Explora los escenarios detectados en el monitoreo demostrativo. Cada uno indica el nivel de riesgo, por
            qué podría afectar al jaguar y qué pasos educativos ayudan a verificarlo.
          </p>
        </div>
        <div className="seg-control hazards-filter" role="group" aria-label="Filtrar escenarios por nivel de riesgo">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={filter === item.id ? 'is-active' : ''}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label} · {counts[item.id]}
            </button>
          ))}
        </div>
      </div>

      <div className="hazard-summary">
        {RISK_SUMMARY.map((item) => (
          <div className={`hazard-summary__card hazard-summary__card--${item.id}`} key={item.id}>
            <span className={`risk-dot risk-dot--${item.id}`} aria-hidden="true" />
            <div>
              <strong>{item.count}</strong>
              <span>{item.label}</span>
              <small>{item.note}</small>
            </div>
          </div>
        ))}
      </div>

      <div className="hazard-grid">
        {filtered.map((hazard) => {
          const meta = RISK_META[hazard.risk];
          const expanded = openIds.includes(hazard.id);
          return (
            <article className={`hazard-card hazard-card--${hazard.risk}`} key={hazard.id}>
              <div className="hazard-card__top">
                <span className="hazard-card__icon"><Icon name={hazard.icon} /></span>
                <div className="hazard-card__title">
                  <span className="hazard-card__name">{hazard.name}</span>
                  <span className="hazard-card__zone"><Icon name="i-pin" /> {hazard.zone}</span>
                </div>
                <span className={`risk-badge risk-badge--${hazard.risk}`}>
                  <i aria-hidden="true" /> {meta.label}
                </span>
              </div>

              <h5>{hazard.title}</h5>
              <p className="hazard-card__summary">{hazard.summary}</p>

              <div className="alert-signals">
                {hazard.signals.map((signal) => (
                  <span key={signal} className={signal === 'Dato demostrativo' ? 'sim-label' : undefined}>
                    {signal}
                  </span>
                ))}
              </div>

              <div className="hazard-why">
                <strong><Icon name="i-paw" /> ¿Por qué podría afectar al jaguar?</strong>
                <p>{hazard.why}</p>
              </div>

              {expanded && (
                <div className="hazard-protocol">
                  <span className="hazard-protocol__title"><Icon name="i-shield" /> Protocolo educativo sugerido</span>
                  <ol>
                    {hazard.protocol.map((step, index) => (
                      <li key={step}>
                        <span>{index + 1}</span>
                        <p>{step}</p>
                      </li>
                    ))}
                  </ol>
                  <p className="hazard-protocol__note"><strong>Recomendación:</strong> {hazard.action}</p>
                </div>
              )}

              <div className="hazard-card__foot">
                <button
                  type="button"
                  className="hazard-toggle"
                  aria-expanded={expanded}
                  onClick={() => toggleProtocol(hazard.id)}
                >
                  <Icon name="i-chevron" /> {expanded ? 'Ocultar protocolo' : 'Ver protocolo educativo'}
                </button>
                <button type="button" className="hazard-map-link" onClick={() => onShowOnMap(hazard.id)}>
                  <Icon name="i-map" /> Ver en el mapa
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="hazard-empty">No hay escenarios con ese nivel de riesgo en este momento.</p>
      )}

      <div className="callout callout--dark callout--alerts">
        <Icon name="i-info" />
        <div>
          <strong>Detección demostrativa, no una alerta real</strong>
          <p>
            Los niveles de riesgo y las alertas son escenarios ilustrativos. Una alerta real requiere verificación
            técnica, protocolos institucionales y coordinación con las autoridades competentes y las comunidades.
          </p>
        </div>
      </div>
    </div>
  );
}
