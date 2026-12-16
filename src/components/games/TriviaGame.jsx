import { useMemo, useState } from 'react';
import { useSite } from '../../context/SiteContext.jsx';
import { GAME_META, YAGUI_ENCOURAGEMENTS } from '../../data/games.js';
import { TRIVIA_QUESTIONS } from '../../data/trivia.js';
import Icon from '../Icon.jsx';
import GameShell, { GameGuide } from './GameShell.jsx';
import GameResult from './GameResult.jsx';

const META = GAME_META.trivia;
const LETTERS = ['A', 'B', 'C', 'D'];
const PRAISE = ['¡Exacto!', '¡Muy bien!', '¡Eso es!', '¡Buena respuesta!'];

export default function TriviaGame({ onExit }) {
  const { rewards, showToast, yagui } = useSite();
  const { recordResult } = rewards;
  const [phase, setPhase] = useState('intro');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const current = TRIVIA_QUESTIONS[index];
  const answered = answers[index];
  const correctCount = useMemo(() => answers.filter((answer) => answer?.correct).length, [answers]);
  const best = rewards.rewards.best.trivia || 0;

  const start = () => {
    setIndex(0);
    setAnswers([]);
    setResult(null);
    setPhase('playing');
    yagui.say(YAGUI_ENCOURAGEMENTS.trivia[0], 'emocionado', { duration: 4600 });
  };

  const choose = (optionIndex) => {
    if (answered) return;
    const correct = optionIndex === current.answer;
    setAnswers((previous) => {
      const next = [...previous];
      next[index] = { selected: optionIndex, correct };
      return next;
    });
    if (correct) {
      yagui.say(`${PRAISE[index % PRAISE.length]} ${current.explain}`, 'emocionado', { duration: 4200 });
    } else {
      yagui.say('Casi. Lee la explicación con calma y sigue adelante. ¡Puedes con la siguiente!', 'pensativo', { duration: 3800 });
    }
  };

  const finish = () => {
    const finalCorrect = answers.filter((answer) => answer?.correct).length;
    const score = finalCorrect * 10;
    const res = recordResult('trivia', { score, meta: { perfect: finalCorrect === TRIVIA_QUESTIONS.length, correct: finalCorrect } });
    setResult(res);
    setPhase('done');
    if (res?.newBadges?.length) {
      res.newBadges.forEach((badge) => showToast(`¡Nueva insignia: ${badge.name}!`, badge.icon));
    }
    yagui.say(
      finalCorrect === TRIVIA_QUESTIONS.length
        ? '¡Perfecto! Conoces al jaguar como un verdadero guardián de la selva.'
        : finalCorrect >= 7
          ? '¡Gran trabajo, explorador! Cada respuesta te acerca a proteger al jaguar.'
          : 'Buen intento. Vuelve a jugar y descubre más secretos del jaguar.',
      finalCorrect >= 7 ? 'emocionado' : 'pensativo',
      { duration: 5600 }
    );
  };

  const next = () => {
    if (index + 1 >= TRIVIA_QUESTIONS.length) finish();
    else setIndex((value) => value + 1);
  };

  const hud = phase === 'playing' ? (
    <>
      <span className="game-hud__item"><small>Pregunta</small><strong>{index + 1}<span> / {TRIVIA_QUESTIONS.length}</span></strong></span>
      <span className="game-hud__item"><small>Aciertos</small><strong>{correctCount} · {correctCount * 10} pts</strong></span>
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
            <h4>¿Cuánto sabes del guardián de la selva?</h4>
            <p>
              Diez preguntas de opción múltiple sobre el hábitat, la alimentación, el comportamiento y las amenazas
              del jaguar. Después de cada respuesta verás si acertaste y una explicación breve.
            </p>
            <ul className="game-rules">
              <li><Icon name="i-check" /> Cada respuesta correcta suma <strong>10 puntos</strong> (máximo 100).</li>
              <li><Icon name="i-check" /> Las respuestas incorrectas no restan, pero revelan la respuesta correcta.</li>
              <li><Icon name="i-check" /> Puedes repetir la trivia para mejorar tu récord personal.</li>
              <li><Icon name="i-check" /> Acierta las 10 para ganar la insignia <strong>Mente curiosa</strong>.</li>
            </ul>
            <div className="game-intro__actions">
              <button type="button" className="btn btn--gold" onClick={start}>
                <Icon name="i-play" /> ¡Empezar trivia!
              </button>
              <span className="game-intro__meta"><Icon name="i-clock" /> {META.duration} · {META.difficulty} · {META.scoreNote}</span>
            </div>
          </div>
          <GameGuide text={YAGUI_ENCOURAGEMENTS.trivia[0]} mood="feliz" />
        </div>
      )}

      {phase === 'playing' && current && (
        <div className="trivia-game">
          <div className="trivia-progress" aria-hidden="true">
            <span style={{ width: `${((index + (answered ? 1 : 0)) / TRIVIA_QUESTIONS.length) * 100}%` }} />
          </div>
          <div className="trivia-head">
            <span className="eyebrow-chip"><Icon name="i-bulb" /> Pregunta {index + 1} de {TRIVIA_QUESTIONS.length}</span>
            <span className="trivia-topic">{current.topic}</span>
          </div>
          <h4 className="trivia-question">{current.question}</h4>

          <div className="trivia-options" role="group" aria-label="Opciones de respuesta">
            {current.options.map((option, optionIndex) => {
              const isSelected = answered?.selected === optionIndex;
              const isAnswer = optionIndex === current.answer;
              let stateClass = '';
              if (answered) {
                if (isAnswer) stateClass = ' is-correct';
                else if (isSelected) stateClass = ' is-wrong';
                else stateClass = ' is-muted';
              }
              return (
                <button
                  key={option}
                  type="button"
                  className={`trivia-option${stateClass}`}
                  disabled={Boolean(answered)}
                  onClick={() => choose(optionIndex)}
                >
                  <span className="trivia-option__key">{LETTERS[optionIndex]}</span>
                  <span className="trivia-option__text">{option}</span>
                  {answered && isAnswer && <Icon name="i-check" />}
                  {answered && isSelected && !isAnswer && <Icon name="i-close" />}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className={`trivia-feedback${answered.correct ? ' is-correct' : ' is-wrong'}`} role="status" aria-live="polite">
              <div className="trivia-feedback__head">
                <span className="trivia-feedback__icon"><Icon name={answered.correct ? 'i-check' : 'i-info'} /></span>
                <strong>{answered.correct ? '¡Respuesta correcta! +10 pts' : 'Respuesta incorrecta'}</strong>
              </div>
              <p><strong>Explicación:</strong> {current.explain}</p>
              {!answered.correct && (
                <p className="trivia-feedback__right">
                  La respuesta correcta era <strong>{LETTERS[current.answer]}. {current.options[current.answer]}</strong>
                </p>
              )}
            </div>
          )}

          <div className="trivia-foot">
            <span className="trivia-foot__hint">
              {answered ? (answered.correct ? '¡Sigue así, explorador!' : 'Equivocarse también enseña: recuerda la explicación.') : 'Elige una opción para responder.'}
            </span>
            <button type="button" className="btn btn--gold" onClick={next} disabled={!answered}>
              {index + 1 >= TRIVIA_QUESTIONS.length ? 'Ver mi resultado' : 'Siguiente pregunta'} <Icon name="i-arrow" />
            </button>
          </div>
        </div>
      )}

      {phase === 'done' && (
        <GameResult
          meta={META}
          score={correctCount * 10}
          result={result}
          headline={
            correctCount === TRIVIA_QUESTIONS.length
              ? '¡Trivia perfecta!'
              : correctCount >= 7
                ? '¡Gran conocimiento salvaje!'
                : '¡Buen intento, explorador!'
          }
          message={
            correctCount === TRIVIA_QUESTIONS.length
              ? 'Respondiste las 10 preguntas correctamente. Eres oficialmente un conocedor del jaguar: comparte lo que sabes y ayuda a proteger su hogar.'
              : correctCount >= 7
                ? 'Conoces muy bien al jaguar y su bosque. Repasa las respuestas que fallaron y vuelve a intentarlo para alcanzar la perfección.'
                : 'Cada error es una pista nueva. Vuelve a jugar con calma, lee las explicaciones y descubre más secretos de la selva.'
          }
          stats={[
            { label: 'Respuestas correctas', value: `${correctCount} / ${TRIVIA_QUESTIONS.length}` },
            { label: 'Puntuación', value: `${correctCount * 10} pts` },
            { label: 'Récord anterior', value: `${result?.previousBest ?? best} pts` },
            { label: 'Récord actual', value: `${result?.best ?? best} pts` },
          ]}
          icon={correctCount === TRIVIA_QUESTIONS.length ? 'i-medal' : 'i-bulb'}
          onReplay={start}
          onExit={onExit}
        />
      )}
    </GameShell>
  );
}
