import Icon from '../Icon.jsx';
import YaguiMascot from '../yagui/YaguiMascot.jsx';

export function GameGuide({ text, mood = 'feliz' }) {
  return (
    <div className="game-guide">
      <YaguiMascot mood={mood} className="game-guide__mascot" />
      <div className="game-guide__bubble">
        <span><Icon name="i-paw" /> Yagui te acompaña</span>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default function GameShell({ meta, onExit, hud, children }) {
  return (
    <div className="game-shell">
      <header className="game-shell__head">
        <button type="button" className="game-back" onClick={onExit}>
          <Icon name="i-arrow" style={{ transform: 'rotate(180deg)' }} /> Todos los juegos
        </button>
        <div className="game-shell__title">
          <span className="game-shell__icon"><Icon name={meta.icon} /></span>
          <div>
            <span className="game-shell__eyebrow">Juego {meta.order} · {meta.eyebrow}</span>
            <h3>{meta.title}</h3>
          </div>
        </div>
        <div className="game-shell__hud">{hud}</div>
      </header>
      <div className="game-shell__body">{children}</div>
    </div>
  );
}
