import { useCallback, useEffect, useRef, useState } from 'react';
import { useSite } from '../../context/SiteContext.jsx';
import { GAME_META, YAGUI_ENCOURAGEMENTS } from '../../data/games.js';
import { clamp, pad2, shuffle } from '../../utils/storage.js';
import Icon from '../Icon.jsx';
import GameShell, { GameGuide } from './GameShell.jsx';
import GameResult from './GameResult.jsx';

const META = GAME_META.puzzle;

const DIFFICULTIES = [
  {
    id: 'facil',
    label: 'Fácil',
    cols: 3,
    rows: 3,
    shape: '3 × 3',
    base: 70,
    timeFree: 90,
    description: '9 piezas · ideal para empezar',
  },
  {
    id: 'medio',
    label: 'Medio',
    cols: 4,
    rows: 4,
    shape: '4 × 4',
    base: 90,
    timeFree: 150,
    description: '16 piezas · un reto intermedio',
  },
  {
    id: 'dificil',
    label: 'Leyenda',
    cols: 5,
    rows: 5,
    shape: '5 × 5',
    base: 100,
    timeFree: 240,
    description: '25 piezas · para ojos de jaguar',
  },
];

const PUZZLE_IMAGES = [
  { id: 'descanso', src: '/assets/jaguar-resting.jpg', label: 'Jaguar descansando' },
  { id: 'camino', src: '/assets/jaguar-walk.jpg', label: 'Jaguar en movimiento' },
  { id: 'rio', src: '/assets/jaguar-river-aerial.jpg', label: 'Jaguar junto al río' },
];

const DIFF_MAP = Object.fromEntries(DIFFICULTIES.map((item) => [item.id, item]));
const formatTime = (total) => `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`;

function buildShuffled(cols, rows) {
  const total = cols * rows;
  let order = shuffle(Array.from({ length: total }, (_, index) => index));
  let guard = 0;
  while (order.every((piece, position) => piece === position) && guard < 20) {
    order = shuffle(order);
    guard += 1;
  }
  return order;
}

export function scorePuzzle(difficultyId, moves, seconds) {
  const config = DIFF_MAP[difficultyId] || DIFF_MAP.facil;
  const total = config.cols * config.rows;
  const perMove = Math.max(1, Math.round(config.base / 30));
  const movePenalty = Math.max(0, moves - total) * perMove;
  const timePenalty = Math.max(0, seconds - config.timeFree) * 0.4;
  return clamp(Math.round(config.base - movePenalty - timePenalty), 30, config.base);
}

