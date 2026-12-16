export const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'jaguar', label: 'Conoce al jaguar' },
  { id: 'explora', label: 'Expedición virtual' },
  { id: 'monitoreo', label: 'Centro de monitoreo' },
  { id: 'juegos', label: 'Juegos' },
  { id: 'conservacion', label: 'Conservación' },
];

export const MOBILE_ITEMS = [
  { id: 'inicio', label: 'Inicio', hint: 'Portada' },
  { id: 'jaguar', label: 'Conoce al jaguar', hint: 'Especie, cuerpo y hábitat' },
  { id: 'explora', label: 'Expedición virtual', hint: 'Recorrido virtual por Ecuador' },
  { id: 'monitoreo', label: 'Centro de monitoreo', hint: 'Mapa, movimientos, actividad y peligros' },
  { id: 'juegos', label: 'Juegos', hint: 'Trivia, rompecabezas, memoria y misión' },
  { id: 'conservacion', label: 'Conservación', hint: 'Compromisos y cómo reportar' },
];

export const JAGUAR_TABS = [
  {
    key: 'cuerpo',
    label: 'Cuerpo',
    icon: 'i-paw',
    title: 'Un cuerpo hecho para la selva',
    text: 'Cuerpo robusto y musculoso, cabeza ancha y mandíbula poderosa. Su pelaje dorado con rosetas negras es único en cada individuo, como una huella digital. Las garras retráctiles y las patas anchas lo ayudan a trepar, nadar y moverse con sigilo.',
  },
  {
    key: 'dieta',
    label: 'Alimentación',
    icon: 'i-deer',
    title: 'Un depredador oportunista',
    text: 'Prefiere presas grandes y medianas: pecaríes, venados, capibaras y caimanes. Complementa su dieta con armadillos, tortugas, peces y aves. Su mordida es lo bastante fuerte para perforar caparazones y cráneos, una adaptación poco común entre los grandes felinos.',
  },
  {
    key: 'comportamiento',
    label: 'Comportamiento',
    icon: 'i-clock',
    title: 'Solitario, territorial y crepuscular',
    text: 'Vive solo y delimita su territorio con marcas de olor, arañazos y vocalizaciones. Es más activo al amanecer, al atardecer y durante la noche, aunque puede desplazarse de día. Es un excelente nadador y trepador, y descansa en sitios sombreados cerca del agua.',
  },
  {
    key: 'habitat',
    label: 'Hábitat',
    icon: 'i-tree',
    title: 'Bosques con agua, presas y refugio',
    text: 'Necesita cobertura densa, fuentes de agua y suficiente alimento. En Ecuador habita principalmente bosques húmedos amazónicos y de piedemonte; también quedan poblaciones en el Chocó y estribaciones occidentales. La conectividad entre esos bosques es vital para su supervivencia.',
  },
];

export const ROUTES = {
  camaras: {
    id: 'camaras',
    label: 'Cámaras trampa',
    distance: '4,2',
    points: 5,
    duration: 6200,
    log: [
      { time: '18:40', title: 'Inicio del recorrido', text: 'Cerca del borde de bosque y una fuente de agua.' },
      { time: '19:15', title: 'Cruce de cañada', text: 'Paso por un corredor natural de vegetación.' },
      { time: '20:05', title: 'Marcaje territorial', text: 'Registro hipotético de un punto de marca.' },
      { time: '21:30', title: 'Descanso en cobertura', text: 'Pausa en un sector de bosque denso.' },
    ],
  },
  gps: {
    id: 'gps',
    label: 'Telemetría GPS',
    distance: '6,8',
    points: 4,
    duration: 6800,
    log: [
      { time: '21:10', title: 'Punto P1 · borde de bosque', text: 'Primera señal del escenario satelital.' },
      { time: '22:25', title: 'Punto P2 · quebrada', text: 'Desplazamiento por un corredor ripario.' },
      { time: '23:40', title: 'Punto P3 · bosque denso', text: 'Zona de descanso y cobertura.' },
      { time: '00:55', title: 'Punto P4 · retorno', text: 'Cierre del recorrido simulado.' },
    ],
  },
};

export const PRIVACY_VIEWS = {
  publico: {
    chip: 'Zonas amplias · sin coordenadas',
    legend: [
      ['legend-dot--gold', 'Área de presencia aproximada'],
      ['legend-dot--cream', 'Enlace ecológico'],
    ],
  },
  tecnico: {
    chip: 'Celdas de 5 × 5 km · acceso restringido',
    legend: [
      ['legend-dot--gold', 'Celda de privacidad'],
      ['legend-dot--cream', 'Punto validado (solo equipo)'],
    ],
  },
};

