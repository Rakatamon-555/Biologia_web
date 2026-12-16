// Aventura interactiva «Misión: salvar la selva».
// Seis decisiones con consecuencias. El resultado final depende de las elecciones.

export const MISSION_START = {
  title: 'Misión: salvar la selva',
  intro:
    'Eres parte de una brigada juvenil de conservación en la Amazonía ecuatoriana. Durante seis situaciones tendrás que tomar decisiones que afectan al bosque, a las comunidades y al jaguar. No hay una única respuesta fácil: piensa en las consecuencias.',
  yagui:
    'Cada decisión deja una huella, explorador. Escucha a la gente, cuida el bosque y confía en lo que has aprendido. ¡Yo te acompaño!',
  startHealth: 55,
};

export const MISSION_SCENES = [
  {
    id: 'carretera',
    place: 'Borde del bosque',
    icon: 'i-route',
    title: 'Una carretera parte el bosque',
    situation:
      'Una vía nueva divide el bosque en dos. Los vecinos han visto huellas de jaguar cerca de la carretera y temen accidentes entre animales y vehículos.',
    question: '¿Qué propones hacer?',
    options: [
      {
        label: 'Crear una brigada de monitoreo comunitario y señalizar pasos de fauna.',
        detail: 'Con cámaras trampa, letreros y horarios de menor circulación.',
        points: 15,
        health: 10,
        tone: 'good',
        result:
          '¡Excelente decisión! La comunidad y los científicos trabajan juntos: detectan dónde cruzan los animales y reducen el riesgo de atropellamientos. El bosque queda mejor conectado.',
      },
      {
        label: 'Ampliar la trocha para que pasen más camiones.',
        detail: 'Así llega más rápido la producción.',
        points: -8,
        health: -10,
        tone: 'bad',
        result:
          'La fragmentación aumenta. Más vehículos significan más riesgo para la fauna y menos conectividad para el jaguar, que necesita moverse entre parches de bosque.',
      },
      {
        label: 'Bloquear la vía con troncos sin avisar a nadie.',
        detail: 'Que nadie pase hasta que se resuelva.',
        points: -4,
        health: -4,
        tone: 'warn',
        result:
          'La intención de proteger el bosque es buena, pero actuar sin diálogo genera conflictos con la comunidad y no resuelve el problema de fondo.',
      },
    ],
  },
  {
    id: 'ganado',
    place: 'Finca vecina',
    icon: 'i-people',
    title: 'El jaguar y el ganado',
    situation:
      'Un productor cuenta que un jaguar atacó a una de sus vacas. Está preocupado por su economía y algunos vecinos proponen cazarlo.',
    question: '¿Cómo respondes?',
    options: [
      {
        label: 'Escuchar al productor y proponer ganadería preventiva con apoyo técnico.',
        detail: 'Cercas eléctricas, vigilancia nocturna y acompañamiento institucional.',
        points: 15,
        health: 10,
        tone: 'good',
        result:
          '¡Muy bien! Prevenir los ataques protege el ganado y también al jaguar. La convivencia se construye con soluciones prácticas y apoyo a las familias del campo.',
      },
      {
        label: 'Decirle que el problema es solo suyo y marcharte.',
        detail: 'No es tu responsabilidad.',
        points: -5,
        health: -5,
        tone: 'warn',
        result:
          'Sin apoyo, la frustración del productor crece y el riesgo de represalias contra el jaguar aumenta. La conservación necesita aliados locales.',
      },
      {
        label: 'Ofrecerte a cazar al jaguar para “resolver” el problema.',
        detail: 'Así no volverá a atacar.',
        points: -15,
        health: -15,
        tone: 'bad',
        result:
          'Cazar al jaguar es ilegal y daña al ecosistema. Además, otro jaguar ocuparía el territorio y el conflicto volvería a empezar.',
      },
    ],
  },
  {
    id: 'rio',
    place: 'Orilla del río',
    icon: 'i-wave',
    title: 'El río cambió de color',
    situation:
      'El agua del río aparece turbia y con un olor extraño. Más arriba se escucha maquinaria y sospechas de minería ilegal en una zona sensible.',
    question: '¿Cuál es tu decisión?',
    options: [
      {
        label: 'Documentar con prudencia y reportar a las autoridades ambientales.',
        detail: 'Fecha aproximada, tipo de actividad y descripción, sin exponerte.',
        points: 15,
        health: 8,
        tone: 'good',
        result:
          '¡Correcto! Reportar por los canales oficiales y sin difundir coordenadas protege el río, a las personas y a la fauna. Las autoridades pueden actuar con la información adecuada.',
      },
      {
        label: 'Entrar solo a la zona a confrontar a los mineros.',
        detail: 'Alguien tiene que detenerlos.',
        points: -10,
        health: -5,
        tone: 'bad',
        result:
          'Es muy peligroso. Nunca te enfrentes a personas armadas ni ingreses a zonas de riesgo: tu seguridad es primero.',
      },
      {
        label: 'Publicar la ubicación exacta en redes sociales.',
        detail: 'Para que todos se enteren.',
        points: -6,
        health: -6,
        tone: 'warn',
        result:
          'La denuncia pública puede alertar a los responsables y poner en riesgo a informantes, al jaguar y a otras especies. La información sensible debe ir a canales oficiales.',
      },
    ],
  },
  {
    id: 'escuela',
    place: 'Escuela del caserío',
    icon: 'i-bulb',
    title: 'Miedo y curiosidad',
    situation:
      'En la escuela, muchos niños y niñas apenas conocen al jaguar y algunos le tienen miedo por historias antiguas. La maestra te invita a conversar con ellos.',
    question: '¿Qué actividad propones?',
    options: [
      {
        label: 'Una feria educativa con juegos, relatos locales y cámaras trampa.',
        detail: 'Para descubrir al jaguar sin acercarse a él.',
        points: 12,
        health: 8,
        tone: 'good',
        result:
          '¡Fantástico! Cuando la comunidad conoce y valora al jaguar, se convierte en su mejor aliada. La educación ambiental sembró una semilla de curiosidad.',
      },
      {
        label: 'Repartir folletos sin escuchar a la comunidad.',
        detail: 'Es más rápido.',
        points: 2,
        health: 0,
        tone: 'warn',
        result:
          'Los folletos ayudan un poco, pero sin diálogo ni participación el mensaje no cala. Escuchar las historias locales es esencial para generar confianza.',
      },
      {
        label: 'No hacer nada: es un tema solo de científicos.',
        detail: 'Que otros se encarguen.',
        points: -5,
        health: -3,
        tone: 'bad',
        result:
          'Perdiste una oportunidad valiosa. La conservación también se construye compartiendo conocimiento y formando nuevos guardianes del bosque.',
      },
    ],
  },
  {
    id: 'fuego',
    place: 'Mirador de la comunidad',
    icon: 'i-fire',
    title: 'Humo en la temporada seca',
    situation:
      'La sequía es intensa y se levantan columnas de humo al otro lado del río. El viento podría acercar el fuego al bosque donde vive una familia de jaguares.',
    question: '¿Qué haces?',
    options: [
      {
        label: 'Avisar de inmediato a la comunidad y a las autoridades y difundir medidas de prevención.',
        detail: 'Sin entrar al fuego ni poner a nadie en peligro.',
        points: 15,
        health: 10,
        tone: 'good',
        result:
          '¡Bien hecho! La alerta temprana y la coordinación salvan vidas y bosque. Los incendios forestales son una de las mayores amenazas para el hábitat del jaguar.',
      },
      {
        label: 'Intentar apagar el fuego tú solo, sin equipo ni protección.',
        detail: 'Hay que actuar ya.',
        points: -5,
        health: -6,
        tone: 'warn',
        result:
          'Valiente, pero imprudente. Un incendio forestal es extremadamente peligroso: solo personal capacitado debe combatirlo.',
      },
      {
        label: 'Esperar a que llueva.',
        detail: 'Seguro cae un aguacero.',
        points: -10,
        health: -12,
        tone: 'bad',
        result:
          'El fuego avanzó durante horas. Gran parte del bosque y varios refugios de fauna se perdieron. Actuar a tiempo habría hecho la diferencia.',
      },
    ],
  },
  {
    id: 'fondo',
    place: 'Asamblea de la brigada',
    icon: 'i-leaf',
    title: 'El último tramo',
    situation:
      'La brigada recibe un pequeño fondo para conservación. Es el momento de decidir en qué invertirlo antes de cerrar la misión.',
    question: '¿En qué utilizas el fondo?',
    options: [
      {
        label: 'Restaurar un corredor ripario con plantas nativas y monitoreo comunitario.',
        detail: 'Árboles junto al río que unen fragmentos de bosque.',
        points: 15,
        health: 12,
        tone: 'good',
        result:
          '¡Decisión de guardián! El corredor ripario conecta el bosque, protege el agua y ofrece nuevas rutas y presas al jaguar. Tu huella quedará por muchas generaciones.',
      },
      {
        label: 'Construir un centro de visitantes con exhibiciones de animales enjaulados.',
        detail: 'Así llegará más turismo.',
        points: -10,
        health: -8,
        tone: 'bad',
        result:
          'Los animales silvestres no son atracciones. La mejor forma de conocer al jaguar es observarlo a distancia en su hábitat, sin interferir.',
      },
      {
        label: 'Guardar el dinero sin invertirlo en el bosque.',
        detail: 'Por si acaso se necesita después.',
        points: 0,
        health: -4,
        tone: 'warn',
        result:
          'El fondo quedó sin uso mientras el bosque sigue esperando. Invertir a tiempo en restauración y monitoreo multiplica los resultados.',
      },
    ],
  },
];

