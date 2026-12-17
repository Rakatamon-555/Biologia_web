import { useCallback, useMemo, useState } from 'react';
import { useSite } from '../../context/SiteContext.jsx';
import {
  ECOSYSTEMS,
  ECOSYSTEM_MAP,
  EXPLORE_INTRO,
  EXPLORE_POINTS,
} from '../../data/explore.js';
import { ANIMALS } from '../../data/animals.js';
import Icon from '../Icon.jsx';
import SafeImage from '../SafeImage.jsx';
import YaguiMascot from '../yagui/YaguiMascot.jsx';
import HabitatMap from './HabitatMap.jsx';

function AnimalThumb({ animal, className = '' }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={`animal-thumb${className ? ` ${className}` : ''}`}>
      {failed ? (
        <span className="animal-thumb__emoji" aria-hidden="true">{animal.emoji}</span>
      ) : (
        <img
          src={animal.image}
          alt={animal.name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}

export default function ExploreSection() {
  const { rewards: rewardsApi, showToast, yagui } = useSite();
  const { explore } = rewardsApi.rewards;

  const [selectedId, setSelectedId] = useState('amazonia');
  const [guideText, setGuideText] = useState(ECOSYSTEM_MAP.amazonia.yagui.intro);
  const [guideMood, setGuideMood] = useState('feliz');
  const [activeThumb, setActiveThumb] = useState(0);
  const [activeSpot, setActiveSpot] = useState(null);
  const [focusedAnimalId, setFocusedAnimalId] = useState(null);

  const ecosystem = ECOSYSTEM_MAP[selectedId];
  const completed = explore.completed;
  const isCompleted = completed.includes(selectedId);

  const thumbs = useMemo(
    () => [
      { src: ecosystem.heroImage, fallback: ecosystem.heroFallback, alt: ecosystem.heroAlt, label: 'Escena' },
      ...ecosystem.gallery.map((item, index) => ({
        ...item,
        label: ['Paisaje', 'Detalle', 'Fauna'][index] || 'Galería',
      })),
    ],
    [ecosystem]
  );
  const activeImage = thumbs[activeThumb] || thumbs[0];
  const isScene = activeThumb === 0;

  const completedCount = completed.length;
  const allCompleted = completedCount === ECOSYSTEMS.length;

  const selectEcosystem = useCallback(
    (id) => {
      if (!ECOSYSTEM_MAP[id] || id === selectedId) return;
      const next = ECOSYSTEM_MAP[id];
      setSelectedId(id);
      setActiveThumb(0);
      setActiveSpot(null);
      setFocusedAnimalId(null);
      setGuideText(next.yagui.intro);
      setGuideMood('feliz');
      rewardsApi.visitEcosystem(id);
      yagui.say(next.yagui.intro, 'emocionado', { duration: 6200 });
    },
    [selectedId, rewardsApi, yagui]
  );

  const announceBadges = useCallback(
    (newBadges = []) => {
      newBadges.forEach((badge) => showToast(`¡Nueva insignia: ${badge.name}!`, badge.icon));
    },
    [showToast]
  );

  const celebrateIfFinished = useCallback(
    (completedNow) => {
      if (!completedNow || completed.length + 1 < ECOSYSTEMS.length) return;
      yagui.say(EXPLORE_INTRO.completionText, 'emocionado', { duration: 9000 });
      showToast('¡Expedición virtual completada! Mira tu resumen de la expedición.', 'i-trophy');
      window.setTimeout(() => {
        document.getElementById('expedicion-completa')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 700);
    },
    [completed.length, showToast, yagui]
  );

  const handleSpot = useCallback(
    (spot) => {
      setActiveSpot(spot);
      const result = rewardsApi.discoverSpot(selectedId, spot.id, spot.title);
      if (result.already) {
        setGuideMood('feliz');
        setGuideText(`${spot.title}: ${spot.curiosity}`);
        return;
      }
      const total = result.awarded;
      setGuideMood('emocionado');
      setGuideText(`¡Descubrimiento! ${spot.curiosity}${total > 0 ? ` Sumaste +${total} pts.` : ''}`);
      yagui.say(`¡Bien visto, explorador! ${spot.curiosity}`, 'emocionado', { duration: 5000 });
      if (total > 0) {
        showToast(`Pista descubierta: ${spot.title} · +${total} pts`, 'i-sparkles');
      }
      if (result.completedNow) {
        showToast(`¡Parada completada: ${ecosystem.name}! +${EXPLORE_POINTS.complete} pts extra.`, 'i-trophy');
        celebrateIfFinished(true);
      }
      announceBadges(result.newBadges);
    },
    [rewardsApi, selectedId, ecosystem, showToast, yagui, announceBadges, celebrateIfFinished]
  );

  const handleAnimal = useCallback(
    (animal) => {
      setFocusedAnimalId(animal.id);
      const result = rewardsApi.meetSpecies(animal.id, animal.name);
      if (!result.already) {
        showToast(`Conociste a ${animal.name} · +${EXPLORE_POINTS.species} pts`, 'i-heart');
        announceBadges(result.newBadges);
      }
    },
    [rewardsApi, showToast, announceBadges]
  );

  const focusedAnimal = focusedAnimalId ? ANIMALS[focusedAnimalId] : null;
  const speciesMet = focusedAnimal ? explore.species.includes(focusedAnimal.id) : false;

  return (
    <section className="section explore-section" id="explora" aria-labelledby="explora-title">
      <div className="explore-section__bg" aria-hidden="true" />
      <div className="container">
        <header className="section-head section-head--light reveal">
          <div className="section-head__title">
            <p className="kicker kicker--gold"><span>03</span> {EXPLORE_INTRO.kicker}</p>
            <h2 id="explora-title" className="display">Expedición <em>virtual</em></h2>
          </div>
          <div className="section-head__aside">
            <p className="section-head__lead">{EXPLORE_INTRO.lead}</p>
            <span className="demo-ribbon">
              <i className="demo-ribbon__dot" aria-hidden="true" />
              Recorrido educativo · mapas por regiones amplias
            </span>
          </div>
        </header>

        {allCompleted && (
          <section className="explore-complete" id="expedicion-completa" aria-labelledby="explore-complete-title">
            <div className="explore-complete__mascot" aria-hidden="true">
              <YaguiMascot mood="emocionado" className="explore-complete__yagui" />
            </div>
            <div className="explore-complete__body">
              <span className="panel-kicker">{EXPLORE_INTRO.completionKicker}</span>
              <h3 id="explore-complete-title">{EXPLORE_INTRO.completionTitle}</h3>
              <p className="explore-complete__lead">{EXPLORE_INTRO.completionText}</p>

              <div className="explore-complete__summary">
                {ECOSYSTEMS.map((eco) => (
                  <article key={eco.id}>
                    <span className="explore-complete__num">{eco.order}</span>
                    <strong>{eco.name}</strong>
                    <p>{eco.learning}</p>
                  </article>
                ))}
              </div>

              <div className="explore-complete__foot">
                <div className="explore-complete__stats">
                  <span><strong>{completedCount}/3</strong> paradas</span>
                  <span><strong>{explore.discovered.length}</strong> pistas</span>
                  <span><strong>{explore.species.length}</strong> especies</span>
                  <span><strong>{explore.points}</strong> pts</span>
                </div>
                <span className="explore-complete__badge"><Icon name="i-medal" /> Insignia: Explorador de la selva</span>
                <button
                  type="button"
                  className="btn btn--gold btn--sm"
                  onClick={() => document.getElementById('mapa-expedicion')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                >
                  Volver al mapa <Icon name="i-arrow" />
                </button>
              </div>
            </div>
          </section>
        )}

        <div className="explore-map-layout reveal" id="mapa-expedicion">
          <HabitatMap selectedId={selectedId} completed={completed} onSelect={selectEcosystem} />

          <div className="explore-side">
            <div className="explore-stops">
              <div className="explore-stops__head">
                <div>
                  <span className="panel-kicker">Elige tu próxima parada</span>
                  <h3>Ruta de la expedición</h3>
                </div>
                <span className="mini-tag">3 ecosistemas</span>
              </div>
              <div className="explore-stop-list" role="tablist" aria-label="Ecosistemas de la expedición virtual">
                {ECOSYSTEMS.map((eco) => {
                  const active = eco.id === selectedId;
                  const done = completed.includes(eco.id);
                  return (
                    <button
                      key={eco.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`explore-stop${active ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                      onClick={() => selectEcosystem(eco.id)}
                    >
                      <span className="explore-stop__num">{eco.order}</span>
                      <span className="explore-stop__body">
                        <strong>{eco.name}</strong>
                        <small>{eco.tag}</small>
                      </span>
                      <span className="explore-stop__state" aria-hidden="true">
                        <Icon name={done ? 'i-check' : 'i-arrow'} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="explore-guide" aria-live="polite">
              <div className="explore-guide__avatar">
                <YaguiMascot mood={guideMood} className="explore-guide__mascot" />
              </div>
              <div className="explore-guide__content">
                <span className="explore-guide__name"><Icon name="i-paw" /> Yagui, tu guía</span>
                <p>{guideText}</p>
              </div>
            </div>

            <p className="atlas-secure">
              <Icon name="i-lock" />
              <span>Solo mostramos regiones amplias. Nunca compartas ni publiques la ubicación exacta de fauna silvestre.</span>
            </p>
          </div>
        </div>

        <div className="explore-stage-grid" key={selectedId}>
          <div className="explore-media">
            <div className="explore-stage">
              <SafeImage
                key={activeImage.src}
                src={activeImage.src}
                fallback={activeImage.fallback}
                alt={activeImage.alt}
                className="explore-stage__img"
                loading="eager"
              />
              <div className="explore-stage__veil" aria-hidden="true" />
              <div className="explore-stage__top">
                <span className="chip chip--gold">Parada {ecosystem.order} de 0{ECOSYSTEMS.length}</span>
                {isCompleted ? (
                  <span className="explore-chip explore-chip--done"><Icon name="i-check" /> Parada completada</span>
                ) : (
                  <span className="explore-chip">{isScene ? 'Toca las pistas de la foto' : 'Galería de paisaje'}</span>
                )}
              </div>

              {isScene && (
                <div className="explore-hotspots">
                  {ecosystem.hotspots.map((spot) => {
                    const found = explore.discovered.includes(`${ecosystem.id}:${spot.id}`);
                    const active = activeSpot?.id === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        className={`explore-hotspot${found ? ' is-found' : ''}${active ? ' is-active' : ''}${spot.y < 35 ? ' tip-below' : ''}${spot.x > 72 ? ' tip-left' : ''}`}
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        onClick={() => handleSpot(spot)}
                        aria-label={`${found ? 'Revisar' : 'Descubrir'} pista: ${spot.label}`}
                      >
                        <span className="explore-hotspot__ring" aria-hidden="true" />
                        <span className="explore-hotspot__dot">
                          <Icon name={found ? 'i-check' : spot.icon} />
                        </span>
                        <span className="explore-hotspot__tip">{spot.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <span className="explore-stage__credit">Fotografía de referencia · {isScene ? 'escena de exploración' : activeImage.label}</span>
            </div>

            <div className="explore-gallery" role="group" aria-label="Galería de paisajes y fauna del ecosistema">
              {thumbs.map((thumb, index) => (
                <button
                  key={`${thumb.src}-${index}`}
                  type="button"
                  className={`explore-thumb${index === activeThumb ? ' is-active' : ''}`}
                  onClick={() => {
                    setActiveThumb(index);
                    setActiveSpot(null);
                  }}
                  aria-pressed={index === activeThumb}
                  aria-label={`Ver ${thumb.label}: ${thumb.alt}`}
                >
                  <SafeImage src={thumb.src} fallback={thumb.fallback} alt="" />
                  <span>{thumb.label}</span>
                </button>
              ))}
            </div>

            {activeSpot ? (
              <article className="explore-spot-card" aria-live="polite">
                <span className="explore-spot-card__icon"><Icon name={activeSpot.icon} /></span>
                <div className="explore-spot-card__body">
                  <span className="panel-kicker">Pista descubierta · Curiosidad</span>
                  <h4>{activeSpot.title}</h4>
                  <p>{activeSpot.text}</p>
                  <span className="explore-spot-card__fact"><Icon name="i-sparkles" /> {activeSpot.curiosity}</span>
                </div>
                <span className="explore-spot-card__points">
                  {explore.discovered.includes(`${ecosystem.id}:${activeSpot.id}`) ? `+${EXPLORE_POINTS.hotspot} pts` : ''}
                </span>
              </article>
            ) : (
              <p className="explore-hint">
                <Icon name="i-paw" />
                <span>{isScene ? 'Toca las pistas sobre la fotografía para descubrir curiosidades de este ecosistema.' : 'Estás viendo la galería. Vuelve a la «Escena» para explorar las pistas.'}</span>
              </p>
            )}
          </div>

          <div className="explore-copy">
            <p className="kicker kicker--gold"><span>Parada {ecosystem.order}</span> {ecosystem.mapLabel}</p>
            <h3>{ecosystem.name}</h3>
            <p className="explore-tag">{ecosystem.tag}</p>
            <p className="explore-summary">{ecosystem.summary}</p>

            <div className="explore-stats">
              {ecosystem.stats.map((stat) => (
                <div className="explore-stat" key={stat.label}>
                  <span className="explore-stat__icon"><Icon name={stat.icon} /></span>
                  <div>
                    <span>{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </div>
                </div>
              ))}
            </div>

            <div className="explore-note-block">
              <h4><span><Icon name="i-sun" /></span> Clima</h4>
              <p>{ecosystem.climate}</p>
            </div>
            <div className="explore-note-block">
              <h4><span><Icon name="i-tree" /></span> Vegetación</h4>
              <ul>
                {ecosystem.vegetation.map((item) => (
                  <li key={item}><Icon name="i-leaf" /> {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="explore-detail-grid">
          <article className="explore-card explore-card--fauna">
            <div className="explore-card__head">
              <span className="explore-card__icon"><Icon name="i-heart" /></span>
              <div>
                <span className="panel-kicker">Biodiversidad</span>
                <h3>Fauna que comparte su hogar</h3>
              </div>
              <span className="mini-tag">Toca para conocer</span>
            </div>
            <div className="animal-grid">
              {ecosystem.animals.map((animalId) => {
                const animal = ANIMALS[animalId];
                if (!animal) return null;
                const known = explore.species.includes(animal.id);
                const active = focusedAnimalId === animal.id;
                return (
                  <button
                    key={animal.id}
                    type="button"
                    className={`animal-card${known ? ' is-known' : ''}${active ? ' is-active' : ''}`}
                    onClick={() => handleAnimal(animal)}
                    aria-pressed={active}
                  >
                    <AnimalThumb animal={animal} />
                    <span className="animal-card__name">{animal.name}</span>
                    <span className="animal-card__tag">{animal.tag}</span>
                    {known && <span className="animal-card__check" aria-hidden="true"><Icon name="i-check" /></span>}
                  </button>
                );
              })}
            </div>

            {focusedAnimal ? (
              <div className="animal-detail" aria-live="polite">
                <AnimalThumb animal={focusedAnimal} className="animal-detail__thumb" />
                <div>
                  <span className="animal-detail__latin">{focusedAnimal.latin}</span>
                  <h4>{focusedAnimal.name}</h4>
                  <p>{focusedAnimal.fact}</p>
                  <span className="animal-detail__points">
                    <Icon name="i-heart" /> {speciesMet ? `Especie conocida · +${EXPLORE_POINTS.species} pts` : 'Especie por descubrir'}
                  </span>
                </div>
              </div>
            ) : (
              <p className="explore-card__hint">
                <Icon name="i-info" /> Conocer a las especies vecinas del jaguar también suma puntos de expedición.
              </p>
            )}
          </article>
        </div>

        <p className="fine-print explore-disclaimer">
          <Icon name="i-info" /> Recorrido educativo con fines de divulgación. Las fotografías son de referencia y las
          ubicaciones se muestran solo como regiones amplias. Tu progreso se guarda en este navegador.
        </p>
      </div>
    </section>
  );
}
