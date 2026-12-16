import { ECUADOR_MAP } from '../../data/ecuadorMap.js';
import { ECOSYSTEMS } from '../../data/explore.js';
import Icon from '../Icon.jsx';

const { bounds, provinces, viewBox } = ECUADOR_MAP;

// Proyección aproximada del mapa base (solo regiones amplias).
function project(lon, lat) {
  return {
    x: bounds.pad + (lon - bounds.minLon) * bounds.kx * bounds.scale,
    y: bounds.pad + (bounds.maxLat - lat) * bounds.scale,
  };
}

const MARKERS = ECOSYSTEMS.map((ecosystem) => ({
  ...ecosystem,
  ...project(ecosystem.lon, ecosystem.lat),
}));

export default function HabitatMap({ selectedId, completed = [], onSelect }) {
  const selected = ECOSYSTEMS.find((item) => item.id === selectedId) || ECOSYSTEMS[0];
  const [choco, bosques, amazonia] = MARKERS;

  return (
    <div className="habitat-map" style={{ '--eco-accent': selected.accent }}>
      <div className="habitat-map__top">
        <div className="atlas-map-title">
          <span className="map-live-dot" aria-hidden="true" />
          <div>
            <strong>Mapa de hábitats del jaguar</strong>
            <small>ECUADOR · REGIONES AMPLIAS · MAPA EDUCATIVO</small>
          </div>
        </div>
        <span className="mini-tag">3 paradas</span>
      </div>

      <div className="habitat-map__canvas">
        <span className="habitat-map__word" aria-hidden="true">ECUADOR</span>
        <svg viewBox={viewBox} role="img" aria-label="Mapa del Ecuador con las regiones de hábitat del jaguar: Amazonía, Chocó y bosques de montaña">
          <defs>
            <pattern id="habitatDots" width="26" height="26" patternUnits="userSpaceOnUse">
              <circle cx="1.4" cy="1.4" r="1.1" fill="#E8DCC3" opacity=".22" />
            </pattern>
          </defs>

          <g>
            {provinces.map((province) => {
              const belongs = selected.provinces.includes(province.name);
              return (
                <path
                  key={province.name}
                  d={province.d}
                  className={`habitat-province${belongs ? ' is-eco' : ''}`}
                  style={belongs ? { fill: selected.accent } : undefined}
                />
              );
            })}
          </g>

          {/* Corredores ecológicos ilustrativos entre regiones */}
          <g className="habitat-corridors" fill="none" stroke="#E8DCC3" strokeWidth="2" strokeDasharray="5 9" strokeLinecap="round" opacity=".4">
            <path d={`M${choco.x} ${choco.y} C ${choco.x + 70} ${choco.y + 120}, ${bosques.x - 110} ${bosques.y - 100}, ${bosques.x} ${bosques.y}`} />
            <path d={`M${bosques.x} ${bosques.y} C ${bosques.x + 90} ${bosques.y + 30}, ${amazonia.x - 120} ${amazonia.y - 80}, ${amazonia.x} ${amazonia.y}`} />
          </g>

          {/* Marcadores seleccionables */}
          {MARKERS.map((marker) => {
            const isActive = marker.id === selectedId;
            const isDone = completed.includes(marker.id);
            return (
              <g
                key={marker.id}
                className={`habitat-marker${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
                transform={`translate(${marker.x} ${marker.y})`}
                role="button"
                tabIndex={0}
                aria-label={`Viajar a la parada ${marker.order}: ${marker.name}${isDone ? ' (completada)' : ''}`}
                aria-pressed={isActive}
                onClick={() => onSelect(marker.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelect(marker.id);
                  }
                }}
              >
                <circle r="36" className="habitat-marker__hit" />
                <circle r="36" className="habitat-marker__pulse" />
                <circle r="23" className="habitat-marker__halo" />
                <circle r="15" className="habitat-marker__dot" />
                <text textAnchor="middle" y="5" className="habitat-marker__num">
                  {isDone ? '✓' : marker.order}
                </text>
                <text textAnchor="middle" y={marker.id === 'choco' ? -34 : 44} className="habitat-marker__label">
                  {marker.mapLabel}
                </text>
              </g>
            );
          })}

          {/* Rosa de los vientos */}
          <g className="habitat-map__compass" transform="translate(742 96)">
            <circle r="34" fill="none" stroke="#E8DCC3" strokeOpacity=".2" />
            <circle r="24" fill="none" stroke="#C99A45" strokeOpacity=".35" strokeDasharray="2 5" />
            <path d="M0 -22 L8 8 L0 2 L-8 8 Z" fill="#C99A45" />
            <text y="-40" textAnchor="middle">N</text>
          </g>
        </svg>

        <div className="habitat-map__legend">
          <span><i className="legend-area" style={{ background: selected.accent, borderColor: selected.accent }} /> Región de la parada actual</span>
          <span><i className="legend-dash" /> Corredor ecológico ilustrativo</span>
        </div>
        <span className="habitat-map__scale">ESCALA REGIONAL · SIN COORDENADAS EXACTAS</span>
      </div>

      <p className="habitat-map__note">
        <Icon name="i-lock" />
        <span>Mapa educativo de regiones amplias. No muestra ubicaciones exactas ni animales monitoreados.</span>
      </p>
    </div>
  );
}
