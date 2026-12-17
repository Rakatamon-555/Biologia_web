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
  const [selectedId, setSelectedId] = useState(HAZARDS[0].id);

  const counts = useMemo(() => {
    const base = { todos: HAZARDS.length, alto: 0, moderado: 0, bajo: 0 };
    HAZARDS.forEach((hazard) => {
      base[hazard.risk] += 1;
    });
    return base;
  }, []);

  const filtered = filter === 'todos' ? HAZARDS : HAZARDS.filter((hazard) => hazard.risk === filter);
  const selected = HAZARDS.find((hazard) => hazard.id === selectedId) || filtered[0] || null;

  const changeFilter = (id) => {
    setFilter(id);
    const next = id === 'todos' ? HAZARDS : HAZARDS.filter((hazard) => hazard.risk === id);
    setSelectedId(next[0]?.id ?? null);
  };

  return (
    <div className="hazards-panel">
      <div className="hazards-head">
        <div>
          <span className="panel-kicker">Escenarios simulados</span>
          <h4>Posibles peligros para el jaguar</h4>
          <p>Elige un escenario para ver por qué afecta al jaguar y cómo verificarlo.</p>
        </div>
        <div className="seg-control hazards-filter" role="group" aria-label="Filtrar escenarios por nivel de riesgo">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={filter === item.id ? 'is-active' : ''}
              aria-pressed={filter === item.id}
              onClick={() => changeFilter(item.id)}
            >
              {item.label} · {counts[item.id]}
            </button>
          ))}
        </div>
      </div>

      <div className="hazards-layout">
        <div className="hazard-list" role="group" aria-label="Escenarios de peligro">
          {filtered.map((hazard) => {
            const active = selected?.id === hazard.id;
            const meta = RISK_META[hazard.risk];
            return (
              <button
                key={hazard.id}
                type="button"
                className={`hazard-item hazard-item--${hazard.risk}${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => setSelectedId(hazard.id)}
              >
                <span className="hazard-item__icon"><Icon name={hazard.icon} /></span>
                <span className="hazard-item__body">
                  <strong>{hazard.name}</strong>
                  <small>{hazard.zone}</small>
                </span>
                <span className={`risk-badge risk-badge--${hazard.risk}`}>
                  <i aria-hidden="true" /> {meta.short}
                </span>
                <Icon name="i-arrow" />
              </button>
            );
          })}
        </div>

        {selected ? (
          <article
            className={`hazard-detail-card hazard-detail-card--${selected.risk}`}
            key={selected.id}
            aria-live="polite"
          >
            <div className="hazard-detail-card__head">
              <div>
                <span className="panel-kicker">{RISK_META[selected.risk].label} · {selected.zone}</span>
                <h4>{selected.name}</h4>
                <p className="hazard-detail-card__subtitle">{selected.title}</p>
              </div>
              <button type="button" className="hazard-map-link" onClick={() => onShowOnMap(selected.id)}>
                <Icon name="i-map" /> Ver en el mapa
              </button>
            </div>

            <p className="hazard-detail-card__summary">{selected.summary}</p>

            <div className="hazards-facts">
              <div className="hazard-why">
                <strong><Icon name="i-paw" /> ¿Por qué afecta al jaguar?</strong>
                <p>{selected.why}</p>
              </div>
              <div className="hazard-signals">
                <strong><Icon name="i-activity" /> Señales del escenario</strong>
                <div className="alert-signals">
                  {selected.signals.map((signal) => (
                    <span key={signal}>{signal}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="hazard-protocol">
              <span className="hazard-protocol__title"><Icon name="i-shield" /> Cómo verificarlo</span>
              <ol>
                {selected.protocol.map((step, index) => (
                  <li key={step}>
                    <span>{index + 1}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
              <p className="hazard-protocol__note"><strong>Recomendación:</strong> {selected.action}</p>
            </div>
          </article>
        ) : (
          <p className="hazard-empty">No hay escenarios con ese nivel de riesgo en este momento.</p>
        )}
      </div>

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
