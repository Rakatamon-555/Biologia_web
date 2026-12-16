export const GAME_IDS = ['trivia', 'puzzle', 'memory', 'mission'];

export const GAME_META = {
  trivia: {
    id: 'trivia',
    order: '01',
    title: 'Trivia del Jaguar',
    shortTitle: 'Trivia',
    eyebrow: 'Conocimiento salvaje',
    description:
      'Responde 10 preguntas sobre alimentación, hábitat, comportamiento y amenazas. Descubre por qué cada respuesta importa para proteger al jaguar.',
    icon: 'i-bulb',
    duration: '3–5 min',
    difficulty: 'Todas las edades',
    maxScore: 100,
    scoreNote: '10 pts por respuesta correcta',
    color: 'gold',
  },
  puzzle: {
    id: 'puzzle',
    order: '02',
    title: 'Rompecabezas Salvaje',
    shortTitle: 'Rompecabezas',
    eyebrow: 'Observación y paciencia',
    description:
      'Intercambia las piezas —tócalas o arrástralas— y reconstruye la fotografía de un jaguar. Elige entre tres niveles de dificultad.',
    icon: 'i-puzzle',
    duration: '4–10 min',
    difficulty: '3 niveles',
    maxScore: 100,
    scoreNote: 'Fácil 70 · Medio 90 · Leyenda 100',
    color: 'forest',
  },
  memory: {
    id: 'memory',
    order: '03',
    title: 'Memoria de la Selva',
    shortTitle: 'Memoria',
    eyebrow: 'Agilidad y concentración',
    description:
      'Encuentra las 8 parejas de animales de la Amazonía ecuatoriana. Cada movimiento y cada segundo cuentan para tu puntuación final.',
    icon: 'i-grid',
    duration: '2–6 min',
    difficulty: '8 parejas',
    maxScore: 100,
    scoreNote: 'Precisión y velocidad',
    color: 'beige',
  },
  mission: {
    id: 'mission',
    order: '04',
    title: 'Misión: Salvar la Selva',
    shortTitle: 'Misión',
    eyebrow: 'Decisiones que dejan huella',
    description:
      'Acompaña a una brigada juvenil en la Amazonía y toma decisiones frente a situaciones ambientales reales. Tus elecciones cambian la historia y el final.',
    icon: 'i-compass',
    duration: '5–8 min',
    difficulty: '6 decisiones',
    maxScore: 100,
    scoreNote: 'Tus puntos de conservación',
    color: 'earth',
  },
};

export const BADGES = [
  {
    id: 'primera-huella',
    name: 'Primera huella',
    description: 'Completa tu primer juego.',
    icon: 'i-paw',
    check: (state) => GAME_IDS.reduce((sum, id) => sum + state.plays[id], 0) >= 1,
  },
  {
    id: 'explorador-selva',
    name: 'Explorador de la selva',
    description: 'Completa las tres paradas de la expedición virtual por el hábitat del jaguar.',
    icon: 'i-compass',
    check: (state) => (state.explore?.completed?.length || 0) >= 3,
  },
  {
    id: 'amigo-biodiversidad',
    name: 'Amigo de la biodiversidad',
    description: 'Descubre 6 especies que comparten el hábitat con el jaguar durante la expedición.',
    icon: 'i-heart',
    check: (state) => (state.explore?.species?.length || 0) >= 6,
  },
  {
    id: 'guardian-jaguar',
    name: 'Guardián del jaguar',
    description: 'Completa la Misión: salvar la selva y reúne 250 puntos o más.',
    icon: 'i-shield',
    check: (state) => state.plays.mission >= 1 && GAME_IDS.reduce((sum, id) => sum + state.best[id], 0) + (state.explore?.points || 0) >= 250,
  },
  {
    id: 'mente-curiosa',
    name: 'Mente curiosa',
    description: 'Acierta las 10 preguntas de la trivia.',
    icon: 'i-bulb',
    check: (state, meta) => meta.gameId === 'trivia' && meta.perfect === true,
  },
  {
    id: 'ojo-jaguar',
    name: 'Ojo de jaguar',
    description: 'Completa un rompecabezas.',
    icon: 'i-puzzle',
    check: (state, meta) => meta.gameId === 'puzzle',
  },
  {
    id: 'paciencia-salvaje',
    name: 'Paciencia salvaje',
    description: 'Arma el rompecabezas en nivel Leyenda (5 × 5).',
    icon: 'i-target',
    check: (state, meta) => meta.gameId === 'puzzle' && meta.difficulty === 'dificil',
  },
  {
    id: 'memoria-selva',
    name: 'Memoria de la selva',
    description: 'Encuentra todas las parejas de animales.',
    icon: 'i-heart',
    check: (state, meta) => meta.gameId === 'memory',
  },
  {
    id: 'reflejo-colibri',
    name: 'Reflejo de colibrí',
    description: 'Completa la memoria en 12 movimientos o menos.',
    icon: 'i-sparkles',
    check: (state, meta) => meta.gameId === 'memory' && Number(meta.moves) <= 12,
  },
  {
    id: 'guardian-selva',
    name: 'Guardián de la selva',
    description: 'Alcanza el final «Leyenda viva» en la misión.',
    icon: 'i-shield',
    check: (state, meta) => meta.gameId === 'mission' && meta.endingId === 'leyenda',
  },
  {
    id: 'explorador-completo',
    name: 'Explorador completo',
    description: 'Juega los cuatro juegos al menos una vez.',
    icon: 'i-trophy',
    check: (state) => GAME_IDS.every((id) => state.plays[id] >= 1),
  },
  {
    id: 'corazon-300',
    name: 'Corazón de oro',
    description: 'Reúne 300 puntos o más entre juegos y expedición.',
    icon: 'i-medal',
    check: (state) =>
      GAME_IDS.reduce((sum, id) => sum + state.best[id], 0) + (state.explore?.points || 0) >= 300,
  },
];