export const ACTIVITY_HOURS = [
  58, 50, 42, 36, 48, 78, 92, 80, 62, 44, 30, 22,
  18, 20, 26, 34, 52, 76, 94, 88, 74, 66, 62, 60,
];

export const PROTOCOLS = {
  deforestacion: {
    icon: 'i-tree',
    name: 'Deforestación',
    title: 'Pérdida de cobertura arbórea',
    text: 'Escenario ilustrativo: los sensores remotos detectan una pérdida de bosque dentro de un área prioritaria. Antes de calificarla como una alerta real, el equipo debe verificarla con varias fuentes.',
    steps: [
      'Comparar imágenes satelitales de distintas fechas y confirmar que el cambio no sea una nube, una sombra o una variación estacional.',
      'Contrastar la detección con reportes de guardaparques, comunidades locales y autoridades ambientales.',
      'Identificar si el área coincide con territorios sensibles para el jaguar y priorizar la verificación en campo.',
      'Si se confirma la afectación, activar los canales institucionales competentes y documentar el caso sin exponer ubicaciones exactas.',
    ],
    note: 'Protocolo educativo ilustrativo. Una alerta real exige verificación técnica, protocolos institucionales y coordinación con las autoridades competentes.',
  },
  incendio: {
    icon: 'i-fire',
    name: 'Incendio forestal',
    title: 'Anomalía térmica en el bosque',
    text: 'Escenario ilustrativo: una anomalía de calor persistente aparece cerca de un sector con cobertura boscosa. La prioridad es confirmar el evento y proteger a las personas antes de intervenir.',
    steps: [
      'Confirmar la anomalía con más de una fuente satelital y revisar la dirección del viento y las condiciones del tiempo.',
      'Coordinar de inmediato con autoridades de gestión de riesgos, comunidades y cuerpos de respuesta.',
      'No exponer ubicaciones sensibles ni promover el ingreso de personas no autorizadas al área.',
      'Evaluar el impacto sobre el hábitat y documentar el evento para el seguimiento posterior.',
    ],
    note: 'Ante un incendio real, prioriza siempre la seguridad humana y sigue las indicaciones de las autoridades. Esta tarjeta es una demostración educativa.',
  },
  'actividad-humana': {
    icon: 'i-people',
    name: 'Actividad humana',
    title: 'Acceso no autorizado',
    text: 'Escenario ilustrativo: cámaras o reportes comunitarios sugieren presencia humana en una zona sensible. La respuesta debe cuidar la seguridad de las comunidades y evitar confrontaciones.',
    steps: [
      'Revisar los registros de cámaras y contrastarlos con información de guardaparques y comunidades.',
      'Priorizar la seguridad de las personas, los visitantes y la fauna antes de cualquier acción.',
      'Coordinar patrullajes comunitarios o institucionales según los protocolos locales.',
      'Documentar lo observado por canales oficiales, sin difundir coordenadas ni exponer a informantes.',
    ],
    note: 'La información sensible se comparte solo con el equipo autorizado y las autoridades competentes. No intervengas directamente ni pongas en riesgo tu seguridad.',
  },
};

export const ZONES = [
  { key: 'amazonia-norte', num: '01', name: 'Amazonía norte', short: 'Sucumbíos y Orellana' },
  { key: 'amazonia-central', num: '02', name: 'Amazonía central', short: 'Napo y Pastaza' },
  { key: 'amazonia-sur', num: '03', name: 'Amazonía sur', short: 'Morona Santiago y Zamora Chinchipe' },
  { key: 'piedemonte', num: '04', name: 'Piedemonte andino', short: 'Conector entre Andes y Amazonía' },
  { key: 'choco', num: '05', name: 'Chocó ecuatoriano', short: 'Esmeraldas y estribaciones occidentales' },
];

