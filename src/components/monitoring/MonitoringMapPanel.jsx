import { useEffect, useMemo, useState } from 'react';
import { ECUADOR_MAP } from '../../data/ecuadorMap.js';
import { ECOSYSTEMS } from '../../data/explore.js';
import { HAZARDS, RISK_META } from '../../data/monitoring.js';
import Icon from '../Icon.jsx';

const { bounds, provinces, viewBox } = ECUADOR_MAP;

function project(lon, lat) {
  return {
    x: bounds.pad + (lon - bounds.minLon) * bounds.kx * bounds.scale,
    y: bounds.pad + (bounds.maxLat - lat) * bounds.scale,
  };
}

const ZONE_MARKERS = ECOSYSTEMS.map((eco) => ({
  id: eco.id,
  name: eco.shortName === 'Bosques de montaña' ? 'Piedemonte' : eco.mapLabel,
  color: eco.id === 'amazonia' ? '#C99A45' : eco.id === 'choco' ? '#4E9A6E' : '#B9885F',
  ...project(eco.lon, eco.lat),
}));

const THREAT_POINTS = HAZARDS.filter((hazard) => typeof hazard.lon === 'number').map((hazard) => ({
  ...hazard,
  ...project(hazard.lon, hazard.lat),
}));

const CONSERVATION = [
  { id: 'cuyabeno', label: 'Cuyabeno', lon: -76.0, lat: 0.0, r: 34 },
  { id: 'yasuni', label: 'Yasuní', lon: -76.35, lat: -0.85, r: 44 },
  { id: 'sangay', label: 'Sangay', lon: -78.4, lat: -2.0, r: 40 },
  { id: 'mache', label: 'Mache-Chindul', lon: -79.45, lat: 0.45, r: 34 },
].map((area) => ({ ...area, ...project(area.lon, area.lat) }));

const CHANGE_ZONES = [
  { id: 'change-1', lon: -75.95, lat: 0.35, r: 40, label: 'Pérdida de cobertura' },
  { id: 'change-2', lon: -77.45, lat: -2.25, r: 36, label: 'Área afectada por fuego' },
  { id: 'change-3', lon: -78.75, lat: -1.15, r: 32, label: 'Presión sobre corredor' },
].map((zone) => ({ ...zone, ...project(zone.lon, zone.lat) }));

const LAYERS = [
  { key: 'presence', label: 'Zonas generales de presencia' },
  { key: 'routes', label: 'Recorridos y desplazamientos' },
  { key: 'conservation', label: 'Áreas de conservación' },
  { key: 'threats', label: 'Zonas con posibles amenazas' },
  { key: 'changes', label: 'Cambios en el hábitat' },
];

const OVERVIEW_BLOCKS = [
  {
    key: 'presence',
    icon: 'i-paw',
    title: 'Presencia',
    text: 'Tres grandes regiones del escenario: Amazonía, Chocó y piedemonte andino. Solo se muestran áreas amplias, nunca coordenadas exactas.',
  },
  {
    key: 'routes',
    icon: 'i-route',
    title: 'Recorridos',
    text: 'Dos rutas ilustrativas de desplazamiento entre parches de bosque. No corresponden a un animal real ni a un collar GPS.',
  },
  {
    key: 'conservation',
    icon: 'i-shield',
    title: 'Conservación',
    text: 'Áreas protegidas y territorios de conservación cumplen un papel clave como refugio y como nodos del corredor ecológico.',
  },
  {
    key: 'threats',
    icon: 'i-alert',
    title: 'Amenazas y cambios',
    text: 'Cinco escenarios de posible amenaza y tres zonas con cambios observados. Selecciona un marcador para leer la alerta informativa.',
  },
];

const RISK_COLORS = { alto: '#C0563A', moderado: '#C99A45', bajo: '#4E9A6E' };

