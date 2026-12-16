// Expedición virtual «Recorrido virtual por los hábitats del jaguar».
// Contenido educativo de divulgación. Las ubicaciones son regiones amplias:
// nunca se muestran coordenadas ni sitios exactos de fauna silvestre.

export const EXPLORE_INTRO = {
  kicker: 'Recorrido virtual · 3 paradas',
  title: 'Expedición virtual',
  lead:
    'Acompaña a Yagui en un recorrido por los ecosistemas de Ecuador donde habita el jaguar. Explora paisajes, descubre especies y encuentra pistas con curiosidades; tu progreso se guarda automáticamente.',
  yaguiWelcome:
    '¡Hola, explorador! Soy Yagui y te acompañaré a descubrir los secretos de la selva. Toca el mapa de Ecuador o elige una parada para comenzar la expedición.',
  completionTitle: '¡Expedición virtual completada!',
  completionText:
    '¡Lo lograste, explorador! Recorriste los tres grandes hábitats del jaguar en Ecuador, descubriste todas sus pistas y conociste a sus vecinos. Ahora sabes por qué proteger cada bosque es proteger al jaguar.',
  completionKicker: 'Felicitación · 3 de 3 paradas',
};

export const ECOSYSTEM_ORDER = ['amazonia', 'choco', 'bosques'];