export const ZONE_DATA = {
  'amazonia-norte': {
    kicker: 'Zona 01 · Prioridad muy alta',
    title: 'Amazonía norte',
    importance: 'Muy alta',
    intro:
      'Bosques húmedos de tierras bajas, ríos de aguas negras y grandes extensiones de dosel continuo: uno de los últimos paisajes realmente amplios para el jaguar en Ecuador.',
    habitat:
      'Bosques húmedos de tierras bajas, várzeas y bosques de tierra firme. Incluye paisajes como Cuyabeno y el norte de Yasuní, con gran continuidad de dosel y abundantes cuerpos de agua.',
    biodiversity:
      'Uno de los bosques más biodiversos del planeta: pecaríes, venados, caimanes, primates, cientos de aves y una enorme riqueza de árboles.',
    threats:
      'Expansión de la frontera agrícola y ganadera, vías de acceso, extracción forestal, minería y cacería de sus presas.',
    conservation:
      'Mantener la conectividad del bosque, fortalecer la vigilancia comunitaria y proteger las cabeceras de los ríos y los territorios de pueblos originarios.',
  },
  'amazonia-central': {
    kicker: 'Zona 02 · Prioridad alta',
    title: 'Amazonía central',
    importance: 'Alta',
    intro:
      'Bosques de tierra firme y ríos de gran caudal que conectan el centro de la Amazonía ecuatoriana con el piedemonte andino. Un mosaico clave para mantener la continuidad del hábitat del jaguar.',
    habitat:
      'Bosques húmedos de tierras bajas y terrazas altas, con franjas de vegetación ribereña a lo largo de ríos como el Napo y el Pastaza. La cobertura varía entre bloques bien conservados y áreas con presión agrícola.',
    biodiversity:
      'Hogar de pecaríes, venados, armadillos, caimanes y una gran diversidad de primates y aves. Los ríos y lagunas actúan como corredores naturales para muchas especies.',
    threats:
      'Deforestación por agricultura y ganadería, apertura de vías, extracción maderera, expansión de cultivos y caza de presas.',
    conservation:
      'Promover paisajes productivos compatibles con el bosque, proteger riberas y humedales, y apoyar el monitoreo comunitario participativo.',
  },
  'amazonia-sur': {
    kicker: 'Zona 03 · Prioridad alta',
    title: 'Amazonía sur',
    importance: 'Alta',
    intro:
      'Bosques de transición entre la Amazonía y los Andes del sur, con áreas protegidas, territorios indígenas y zonas de amortiguamiento que sostienen poblaciones de jaguar y sus presas.',
    habitat:
      'Bosques húmedos de tierras bajas y de pie de monte, con relieves ondulados, ríos de aguas rápidas y bosques de galería. Incluye paisajes como Sangay y sectores de las cuencas del Pastaza y Zamora.',
    biodiversity:
      'Gran riqueza de mamíferos, aves y anfibios; presas como pecaríes, venados y roedores grandes sostienen al jaguar. La transición altitudinal crea hábitats muy diversos.',
    threats:
      'Minería, apertura de vías, ampliación de la frontera agropecuaria, extracción forestal e incendios asociados a sequías.',
    conservation:
      'Consolidar áreas protegidas y sus zonas de amortiguamiento, fortalecer la vigilancia de pueblos y comunidades locales, y restaurar corredores riparios.',
  },
  piedemonte: {
    kicker: 'Zona 04 · Prioridad alta',
    title: 'Piedemonte andino',
    importance: 'Alta · conector',
    intro:
      'Franja de bosques montanos y submontanos que enlaza los Andes con la llanura amazónica. Funciona como corredor vertical y zona de tránsito para el jaguar y otras especies.',
    habitat:
      'Bosques siempreverdes de montaña y estribaciones, con pendientes pronunciadas, neblina frecuente y numerosos ríos que descienden hacia la Amazonía. La cobertura está fragmentada por carreteras, cultivos y asentamientos.',
    biodiversity:
      'Zona de alto endemismo y gran diversidad de aves, anfibios y mamíferos andino-amazónicos. Conecta poblaciones de fauna de tierras altas y bajas.',
    threats:
      'Fragmentación por vías y colonización, agricultura en ladera, ganadería, minería y pérdida de conectividad.',
    conservation:
      'Mantener corredores boscosos entre áreas protegidas, impulsar agricultura sostenible y planificar la infraestructura evitando cortar la conectividad.',
  },
  choco: {
    kicker: 'Zona 05 · Prioridad crítica',
    title: 'Chocó ecuatoriano',
    importance: 'Alta · población crítica',
    intro:
      'Bosques húmedos del noroccidente del país, entre Esmeraldas y las estribaciones occidentales. Aunque la información es limitada, se considera una de las poblaciones más amenazadas del jaguar en Ecuador.',
    habitat:
      'Selva húmeda tropical y premontana con lluvias intensas, ríos caudalosos y manglares asociados. La cobertura boscosa se encuentra muy reducida y fragmentada por actividades agropecuarias y palma aceitera.',
    biodiversity:
      'Ecosistema megadiverso y de alto endemismo, con especies como el pecarí de labio blanco, el venado de cola blanca y numerosas aves y anfibios.',
    threats:
      'Pérdida acelerada de bosque por agricultura, ganadería y palma aceitera; cacería, conflictos y atropellamientos en vías.',
    conservation:
      'Proteger y restaurar remanentes de bosque, conectar fragmentos mediante corredores, reducir el conflicto con ganadería preventiva y fortalecer el monitoreo local.',
  },
};

