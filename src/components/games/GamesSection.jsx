import { useCallback, useState } from 'react';
import { useSite } from '../../context/SiteContext.jsx';
import { GAME_META, GAME_ORDER, YAGUI_ENCOURAGEMENTS } from '../../data/games.js';
import Icon from '../Icon.jsx';
import SafeImage from '../SafeImage.jsx';
import TriviaGame from './TriviaGame.jsx';
import PuzzleGame from './PuzzleGame.jsx';
import MemoryGame from './MemoryGame.jsx';
import MissionGame from './MissionGame.jsx';

const GAME_COMPONENTS = {
  trivia: TriviaGame,
  puzzle: PuzzleGame,
  memory: MemoryGame,
  mission: MissionGame,
};

const CARD_ART = {
  trivia: {
    tag: 'Conoce al jaguar',
    image: '/assets/jaguar-face.jpg',
    fallback: '/assets/jaguar-portrait.jpg',
    alt: 'Rostro de un jaguar rodeado de vegetación',
  },
  puzzle: {
    tag: 'Observa cada detalle',
    image: '/assets/jaguar-walk.jpg',
    fallback: '/assets/jaguar-resting.jpg',
    alt: 'Jaguar caminando entre la vegetación de la selva',
  },
  memory: {
    tag: 'Fauna de la selva',
    collage: [
      { src: '/assets/animals/toucan.jpg', alt: 'Tucán toco' },
      { src: '/assets/animals/macaw.jpg', alt: 'Guacamayo escarlata' },
      { src: '/assets/animals/morpho.jpg', alt: 'Mariposa morpho' },
      { src: '/assets/animals/capybara.jpg', alt: 'Capibara' },
    ],
  },
  mission: {
    tag: 'Protege su hogar',
    image: '/assets/amazon-mist.jpg',
    fallback: '/assets/bosque-tena.jpg',
    alt: 'Paisaje de la Amazonía ecuatoriana cubierto de niebla',
  },
};

function LeafArt({ className }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <path d="M100 192V46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M100 156c-32-4-56-25-63-55 30 2 54 19 63 44ZM100 156c32-4 56-25 63-55-30 2-54 19-63 44Z"
        fill="currentColor"
        opacity=".42"
      />
      <path
        d="M100 112c-28-6-48-25-54-52 27 2 48 19 54 42ZM100 112c28-6 48-25 54-52-27 2-48 19-54 42Z"
        fill="currentColor"
        opacity=".68"
      />
      <path
        d="M100 68c-15-8-24-23-24-42 17 4 28 17 30 34ZM100 68c15-8 24-23 24-42-17 4-28 17-30 34Z"
        fill="currentColor"
        opacity=".9"
      />
    </svg>
  );
}