export const ECOSYSTEMS = [
  {
    id: 'amazonia',
    order: '01',
    name: 'Amazonía ecuatoriana',
    shortName: 'Amazonía',
    tag: 'Selvas tropicales, ríos y vida abundante',
    tagShort: 'Selvas tropicales y ríos caudalosos',
    mapLabel: 'Amazonía',
    accent: '#C99A45',
    lon: -76.35,
    lat: -0.85,
    provinces: ['Sucumbios', 'Orellana', 'Napo', 'Pastaza', 'Morona Santiago', 'Zamora Chinchipe'],
    heroImage: '/assets/amazonia2.jpg',
    heroFallback: '/assets/jaguar-forest.jpg',
    heroAlt: 'Laguna y bosque inundable de la Amazonía ecuatoriana al atardecer',
    gallery: [
      { src: '/assets/jaguar-walk.jpg', fallback: '/assets/jaguar-forest.jpg', alt: 'Jaguar caminando entre vegetación tropical' },
      { src: '/assets/jaguar-river-aerial.jpg', fallback: '/assets/amazon-aerial.jpg', alt: 'Vista aérea de un jaguar junto a un río de la Amazonía' },
      { src: '/assets/jaguar-forest.jpg', fallback: '/assets/jaguar-rock.jpg', alt: 'Jaguar entre vegetación húmeda y troncos cubiertos de musgo' },
    ],
    learning:
      'La Amazonía es el refugio más extenso del jaguar: sus bosques continuos, ríos y presas abundantes le dan territorio, agua y alimento.',
    yagui: {
      intro:
        '¡Primera parada, explorador! Estamos en la Amazonía, el hogar más extenso del jaguar en Ecuador. Toca las pistas de la fotografía para descubrir lo que esconde el bosque.',
      discovery: '¡Bien hecho! Cada pista revela un nuevo secreto del bosque.',
      retoOk: '¡Excelente! Ya entiendes por qué la Amazonía es vital para el jaguar.',
      retoFail: 'Pista: el jaguar es un gran nadador y usa las riberas para cazar y moverse. Inténtalo otra vez.',
    },
    summary:
      'La Amazonía ecuatoriana es un mosaico de bosques húmedos de tierras bajas, bosques inundables y ríos caudalosos. Su enorme continuidad de dosel y su abundancia de agua la convierten en el principal refugio del jaguar en el país.',
    stats: [
      { label: 'Temperatura media', value: '24–27 °C', icon: 'i-sun' },
      { label: 'Lluvia anual', value: '2.000–3.500 mm', icon: 'i-wave' },
      { label: 'Altitud', value: '100–400 m s. n. m.', icon: 'i-tree' },
    ],
    climate:
      'Cálido y húmedo durante todo el año, sin estaciones frías. Las lluvias se concentran entre diciembre y mayo, y los ríos crecen e inundan los bosques ribereños.',
    vegetation: [
      'Dosel continuo de 30 a 40 m con ceibas, cedros y capironas.',
      'Lianas, heliconias, bromelias y orquídeas que aprovechan cada estrato.',
      'Bosques inundables (várzea) y bosques de tierra firme siempreverdes.',
    ],
    jaguarHelp: [
      'Refugio y territorio: el bosque continuo le permite campear sin cruzar zonas abiertas ni encontrar personas.',
      'Alimento abundante: pecaríes, venados, capibaras, tortugas y caimanes forman parte de su dieta.',
      'Ríos como autopistas: el jaguar nada con facilidad y usa las riberas para desplazarse y cazar.',
    ],
    hotspots: [
      {
        id: 'jaguar',
        x: 47,
        y: 55,
        label: '¿Quién se esconde aquí?',
        icon: 'i-paw',
        title: 'Un jaguar camuflado',
        text: 'Sus rosetas rompen la silueta del cuerpo entre las sombras del sotobosque. Ese camuflaje lo convierte en un cazador sorprendente.',
        curiosity: 'Las rosetas del jaguar son únicas en cada individuo, como una huella digital.',
      },
      {
        id: 'dosel',
        x: 22,
        y: 19,
        label: 'Mira hacia arriba',
        icon: 'i-tree',
        title: 'Un techo vivo de 30 metros',
        text: 'El dosel regula la luz y la lluvia del bosque. En sus ramas viven monos, tucanes, guacamayos y cientos de insectos.',
        curiosity: 'El dosel es el techo del hogar del jaguar y de cientos de aves.',
      },
      {
        id: 'rio',
        x: 81,
        y: 72,
        label: 'Sigue el sonido del agua',
        icon: 'i-wave',
        title: 'Ríos que son caminos',
        text: 'Los ríos amazónicos transportan nutrientes y conectan bosques. En sus orillas el jaguar encuentra presas y rutas para moverse.',
        curiosity: 'Los ríos conectan todo el ecosistema y funcionan como corredores naturales.',
      },
    ],
    animals: ['capybara', 'toucan', 'macaw', 'caiman', 'dolphin', 'tapir'],
    quiz: {
      question: '¿Por qué los ríos son tan importantes para el jaguar en la Amazonía?',
      options: [
        'Le dan presas, agua y rutas naturales para desplazarse.',
        'Solo le sirven para refrescarse en días de mucho calor.',
        'Los evita porque no sabe nadar.',
      ],
      answer: 0,
      explain:
        'El jaguar es un gran nadador: los ríos y sus riberas le ofrecen alimento (peces, caimanes, capibaras), agua y corredores para recorrer su territorio.',
    },
  },
  {
    id: 'choco',
    order: '02',
    name: 'Bosques tropicales del Chocó',
    shortName: 'Chocó',
    tag: 'Ecosistemas húmedos con gran biodiversidad',
    tagShort: 'Bosques húmedos del noroccidente',
    mapLabel: 'Chocó',
    accent: '#2E7D5B',
    lon: -79.15,
    lat: 0.78,
    provinces: ['Esmeraldas', 'Santo Domingo de los Tsáchilas', 'Los Ríos', 'Pichincha'],
    heroImage: '/assets/choco.jpg',
    heroFallback: '/assets/amazon-aerial.jpg',
    heroAlt: 'Bosque húmedo y manglares del Chocó biogeográfico',
    gallery: [
      { src: '/assets/jaguar-swim.jpg', fallback: '/assets/jaguar-resting.jpg', alt: 'Jaguar nadando en aguas cubiertas de vegetación flotante' },
      { src: '/assets/amazon-aerial.jpg', fallback: '/assets/jaguar-forest.jpg', alt: 'Vista aérea de humedales y bosque húmedo tropical' },
      { src: '/assets/jaguar-resting.jpg', fallback: '/assets/jaguar-rock.jpg', alt: 'Jaguar descansando sobre un tronco' },
    ],
    learning:
      'El Chocó es un bosque muy lluvioso y megadiverso donde el jaguar sobrevive en poblaciones críticas: cada fragmento protegido y conectado cuenta.',
    yagui: {
      intro:
        '¡Uf, qué humedad! Llegamos al Chocó, uno de los lugares más lluviosos del planeta. Aquí el jaguar vive entre bosques densos y manglares, pero su hogar está muy fragmentado. Toca las pistas y observa con atención.',
      discovery: '¡Muy bien! El Chocó guarda secretos que solo se descubren observando.',
      retoOk: '¡Correcto! El Chocó es un tesoro de lluvia y biodiversidad.',
      retoFail: 'Pista: piensa en la lluvia constante y en la gran diversidad de este bosque. Inténtalo de nuevo.',
    },
    summary:
      'En el noroccidente de Ecuador, el Chocó biogeográfico reúne selvas húmedas, manglares y estribaciones lluviosas. Es un ecosistema megadiverso y uno de los grandes desconocidos para la ciencia, donde el jaguar sobrevive en poblaciones críticas.',
    stats: [
      { label: 'Temperatura media', value: '25–28 °C', icon: 'i-sun' },
      { label: 'Lluvia anual', value: '4.000–8.000 mm', icon: 'i-wave' },
      { label: 'Altitud', value: '0–1.000 m s. n. m.', icon: 'i-tree' },
    ],
    climate:
      'Húmedo y cálido, con lluvias casi diarias y una humedad muy alta. La cercanía al océano Pacífico y a la cordillera de los Andes favorece precipitaciones intensas durante gran parte del año.',
    vegetation: [
      'Selva húmeda multiestrato con árboles gigantes, lianas y palmas.',
      'Manglares en la costa, con raíces que sirven de refugio a peces y aves.',
      'Helechos, musgos, bromelias y orquídeas por la humedad constante.',
    ],
    jaguarHelp: [
      'Refugio denso: la vegetación cerrada le permite descansar, criar a sus crías y acechar presas.',
      'Agua permanente: ríos, esteros y manglares atraen venados, pecaríes, armadillos y aves.',
      'Conectividad clave: los fragmentos de bosque bien conservados funcionan como «islas» que el jaguar necesita unir.',
    ],
    hotspots: [
      {
        id: 'lluvia',
        x: 70,
        y: 18,
        label: 'Toca la nube',
        icon: 'i-wave',
        title: 'Lluvia casi todos los días',
        text: 'En algunas zonas del Chocó llueve más de 300 días al año. Esa humedad mantiene vivos los ríos, los manglares y el bosque.',
        curiosity: 'El Chocó es una de las regiones más lluviosas del planeta.',
      },
      {
        id: 'mangle',
        x: 30,
        y: 70,
        label: 'Mira las raíces',
        icon: 'i-leaf',
        title: 'Manglares que cuidan la costa',
        text: 'Los manglares son viveros naturales: muchos peces y aves comienzan su vida entre sus raíces, y el jaguar recorre sus orillas.',
        curiosity: 'Los manglares conectan el mar con el bosque y protegen la costa.',
      },
      {
        id: 'refugio',
        x: 55,
        y: 50,
        label: '¿Hay alguien entre la sombra?',
        icon: 'i-paw',
        title: 'Un refugio escondido',
        text: 'El jaguar del Chocó es difícil de estudiar: se mueve entre bosque denso y queda poco hábitat continuo. Cada fragmento protegido cuenta.',
        curiosity: 'La población del Chocó es crítica y necesita corredores con urgencia.',
      },
    ],
    animals: ['ocelot', 'whitelippeccary', 'howler', 'armadillo', 'morpho', 'anteater'],
    quiz: {
      question: '¿Qué hace al Chocó un ecosistema tan especial para la biodiversidad?',
      options: [
        'Sus lluvias intensas y su ubicación entre el Pacífico y los Andes crean un bosque muy húmedo y diverso.',
        'Es una zona seca donde pocas especies pueden vivir.',
        'Tiene el bosque más joven y con menos especies del país.',
      ],
      answer: 0,
      explain:
        'La combinación de lluvia abundante, temperaturas cálidas y su posición biogeográfica convierte al Chocó en uno de los bosques más biodiversos y húmedos del planeta.',
    },
  },
  {
    id: 'bosques',
    order: '03',
    name: 'Bosques tropicales y subtropicales',
    shortName: 'Bosques de montaña',
    tag: 'Refugio, alimento y conexión entre Andes y Amazonía',
    tagShort: 'Piedemonte y estribaciones andinas',
    mapLabel: 'Bosques de montaña',
    accent: '#795438',
    lon: -78.35,
    lat: -1.3,
    provinces: ['Carchi', 'Imbabura', 'Pichincha', 'Cotopaxi', 'Tungurahua', 'Bolívar', 'Chimborazo', 'Cañar', 'Azuay', 'Loja'],
    heroImage: '/assets/amazon-mist.jpg',
    heroFallback: '/assets/cloudforest.jpg',
    heroAlt: 'Bosque de montaña cubierto por un mar de nubes al amanecer',
    gallery: [
      { src: '/assets/cloudforest.jpg', fallback: '/assets/amazon-mist.jpg', alt: 'Interior de un bosque nuboso con árboles cubiertos de musgo' },
      { src: '/assets/mindo.jpg', fallback: '/assets/cloudforest.jpg', alt: 'Paisaje de bosque de montaña en Mindo, Ecuador' },
      { src: '/assets/jaguar-rock.jpg', fallback: '/assets/jaguar-resting.jpg', alt: 'Jaguar descansando sobre una roca entre la vegetación' },
    ],
    learning:
      'Los bosques de montaña son un corredor verde entre la Amazonía y los Andes: conectan poblaciones de jaguares y ofrecen refugio, presas y agua limpia.',
    yagui: {
      intro:
        '¡Llegamos a la montaña! ¿Sientes la neblina? Estos bosques tropicales y subtropicales unen los Andes con la Amazonía como un puente verde. Toca las pistas y observa con calma: aquí el jaguar encuentra refugio y alimento.',
      discovery: '¡Genial! La montaña también guarda rastros y secretos del jaguar.',
      retoOk: '¡Exacto! Estos bosques son un corredor vital entre dos mundos.',
      retoFail: 'Pista: piensa en un puente que conecta la Amazonía con los Andes. Vuelve a intentarlo.',
    },
    summary:
      'En las estribaciones y piedemonte de los Andes, entre los 500 y los 2.000 m s. n. m., crecen bosques tropicales y subtropicales cubiertos de neblina. Son un corredor natural que conecta las tierras altas con la llanura amazónica y ofrece refugio y alimento al jaguar.',
    stats: [
      { label: 'Temperatura media', value: '14–22 °C', icon: 'i-sun' },
      { label: 'Lluvia anual', value: '1.500–3.000 mm', icon: 'i-wave' },
      { label: 'Altitud', value: '500–2.000 m s. n. m.', icon: 'i-tree' },
    ],
    climate:
      'Templado y muy húmedo, con neblina frecuente en las mañanas y lluvias persistentes. Las nubes que chocan contra la cordillera mantienen el bosque fresco y verde durante todo el año.',
    vegetation: [
      'Bosques siempreverdes de montaña, con árboles cubiertos de musgo, helechos y bromelias.',
      'Orquídeas, helechos arborescentes y una gran diversidad de epífitas.',
      'Pendientes pronunciadas y quebradas que descienden hacia la Amazonía.',
    ],
    jaguarHelp: [
      'Corredor natural: une poblaciones de jaguares de la Amazonía con las estribaciones andinas y permite el intercambio genético.',
      'Refugio y alimento: venados, pecaríes, roedores y aves habitan los bosques de montaña.',
      'Agua limpia: las cabeceras de los ríos nacen aquí y abastecen a todo el ecosistema.',
    ],
    hotspots: [
      {
        id: 'niebla',
        x: 64,
        y: 30,
        label: 'Toca la neblina',
        icon: 'i-wave',
        title: 'Un mar de niebla',
        text: 'La neblina que se posa sobre el bosque reduce la evaporación y mantiene la humedad. Por eso se llaman bosques nubosos.',
        curiosity: 'La niebla es una fuente de agua para el bosque de montaña.',
      },
      {
        id: 'corredor',
        x: 38,
        y: 74,
        label: 'Mira el valle',
        icon: 'i-route',
        title: 'Un puente entre dos mundos',
        text: 'El piedemonte andino conecta la Amazonía con los Andes. Para el jaguar es como un pasillo verde que conecta su territorio.',
        curiosity: 'Los corredores permiten que el jaguar se desplace sin cruzar zonas abiertas.',
      },
      {
        id: 'huellas',
        x: 25,
        y: 56,
        label: '¿Ves huellas?',
        icon: 'i-paw',
        title: 'Huellas en la montaña',
        text: 'El jaguar también frecuenta estos bosques de montaña. Sus presas encuentran refugio entre la vegetación densa y el agua de las quebradas.',
        curiosity: 'El jaguar habita desde tierras bajas hasta bosques de montaña.',
      },
    ],
    animals: ['ocelot', 'mountaintapir', 'cockofrock', 'spectacledbear', 'brocket', 'quetzal'],
    quiz: {
      question: '¿Qué función cumple el piedemonte andino para el jaguar?',
      options: [
        'Funciona como un corredor que conecta poblaciones de la Amazonía con los Andes.',
        'Es una barrera que impide el paso del jaguar.',
        'Es un desierto donde el jaguar no encuentra alimento.',
      ],
      answer: 0,
      explain:
        'Los bosques de piedemonte y estribaciones funcionan como un corredor vertical: conectan el hábitat amazónico con los bosques andinos y permiten el intercambio entre poblaciones de jaguar.',
    },
  },
];

export const ECOSYSTEM_MAP = Object.fromEntries(ECOSYSTEMS.map((item) => [item.id, item]));

export const EXPLORE_POINTS = {
  hotspot: 5,
  quiz: 10,
  complete: 15,
  species: 2,
};
