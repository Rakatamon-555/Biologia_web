import { HABITAT_INDICATORS, HABITAT_STATE, HABITAT_ZONES } from '../../data/monitoring.js';
import Icon from '../Icon.jsx';

function sparkPoints(series) {
  const max = 100;
  return series
    .map((value, index) => {
      const x = 4 + (index * (132 / (series.length - 1)));
      const y = 36 - (Math.min(max, value) / max) * 30;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

function sparkArea(series) {
  return `4,38 ${sparkPoints(series)} 136,38`;
}

export default function HabitatPanel() {
  return (
    <div className="habitat-panel">
      <div className="habitat-state">
        <span className="habitat-state__icon"><Icon name="i-leaf" /></span>
        <div className="habitat-state__body">
          <span className="panel-kicker">Estado general del hábitat · escenario simulado</span>
          <h4>{HABITAT_STATE.title}</h4>
          <p>{HABITAT_STATE.text}</p>
        </div>
        <span className="pill pill--demo">Indicadores demo</span>
      </div>

      <div className="habitat-indicators">
        {HABITAT_INDICATORS.map((indicator) => {
          const down = indicator.delta.trim().startsWith('−') || indicator.delta.trim().startsWith('-');
          return (
            <article className={`habitat-indicator habitat-indicator--${indicator.tone}`} key={indicator.id}>
              <div className="habitat-indicator__top">
                <span className="habitat-indicator__label">{indicator.label}</span>
                <span className={`habitat-status habitat-status--${indicator.tone}`}>{indicator.status}</span>
              </div>
              <div className="habitat-indicator__value">
                <strong>{indicator.value}<small>{indicator.unit}</small></strong>
                <span className="habitat-indicator__delta" aria-label={`Variación ${indicator.delta}`}>
                  <span aria-hidden="true">{down ? '▼' : '▲'}</span> {indicator.delta.replace(/^[+−-]/, '')} pts
                </span>
              </div>
              <svg className="habitat-spark" viewBox="0 0 140 40" role="img" aria-label={`Serie simulada de ${indicator.label}`}>
                <polygon points={sparkArea(indicator.series)} className="habitat-spark__area" />
                <polyline points={sparkPoints(indicator.series)} className="habitat-spark__line" fill="none" />
                <circle
                  cx={4 + 132}
                  cy={36 - (indicator.series[indicator.series.length - 1] / 100) * 30}
                  r="3"
                  className="habitat-spark__dot"
                />
              </svg>
              <p className="habitat-indicator__note">{indicator.note}</p>
            </article>
          );
        })}
      </div>

      <div className="panel-heading habitat-zones-head">
        <div>
          <span className="panel-kicker">Lectura por región</span>
          <h4>Condiciones del hábitat por zona</h4>
        </div>
        <span className="mini-tag">3 regiones</span>
      </div>

      <div className="habitat-zones">
        {HABITAT_ZONES.map((zone) => (
          <article className={`habitat-zone habitat-zone--${zone.tone}`} key={zone.id}>
            <div className="habitat-zone__head">
              <span className="habitat-zone__icon"><Icon name={zone.icon} /></span>
              <div>
                <strong>{zone.name}</strong>
                <span className={`habitat-status habitat-status--${zone.tone}`}>{zone.state}</span>
              </div>
            </div>
            <p>{zone.text}</p>
          </article>
        ))}
      </div>

      <p className="fine-print">
        <Icon name="i-info" /> Los indicadores del hábitat son series simuladas con fines educativos. No provienen de
        sensores remotos ni de animales monitoreados. En una implementación real se actualizarían desde imágenes
        satelitales, registros de campo y reportes comunitarios validados.
      </p>
    </div>
  );
}
