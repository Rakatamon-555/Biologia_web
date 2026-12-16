import { useCallback, useRef, useState } from 'react';
import { MONITORING_TABS } from '../../data/monitoring.js';
import Icon from '../Icon.jsx';
import PrivacyPanel from './PrivacyPanel.jsx';
import SoundPanel from './SoundPanel.jsx';
import ActivityPanel from './ActivityPanel.jsx';
import MonitoringMapPanel from './MonitoringMapPanel.jsx';
import HabitatPanel from './HabitatPanel.jsx';
import HazardsPanel from './HazardsPanel.jsx';

const TECH_CARDS = [
  {
    num: '01',
    icon: 'i-camera',
    title: 'Cámaras trampa',
    text: 'Registran imágenes al paso de la fauna. El patrón único de rosetas permite identificar individuos sin capturarlos.',
    tag: 'Registro visual',
  },
  {
    num: '02',
    icon: 'i-sound',
    title: 'Bioacústica',
    text: 'Micrófonos especializados captan vocalizaciones y sonidos del bosque para estimar presencia y actividad.',
    tag: 'Paisaje sonoro',
  },
  {
    num: '03',
    icon: 'i-gps',
    title: 'Telemetría GPS',
    text: 'Collares identifican desplazamientos y áreas de campeo. La ubicación se generaliza antes de publicarse.',
    tag: 'Movimiento',
  },
  {
    num: '04',
    icon: 'i-satellite',
    title: 'Satélites',
    text: 'Imágenes y sensores térmicos detectan cambios en la cobertura del bosque, incendios y presión humana.',
    tag: 'Cobertura y clima',
  },
];

export default function MonitoringSection() {
  const [activeTab, setActiveTab] = useState('ubicacion');
  const [mapFocus, setMapFocus] = useState(null);
  const tabRefs = useRef({});

  const current = MONITORING_TABS.find((tab) => tab.id === activeTab) || MONITORING_TABS[0];

  const selectTab = useCallback((id) => {
    setActiveTab(id);
    setMapFocus(null);
  }, []);

  const handleShowOnMap = useCallback((hazardId) => {
    setMapFocus(hazardId);
    setActiveTab('mapa');
    window.setTimeout(() => {
      document.getElementById('dash-tab-mapa')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  }, []);

  const onTabKeyDown = (event, index) => {
    let nextIndex = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % MONITORING_TABS.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + MONITORING_TABS.length) % MONITORING_TABS.length;
    } else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = MONITORING_TABS.length - 1;
    else return;
    event.preventDefault();
    const nextTab = MONITORING_TABS[nextIndex];
    selectTab(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  return (
    <section className="section monitoring-section" id="monitoreo" aria-labelledby="monitoreo-title">
      <div className="monitoring-section__texture" aria-hidden="true" />
      <div className="container">
        <header className="section-head section-head--light reveal">
          <div className="section-head__title">
            <p className="kicker kicker--gold"><span>03</span> Centro de monitoreo</p>
            <h2 id="monitoreo-title" className="display">Centro de <em>monitoreo</em></h2>
          </div>
          <div className="section-head__aside">
            <p className="section-head__lead">
              Un panel científico para visualizar la ubicación aproximada, el mapa del territorio, las condiciones del
              hábitat, el paisaje sonoro, la actividad del jaguar y los posibles peligros. Observa, consulta cada
              indicador y aprende cómo se leería un monitoreo responsable.
            </p>
            <span className="demo-ribbon">
              <i className="demo-ribbon__dot" aria-hidden="true" />
              Entorno de demostración · datos simulados, no animales reales
            </span>
          </div>
        </header>

        <div className="dashboard reveal" id="dashboard">
          <aside className="dash-nav" aria-label="Módulos del centro de monitoreo">
            <div className="dash-nav__head">
              <span className="dash-nav__eyebrow">Núcleo de análisis</span>
              <span className="dash-nav__status"><i aria-hidden="true" /> Sesión demo</span>
            </div>
            <div
              className="dash-nav__tabs"
              role="tablist"
              aria-label="Módulos de monitoreo"
              aria-orientation="vertical"
            >
              {MONITORING_TABS.map((tab, index) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    ref={(node) => { tabRefs.current[tab.id] = node; }}
                    type="button"
                    role="tab"
                    id={`dash-tab-${tab.id}`}
                    className={`dash-tab${active ? ' is-active' : ''}`}
                    aria-selected={active}
                    aria-controls={`dash-panel-${tab.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => selectTab(tab.id)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                  >
                    <span className="dash-tab__icon"><Icon name={tab.icon} /></span>
                    <span className="dash-tab__text">
                      <strong>{tab.label}</strong>
                      <small>{tab.short}</small>
                    </span>
                    <span className="dash-tab__index">{tab.index}</span>
                  </button>
                );
              })}
            </div>
            <div className="dash-nav__foot">
              <div className="dash-nav__sources" aria-hidden="true"><i /><i /><i /><i /></div>
              <p>Fuentes simuladas<br /><span>Cámaras · bioacústica · satélite</span></p>
            </div>
          </aside>

          <div className="dash-main">
            <div className="dash-topbar">
              <div>
                <span className="dash-topbar__label">{current.topbarLabel}</span>
                <h3>{current.topbarTitle}</h3>
              </div>
              <div className="dash-topbar__meta">
                <span className="dash-readout"><i aria-hidden="true" /> {current.readout}</span>
                <span className="pill pill--demo">Datos demo</span>
              </div>
            </div>

            <div
              className="dash-panels"
              id={`dash-panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`dash-tab-${current.id}`}
              tabIndex={0}
            >
              {activeTab === 'ubicacion' && <div className="dash-panel"><PrivacyPanel /></div>}
              {activeTab === 'mapa' && (
                <div className="dash-panel">
                  <MonitoringMapPanel focusThreatId={mapFocus} />
                </div>
              )}
              {activeTab === 'habitat' && <div className="dash-panel"><HabitatPanel /></div>}
              {activeTab === 'peligros' && (
                <div className="dash-panel">
                  <HazardsPanel onShowOnMap={handleShowOnMap} />
                </div>
              )}
              {activeTab === 'actividad' && <div className="dash-panel"><ActivityPanel /></div>}
              {activeTab === 'sonidos' && <div className="dash-panel"><SoundPanel active /></div>}
            </div>
          </div>
        </div>

        <div className="tech-grid reveal">
          {TECH_CARDS.map((card) => (
            <article className="tech-card" key={card.num}>
              <span className="tech-card__num">{card.num}</span>
              <span className="tech-card__icon"><Icon name={card.icon} /></span>
              <h4>{card.title}</h4>
              <p>{card.text}</p>
              <span className="tech-card__tag">{card.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
