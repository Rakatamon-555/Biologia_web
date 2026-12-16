import Icon from '../Icon.jsx';

export default function GameResult({
  meta,
  score,
  result,
  headline,
  message,
  stats = [],
  onReplay,
  onExit,
  icon = 'i-trophy',
  children,
}) {
  return (
    <div className="game-result" role="status" aria-live="polite">
      <div className="game-result__burst" aria-hidden="true"><Icon name={icon} /></div>
      <span className="panel-kicker">Resultado · {meta.title}</span>
      <h3>{headline}</h3>
      <p className="game-result__message">{message}</p>

      <div className="game-result__score">
        <div className="game-result__ring" style={{ '--score': `${Math.max(0, Math.min(100, score))}%` }} role="img" aria-label={`Puntuación: ${score} de 100`}>
          <span>
            <strong>{score}</strong>
            <small>de 100 pts</small>
          </span>
        </div>
        <div className="game-result__detail">
          {stats.map((stat) => (
            <div key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
          ))}
        </div>
      </div>

      {result && (
        <p className="game-result__record">
          {result.gained > 0 ? (
            <><Icon name="i-sparkles" /> ¡Nuevo récord! Sumaste +{result.gained} pts a tu huella de explorador.</>
          ) : (
            <><Icon name="i-check" /> Tu récord personal en este juego sigue en {result.best} pts.</>
          )}
        </p>
      )}

      {result?.newBadges?.length > 0 && (
        <div className="game-result__badges">
          <span className="panel-kicker">Nuevas insignias</span>
          <div>
            {result.newBadges.map((badge) => (
              <span className="game-result__badge" key={badge.id}>
                <Icon name={badge.icon} /> {badge.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {children}

      <div className="game-result__actions">
        <button type="button" className="btn btn--gold" onClick={onReplay}>
          <Icon name="i-rotate" /> Jugar de nuevo
        </button>
        <button type="button" className="btn btn--outline" onClick={onExit}>
          <Icon name="i-grid" /> Todos los juegos
        </button>
      </div>
    </div>
  );
}