export default function MonitoringMapPanel({ focusThreatId = null }) {
  const [layers, setLayers] = useState({
    presence: true,
    routes: true,
    conservation: true,
    threats: true,
    changes: true,
  });
  const [zoom, setZoom] = useState(1);
  const [selectedThreatId, setSelectedThreatId] = useState(focusThreatId);

  useEffect(() => {
    if (!focusThreatId) return;
    setSelectedThreatId(focusThreatId);
    setLayers((previous) => ({ ...previous, threats: true }));
    setZoom(1);
  }, [focusThreatId]);

  const selectedThreat = useMemo(
    () => HAZARDS.find((hazard) => hazard.id === selectedThreatId) || null,
    [selectedThreatId]
  );
  const activeCount = Object.values(layers).filter(Boolean).length;

  const toggleLayer = (key) => {
    setLayers((previous) => ({ ...previous, [key]: !previous[key] }));
  };

  const selectThreat = (id) => {
    setSelectedThreatId(id);
    setLayers((previous) => ({ ...previous, threats: true }));
  };

  return (
    <div className="atlas-grid mon-map-layout">
      <aside className="atlas-sidebar mon-map-sidebar">
        <div className="atlas-sidebar__head">
          <span className="panel-kicker">Capas del mapa</span>
          <span className="mini-tag">{activeCount} de {LAYERS.length} activas</span>
        </div>

        <div className="layer-toggles">
          {LAYERS.map((layer) => (
            <label className="switch-row" key={layer.key}>
              <input
                type="checkbox"
                checked={layers[layer.key]}
                onChange={() => toggleLayer(layer.key)}
              />
              <span className="switch" aria-hidden="true"><i /></span>
              {layer.label}
            </label>
          ))}
        </div>

        <div className="mon-threat-list">
          <span className="panel-kicker">Alertas en el mapa</span>
          {THREAT_POINTS.map((threat) => {
            const risk = RISK_META[threat.risk];
            return (
              <button
                key={threat.id}
                type="button"
                className={`mon-threat-btn${selectedThreatId === threat.id ? ' is-active' : ''}`}
                onClick={() => selectThreat(threat.id)}
                aria-pressed={selectedThreatId === threat.id}
              >
                <span className={`risk-dot risk-dot--${threat.risk}`} aria-hidden="true" />
                <span className="mon-threat-btn__body">
                  <strong>{threat.name}</strong>
                  <small>{risk.label} · {threat.trend}</small>
                </span>
                <Icon name={selectedThreatId === threat.id ? 'i-map' : 'i-arrow'} />
              </button>
            );
          })}
        </div>

        <div className="atlas-sidebar__note">
          <Icon name="i-lock" />
          <div>
            <strong>Ubicaciones protegidas</strong>
            <p>El mapa usa regiones amplias. Ningún punto permite localizar a un jaguar silvestre.</p>
          </div>
        </div>
      </aside>

      <div className="mon-map-main">
        <div className="atlas-map-card mon-map-card">
          <div className="atlas-map-top">
            <div className="atlas-map-title">
              <span className="map-live-dot" aria-hidden="true" />
              <div>
                <strong>Mapa de monitoreo</strong>
                <small>ESCENARIO SIMULADO · CAPAS INTERACTIVAS</small>
              </div>
            </div>
            <div className="map-controls" aria-label="Controles de zoom del mapa">
              <button
                type="button"
                aria-label="Alejar mapa"
                disabled={zoom <= 1}
                onClick={() => setZoom((value) => Math.max(1, Number((value - 0.15).toFixed(2))))}
              >
                <Icon name="i-minus" />
              </button>
              <button
                type="button"
                aria-label="Acercar mapa"
                disabled={zoom >= 1.45}
                onClick={() => setZoom((value) => Math.min(1.45, Number((value + 0.15).toFixed(2))))}
              >
                <Icon name="i-plus" />
              </button>
              <button type="button" aria-label="Restablecer zoom" onClick={() => setZoom(1)}>
                <Icon name="i-reset" />
              </button>
            </div>
          </div>

          <div className="atlas-canvas mon-map-canvas">
            <svg viewBox={viewBox} role="img" aria-label="Mapa interactivo del monitoreo del jaguar en Ecuador con capas de presencia, recorridos, conservación, amenazas y cambios en el hábitat">
              <defs>
                <pattern id="monDots" width="28" height="28" patternUnits="userSpaceOnUse">
                  <rect width="28" height="28" fill="rgba(232,220,195,.05)" />
                  <circle cx="1.5" cy="1.5" r="1.1" fill="#E8DCC3" opacity=".16" />
                </pattern>
                <pattern id="monHatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
                  <line x1="0" y1="0" x2="0" y2="10" stroke="#E8DCC3" strokeWidth="2.2" opacity=".55" />
                </pattern>
              </defs>

              <g
                className="map-zoom"
                style={{ transform: `scale(${zoom})`, transformOrigin: 'center', transformBox: 'view-box' }}
              >
                {/* Provincias base */}
                <g>
                  {provinces.map((province) => (
                    <path
                      key={province.name}
                      d={province.d}
                      className="mon-province"
                      fill="url(#monDots)"
                    />
                  ))}
                </g>

                {/* Capa: zonas generales de presencia */}
                <g className={`layer mon-layer${layers.presence ? '' : ' is-hidden'}`}>
                  {ECOSYSTEMS.map((eco) => {
                    const zone = ZONE_MARKERS.find((item) => item.id === eco.id);
                    return (
                      <g key={eco.id}>
                        {provinces
                          .filter((province) => eco.provinces.includes(province.name))
                          .map((province) => (
                            <path
                              key={`${eco.id}-${province.name}`}
                              d={province.d}
                              fill={zone.color}
                              opacity={0.32}
                            />
                          ))}
                        <g transform={`translate(${zone.x} ${zone.y})`} className="mon-zone-marker">
                          <circle r="23" fill={zone.color} opacity=".2" />
                          <circle r="12" fill={zone.color} opacity=".9" stroke="#F7F3E9" strokeWidth="1.4" />
                          <circle r="4" fill="#0D281C" />
                          <text y="-22" textAnchor="middle" className="mon-zone-marker__label">{zone.name}</text>
                        </g>
                      </g>
                    );
                  })}
                </g>

                {/* Capa: áreas de conservación */}
                <g className={`layer mon-layer${layers.conservation ? '' : ' is-hidden'}`}>
                  {CONSERVATION.map((area) => (
                    <g key={area.id} transform={`translate(${area.x} ${area.y})`} className="mon-conservation">
                      <circle r={area.r} fill="rgba(78,154,110,.16)" stroke="#8FC49F" strokeWidth="2" strokeDasharray="6 5" />
                      <path
                        d="M0 -11 L10 -6 V2 C10 8 5 12 0 14 C-5 12 -10 8 -10 2 V-6 Z"
                        fill="rgba(78,154,110,.75)"
                        stroke="#F7F3E9"
                        strokeWidth="1.2"
                      />
                      <text y={area.r + 14} textAnchor="middle" className="mon-map-label mon-map-label--soft">{area.label}</text>
                      <title>{`Área de conservación ilustrativa: ${area.label}`}</title>
                    </g>
                  ))}
                </g>

                {/* Capa: cambios en el hábitat */}
                <g className={`layer mon-layer${layers.changes ? '' : ' is-hidden'}`}>
                  {CHANGE_ZONES.map((zone) => (
                    <g key={zone.id} transform={`translate(${zone.x} ${zone.y})`}>
                      <circle r={zone.r} fill="url(#monHatch)" stroke="#E8DCC3" strokeWidth="1.6" strokeDasharray="4 5" />
                      <title>{`Cambio observado en el hábitat: ${zone.label} (escenario)`}</title>
                    </g>
                  ))}
                </g>

                {/* Capa: recorridos ilustrativos */}
                <g className={`layer mon-layer mon-routes${layers.routes ? '' : ' is-hidden'}`}>
                  <path
                    className="mon-route"
                    d="M650 330 C 610 380 590 430 540 470 S 460 560 410 565"
                    fill="none"
                    stroke="#C99A45"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="7 10"
                  />
                  <path
                    className="mon-route mon-route--slow"
                    d="M255 110 C 330 190 380 250 400 310 S 450 330 520 300"
                    fill="none"
                    stroke="#F7F3E9"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeDasharray="3 9"
                  />
                  <text x="548" y="458" className="mon-map-label" transform="rotate(42 548 458)">Ruta ilustrativa A</text>
                  <text x="318" y="222" className="mon-map-label" transform="rotate(48 318 222)">Ruta ilustrativa B</text>
                </g>

                {/* Capa: posibles amenazas */}
                <g className={`layer mon-layer mon-threats${layers.threats ? '' : ' is-hidden'}`}>
                  {THREAT_POINTS.map((threat) => {
                    const active = selectedThreatId === threat.id;
                    const color = RISK_COLORS[threat.risk];
                    return (
                      <g
                        key={threat.id}
                        transform={`translate(${threat.x} ${threat.y})`}
                        className={`mon-threat-marker${active ? ' is-active' : ''} mon-threat-marker--${threat.risk}`}
                        role="button"
                        tabIndex={0}
                        aria-label={`${threat.name}: ${RISK_META[threat.risk].label}. ${threat.zone}`}
                        aria-pressed={active}
                        onClick={(event) => {
                          event.stopPropagation();
                          selectThreat(threat.id);
                        }}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            selectThreat(threat.id);
                          }
                        }}
                      >
                        <circle r="30" className="mon-threat-marker__hit" />
                        <circle r={threat.risk === 'alto' ? 30 : 24} fill={color} opacity=".16" className="mon-threat-marker__halo" />
                        <circle r="13.5" fill={color} stroke="#F7F3E9" strokeWidth="1.8" className="mon-threat-marker__dot" />
                        <text y="5" textAnchor="middle" className="mon-threat-marker__bang">!</text>
                        <text y="-21" textAnchor="middle" className="mon-threat-marker__label">{threat.name}</text>
                        <title>{`${threat.name} · ${RISK_META[threat.risk].label} · escenario simulado`}</title>
                      </g>
                    );
                  })}
                </g>
              </g>
            </svg>

            <div className="atlas-map-legend mon-map-legend">
              <span><i className="legend-area" /> Presencia</span>
              <span><i className="legend-dash" /> Ruta ilustrativa</span>
              <span><i className="risk-dot risk-dot--moderado" /> Alerta</span>
              <span><i className="mon-legend-shield" /> Conservación</span>
            </div>
            <span className="atlas-map-scale">ESCALA REGIONAL · ZOOM {Math.round(zoom * 100)} %</span>
          </div>

          <div className="atlas-map-foot">
            <span><Icon name="i-lock" /> Regiones amplias, nunca coordenadas exactas</span>
            <span>Escenario demostrativo · sin animales reales</span>
          </div>
        </div>

        <article className="atlas-detail mon-map-detail" aria-live="polite">
          {selectedThreat ? (
            <>
              <div className="atlas-detail__head">
                <div>
                  <span className="atlas-detail__kicker">Alerta seleccionada · {selectedThreat.zone}</span>
                  <h3>{selectedThreat.name}</h3>
                  <p>{selectedThreat.summary}</p>
                </div>
                <div className="atlas-detail__stat">
                  <span>Nivel de riesgo</span>
                  <strong className={`risk-text risk-text--${selectedThreat.risk}`}>{RISK_META[selectedThreat.risk].label}</strong>
                </div>
              </div>
              <div className="mon-threat-detail-grid">
                <div className="detail-block detail-block--threat">
                  <div className="detail-block__head"><Icon name="i-paw" /><h4>¿Por qué afecta al jaguar?</h4></div>
                  <p>{selectedThreat.why}</p>
                </div>
                <div className="detail-block detail-block--action">
                  <div className="detail-block__head"><Icon name="i-shield" /><h4>Qué se recomienda</h4></div>
                  <p>{selectedThreat.action}</p>
                </div>
                <div className="detail-block">
                  <div className="detail-block__head"><Icon name="i-activity" /><h4>Señales del escenario</h4></div>
                  <div className="alert-signals">
                    {selectedThreat.signals.map((signal) => (
                      <span key={signal} className={signal === 'Dato demostrativo' ? 'sim-label' : undefined}>{signal}</span>
                    ))}
                  </div>
                </div>
                <div className="detail-block">
                  <div className="detail-block__head"><Icon name="i-clock" /><h4>Tendencia observada</h4></div>
                  <p>{selectedThreat.trend}. Escenario ilustrativo: una alerta real requiere verificación técnica antes de actuar.</p>
                </div>
              </div>
              <div className="mon-detail-actions">
                <button type="button" className="btn btn--outline btn--sm" onClick={() => setSelectedThreatId(null)}>
                  <Icon name="i-map" /> Ver panorama del mapa
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="atlas-detail__head">
                <div>
                  <span className="atlas-detail__kicker">Lectura del escenario</span>
                  <h3>Panorama del monitoreo</h3>
                  <p>
                    Activa o desactiva capas en el panel lateral y toca los marcadores de alerta para consultar qué
                    situación se ha detectado y por qué podría afectar al jaguar.
                  </p>
                </div>
                <div className="atlas-detail__stat">
                  <span>Riesgo del escenario</span>
                  <strong>2 altos · 3 moderados</strong>
                </div>
              </div>
              <div className="atlas-detail__grid">
                {OVERVIEW_BLOCKS.map((block) => (
                  <div className="detail-block" key={block.key}>
                    <div className="detail-block__head">
                      <Icon name={block.icon} />
                      <h4>{block.title}</h4>
                    </div>
                    <p>{block.text}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </article>
      </div>
    </div>
  );
}