export const ACTIONS = [
  {
    key: 'bosques',
    num: '01',
    title: 'Evita la destrucción de los bosques',
    description:
      'Consume de forma responsable, elige madera certificada y rechaza productos vinculados a la deforestación.',
  },
  {
    key: 'proyectos',
    num: '02',
    title: 'Apoya proyectos de conservación',
    description:
      'Suma tu tiempo o tus recursos a iniciativas locales, ciencia comunitaria y turismo responsable.',
  },
  {
    key: 'trafico',
    num: '03',
    title: 'No compres ni comercialices fauna silvestre',
    description:
      'Ni pieles, ni partes, ni animales vivos como mascotas. El tráfico de vida silvestre es un delito.',
  },
  {
    key: 'informar',
    num: '04',
    title: 'Informa sobre actividades que amenacen la fauna',
    description:
      'Si es seguro, documenta y comunica la caza ilegal, la tala o la minería a las autoridades competentes.',
  },
  {
    key: 'educacion',
    num: '05',
    title: 'Promueve la educación ambiental',
    description:
      'Comparte lo que sabes, visita áreas protegidas con guías locales y acerca la ciencia a tu comunidad.',
  },
];

export const THREATS = [
  {
    key: 'deforestacion',
    num: '01',
    label: 'Hábitat',
    theme: 'theme-forest',
    title: 'Deforestación y pérdida de hábitat',
    summary:
      'La expansión agrícola y ganadera, la tala y las vías reducen el bosque que el jaguar necesita para vivir, cazar y reproducirse.',
    detail:
      'Sin bosque no hay refugio ni presas. La pérdida de hábitat también acerca al jaguar a zonas humanas y aumenta el riesgo de conflicto.',
    keyIdea: 'consumo responsable y conservación de bosques en pie.',
  },
  {
    key: 'caza',
    num: '02',
    label: 'Supervivencia',
    theme: 'theme-dark',
    title: 'Caza ilegal y tráfico de partes',
    summary:
      'La caza directa, las represalias y la demanda de pieles o partes amenazan a individuos y poblaciones enteras.',
    detail:
      'En Ecuador, el tráfico es difícil de cuantificar, pero la demanda internacional por partes de jaguar añade presión a poblaciones ya fragmentadas.',
    keyIdea: 'denunciar y no comprar productos de fauna silvestre.',
  },
  {
    key: 'conflictos',
    num: '03',
    label: 'Convivencia',
    theme: 'theme-gold',
    title: 'Conflictos con actividades humanas',
    summary:
      'Cuando el ganado o las mascotas se acercan al bosque, pueden producirse ataques y respuestas que ponen en riesgo al jaguar.',
    detail:
      'La falta de apoyo a los productores y la pérdida de hábitat aumentan la tensión. La coexistencia requiere protocolos, prevención y soluciones locales.',
    keyIdea: 'ganadería preventiva y corresponsabilidad.',
  },
  {
    key: 'fragmentacion',
    num: '04',
    label: 'Conectividad',
    theme: 'theme-beige',
    title: 'Fragmentación de los bosques',
    summary:
      'Carreteras, monocultivos y centros poblados dividen el territorio en parches aislados.',
    detail:
      'El aislamiento reduce el intercambio genético, disminuye las presas y expone a los animales a atropellamientos, cacería y conflicto.',
    keyIdea: 'conservar corredores y pasos de fauna.',
  },
  {
    key: 'presas',
    num: '05',
    label: 'Alimento',
    theme: 'theme-green',
    title: 'Disminución de presas naturales',
    summary:
      'La caza excesiva de pecaríes, venados y otros animales deja al jaguar sin alimento suficiente.',
    detail:
      'Sin presas naturales, el jaguar puede acercarse al ganado, aumentando el conflicto y su riesgo de ser perseguido.',
    keyIdea: 'regular la caza y proteger la fauna que sostiene el bosque.',
  },
];
