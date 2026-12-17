import { useMemo, useState } from 'react';
import { HAZARDS, RISK_META } from '../../data/monitoring.js';
import Icon from '../Icon.jsx';

const FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'alto', label: 'Riesgo alto' },
  { id: 'moderado', label: 'Riesgo moderado' },
  { id: 'bajo', label: 'Riesgo bajo' },
];

export default function HazardsPanel({ onShowOnMap }) {
  const [filter, setFilter] = useState('todos');
  const [openId, setOpenId] = useState(null);

  const counts = useMemo(() => {
    const base = { todos: HAZARDS.length, alto: 0, moderado: 0, bajo: 0 };
    HAZARDS.forEach((hazard) => {
      base[hazard.risk] += 1;
    });
    return base;
  }, []);

  const filtered = filter === 'todos' ? HAZARDS : HAZARDS.filter((hazard) => hazard.risk === filter);

  const toggleCard = (id) => {
    setOpenId((previous) => (previous === id ? null : id));
  };

  return (
    <div className="hazards-panel">
      <div className="hazards-head">
        <div>
          <span className="panel-kicker">Escenarios simulados</span>
          <h4>Posibles peligros para el jaguar</h4>
          <p>
            Filtra por nivel de riesgo y abre cada ficha para ver por qué afecta al jaguar y cómo verificarlo.
          </p>
        </div>
        <div className="seg-control hazards-filter" role="group" aria-label="Filtrar escenarios por nivel de riesgo">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={filter === item.id ? 'is-active' : ''}
              aria-pressed={filter === item.id}
              onClick={() => {
                setFilter(item.id);
                setOpenId(null);
              }}
            >
              {item.label} · {counts[item.id]}
            </button>
          ))}
        </div>
      </div>

      <div className="hazard-grid">
        {filtered.map((hazard) => {
          const meta = RISK_META[hazard.risk];
          const expanded = openId === hazard.id;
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

              {expanded && (
                <div className="hazard-detail">
                  <div className="hazard-why">
                    <strong><Icon name="i-paw" /> ¿Por qué afecta al jaguar?</strong>
                    <p>{hazard.why}</p>
                  </div>

                  <div className="alert-signals">
                    {hazard.signals.map((signal) => (
                      <span key={signal} className={signal === 'Dato demostrativo' ? 'sim-label' : undefined}>
                        {signal}
                      </span>
                    ))}
                  </div>

                  <div className="hazard-protocol">
                    <span className="hazard-protocol__title"><Icon name="i-shield" /> Cómo verificarlo</span>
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
                </div>
              )}

              <div className="hazard-card__foot">
                <button
                  type="button"
                  className="hazard-toggle"
                  aria-expanded={expanded}
                  onClick={() => toggleCard(hazard.id)}
                >
                  <Icon name="i-chevron" /> {expanded ? 'Ocultar ficha' : 'Ver ficha'}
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
          <strong>Escenarios ilustrativos, no alertas reales</strong>
          <p>
            Los niveles de riesgo son demostrativos. Una alerta real exige verificación técnica y coordinación con
            autoridades y comunidades.
          </p>
        </div>
      </div>
    </div>
  );
}