export default function PuzzleGame({ onExit }) {
  const { rewards, showToast, yagui } = useSite();
  const { recordResult } = rewards;

  const [phase, setPhase] = useState('intro');
  const [difficulty, setDifficulty] = useState('facil');
  const [imageId, setImageId] = useState(PUZZLE_IMAGES[0].id);
  const [order, setOrder] = useState([]);
  const [selected, setSelected] = useState(null);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [result, setResult] = useState(null);
  const [lastStats, setLastStats] = useState(null);

  const timeoutRef = useRef(0);
  const draggingRef = useRef(false);
  const best = rewards.rewards.best.puzzle || 0;

  const config = DIFF_MAP[difficulty];
  const image = PUZZLE_IMAGES.find((item) => item.id === imageId) || PUZZLE_IMAGES[0];
  const total = config.cols * config.rows;

  useEffect(() => {
    if (phase !== 'playing') return undefined;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  const startGame = (nextDifficulty = difficulty) => {
    window.clearTimeout(timeoutRef.current);
    const nextConfig = DIFF_MAP[nextDifficulty] || DIFF_MAP.facil;
    setDifficulty(nextConfig.id);
    setOrder(buildShuffled(nextConfig.cols, nextConfig.rows));
    setSelected(null);
    setMoves(0);
    setSeconds(0);
    setShowPreview(false);
    setResult(null);
    setLastStats(null);
    setPhase('playing');
    const tips = YAGUI_ENCOURAGEMENTS.puzzle;
    yagui.say(tips[Math.floor(Math.random() * tips.length)], 'emocionado', { duration: 5000 });
  };

  const finishGame = useCallback(
    (finalMoves, finalSeconds, diffId) => {
      const cfg = DIFF_MAP[diffId] || DIFF_MAP.facil;
      const score = scorePuzzle(diffId, finalMoves, finalSeconds);
      const res = recordResult('puzzle', {
        score,
        meta: { difficulty: diffId, moves: finalMoves, seconds: finalSeconds, imageId },
      });
      setResult(res);
      setLastStats({
        difficulty: cfg.label,
        shape: cfg.shape,
        moves: finalMoves,
        seconds: finalSeconds,
        score,
      });
      setPhase('done');
      if (res?.newBadges?.length) {
        res.newBadges.forEach((badge) => showToast(`¡Nueva insignia: ${badge.name}!`, badge.icon));
      }
      yagui.say(
        diffId === 'dificil'
          ? '¡Increíble! Armaste el nivel Leyenda. Tienes la paciencia y la vista de un jaguar.'
          : '¡Rompecabezas completado! Observaste con calma y encontraste el lugar de cada pieza.',
        'emocionado',
        { duration: 5600 }
      );
    },
    [imageId, recordResult, showToast, yagui]
  );

  const attemptSwap = (firstPosition, secondPosition) => {
    if (firstPosition === secondPosition) return;
    const next = [...order];
    [next[firstPosition], next[secondPosition]] = [next[secondPosition], next[firstPosition]];
    const nextMoves = moves + 1;
    setOrder(next);
    setMoves(nextMoves);
    setSelected(null);
    if (next.every((piece, position) => piece === position)) {
      timeoutRef.current = window.setTimeout(() => finishGame(nextMoves, seconds, difficulty), 320);
    }
  };

  const handlePieceClick = (position) => {
    if (draggingRef.current || phase !== 'playing' || showPreview) return;
    if (selected === null) {
      setSelected(position);
    } else if (selected === position) {
      setSelected(null);
    } else {
      attemptSwap(selected, position);
    }
  };

  const placed = order.length ? order.filter((piece, position) => piece === position).length : 0;

  const hud = phase === 'playing' ? (
    <>
      <span className="game-hud__item"><small>Nivel</small><strong>{config.label} <span>{config.shape}</span></strong></span>
      <span className="game-hud__item"><small>Movimientos</small><strong>{moves}</strong></span>
      <span className="game-hud__item"><small>Tiempo</small><strong>{formatTime(seconds)}</strong></span>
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
            <h4>Reconstruye la fotografía pieza por pieza</h4>
            <p>
              Elige un nivel y una fotografía de jaguar. Las piezas se mezclarán y tu misión es devolver cada una a su
              lugar. Toca una pieza y luego otra para intercambiarlas, o arrástralas.
            </p>

            <div className="puzzle-setup">
              <div className="puzzle-setup__block">
                <span className="puzzle-setup__label">1 · Elige la dificultad</span>
                <div className="puzzle-levels" role="group" aria-label="Nivel de dificultad">
                  {DIFFICULTIES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`puzzle-level${difficulty === item.id ? ' is-active' : ''}`}
                      aria-pressed={difficulty === item.id}
                      onClick={() => setDifficulty(item.id)}
                    >
                      <span className="puzzle-level__shape">{item.shape}</span>
                      <strong>{item.label}</strong>
                      <small>{item.description}</small>
                      <span className="puzzle-level__score">Hasta {item.base} pts</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="puzzle-setup__block">
                <span className="puzzle-setup__label">2 · Elige la fotografía</span>
                <div className="puzzle-images" role="group" aria-label="Fotografía del rompecabezas">
                  {PUZZLE_IMAGES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`puzzle-image-btn${imageId === item.id ? ' is-active' : ''}`}
                      aria-pressed={imageId === item.id}
                      onClick={() => setImageId(item.id)}
                    >
                      <img src={item.src} alt="" loading="lazy" />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <ul className="game-rules">
              <li><Icon name="i-check" /> Intercambia piezas hasta que la fotografía quede completa.</li>
              <li><Icon name="i-check" /> Mientras menos movimientos y tiempo uses, mayor será tu puntuación.</li>
              <li><Icon name="i-check" /> Puntuación máxima: Fácil 70 · Medio 90 · Leyenda 100.</li>
              <li><Icon name="i-check" /> Completa el nivel <strong>Leyenda (5 × 5)</strong> para ganar «Paciencia salvaje».</li>
            </ul>

            <div className="game-intro__actions">
              <button type="button" className="btn btn--gold" onClick={() => startGame(difficulty)}>
                <Icon name="i-puzzle" /> Mezclar y empezar
              </button>
              <span className="game-intro__meta"><Icon name="i-clock" /> {META.duration} · {config.shape} · hasta {config.base} pts</span>
            </div>
          </div>
          <GameGuide text={YAGUI_ENCOURAGEMENTS.puzzle[0]} mood="feliz" />
        </div>
      )}

      {phase === 'playing' && (
        <div className="puzzle-game">
          <div className="puzzle-toolbar">
            <div className="puzzle-progress">
              <div className="puzzle-progress__text">
                <strong>{placed} de {total} piezas en su lugar</strong>
                <span>{selected !== null ? 'Ahora toca otra pieza para intercambiarla.' : 'Toca una pieza para seleccionarla.'}</span>
              </div>
              <div className="puzzle-progress__bar" aria-hidden="true">
                <span style={{ width: `${(placed / total) * 100}%` }} />
              </div>
            </div>
            <div className="puzzle-tools">
              <button
                type="button"
                className={`btn btn--outline btn--sm${showPreview ? ' is-active' : ''}`}
                onMouseDown={() => setShowPreview(true)}
                onMouseUp={() => setShowPreview(false)}
                onMouseLeave={() => setShowPreview(false)}
                onTouchStart={() => setShowPreview(true)}
                onTouchEnd={() => setShowPreview(false)}
                onClick={() => setShowPreview((value) => !value)}
                aria-pressed={showPreview}
              >
                <Icon name="i-eye" /> {showPreview ? 'Imagen visible' : 'Ver imagen de referencia'}
              </button>
              <button type="button" className="btn btn--outline btn--sm" onClick={() => startGame(difficulty)}>
                <Icon name="i-rotate" /> Mezclar de nuevo
              </button>
            </div>
          </div>

          <div
            className={`puzzle-board${showPreview ? ' is-preview' : ''}`}
            style={{
              gridTemplateColumns: `repeat(${config.cols}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${config.rows}, minmax(0, 1fr))`,
            }}
            role="group"
            aria-label={`Rompecabezas de ${config.cols} por ${config.rows} piezas: ${image.label}`}
          >
            {order.map((piece, position) => {
              const pieceRow = Math.floor(piece / config.cols);
              const pieceCol = piece % config.cols;
              const isSelected = selected === position;
              const isInPlace = piece === position;
              return (
                <button
                  key={`${piece}-${position}`}
                  type="button"
                  className={`puzzle-piece${isSelected ? ' is-selected' : ''}${isInPlace && placed > 0 ? ' is-placed' : ''}`}
                  style={{
                    backgroundImage: `url("${image.src}")`,
                    backgroundSize: `${config.cols * 100}% ${config.rows * 100}%`,
                    backgroundPosition: `${config.cols > 1 ? (pieceCol / (config.cols - 1)) * 100 : 0}% ${config.rows > 1 ? (pieceRow / (config.rows - 1)) * 100 : 0}%`,
                  }}
                  onClick={() => handlePieceClick(position)}
                  draggable={!showPreview}
                  onDragStart={(event) => {
                    draggingRef.current = true;
                    event.dataTransfer.effectAllowed = 'move';
                    event.dataTransfer.setData('text/plain', String(position));
                  }}
                  onDragEnd={() => {
                    window.setTimeout(() => { draggingRef.current = false; }, 80);
                  }}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault();
                    const from = Number(event.dataTransfer.getData('text/plain'));
                    if (Number.isInteger(from) && from !== position) attemptSwap(from, position);
                  }}
                  aria-label={`Pieza en la posición ${position + 1}${isSelected ? ', seleccionada' : ''}`}
                  aria-pressed={isSelected}
                >
                  <span className="puzzle-piece__tag">{position + 1}</span>
                </button>
              );
            })}
            {showPreview && (
              <div className="puzzle-preview" aria-hidden="true">
                <img src={image.src} alt="" />
                <span>Imagen de referencia · {image.label}</span>
              </div>
            )}
          </div>

          <p className="fine-print puzzle-hint">
            <Icon name="i-info" /> Consejo: empieza por las esquinas y los bordes. Puedes usar «Ver imagen de referencia»
            cuando lo necesites; el cronómetro sigue avanzando.
          </p>
        </div>
      )}

      {phase === 'done' && lastStats && (
        <GameResult
          meta={META}
          score={lastStats.score}
          result={result}
          icon="i-puzzle"
          headline={lastStats.difficulty === 'Leyenda' ? '¡Nivel Leyenda completado!' : '¡Rompecabezas completado!'}
          message={
            lastStats.difficulty === 'Leyenda'
              ? 'Reconstruiste las 25 piezas de la fotografía. Tu paciencia y tu observación están al nivel de un explorador legendario.'
              : 'Cada pieza encontró su lugar. La imagen del jaguar vuelve a estar completa gracias a tu mirada atenta.'
          }
          stats={[
            { label: 'Nivel', value: `${lastStats.difficulty} (${lastStats.shape})` },
            { label: 'Movimientos', value: lastStats.moves },
            { label: 'Tiempo', value: formatTime(lastStats.seconds) },
            { label: 'Fotografía', value: image.label },
          ]}
          onReplay={() => startGame(difficulty)}
          onExit={onExit}
        />
      )}
    </GameShell>
  );
}
