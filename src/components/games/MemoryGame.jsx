import { useCallback, useEffect, useRef, useState } from 'react';
import { useSite } from '../../context/SiteContext.jsx';
import { GAME_META, YAGUI_ENCOURAGEMENTS } from '../../data/games.js';
import { ANIMALS, MEMORY_ANIMALS } from '../../data/animals.js';
import { clamp, pad2, shuffle } from '../../utils/storage.js';
import Icon from '../Icon.jsx';
import GameShell, { GameGuide } from './GameShell.jsx';
import GameResult from './GameResult.jsx';

const META = GAME_META.memory;
const TOTAL_PAIRS = MEMORY_ANIMALS.length;
const formatTime = (total) => `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`;

function buildDeck() {
  const cards = MEMORY_ANIMALS.flatMap((animalId) => [
    { uid: `${animalId}-a`, animalId },
    { uid: `${animalId}-b`, animalId },
  ]);
  return shuffle(cards);
}

function AnimalFace({ animal }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="memory-animal">
      {failed ? (
        <span className="memory-animal__emoji" aria-hidden="true">{animal.emoji}</span>
      ) : (
        <img
          src={animal.image}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}

export function scoreMemory(moves, seconds) {
  const extraMoves = Math.max(0, moves - 10);
  const timePenalty = Math.max(0, seconds - 60) * 0.35;
  return clamp(Math.round(100 - extraMoves * 3 - timePenalty), 30, 100);
}

export default function MemoryGame({ onExit }) {
  const { rewards, showToast, yagui } = useSite();
  const { recordResult } = rewards;

  const [phase, setPhase] = useState('intro');
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [locked, setLocked] = useState(false);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [result, setResult] = useState(null);
  const [finalStats, setFinalStats] = useState(null);

  const timeoutRef = useRef(0);
  const secondsRef = useRef(0);
  const best = rewards.rewards.best.memory || 0;

  useEffect(() => {
    secondsRef.current = seconds;
  }, [seconds]);

  useEffect(() => {
    if (phase !== 'playing') return undefined;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  const finishGame = useCallback(
    (finalMoves, finalSeconds) => {
      const score = scoreMemory(finalMoves, finalSeconds);
      const res = recordResult('memory', { score, meta: { moves: finalMoves, seconds: finalSeconds } });
      setResult(res);
      setFinalStats({ moves: finalMoves, seconds: finalSeconds, score });
      setPhase('done');
      if (res?.newBadges?.length) {
        res.newBadges.forEach((badge) => showToast(`¡Nueva insignia: ${badge.name}!`, badge.icon));
      }
      yagui.say(
        finalMoves <= 12
          ? '¡Reflejos de colibrí! Encontraste todas las parejas casi sin dudar. ¡Tu memoria es asombrosa!'
          : '¡Excelente memoria, explorador! Ya conoces a los animales que comparten el hogar del jaguar.',
        'emocionado',
        { duration: 5400 }
      );
    },
    [recordResult, showToast, yagui]
  );

  const start = () => {
    window.clearTimeout(timeoutRef.current);
    setCards(buildDeck());
    setFlipped([]);
    setMatched([]);
    setLocked(false);
    setMoves(0);
    setSeconds(0);
    secondsRef.current = 0;
    setResult(null);
    setFinalStats(null);
    setPhase('playing');
    const tips = YAGUI_ENCOURAGEMENTS.memory;
    yagui.say(tips[Math.floor(Math.random() * tips.length)], 'emocionado', { duration: 4800 });
  };

  const flip = (index) => {
    if (phase !== 'playing' || locked) return;
    const card = cards[index];
    if (!card || flipped.includes(index) || matched.includes(card.uid)) return;

    if (flipped.length === 0) {
      setFlipped([index]);
      return;
    }

    const firstIndex = flipped[0];
    const firstCard = cards[firstIndex];
    if (!firstCard || firstIndex === index) return;

    const nextMoves = moves + 1;
    setFlipped([firstIndex, index]);
    setMoves(nextMoves);
    setLocked(true);

    if (firstCard.animalId === card.animalId) {
      timeoutRef.current = window.setTimeout(() => {
        const nextMatched = [...matched, firstCard.uid, card.uid];
        setMatched(nextMatched);
        setFlipped([]);
        setLocked(false);
        if (nextMatched.length === cards.length) {
          finishGame(nextMoves, secondsRef.current);
        }
      }, 480);
    } else {
      timeoutRef.current = window.setTimeout(() => {
        setFlipped([]);
        setLocked(false);
      }, 880);
    }
  };

  const pairsFound = matched.length / 2;
  const accuracy = moves > 0 ? Math.round((pairsFound / moves) * 100) : 0;

  const hud = phase === 'playing' ? (
    <>
      <span className="game-hud__item"><small>Parejas</small><strong>{pairsFound}<span> / {TOTAL_PAIRS}</span></strong></span>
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
            <h4>Encuentra las 8 parejas de la selva amazónica</h4>
            <p>
              Las cartas están boca abajo. Voltea dos por turno: si muestran el mismo animal, la pareja queda
              descubierta; si no, se vuelven a ocultar. Memoriza dónde está cada especie y completa el tablero.
            </p>

            <div className="memory-preview" aria-label="Animales que aparecen en el juego">
              {MEMORY_ANIMALS.map((animalId) => {
                const animal = ANIMALS[animalId];
                return (
                  <div className="memory-preview__item" key={animalId}>
                    <AnimalFace animal={animal} />
                    <span>{animal.name}</span>
                  </div>
                );
              })}
            </div>

            <ul className="game-rules">
              <li><Icon name="i-check" /> Cada par de cartas volteadas cuenta como <strong>un movimiento</strong>.</li>
              <li><Icon name="i-check" /> La puntuación premia la precisión: menos movimientos y menos tiempo, más puntos.</li>
              <li><Icon name="i-check" /> Consigue las 8 parejas en <strong>12 movimientos o menos</strong> para ganar «Reflejo de colibrí».</li>
              <li><Icon name="i-check" /> Puedes jugar todas las veces que quieras para mejorar tu récord.</li>
            </ul>

            <div className="game-intro__actions">
              <button type="button" className="btn btn--gold" onClick={start}>
                <Icon name="i-grid" /> ¡Comenzar expedición!
              </button>
              <span className="game-intro__meta"><Icon name="i-clock" /> {META.duration} · {META.difficulty} · {META.scoreNote}</span>
            </div>
          </div>
          <GameGuide text={YAGUI_ENCOURAGEMENTS.memory[0]} mood="feliz" />
        </div>
      )}

      {phase === 'playing' && (
        <div className="memory-game">
          <div className="memory-topline">
            <p>
              <Icon name="i-bulb" />
              {locked
                ? 'Observa bien las cartas y recuerda su lugar…'
                : flipped.length === 1
                  ? 'Muy bien: elige una segunda carta para buscar su pareja.'
                  : 'Elige dos cartas para descubrir una pareja de animales.'}
            </p>
            <span className="mini-tag">{TOTAL_PAIRS} parejas · {TOTAL_PAIRS * 2} cartas</span>
          </div>

          <div className="memory-board" role="group" aria-label="Tablero de memoria: 16 cartas de animales amazónicos">
            {cards.map((card, index) => {
              const animal = ANIMALS[card.animalId];
              const isMatched = matched.includes(card.uid);
              const isFaceUp = flipped.includes(index) || isMatched;
              return (
                <button
                  key={card.uid}
                  type="button"
                  className={`memory-card${isFaceUp ? ' is-flipped' : ''}${isMatched ? ' is-matched' : ''}`}
                  onClick={() => flip(index)}
                  disabled={isMatched || phase !== 'playing'}
                  aria-label={isFaceUp ? `${animal.name}${isMatched ? ', pareja encontrada' : ''}` : `Carta boca abajo, posición ${index + 1}`}
                  aria-pressed={isFaceUp}
                >
                  <span className="memory-card__inner">
                    <span className="memory-card__face memory-card__back" aria-hidden="true">
                      <Icon name="i-paw" />
                      <i>YAGUARÍ</i>
                    </span>
                    <span className="memory-card__face memory-card__front">
                      <AnimalFace animal={animal} />
                      <span className="memory-card__name">{animal.name}</span>
                      {isMatched && <span className="memory-card__check" aria-hidden="true"><Icon name="i-check" /></span>}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <p className="fine-print memory-hint">
            <Icon name="i-info" /> Las fotografías son de referencia educativa. Los nombres de cada animal aparecen
            cuando descubres la carta.
          </p>
        </div>
      )}

      {phase === 'done' && finalStats && (
        <GameResult
          meta={META}
          score={finalStats.score}
          result={result}
          icon="i-heart"
          headline={finalStats.moves <= 12 ? '¡Reflejos de colibrí!' : '¡Memoria de la selva completada!'}
          message={
            finalStats.moves <= 12
              ? `Encontraste las ${TOTAL_PAIRS} parejas en solo ${finalStats.moves} movimientos. Tu memoria es rápida y precisa: los animales de la selva ya no tienen secretos para ti.`
              : `Encontraste las ${TOTAL_PAIRS} parejas de animales que comparten el hogar del jaguar. Con práctica y atención puedes lograrlo en menos movimientos y ganar más puntos.`
          }
          stats={[
            { label: 'Parejas encontradas', value: `${TOTAL_PAIRS} / ${TOTAL_PAIRS}` },
            { label: 'Movimientos', value: finalStats.moves },
            { label: 'Tiempo', value: formatTime(finalStats.seconds) },
            { label: 'Precisión', value: `${accuracy} %` },
          ]}
          onReplay={start}
          onExit={onExit}
        />
      )}
    </GameShell>
  );
}
