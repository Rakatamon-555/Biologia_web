import { useState } from 'react';
import { PRIVACY_VIEWS } from '../../data/content.js';
import Icon from '../Icon.jsx';

export default function PrivacyPanel() {
  const [view, setView] = useState('publico');
  const info = PRIVACY_VIEWS[view];

  return (
    <div className="dash-grid dash-grid--privacy">
      <div className="privacy-map-card">
        <div className="panel-heading">
          <div><span className="panel-kicker">Privacidad por diseño</span><h4>La ubicación se protege en capas</h4></div>
          <div className="seg-control" id="privacyToggle" aria-label="Nivel de visualización del mapa">
            <button type="button" className={view === 'publico' ? 'is-active' : ''} aria-pressed={view === 'publico'} onClick={() => setView('publico')}>Vista pública</button>
            <button type="button" className={view === 'tecnico' ? 'is-active' : ''} aria-pressed={view === 'tecnico'} onClick={() => setView('tecnico')}>Vista técnica</button>
          </div>
        </div>
        <div className="privacy-map" id="privacyMap" data-view={view}>
          <svg viewBox="0 0 620 410" role="img" aria-label="Esquema de privacidad de ubicaciones">
            <defs>
              <pattern id="privacyGrid" width="52" height="52" patternUnits="userSpaceOnUse">
                <path d="M52 0H0v52" fill="none" stroke="#E8DCC3" strokeWidth=".8" opacity=".35" />
              </pattern>
              <clipPath id="privacyClip"><use href="#ecuadorShape" transform="translate(131 -22) scale(.59)" /></clipPath>
              <filter id="privacyGlow"><feGaussianBlur stdDeviation="10" /></filter>
            </defs>
            <rect width="620" height="410" fill="#0F2B1D" />
            <g opacity=".16" fill="none" stroke="#E8DCC3" strokeWidth="1">
              <path d="M-20 80c120-60 185 50 300 10s200-85 350-10" />
              <path d="M-30 145c120-65 195 65 310 18s210-65 360 8" />
              <path d="M-20 330c130-50 190 40 315 0s200-70 335 0" />
            </g>
            <use href="#ecuadorShape" transform="translate(131 -22) scale(.59)" fill="#183D2B" stroke="#C99A45" strokeWidth="1.4" opacity=".9" />
            <g clipPath="url(#privacyClip)">
              <rect width="620" height="720" transform="translate(131 -22) scale(.59)" fill="url(#privacyGrid)" opacity=".7" />
              <g className="privacy-public">
                <circle cx="428" cy="150" r="53" fill="#C99A45" opacity=".22" filter="url(#privacyGlow)" />
                <circle cx="428" cy="150" r="36" fill="#C99A45" opacity=".22" />
                <circle cx="370" cy="270" r="46" fill="#C99A45" opacity=".2" filter="url(#privacyGlow)" />
                <circle cx="370" cy="270" r="30" fill="#C99A45" opacity=".22" />
                <circle cx="268" cy="330" r="38" fill="#C99A45" opacity=".18" filter="url(#privacyGlow)" />
                <circle cx="268" cy="330" r="24" fill="#C99A45" opacity=".2" />
                <g fill="none" stroke="#E8DCC3" strokeWidth="1.2" strokeDasharray="4 6" opacity=".45">
                  <path d="M330 345c55-30 65-105 98-135" />
                  <path d="M330 345c-30-20-40-50-62-70" />
                </g>
              </g>
              <g className="privacy-tech">
                <rect x="382" y="98" width="52" height="52" fill="#C99A45" opacity=".34" />
                <rect x="434" y="150" width="52" height="52" fill="#C99A45" opacity=".18" />
                <rect x="330" y="202" width="52" height="52" fill="#C99A45" opacity=".26" />
                <rect x="278" y="254" width="52" height="52" fill="#C99A45" opacity=".17" />
                <rect x="226" y="306" width="52" height="52" fill="#C99A45" opacity=".28" />
                <g fill="#F7F3E9">
                  <circle cx="408" cy="124" r="4" /><circle cx="356" cy="228" r="4" /><circle cx="252" cy="332" r="4" />
                </g>
                <g className="tech-ring" fill="none" stroke="#C99A45" strokeWidth="1.4">
                  <ellipse cx="408" cy="124" rx="20" ry="13" /><ellipse cx="356" cy="228" rx="20" ry="13" /><ellipse cx="252" cy="332" rx="20" ry="13" />
                </g>
              </g>
            </g>
            <g className="privacy-map__labels" fill="#E8DCC3">
              <text x="64" y="376" fontSize="9" letterSpacing="2">UBICACIÓN APROXIMADA</text>
              <text x="512" y="376" fontSize="9" letterSpacing="2" textAnchor="end">ESCALA REGIONAL</text>
            </g>
          </svg>
          <span className="privacy-map__chip" id="privacyChip"><Icon name="i-lock" /> {info.chip}</span>
          <div className="privacy-map__legend" id="privacyLegend">
            {info.legend.map(([dotClass, label]) => (
              <span key={label}><i className={`legend-dot ${dotClass}`} /> {label}</span>
            ))}
          </div>
        </div>
        <div className="privacy-map__foot">
          <span>Modelo de visualización</span>
          <span>Precisión pública: &gt; 25 km²</span>
        </div>
      </div>

      <div className="dash-stack">
        <div className="privacy-steps">
          {[
            ['01', 'Sensor en campo', 'Registro de imagen, sonido o movimiento.'],
            ['02', 'Cifrado y control', 'Solo el equipo autorizado accede al dato original.'],
            ['03', 'Validación experta', 'Se confirma la especie y se descarta información sensible.'],
            ['04', 'Celda de privacidad', 'La ubicación se generaliza a una escala segura.'],
            ['05', 'Panel público', 'Se comparte conocimiento, nunca la ubicación exacta.'],
          ].map(([num, title, text]) => (
            <div className="privacy-step" key={num}>
              <span>{num}</span>
              <div><strong>{title}</strong><p>{text}</p></div>
            </div>
          ))}
        </div>
        <div className="callout callout--dark">
          <Icon name="i-shield" />
          <div><strong>Principio de mínima exposición</strong><p>La ubicación exacta de un jaguar puede facilitar la caza o el tráfico. Por eso, YAGUARÍ comunica zonas, no individuos.</p></div>
        </div>
      </div>
    </div>
  );
}
