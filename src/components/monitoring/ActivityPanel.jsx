import { useState } from 'react';
import { ACTIVITY_HOURS } from '../../data/content.js';
import { pad2 } from '../../utils/storage.js';

const CX = 190;
const CY = 190;
const BASE_RADIUS = 106;
const MAX_BAR = 58;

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

const TICKS = Array.from({ length: 24 }, (_, hour) => {
  const major = hour % 3 === 0;
  const angle = (hour * 15 * Math.PI) / 180;
  const inner = major ? 164 : 168;
  const outer = 172;
  return {
    hour,
    major,
    x1: (CX + Math.sin(angle) * inner).toFixed(1),
    y1: (CY - Math.cos(angle) * inner).toFixed(1),
    x2: (CX + Math.sin(angle) * outer).toFixed(1),
    y2: (CY - Math.cos(angle) * outer).toFixed(1),
  };
});

const CLOCK_LABELS = [0, 6, 12, 18].map((hour) => {
  const angle = (hour * 15 * Math.PI) / 180;
  const radius = 187;
  return {
    hour,
    x: (CX + Math.sin(angle) * radius).toFixed(1),
    y: (CY - Math.cos(angle) * radius + 3).toFixed(1),
  };
});

export default function ActivityPanel() {
  const [hoverHour, setHoverHour] = useState(null);
  const hour = hoverHour ?? 18;
  const mainLabel = hoverHour === null ? '18–21 h' : `${pad2(hour)}:00`;
  const subLabel = hoverHour === null ? 'mayor actividad' : activityLevelLabel(activityLevel(ACTIVITY_HOURS[hour]));

  return (
    <div className="dash-grid dash-grid--activity">
      <div className="clock-card">
        <div className="panel-heading">
          <div><span className="panel-kicker">Ritmo de 24 horas</span><h4>Ventanas de actividad</h4></div>
          <span className="mini-tag">Patrón general</span>
        </div>
        <div
          className="activity-clock"
          id="activityClock"
          onPointerOver={(event) => {
            const bar = event.target.closest?.('.clock-bar');
            if (bar?.dataset.hour !== undefined) setHoverHour(Number(bar.dataset.hour));
          }}
          onPointerLeave={() => setHoverHour(null)}
        >
          <svg viewBox="0 0 380 380" role="img" aria-label="Reloj de actividad diaria del jaguar, patrón general ilustrativo">
            <circle className="clock-ring" cx={CX} cy={CY} r="172" />
            <circle className="clock-ring clock-ring--inner" cx={CX} cy={CY} r="90" />
            {TICKS.map((tick) => (
              <line
                key={tick.hour}
                className={`clock-tick${tick.major ? ' clock-tick--major' : ''}`}
                x1={tick.x1} y1={tick.y1} x2={tick.x2} y2={tick.y2}
              />
            ))}
            {ACTIVITY_HOURS.map((value, hourIndex) => {
              const level = activityLevel(value);
              const height = Math.max(8, Math.round((value / 100) * MAX_BAR));
              return (
                <rect
                  key={hourIndex}
                  className={`clock-bar clock-bar--${level}${hoverHour === hourIndex ? ' is-highlighted' : ''}`}
                  data-hour={hourIndex}
                  x="-4"
                  y={-(BASE_RADIUS + height)}
                  width="8"
                  height={height}
                  rx="4"
                  transform={`translate(${CX} ${CY}) rotate(${hourIndex * 15})`}
                >
                  <title>{`${pad2(hourIndex)}:00 · ${activityLevelLabel(level)} (ilustrativo)`}</title>
                </rect>
              );
            })}
            {CLOCK_LABELS.map((label) => (
              <text key={label.hour} className="clock-label" x={label.x} y={label.y} textAnchor="middle">{pad2(label.hour)}</text>
            ))}
            <g className="clock-icon" transform={`translate(${CX} 148)`}>
              <path d="M0 17c-7.5 0-13-4.8-13-11 0-5 3.8-8 7.6-9.8C-3.5-4.8-1.8-6 0-6s3.5 1.2 5.4 2.2C13 4 13 9 13 9c0 6.2-5.5 8-13 8Z" />
              <ellipse cx="-11" cy="-13" rx="3.4" ry="5" transform="rotate(-26 -11 -13)" />
              <ellipse cx="-3.8" cy="-18" rx="3.4" ry="5" transform="rotate(-8 -3.8 -18)" />
              <ellipse cx="3.8" cy="-18" rx="3.4" ry="5" transform="rotate(8 3.8 -18)" />
              <ellipse cx="11" cy="-13" rx="3.4" ry="5" transform="rotate(26 11 -13)" />
            </g>
            <text className="clock-label--center" x={CX} y="200" textAnchor="middle">{mainLabel}</text>
            <text className="clock-sub" x={CX} y="218" textAnchor="middle">{subLabel}</text>
          </svg>
        </div>
        <div className="clock-legend">
          <span><i className="legend-dot legend-dot--gold" /> Mayor actividad</span>
          <span><i className="legend-dot legend-dot--forest" /> Actividad media</span>
          <span><i className="legend-dot legend-dot--muted" /> Descanso probable</span>
        </div>
      </div>

      <div className="dash-stack">
        <div className="bar-card">
          <div className="panel-heading">
            <div><span className="panel-kicker">Distribución horaria</span><h4>Intensidad relativa por franja</h4></div>
            <span className="mini-tag">Ilustrativo</span>
          </div>
          <div className="activity-bars" id="activityBars">
            {ACTIVITY_HOURS.map((value, hourIndex) => {
              const level = activityLevel(value);
              return (
                <div
                  key={hourIndex}
                  className="activity-bar-wrap"
                  data-level={level}
                  title={`${pad2(hourIndex)}:00 · ${activityLevelLabel(level)} (patrón ilustrativo)`}
                >
                  <div className="activity-bar" style={{ '--h': `${value}%` }} />
                  <span className="activity-bar-label" aria-hidden={hourIndex % 3 !== 0 ? 'true' : undefined}>
                    {hourIndex % 3 === 0 ? pad2(hourIndex) : '\u00A0'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="insight-grid">
          <div className="insight-card">
            <svg className="icon" aria-hidden="true"><use href="#i-clock" /></svg>
            <strong>Crepúsculo</strong>
            <p>Amanecer y anochecer concentran los picos de desplazamiento y caza.</p>
          </div>
          <div className="insight-card">
            <svg className="icon" aria-hidden="true"><use href="#i-paw" /></svg>
            <strong>Noche</strong>
            <p>El jaguar puede recorrer largas distancias y marcar su territorio.</p>
          </div>
          <div className="insight-card">
            <svg className="icon" aria-hidden="true"><use href="#i-leaf" /></svg>
            <strong>Descanso</strong>
            <p>Durante las horas centrales del día suele reposar en cobertura densa.</p>
          </div>
        </div>
        <p className="fine-print">La visualización representa un patrón general descrito en la literatura científica. No es el registro de un individuo ni una predicción en tiempo real.</p>
      </div>
    </div>
  );
}
