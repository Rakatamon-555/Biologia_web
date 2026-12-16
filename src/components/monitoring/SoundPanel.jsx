import { useEffect, useRef, useState } from 'react';
import { useSite } from '../../context/SiteContext.jsx';
import { clamp, pad2 } from '../../utils/storage.js';
import Icon from '../Icon.jsx';

const SOUND_DURATION = 6;
const SPECTRO_COUNT = 56;
const WAVE_COUNT = 68;

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function signalEnvelope(x) {
  const centers = [0.16, 0.38, 0.58, 0.8];
  const widths = [0.05, 0.068, 0.058, 0.072];
  return centers.reduce((best, center, index) => {
    const value = Math.exp(-(((x - center) / widths[index]) ** 2));
    return Math.max(best, value);
  }, 0);
}

function buildSpectroBase() {
  const rng = seededRandom(2026);
  const spectro = [];
  for (let i = 0; i < SPECTRO_COUNT; i += 1) {
    const x = i / (SPECTRO_COUNT - 1);
    const envelope = signalEnvelope(x);
    const rumble = 7 * Math.exp(-(((x - 0.3) / 0.28) ** 2));
    const height = clamp(9 + envelope * 68 + rumble + rng() * 7, 8, 96);
    const opacity = clamp(0.34 + height / 150, 0.3, 0.95);
    spectro.push({ height, opacity });
  }
  return spectro;
}

function buildWaveBase() {
  const rng = seededRandom(2026);
  for (let i = 0; i < SPECTRO_COUNT; i += 1) rng();
  const wave = [];
  for (let i = 0; i < WAVE_COUNT; i += 1) {
    const x = i / (WAVE_COUNT - 1);
    const envelope = signalEnvelope(x);
    const grain = 0.52 + 0.48 * Math.abs(Math.sin(x * 118 + 0.6));
    wave.push(clamp(6 + envelope * grain * 86 + rng() * 6, 5, 100));
  }
  return wave;
}

const SPECTRO_BASE = buildSpectroBase();
const WAVE_BASE = buildWaveBase();

function createSynth() {
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;

  let ctx;
  try {
    ctx = new AudioCtor();
  } catch {
    return null;
  }

  const now = ctx.currentTime;
  const duration = SOUND_DURATION;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.26, now + 0.4);
  master.gain.setValueAtTime(0.26, now + duration - 1);
  master.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  master.connect(ctx.destination);

  const pulse = ctx.createGain();
  pulse.gain.setValueAtTime(0.22, now);
  pulse.connect(master);

  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.setValueAtTime(250, now);
  lowpass.Q.value = 3;
  lowpass.connect(pulse);

  const am = ctx.createGain();
  am.gain.value = 0.55;
  am.connect(lowpass);

  const amLfo = ctx.createOscillator();
  amLfo.type = 'sawtooth';
  amLfo.frequency.value = 23;
  const amDepth = ctx.createGain();
  amDepth.gain.value = 0.36;
  amLfo.connect(amDepth);
  amDepth.connect(am.gain);

  const osc1 = ctx.createOscillator();
  osc1.type = 'sawtooth';
  osc1.frequency.setValueAtTime(76, now);
  osc1.frequency.exponentialRampToValueAtTime(50, now + 1.3);
  osc1.frequency.exponentialRampToValueAtTime(82, now + 2.7);
  osc1.frequency.exponentialRampToValueAtTime(47, now + 3.9);
  osc1.frequency.exponentialRampToValueAtTime(66, now + 5.2);
  osc1.frequency.exponentialRampToValueAtTime(52, now + duration);
  const gain1 = ctx.createGain();
  gain1.gain.value = 0.62;
  osc1.connect(gain1);
  gain1.connect(am);

  const osc2 = ctx.createOscillator();
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(114, now);
  osc2.frequency.exponentialRampToValueAtTime(75, now + 1.3);
  osc2.frequency.exponentialRampToValueAtTime(123, now + 2.7);
  osc2.frequency.exponentialRampToValueAtTime(70, now + 3.9);
  osc2.frequency.exponentialRampToValueAtTime(99, now + 5.2);
  osc2.frequency.exponentialRampToValueAtTime(78, now + duration);
  const gain2 = ctx.createGain();
  gain2.gain.value = 0.3;
  osc2.connect(gain2);
  gain2.connect(am);

  const wobble = ctx.createOscillator();
  wobble.frequency.value = 5.4;
  const wobbleGain = ctx.createGain();
  wobbleGain.gain.value = 3.6;
  wobble.connect(wobbleGain);
  wobbleGain.connect(osc1.frequency);
  wobbleGain.connect(osc2.frequency);

  // Ruido marrón filtrado: textura de aliento, no una grabación de campo.
  const noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  let lastSample = 0;
  for (let i = 0; i < noiseData.length; i += 1) {
    const white = Math.random() * 2 - 1;
    lastSample = (lastSample + 0.02 * white) / 1.02;
    noiseData[i] = lastSample * 3.2;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.value = 160;
  noiseFilter.Q.value = 0.7;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.5;
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(am);

  [0.18, 0.42, 0.62, 0.82].forEach((fraction) => {
    const center = now + fraction * duration;
    const riseStart = Math.max(now, center - 0.32);
    pulse.gain.setValueAtTime(0.2, riseStart);
    pulse.gain.linearRampToValueAtTime(1, center);
    pulse.gain.linearRampToValueAtTime(0.24, center + 0.55);

    lowpass.frequency.setValueAtTime(240, riseStart);
    lowpass.frequency.linearRampToValueAtTime(520, center);
    lowpass.frequency.linearRampToValueAtTime(220, center + 0.6);
  });

  const sources = [osc1, osc2, amLfo, wobble, noise];
  sources.forEach((source) => {
    source.start(now);
    source.stop(now + duration + 0.05);
  });

  return { ctx, sources };
}

