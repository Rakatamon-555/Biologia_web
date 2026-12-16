import { useCallback, useMemo, useState } from 'react';
import { useSite } from '../../context/SiteContext.jsx';
import { GAME_META } from '../../data/games.js';
import { MISSION_SCENES, MISSION_START, endingFor } from '../../data/mission.js';
import { clamp } from '../../utils/storage.js';
import Icon from '../Icon.jsx';
import GameShell, { GameGuide } from './GameShell.jsx';
import GameResult from './GameResult.jsx';

const META = GAME_META.mission;
const MAX_POINTS = MISSION_SCENES.reduce(
  (sum, scene) => sum + Math.max(...scene.options.map((option) => option.points)),
  0
);
const LETTERS = ['A', 'B', 'C'];

function healthInfo(value) {
  if (value >= 75) return { label: 'Bosque fuerte', tone: 'good' };
  if (value >= 50) return { label: 'Bosque en recuperación', tone: 'mid' };
  return { label: 'Bosque en riesgo', tone: 'bad' };
}

export default function MissionGame({ onExit }) {
  const { rewards, showToast, yagui } = useSite();
  const { recordResult } = rewards;

  const [phase, setPhase] = useState('intro');
  const [sceneIndex, setSceneIndex] = useState(0);
  const [points, setPoints] = useState(0);
  const [health, setHealth] = useState(MISSION_START.startHealth);
  const [pending, setPending] = useState(null);
  const [history, setHistory] = useState([]);
  const [result, setResult] = useState(null);
  const [final, setFinal] = useState(null);

  const scene = MISSION_SCENES[sceneIndex];
  const totalScenes = MISSION_SCENES.length;
  const best = rewards.rewards.best.mission || 0;
  const state = healthInfo(health);
  const isLastScene = sceneIndex === totalScenes - 1;

  const maxPoints = useMemo(() => MAX_POINTS, []);

  const startMission = () => {
    setSceneIndex(0);
    setPoints(0);
    setHealth(MISSION_START.startHealth);
    setPending(null);
    setHistory([]);
    setResult(null);
    setFinal(null);
    setPhase('playing');
    yagui.say(MISSION_START.yagui, 'emocionado', { duration: 5600 });
  };

  const choose = (optionIndex) => {
    if (pending) return;
    const option = scene.options[optionIndex];
    if (!option) return;
    setPending({ index: optionIndex, option });
    setPoints((value) => value + option.points);
    setHealth((value) => clamp(value + option.health, 0, 100));
    setHistory((previous) => [
      ...previous,
      {
        sceneId: scene.id,
        sceneTitle: scene.title,
        label: option.label,
        points: option.points,
        health: option.health,
        tone: option.tone,
      },
    ]);
    if (option.tone === 'good') {
      yagui.say('¡Buena decisión! El bosque y la comunidad lo notan.', 'emocionado', { duration: 3000 });
    } else if (option.tone === 'bad') {
      yagui.say('Esa decisión tiene un costo para el bosque. Piensa cómo revertirlo en la próxima.', 'pensativo', { duration: 3400 });
    } else {
      yagui.say('Hay decisiones que ayudan a medias. Reflexiona sobre sus consecuencias.', 'pensativo', { duration: 3200 });
    }
  };

  const finish = useCallback(() => {
    const score = clamp(Math.round((points / maxPoints) * 100), 0, 100);
    const ending = endingFor(score);
    const res = recordResult('mission', { score, meta: { endingId: ending.id, points, health } });
    setResult(res);
    setFinal({ score, ending, points, health });
    setPhase('done');
    if (res?.newBadges?.length) {
      res.newBadges.forEach((badge) => showToast(`¡Nueva insignia: ${badge.name}!`, badge.icon));
    }
    yagui.say(
      ending.id === 'leyenda'
        ? '¡Increíble, guardián! Tus decisiones hicieron que el bosque y el jaguar tengan un futuro más seguro.'
        : ending.id === 'esperanza'
          ? 'El bosque empieza a recuperarse gracias a ti. Vuelve a intentarlo para alcanzar el final de leyenda.'
          : 'El bosque aún está en riesgo. No te desanimes: cada intento te enseña a decidir mejor por el jaguar.',
      ending.id === 'leyenda' ? 'emocionado' : 'pensativo',
      { duration: 6000 }
    );
  }, [points, health, maxPoints, recordResult, showToast, yagui]);

  const next = () => {
    if (!pending) return;
    if (isLastScene) {
      finish();
    } else {
      setSceneIndex((value) => value + 1);
      setPending(null);
    }
  };

  const hud = phase === 'playing' ? (
    <>
      <span className="game-hud__item"><small>Decisión</small><strong>{sceneIndex + 1}<span> / {totalScenes}</span></strong></span>
      <span className="game-hud__item"><small>Conservación</small><strong>{points} pts</strong></span>
      <span className="game-hud__item"><small>Bosque</small><strong>{health}%</strong></span>
    </>
  ) : (
    <span className="game-hud__item"><small>Tu récord</small><strong>{best} pts</strong></span>
  );

  return (
    <GameShell meta={META} onExit={onExit} hud={hud}>
      {phase === 'intro' && (
        <div className="game-intro">
          <div className="game-intro__main">
            <span className="panel-kicker">Instrucciones</span>
            <h4>{MISSION_START.title}</h4>
            <p>{MISSION_START.intro}</p>
            <ul className="game-rules">
              <li><Icon name="i-compass" /> Enfrentarás <strong>6 situaciones</strong> en la Amazonía ecuatoriana.</li>
              <li><Icon name="i-check" /> Cada decisión suma o resta <strong>puntos de conservación</strong> y afecta la salud del bosque.</li>
              <li><Icon name="i-check" /> Al final obtendrás uno de <strong>tres finales</strong> según tu puntuación.</li>
              <li><Icon name="i-check" /> Alcanza el final <strong>«Leyenda viva»</strong> para ganar la insignia «Guardián de la selva».</li>
            </ul>
            <div className="mission-intro-endings">
              <span><i className="mission-ending-dot mission-ending-dot--gold" /> Leyenda viva · 75–100 pts</span>
              <span><i className="mission-ending-dot mission-ending-dot--green" /> Bosque en recuperación · 45–74 pts</span>
              <span><i className="mission-ending-dot mission-ending-dot--earth" /> Señal de alerta · menos de 45 pts</span>
            </div>
            <div className="game-intro__actions">
              <button type="button" className="btn btn--gold" onClick={startMission}>
                <Icon name="i-compass" /> Comenzar la misión
              </button>
              <span className="game-intro__meta"><Icon name="i-clock" /> {META.duration} · {META.difficulty} · {META.scoreNote}</span>
            </div>
          </div>
          <GameGuide text={MISSION_START.yagui} mood="pensativo" />
        </div>
      )}

      {phase === 'playing' && scene && (
        <div className="mission-game">
          <div className="mission-meter">
            <div className="mission-meter__item">
              <span className="panel-kicker">Salud del bosque</span>
              <div className="mission-meter__bar" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={health} aria-label="Salud del bosque">
                <span className={`mission-meter__fill mission-meter__fill--${state.tone}`} style={{ width: `${health}%` }} />
              </div>
              <div className="mission-meter__labels">
                <strong>{state.label}</strong>
                <span>{health}%</span>
              </div>
            </div>
            <div className="mission-meter__points">
              <span className="panel-kicker">Puntos de conservación</span>
              <strong>{points}<small> pts</small></strong>
              <span className="mission-meter__max">de {maxPoints} posibles</span>
            </div>
          </div>

          <div className="mission-scene">
            <div className="mission-scene__head">
              <span className="mission-scene__icon"><Icon name={scene.icon} /></span>
              <div>
                <span className="eyebrow-chip"><Icon name="i-pin" /> {scene.place} · Decisión {sceneIndex + 1} de {totalScenes}</span>
                <h4>{scene.title}</h4>
              </div>
            </div>
            <p className="mission-scene__situation">{scene.situation}</p>
            <p className="mission-scene__question"><strong>{scene.question}</strong></p>

            {!pending ? (
              <div className="mission-options" role="group" aria-label="Opciones de decisión">
                {scene.options.map((option, optionIndex) => (
                  <button
                    key={option.label}
                    type="button"
                    className="mission-option"
                    onClick={() => choose(optionIndex)}
                  >
                    <span className="mission-option__key">{LETTERS[optionIndex]}</span>
                    <span className="mission-option__body">
                      <strong>{option.label}</strong>
                      <small>{option.detail}</small>
                    </span>
                    <span className="mission-option__arrow" aria-hidden="true"><Icon name="i-arrow" /></span>
                  </button>
                ))}
              </div>
            ) : (
              <div className={`mission-consequence mission-consequence--${pending.option.tone}`} role="status" aria-live="polite">
                <div className="mission-consequence__head">
                  <span className="mission-consequence__icon">
                    <Icon name={pending.option.tone === 'good' ? 'i-check' : pending.option.tone === 'warn' ? 'i-info' : 'i-alert'} />
                  </span>
                  <div>
                    <span className="panel-kicker">Consecuencia de tu decisión</span>
                    <strong>{pending.option.label}</strong>
                  </div>
                </div>
                <p>{pending.option.result}</p>
                <div className="mission-consequence__effects">
                  <span className={`mission-effect${pending.option.points > 0 ? ' is-positive' : pending.option.points < 0 ? ' is-negative' : ''}`}>
                    <Icon name="i-star" /> {pending.option.points > 0 ? '+' : ''}{pending.option.points} pts de conservación
                  </span>
                  <span className={`mission-effect${pending.option.health > 0 ? ' is-positive' : pending.option.health < 0 ? ' is-negative' : ''}`}>
                    <Icon name="i-leaf" /> {pending.option.health > 0 ? '+' : ''}{pending.option.health} salud del bosque
                  </span>
                </div>
              </div>
            )}

            {pending && (
              <div className="mission-foot">
                <span className="mission-foot__hint">
                  <Icon name="i-paw" /> {pending.option.tone === 'good' ? 'Yagui aprueba tu decisión.' : pending.option.tone === 'warn' ? 'Yagui te invita a reflexionar.' : 'Yagui te recuerda que aún puedes mejorar.'}
                </span>
                <button type="button" className="btn btn--gold" onClick={next}>
                  {isLastScene ? 'Ver mi final' : 'Continuar la misión'} <Icon name="i-arrow" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'done' && final && (
        <GameResult
          meta={META}
          score={final.score}
          result={result}
          icon={final.ending.icon}
          headline={final.ending.title}
          message={final.ending.text}
          stats={[
            { label: 'Puntos de conservación', value: `${final.points} / ${maxPoints}` },
            { label: 'Decisiones tomadas', value: `${history.length} / ${totalScenes}` },
            { label: 'Salud final del bosque', value: `${final.health}%` },
            { label: 'Final alcanzado', value: final.ending.title },
          ]}
          onReplay={startMission}
          onExit={onExit}
        >
          <div className="mission-summary">
            <span className="panel-kicker">Tu recorrido de decisiones</span>
            <ol>
              {history.map((item, index) => (
                <li key={`${item.sceneId}-${index}`} className={`mission-summary__item mission-summary__item--${item.tone}`}>
                  <span className="mission-summary__num">{String(index + 1).padStart(2, '0')}</span>
                  <p><strong>{item.sceneTitle}:</strong> {item.label}</p>
                  <span className="mission-summary__pts">{item.points > 0 ? '+' : ''}{item.points} pts</span>
                </li>
              ))}
            </ol>
          </div>
        </GameResult>
      )}
    </GameShell>
  );
}