export const MISSION_ENDINGS = [
  {
    id: 'leyenda',
    min: 75,
    title: 'Leyenda viva',
    icon: 'i-trophy',
    tone: 'gold',
    text:
      '¡Increíble, explorador! Tus decisiones fortalecieron a la comunidad, restauraron el bosque y protegieron al jaguar. El río vuelve a ser un corredor de vida y los jaguares recorren su territorio con tranquilidad. Te has ganado el título de Guardián de la selva.',
  },
  {
    id: 'esperanza',
    min: 45,
    title: 'Bosque en recuperación',
    icon: 'i-leaf',
    tone: 'green',
    text:
      'Lo hiciste bien: el bosque empieza a recuperarse y la comunidad confía en tu brigada. Aún quedan amenazas por atender, pero cada buena decisión acerca al jaguar a un futuro más seguro. ¡Puedes intentarlo de nuevo para lograr el final de leyenda!',
  },
  {
    id: 'alerta',
    min: 0,
    title: 'Señal de alerta',
    icon: 'i-alert',
    tone: 'earth',
    text:
      'El bosque sigue en riesgo: algunas decisiones no consideraron a la comunidad ni el impacto sobre el hábitat. No te desanimes: vuelve a intentarlo, escucha a Yagui y piensa cómo cada acción afecta al jaguar y a su hogar.',
  },
];

export const endingFor = (score) =>
  MISSION_ENDINGS.find((ending) => score >= ending.min) || MISSION_ENDINGS[MISSION_ENDINGS.length - 1];