export default function SoundPanel({ active }) {
  const { showToast } = useSite();
  const [isPlaying, setIsPlaying] = useState(false);
  const [analysis, setAnalysis] = useState('idle');

  const spectroRefs = useRef([]);
  const waveRefs = useRef([]);
  const playheadRef = useRef(null);
  const progressRef = useRef(null);
  const timeRef = useRef(null);
  const soundVisualRef = useRef(null);

  const ss = useRef({
    ctx: null,
    status: 'idle',
    base: 0,
    segStart: 0,
    elapsed: 0,
    raf: 0,
    finishTimer: 0,
    analysisTimer: 0,
    lastPaint: 0,
    playedBars: 0,
    warnedNoAudio: false,
  });

  const restoreSpectrogram = () => {
    spectroRefs.current.forEach((span, index) => {
      if (!span) return;
      const base = SPECTRO_BASE[index];
      span.style.setProperty('--h', `${base.height.toFixed(1)}%`);
      span.style.setProperty('--o', base.opacity.toFixed(2));
    });
  };

  const paintSpectrogram = (elapsed) => {
    const phase = elapsed * 2.4;
    spectroRefs.current.forEach((span, index) => {
      if (!span) return;
      const base = SPECTRO_BASE[index];
      const factor = 0.74 + 0.26 * Math.sin(phase * 3.1 + index * 0.55);
      const shimmer = 6 * Math.sin(phase * 5.3 + index * 1.7);
      const height = clamp(base.height * factor + shimmer, 6, 98);
      const opacity = clamp(base.opacity * (0.72 + 0.28 * Math.abs(Math.sin(phase * 1.7 + index * 0.3))), 0.2, 1);
      span.style.setProperty('--h', `${height.toFixed(1)}%`);
      span.style.setProperty('--o', opacity.toFixed(2));
    });
  };

  const updateSoundUI = (elapsed, { animate = false } = {}) => {
    const state = ss.current;
    const progress = clamp(elapsed / SOUND_DURATION, 0, 1);
    if (progressRef.current) progressRef.current.style.width = `${(progress * 100).toFixed(2)}%`;
    if (timeRef.current) timeRef.current.textContent = `00:${pad2(clamp(Math.floor(elapsed), 0, SOUND_DURATION))}`;

    if (playheadRef.current && soundVisualRef.current) {
      const usable = Math.max(0, soundVisualRef.current.clientWidth - 20);
      playheadRef.current.style.left = `${(10 + usable * progress).toFixed(1)}px`;
    }

    const played = Math.round(progress * WAVE_BASE.length);
    if (played !== state.playedBars) {
      const from = Math.min(played, state.playedBars);
      const to = Math.max(played, state.playedBars);
      for (let i = from; i < to; i += 1) {
        waveRefs.current[i]?.classList.toggle('is-played', i < played);
      }
      state.playedBars = played;
    }

    if (animate) {
      const now = performance.now();
      if (now - state.lastPaint > 95) {
        paintSpectrogram(elapsed);
        state.lastPaint = now;
      }
    }
  };

  const destroySynth = () => {
    const state = ss.current;
    if (state.ctx) {
      try {
        state.ctx.close();
      } catch {
        /* El contexto ya estaba cerrado. */
      }
      state.ctx = null;
    }
  };

  const finishSound = () => {
    const state = ss.current;
    window.cancelAnimationFrame(state.raf);
    state.raf = 0;
    window.clearTimeout(state.analysisTimer);
    state.status = 'finishing';
    state.elapsed = SOUND_DURATION;
    updateSoundUI(SOUND_DURATION);
    setIsPlaying(false);
    destroySynth();
    setAnalysis('done');

    window.clearTimeout(state.finishTimer);
    state.finishTimer = window.setTimeout(() => {
      if (state.status !== 'finishing') return;
      state.status = 'idle';
      state.base = 0;
      state.elapsed = 0;
      state.playedBars = 0;
      updateSoundUI(0);
      restoreSpectrogram();
    }, 320);
  };

  const soundTick = (now) => {
    const state = ss.current;
    if (state.status !== 'playing') return;
    const elapsed = Math.min(SOUND_DURATION, state.base + (now - state.segStart) / 1000);
    updateSoundUI(elapsed, { animate: true });
    if (elapsed >= SOUND_DURATION) {
      finishSound();
      return;
    }
    state.raf = window.requestAnimationFrame(soundTick);
  };

  const pauseSound = () => {
    const state = ss.current;
    if (state.status !== 'playing') return;
    const elapsed = Math.min(SOUND_DURATION, state.base + (performance.now() - state.segStart) / 1000);
    state.elapsed = elapsed;
    state.base = elapsed;
    window.cancelAnimationFrame(state.raf);
    state.raf = 0;
    if (state.ctx) {
      try {
        state.ctx.suspend();
      } catch {
        /* El temporizador visual se detiene igualmente. */
      }
    }
    state.status = 'paused';
    setIsPlaying(false);
    updateSoundUI(elapsed);
  };

  const startSound = () => {
    const state = ss.current;
    if (state.status === 'playing') {
      pauseSound();
      return;
    }

    window.clearTimeout(state.finishTimer);

    if (state.status === 'paused') {
      if (state.ctx) {
        try {
          state.ctx.resume();
        } catch {
          /* La animación continúa aunque el audio no responda. */
        }
      }
      state.segStart = performance.now();
      state.status = 'playing';
      setIsPlaying(true);
      state.raf = window.requestAnimationFrame(soundTick);
      return;
    }

    destroySynth();
    const synth = createSynth();
    if (synth) {
      state.ctx = synth.ctx;
    } else if (!state.warnedNoAudio) {
      state.warnedNoAudio = true;
      showToast('Tu navegador no habilitó el audio sintético; verás solo la animación de la señal.', 'i-info');
    }

    state.base = 0;
    state.segStart = performance.now();
    state.elapsed = 0;
    state.playedBars = 0;
    state.lastPaint = 0;
    state.status = 'playing';
    updateSoundUI(0);
    setIsPlaying(true);
    setAnalysis('analyzing');

    window.clearTimeout(state.analysisTimer);
    state.analysisTimer = window.setTimeout(() => {
      if (state.status === 'playing' || state.status === 'paused') setAnalysis('done');
    }, 650);

    state.raf = window.requestAnimationFrame(soundTick);
  };

  const resetSoundAll = () => {
    const state = ss.current;
    const wasActive = state.status !== 'idle';
    window.cancelAnimationFrame(state.raf);
    window.clearTimeout(state.finishTimer);
    window.clearTimeout(state.analysisTimer);
    state.raf = 0;
    destroySynth();
    state.status = 'idle';
    state.base = 0;
    state.elapsed = 0;
    state.playedBars = 0;
    setIsPlaying(false);
    updateSoundUI(0);
    restoreSpectrogram();
    if (wasActive) setAnalysis('idle');
  };

  useEffect(() => {
    if (!active) resetSoundAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && ss.current.status === 'playing') pauseSound();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => {
    const state = ss.current;
    window.cancelAnimationFrame(state.raf);
    window.clearTimeout(state.finishTimer);
    window.clearTimeout(state.analysisTimer);
    destroySynth();
  }, []);

  const isDone = analysis === 'done';

  return (
    <div className="dash-grid dash-grid--sound">
      <div className="sound-card">
        <div className="panel-heading">
          <div><span className="panel-kicker">Muestra de interfaz</span><h4>Análisis del paisaje sonoro</h4></div>
          <span className="pill pill--outline">Audio sintético</span>
        </div>

        <div ref={soundVisualRef} className={`sound-visual${isPlaying ? ' is-playing' : ''}`}>
          <div className="sound-visual__top">
            <span>ESPECTROGRAMA · DEMO</span>
            <span id="soundFrequency">0 – 12 kHz</span>
          </div>
          <div className="spectrogram" id="spectrogram" aria-hidden="true">
            {SPECTRO_BASE.map((bar, index) => (
              <span
                key={index}
                ref={(node) => { spectroRefs.current[index] = node; }}
                style={{ '--h': `${bar.height.toFixed(1)}%`, '--o': bar.opacity.toFixed(2) }}
              />
            ))}
          </div>
          <div className="waveform" id="waveform" aria-hidden="true">
            {WAVE_BASE.map((height, index) => (
              <span
                key={index}
                ref={(node) => { waveRefs.current[index] = node; }}
                style={{ '--h': `${height.toFixed(1)}%` }}
              />
            ))}
          </div>
          <div className="sound-playhead" ref={playheadRef} id="soundPlayhead" aria-hidden="true" />
        </div>

        <div className="sound-controls">
          <button
            className={`round-button${isPlaying ? ' is-playing' : ''}`}
            id="soundPlay"
            type="button"
            aria-label={isPlaying ? 'Pausar audio sintético de demostración' : 'Reproducir audio sintético de demostración'}
            onClick={startSound}
          >
            <Icon name="i-play" className="icon--play" />
            <Icon name="i-pause" className="icon--pause" />
          </button>
          <div className="sound-timeline">
            <div className="sound-timeline__bar"><span ref={progressRef} id="soundProgress" /></div>
            <div className="sound-timeline__labels"><span ref={timeRef} id="soundTime">00:00</span><span>00:06</span></div>
          </div>
          <span className="sound-tag">Sintético</span>
        </div>

        <div className="sound-meta">
          <span><i /> No es una grabación de campo</span>
          <span>Frecuencia baja · demo</span>
        </div>
      </div>

      <div className="dash-stack">
        <div className="analysis-card">
          <div className="panel-heading">
            <div><span className="panel-kicker">Lectura del modelo</span><h4>Clasificación ilustrativa</h4></div>
            <span className="mini-tag" id="analysisStatus">
              {analysis === 'idle' ? 'En espera' : analysis === 'analyzing' ? 'Analizando…' : 'Demo completada'}
            </span>
          </div>
          <div className="analysis-results">
            <div className="analysis-result"><span>Patrón detectado</span><strong id="analysisPattern">{isDone ? 'Vocalización grave' : 'Pulsa reproducir'}</strong></div>
            <div className="analysis-result"><span>Banda frecuencial</span><strong id="analysisBand">{isDone ? '40 – 120 Hz' : '—'}</strong></div>
            <div className="analysis-result"><span>Tipo de señal</span><strong id="analysisType">{isDone ? 'Señal sintética' : '—'}</strong></div>
            <div className="analysis-result"><span>Confianza demo</span><strong id="analysisConfidence">{isDone ? 'Demo · 86 %' : '—'}</strong></div>
          </div>
          <div className={`analysis-bars${isDone ? ' is-analyzed' : ''}`}>
            {[22, 31, 46, 78, 96, 62, 39, 26, 18].map((value, index) => (
              <span key={index} style={{ '--v': `${value}%` }} />
            ))}
          </div>
        </div>
        <div className="callout callout--dark">
          <Icon name="i-info" />
          <div><strong>Una herramienta, no una verdad automática</strong><p>El audio de esta demostración es sintético. En campo, toda clasificación debe ser revisada por especialistas y contrastada con otras fuentes.</p></div>
        </div>
      </div>
    </div>
  );
}