export const BADGE_MAP = Object.fromEntries(BADGES.map((badge) => [badge.id, badge]));

export const RANKS = [
  { min: 300, title: 'Leyenda de YAGUARÍ', message: '¡Tu huella inspira a toda la selva!' },
  { min: 180, title: 'Guardián del jaguar', message: 'Cada vez cuidas mejor los secretos del bosque.' },
  { min: 80, title: 'Rastreador de selva', message: 'Ya reconoces las pistas que deja el bosque.' },
  { min: 0, title: 'Huella naciente', message: 'Tu aventura apenas comienza. ¡Explora y aprende!' },
];

// Ranking demostrativo: participantes de ejemplo para mostrar cómo funcionaría
// una tabla de posiciones. No son personas reales ni cuentas registradas.
export const DEMO_EXPLORERS = [
  { name: 'Luna', points: 430, badges: 10, note: 'Ejemplo' },
  { name: 'Amaru', points: 380, badges: 9, note: 'Ejemplo' },
  { name: 'Mica', points: 310, badges: 8, note: 'Ejemplo' },
  { name: 'Inti', points: 250, badges: 7, note: 'Ejemplo' },
  { name: 'Nuna', points: 190, badges: 5, note: 'Ejemplo' },
  { name: 'Killa', points: 120, badges: 3, note: 'Ejemplo' },
];

export const YAGUI_TIPS = [
  {
    text: 'Las rosetas del jaguar son como una huella digital: no hay dos individuos con el mismo patrón.',
    mood: 'feliz',
  },
  {
    text: 'Si algún día ves un jaguar en la selva, disfrútalo a distancia y en silencio. Observar sin interferir es la mejor forma de respetarlo.',
    mood: 'pensativo',
  },
  {
    text: 'Los jaguares son grandes nadadores. Los ríos y las riberas con bosque también forman parte de su hogar.',
    mood: 'emocionado',
  },
  {
    text: 'Antes de comprar un recuerdo de madera, pregunta si tiene certificación responsable. Tus decisiones ayudan a mantener los bosques en pie.',
    mood: 'feliz',
  },
  {
    text: 'Cuando compartes lo que aprendes sobre el jaguar, tu voz se convierte en un refugio más para la selva.',
    mood: 'emocionado',
  },
  {
    text: 'La caza de presas naturales como pecaríes y venados también afecta al jaguar: sin alimento, el conflicto crece.',
    mood: 'pensativo',
  },
  {
    text: 'Nunca difundas la ubicación exacta de un animal silvestre. Proteger su paradero es proteger su vida.',
    mood: 'sorprendido',
  },
  {
    text: '¿Sabías que el jaguar es el felino más grande de América? Su mordida es tan fuerte que puede perforar el caparazón de una tortuga.',
    mood: 'emocionado',
  },
  {
    text: 'En Ecuador, la población amazónica del jaguar está En Peligro y la de la costa En Peligro Crítico. ¡Por eso conocerlo y cuidarlo es tan importante!',
    mood: 'pensativo',
  },
  {
    text: 'Los jaguares marcan su territorio con arañazos, orina y vocalizaciones. ¡Son como mensajes dejados en los árboles!',
    mood: 'feliz',
  },
];

export const YAGUI_WELCOME =
  '¡Hola, explorador! Soy Yagui y te acompañaré a descubrir los secretos de la selva';

export const YAGUI_ENCOURAGEMENTS = {
  trivia: [
    '¡Respira hondo y confía en lo que sabes! Lee con calma y disfruta cada pregunta.',
    'Cada respuesta correcta es una pista más para proteger al jaguar. ¡Tú puedes!',
  ],
  puzzle: [
    'Observa primero la imagen completa y luego busca dónde encaja cada pieza. La paciencia es tu superpoder.',
    'No hay prisas: cada pieza que colocas acerca al jaguar a su lugar. ¡Adelante, explorador!',
  ],
  memory: [
    'Presta atención a cada animal y recuerda dónde lo viste. ¡Tu memoria puede con este reto!',
    'Respira, concéntrate y disfruta descubriendo a los habitantes de la selva. ¡Vamos!',
  ],
  mission: [
    'En la selva, cada decisión deja una huella. Piensa con calma y elige lo que más cuide al jaguar y a su hogar.',
    'No busques la respuesta fácil: busca la que protege a la naturaleza y a las personas. ¡Confío en ti!',
  ],
};

export const GAME_ORDER = GAME_IDS;