export default function GamesSection() {
  const { rewards, yagui } = useSite();
  const [activeGame, setActiveGame] = useState(null);

  const scrollToGames = () => {
    window.setTimeout(() => {
      document.getElementById('juegos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const selectGame = useCallback(
    (id) => {
      if (!GAME_META[id]) return;
      setActiveGame(id);
      const tip = YAGUI_ENCOURAGEMENTS[id]?.[0] || '¡Vamos a jugar y aprender juntos!';
      yagui.say(tip, 'emocionado', { duration: 4600 });
      scrollToGames();
    },
    [yagui]
  );

  const exitGame = useCallback(() => {
    setActiveGame(null);
    scrollToGames();
  }, []);

  const ActiveGame = activeGame ? GAME_COMPONENTS[activeGame] : null;

  return (
    <section className="section games-section" id="juegos" aria-labelledby="juegos-title">
      <div className="games-decor" aria-hidden="true">
        <LeafArt className="games-decor__leaf games-decor__leaf--one" />
        <LeafArt className="games-decor__leaf games-decor__leaf--two" />
        <Icon name="i-paw" className="games-decor__paw games-decor__paw--one" />
        <Icon name="i-paw" className="games-decor__paw games-decor__paw--two" />
        <Icon name="i-paw" className="games-decor__paw games-decor__paw--three" />
      </div>

      <div className="container">
        <header className="section-head reveal">
          <div className="section-head__title">
            <p className="kicker"><span>04</span> Aprende jugando</p>
            <h2 id="juegos-title" className="display">Juega, aprende y <em>deja huella</em></h2>
          </div>
          <div className="section-head__aside">
            <p className="section-head__lead">
              Cuatro experiencias interactivas para poner a prueba lo que sabes sobre el jaguar y su selva. Cada
              partida suma puntos e insignias que se guardan automáticamente en este navegador.
            </p>
            <span className="demo-ribbon demo-ribbon--light">
              <i className="demo-ribbon__dot" aria-hidden="true" />
              Progreso guardado en este navegador
            </span>
          </div>
        </header>

        <div className="games-summary reveal">
          <div className="games-summary__points">
            <span className="games-summary__badge"><Icon name="i-medal" /></span>
            <div>
              <span className="panel-kicker">Tu huella de explorador</span>
              <strong>{rewards.totalPoints} <small>puntos totales</small></strong>
            </div>
          </div>
          <div className="games-summary__rank">
            <span className="panel-kicker">Rango actual</span>
            <strong>{rewards.rank.title}</strong>
            <span>{rewards.rank.message}</span>
          </div>
          <div className="games-summary__badges">
            <span className="panel-kicker">Insignias</span>
            <strong>{rewards.rewards.badges.length} <small>de {rewards.badgeMap ? Object.keys(rewards.badgeMap).length : 12}</small></strong>
          </div>
        </div>

        {ActiveGame ? (
          <div className="games-stage">
            <ActiveGame key={activeGame} onExit={exitGame} />
          </div>
        ) : (
          <>
            <div className="games-hub">
              {GAME_ORDER.map((id, index) => {
                const game = GAME_META[id];
                const art = CARD_ART[id];
                const best = rewards.rewards.best[id] || 0;
                const plays = rewards.rewards.plays[id] || 0;
                return (
                  <article className={`game-card game-card--${game.color}`} key={id} style={{ '--d': `${index * 70}ms` }}>
                    <div className="game-card__media">
                      <div className="game-card__frame">
                        {art.collage ? (
                          <div className="game-card__collage">
                            {art.collage.map((item) => (
                              <SafeImage key={item.src} src={item.src} alt={item.alt} className="game-card__collage-img" />
                            ))}
                          </div>
                        ) : (
                          <SafeImage src={art.image} fallback={art.fallback} alt={art.alt} className="game-card__photo" />
                        )}
                        <span className="game-card__shade" aria-hidden="true" />
                        <span className="game-card__num" aria-hidden="true">{game.order}</span>
                      </div>
                      <span className="game-card__tag"><Icon name="i-leaf" /> {art.tag}</span>
                      <span className={`game-card__state${best > 0 ? ' is-played' : ''}`}>
                        {plays > 0 ? `Récord ${best} pts` : 'Sin jugar'}
                      </span>
                      <span className="game-card__icon"><Icon name={game.icon} /></span>
                    </div>

                    <div className="game-card__body">
                      <span className="game-card__eyebrow">{game.eyebrow}</span>
                      <h3>{game.title}</h3>
                      <p className="game-card__desc">{game.description}</p>
                      <div className="game-card__meta">
                        <span><Icon name="i-clock" /> {game.duration}</span>
                        <span><Icon name="i-target" /> {game.difficulty}</span>
                        <span><Icon name="i-star" /> Máx. {game.maxScore} pts</span>
                      </div>
                      <div className="game-card__foot">
                        <div>
                          <span className="game-card__note">{game.scoreNote}</span>
                          <small>{plays > 0 ? `Jugado ${plays} ${plays === 1 ? 'vez' : 'veces'}` : 'Tu primera partida te espera'}</small>
                        </div>
                        <button type="button" className="btn btn--gold btn--sm game-card__cta" onClick={() => selectGame(id)}>
                          <Icon name="i-play" /> {plays > 0 ? 'Jugar otra vez' : 'Jugar ahora'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="games-tip">
              <div className="games-tip__avatar" aria-hidden="true"><Icon name="i-paw" /></div>
              <p>
                <strong>Yagui dice:</strong> no importa si no ganas a la primera. Cada juego te enseña algo nuevo
                sobre el jaguar y tus puntos se guardan automáticamente en este navegador.
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
