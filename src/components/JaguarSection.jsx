import { useRef, useState } from 'react';
import { JAGUAR_TABS } from '../data/content.js';
import Icon from './Icon.jsx';

const ROLE_ITEMS = [
  { num: '01', icon: 'i-target', title: 'Depredador ápice', text: 'Regula las poblaciones de herbívoros y evita desequilibrios en la cadena trófica.' },
  { num: '02', icon: 'i-shield', title: 'Especie paraguas', text: 'Proteger su amplio territorio conserva a cientos de especies que dependen del mismo bosque.' },
  { num: '03', icon: 'i-leaf', title: 'Indicador de salud', text: 'Su presencia refleja bosques con agua limpia, presas suficientes y baja presión humana.' },
];

export default function JaguarSection() {
  const [activeTab, setActiveTab] = useState(JAGUAR_TABS[0].key);
  const tabRefs = useRef([]);

  const focusTab = (index) => {
    const next = (index + JAGUAR_TABS.length) % JAGUAR_TABS.length;
    setActiveTab(JAGUAR_TABS[next].key);
    tabRefs.current[next]?.focus();
  };

  const onTabKeyDown = (event, index) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusTab(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusTab(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusTab(JAGUAR_TABS.length - 1);
    }
  };

  return (
    <section className="section section--cream jaguar-section" id="jaguar">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-head__title">
            <p className="kicker"><span>01</span> Conoce al jaguar</p>
            <h2 className="display">El espíritu silencioso <em>de la Amazonía</em></h2>
          </div>
          <p className="section-head__lead">Un depredador extraordinario, una especie paraguas y un símbolo vivo de los bosques ecuatorianos. Conocerlo es el primer paso para protegerlo.</p>
        </div>

        <div className="jaguar-layout">
          <div className="jaguar-media reveal">
            <figure className="jaguar-media__main">
              <img src="/assets/jaguar-face.jpg" alt="Retrato frontal de un jaguar con sus rosetas y mirada intensa" loading="lazy" />
              <figcaption>Panthera onca · ejemplar de referencia</figcaption>
            </figure>
            <figure className="jaguar-media__sub">
              <img src="/assets/jaguar-rock.jpg" alt="Jaguar descansando entre rocas" loading="lazy" />
            </figure>
            <div className="species-badge">
              <Icon name="i-paw" />
              <div><strong>Panthera onca</strong><span>El felino más grande de América</span></div>
            </div>
            <div className="jaguar-media__stamp" aria-hidden="true">JAGUAR<br />ECUADOR</div>
          </div>

          <div className="jaguar-info reveal">
            <p className="lead-copy">El jaguar habita bosques tropicales y subtropicales a ambos lados de los Andes. En Ecuador, la Amazonía concentra sus poblaciones más importantes, aunque también sobrevive en el Chocó y en las estribaciones occidentales.</p>

            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-card__label">Longitud</span>
                <strong>1,1–1,8 <small>m</small></strong>
                <p>cabeza y cuerpo; la cola añade 0,4–0,8 m.</p>
              </div>
              <div className="stat-card">
                <span className="stat-card__label">Peso aproximado</span>
                <strong>45–100 <small>kg</small></strong>
                <p>con diferencias entre machos y hembras.</p>
              </div>
              <div className="stat-card">
                <span className="stat-card__label">Rango altitudinal</span>
                <strong>0–2.000 <small>m s. n. m.</small></strong>
                <p>desde tierras bajas hasta bosques de montaña.</p>
              </div>
              <div className="stat-card stat-card--accent">
                <span className="stat-card__label">Estado global</span>
                <strong>Casi amenazado</strong>
                <p>UICN; la situación nacional es más crítica.</p>
              </div>
            </div>

            <div className="field-tabs">
              <div className="field-tabs__nav" role="tablist" aria-label="Información sobre el jaguar">
                {JAGUAR_TABS.map((tab, index) => {
                  const active = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      ref={(node) => { tabRefs.current[index] = node; }}
                      id={`jaguar-tab-${tab.key}`}
                      className={`field-tab${active ? ' is-active' : ''}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls={`jaguar-panel-${tab.key}`}
                      tabIndex={active ? 0 : -1}
                      onClick={() => setActiveTab(tab.key)}
                      onKeyDown={(event) => onTabKeyDown(event, index)}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <div className="field-tabs__panels">
                {JAGUAR_TABS.map((tab) => {
                  const active = activeTab === tab.key;
                  return (
                    <div
                      key={tab.key}
                      id={`jaguar-panel-${tab.key}`}
                      className={`field-panel${active ? ' is-active' : ''}`}
                      role="tabpanel"
                      aria-labelledby={`jaguar-tab-${tab.key}`}
                      hidden={!active}
                    >
                      <div className="field-panel__icon"><Icon name={tab.icon} /></div>
                      <div>
                        <h3>{tab.title}</h3>
                        <p>{tab.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="role-banner reveal">
          <div className="role-banner__intro">
            <p className="kicker kicker--gold"><span>Rol ecológico</span></p>
            <h3>Guardián del equilibrio</h3>
            <p>Cuando el jaguar está presente, el bosque funciona. Su protección beneficia a toda la comunidad de vida que comparte su territorio.</p>
          </div>
          <div className="role-list">
            {ROLE_ITEMS.map((item) => (
              <article className="role-item" key={item.num}>
                <span className="role-item__num">{item.num}</span>
                <Icon name={item.icon} />
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
