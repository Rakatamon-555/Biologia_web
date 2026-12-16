import Icon from './Icon.jsx';

const waveBars = Array.from({ length: 42 }, (_, i) => {
  const center = Math.abs((i - 41 / 2) / (41 / 2));
  const envelope = 0.35 + 0.65 * (1 - center * center);
  const height = Math.round((8 + envelope * (18 + 14 * Math.abs(Math.sin(i * 0.55)))) * 10) / 10;
  return {
    height,
    delay: `${(-i * 0.04).toFixed(2)}s`,
    index: i,
  };
});

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__media" aria-hidden="true">
        <img src="/assets/jaguar-river-aerial.jpg" alt="" fetchPriority="high" />
      </div>
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <svg className="hero__leaf hero__leaf--one" viewBox="0 0 220 420" aria-hidden="true">
        <path d="M190 10C60 95 20 235 45 410M125 75c30 0 55-15 70-40M100 135c35 5 65-8 90-38M80 205c40 3 72-12 98-45M66 280c36 0 65-15 85-45M56 350c27-2 50-14 68-36" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <svg className="hero__leaf hero__leaf--two" viewBox="0 0 180 320" aria-hidden="true">
        <path d="M10 310C15 180 55 80 165 15M55 250c18-6 30-20 38-42M72 200c22-6 38-22 48-50M92 148c22-8 35-25 43-52" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--light"><span className="eyebrow__pulse" /> Tecnología para la vida silvestre</p>
          <h1 className="hero__title">Protegiendo al <em>guardián</em> de nuestros bosques.</h1>
          <p className="hero__lead">YAGUARÍ une tecnología, ciencia y conciencia ciudadana para conocer al jaguar silvestre del Ecuador, cuidar su hogar y decidir mejor por la biodiversidad.</p>
          <div className="hero__actions">
            <a href="#jaguar" className="btn btn--gold btn--lg">
              Conoce al jaguar
              <Icon name="i-arrow" />
            </a>
            <a href="#juegos" className="btn btn--ghost btn--lg">
              <span className="play-dot" aria-hidden="true"><Icon name="i-sparkles" /></span>
              Aprende jugando
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-label="Resumen visual de la especie y del sistema">
          <article className="glass-card species-card">
            <div className="species-card__top">
              <span className="chip chip--gold">Especie focal</span>
              <Icon name="i-paw" className="icon--paw" />
            </div>
            <div className="species-card__body">
              <span className="latin">Panthera onca</span>
              <h2>Jaguar</h2>
              <p>El felino más grande de América y el guardián de la Amazonía.</p>
            </div>
            <div className="species-card__status">
              <span><i className="status-dot" /> Estado global</span>
              <strong>Casi amenazado</strong>
            </div>
          </article>

          <article className="glass-card signal-card">
            <div className="signal-card__head">
              <span><Icon name="i-wave" /> Señal bioacústica</span>
              <span className="demo-tag">Demo</span>
            </div>
            <div className="signal-wave" id="heroWave" aria-hidden="true">
              {waveBars.map((bar) => (
                <span
                  key={bar.index}
                  style={{
                    height: `${bar.height}px`,
                    animationDelay: bar.delay,
                    '--i': bar.index,
                  }}
                />
              ))}
            </div>
            <div className="signal-card__foot">
              <span>Monitoreo no invasivo</span>
              <strong>40 – 120 Hz</strong>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
