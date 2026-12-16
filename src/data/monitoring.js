// Datos demostrativos del Centro de monitoreo.
// Todo el contenido de este archivo es SIMULADO con fines educativos:
// no proviene de collares GPS, cámaras trampa ni animales reales.
// Las ubicaciones son regiones amplias; nunca coordenadas exactas.

export const RISK_META = {
  bajo: { label: 'Riesgo bajo', short: 'Bajo', tone: 'low', order: 0 },
  moderado: { label: 'Riesgo moderado', short: 'Moderado', tone: 'mid', order: 1 },
  alto: { label: 'Riesgo alto', short: 'Alto', tone: 'high', order: 2 },
};

export const MONITORING_TABS = [
  {
    id: 'ubicacion',
    index: '01',
    label: 'Ubicación',
    short: 'Zonas aproximadas',
    icon: 'i-gps',
    topbarLabel: 'Módulo 01 · Privacidad de ubicaciones',
    topbarTitle: 'Ubicación aproximada',
    readout: 'Zonas amplias · sin coordenadas',
  },
  {
    id: 'mapa',
    index: '02',
    label: 'Mapa',
    short: 'Capas del territorio',
    icon: 'i-map',
    topbarLabel: 'Módulo 02 · Cartografía interactiva',
    topbarTitle: 'Mapa de monitoreo',
    readout: 'Capas simuladas',
  },
  {
    id: 'habitat',
    index: '03',
    label: 'Hábitat',
    short: 'Condiciones actuales',
    icon: 'i-tree',
    topbarLabel: 'Módulo 03 · Salud del ecosistema',
    topbarTitle: 'Condiciones del hábitat',
    readout: 'Indicadores simulados',
  },
  {
    id: 'peligros',
    index: '04',
    label: 'Peligros',
    short: 'Riesgo y alertas',
    icon: 'i-alert',
    topbarLabel: 'Módulo 04 · Detección de posibles peligros',
    topbarTitle: 'Peligros y alertas',
    readout: 'Alertas informativas',
  },
  {
    id: 'actividad',
    index: '05',
    label: 'Actividad',
    short: 'Ritmo de 24 horas',
    icon: 'i-moon',
    topbarLabel: 'Módulo 05 · Patrones de actividad',
    topbarTitle: 'Actividad',
    readout: 'Patrón general',
  },
  {
    id: 'sonidos',
    index: '06',
    label: 'Sonidos',
    short: 'Paisaje sonoro',
    icon: 'i-sound',
    topbarLabel: 'Módulo 06 · Bioacústica demostrativa',
    topbarTitle: 'Paisaje sonoro',
    readout: 'Audio sintético',
  },
];

// ---------------------------------------------------------------------------
// Detección de posibles peligros (escenarios ilustrativos)
// ---------------------------------------------------------------------------

export const HAZARDS = [
  {
    id: 'deforestacion',
    name: 'Deforestación',
    icon: 'i-tree',
    risk: 'alto',
    lon: -76.05,
    lat: 0.18,
    zone: 'Amazonía norte · sector ilustrativo',
    title: 'Pérdida de cobertura arbórea',
    summary:
      'El escenario simulado muestra una reducción del dosel cerca de un área prioritaria para el jaguar. La pérdida de bosque es la amenaza más extendida para su supervivencia.',
    why:
      'Sin cobertura densa el jaguar pierde refugio y presas, debe atravesar zonas abiertas y queda más expuesto a la caza y a los conflictos.',
    signals: ['Pérdida de dosel estimada: 4,2 % en 12 meses', 'Nuevas trochas asociadas al borde del bosque', 'Dato demostrativo'],
    trend: 'Al alza',
    action:
      'Verificar con imágenes satelitales de distintas fechas y con reportes de guardaparques y comunidades antes de calificarla como alerta real.',
    protocol: [
      'Contrastar la detección con varias fuentes para descartar nubes, sombras o cambios estacionales.',
      'Confirmar en campo la pérdida de cobertura solo si existen condiciones de seguridad.',
      'Identificar si el área coincide con territorios sensibles para el jaguar y priorizar la verificación.',
      'Activar los canales institucionales competentes y documentar el caso sin exponer ubicaciones exactas.',
    ],
  },
  {
    id: 'incendio',
    name: 'Incendios forestales',
    icon: 'i-fire',
    risk: 'alto',
    lon: -77.72,
    lat: -2.42,
    zone: 'Amazonía sur · sector ilustrativo',
    title: 'Anomalías térmicas persistentes',
    summary:
      'Se detectan focos de calor anómalos en un paisaje con bosque estacionalmente seco. En temporada seca, un solo incendio puede recorrer miles de hectáreas.',
    why:
      'El fuego destruye nidos, refugios y presas. El jaguar debe desplazarse a parches más pequeños, donde compite por alimento y espacio.',
    signals: ['Dos anomalías térmicas persistentes en 48 h', 'Humedad relativa baja y viento del sureste', 'Dato demostrativo'],
    trend: 'Temporada seca',
    action:
      'Confirmar la anomalía con más de una fuente satelital y priorizar la seguridad de las personas y las comunidades antes que cualquier intervención.',
    protocol: [
      'Confirmar el evento con varias fuentes satelitales y revisar viento y condiciones del tiempo.',
      'Coordinar de inmediato con gestión de riesgos, comunidades y cuerpos de respuesta.',
      'No exponer ubicaciones sensibles ni promover el ingreso de personas no autorizadas.',
      'Evaluar el impacto sobre el hábitat y documentar el evento para el seguimiento posterior.',
    ],
  },
  {
    id: 'fragmentacion',
    name: 'Fragmentación del hábitat',
    icon: 'i-fragment',
    risk: 'moderado',
    lon: -78.45,
    lat: -1.35,
    zone: 'Piedemonte andino · sector ilustrativo',
    title: 'Bosque dividido en parches',
    summary:
      'Vías, cultivos y asentamientos separan los bloques de bosque del corredor andino-amazónico. El escenario simulado muestra un aumento de la distancia entre fragmentos.',
    why:
      'El aislamiento reduce el intercambio genético, disminuye las presas disponibles y obliga al jaguar a cruzar zonas riesgosas para encontrar pareja o alimento.',
    signals: ['Conectividad estimada: 57 % del escenario base', 'Tres corredores con presión creciente', 'Dato demostrativo'],
    trend: 'Estable con presión',
    action:
      'Priorizar la restauración de corredores riparios y pasos de fauna donde la distancia entre fragmentos es menor.',
    protocol: [
      'Mapear los parches de bosque y las rutas potenciales de conexión.',
      'Identificar fincas y comunidades dispuestas a participar en corredores productivos.',
      'Restaurar vegetación nativa en quebradas y bordes de bosque.',
      'Monitorear el uso de los corredores con cámaras trampa y reportes locales.',
    ],
  },
  {
    id: 'actividad-humana',
    name: 'Actividades humanas cercanas',
    icon: 'i-people',
    risk: 'moderado',
    lon: -79.08,
    lat: 0.88,
    zone: 'Chocó ecuatoriano · sector ilustrativo',
    title: 'Presencia humana en zona sensible',
    summary:
      'Registros simulados de cámaras y reportes comunitarios sugieren ingreso de personas a un sector con remanentes de bosque importantes para el jaguar.',
    why:
      'La presencia humana sostenida puede ahuyentar a las presas, aumentar el riesgo de cacería y provocar encuentros que terminan en represalias contra el jaguar.',
    signals: ['Aumento de ingresos en horario nocturno', 'Ruido de motores y luces en el borde del bosque', 'Dato demostrativo'],
    trend: 'En observación',
    action:
      'Revisar los registros con guardaparques y comunidades, priorizando siempre la seguridad de las personas y evitando confrontaciones.',
    protocol: [
      'Contrastar los registros de cámaras con información de guardaparques y comunidades.',
      'Priorizar la seguridad de las personas y la fauna antes de cualquier acción.',
      'Coordinar patrullajes comunitarios o institucionales según los protocolos locales.',
      'Documentar lo observado por canales oficiales, sin difundir coordenadas ni exponer a informantes.',
    ],
  },
  {
    id: 'conflicto',
    name: 'Conflictos fauna–comunidades',
    icon: 'i-target',
    risk: 'moderado',
    lon: -77.55,
    lat: -0.25,
    zone: 'Borde agrícola y ganadero · sector ilustrativo',
    title: 'Posible acercamiento al ganado',
    summary:
      'El escenario simulado muestra un aumento de reportes de ataques a animales domésticos en fincas cercanas a fragmentos de bosque, coincidiendo con menor disponibilidad de presas.',
    why:
      'Cuando escasean las presas naturales, el jaguar puede acercarse al ganado. Las represalias posteriores son una de las principales causas de muerte de jaguares.',
    signals: ['Tres reportes comunitarios en el último trimestre', 'Presas naturales estimadas a la baja', 'Dato demostrativo'],
    trend: 'En aumento',
    action:
      'Promover ganadería preventiva (cercas eléctricas, vigilancia nocturna) y acompañamiento técnico a los productores, sin señalar culpables.',
    protocol: [
      'Escuchar a las familias afectadas y registrar los hechos con respeto.',
      'Proponer medidas preventivas y esquemas de apoyo técnico o compensación.',
      'Mantener la información sensible solo en el equipo autorizado.',
      'Evaluar la evolución del conflicto y ajustar las medidas con la comunidad.',
    ],
  },
  {
    id: 'clima',
    name: 'Cambios en el entorno',
    icon: 'i-wave',
    risk: 'bajo',
    lon: -76.8,
    lat: -1.65,
    zone: 'Monitoreo regional · sector ilustrativo',
    title: 'Variabilidad del clima y sequías',
    summary:
      'Los registros simulados muestran lluvias por debajo del promedio en algunos meses y temperaturas algo más altas. Los cambios graduales del clima modifican la disponibilidad de agua y presas.',
    why:
      'Sequías más prolongadas reducen las fuentes de agua, afectan la vegetación y concentran a las presas y a los jaguares en los pocos sitios con humedad, aumentando su vulnerabilidad.',
    signals: ['Lluvia 12 % por debajo del promedio estacional', 'Nivel de quebradas en descenso', 'Dato demostrativo'],
    trend: 'Seguimiento continuo',
    action:
      'Mantener el monitoreo de fuentes de agua y priorizar la conservación de bosques riparios y humedales.',
    protocol: [
      'Dar seguimiento a las series de lluvia, temperatura y caudal de las quebradas.',
      'Identificar fuentes de agua críticas para la fauna y las comunidades.',
      'Proteger y restaurar la vegetación ribereña que mantiene la humedad del suelo.',
      'Compartir los resultados con la comunidad educativa y los equipos de conservación.',
    ],
  },
];

export const HAZARD_MAP = Object.fromEntries(HAZARDS.map((hazard) => [hazard.id, hazard]));

export const RISK_SUMMARY = [
  { id: 'alto', count: 2, label: 'Alertas de riesgo alto', note: 'Requieren verificación prioritaria.' },
  { id: 'moderado', count: 3, label: 'Escenarios de riesgo moderado', note: 'En observación y seguimiento.' },
  { id: 'bajo', count: 1, label: 'Escenario de riesgo bajo', note: 'Monitoreo continuo.' },
];

// ---------------------------------------------------------------------------
// Condiciones del hábitat (indicadores simulados)
// ---------------------------------------------------------------------------

export const HABITAT_INDICATORS = [
  {
    id: 'cobertura',
    label: 'Cobertura boscosa',
    value: 72,
    unit: '%',
    max: 100,
    status: 'Estable',
    tone: 'good',
    delta: '+1,2',
    note: 'Dosel continuo en las zonas prioritarias del escenario.',
    series: [68, 69, 70, 70, 71, 71, 72, 72, 72, 73, 72, 72],
  },
  {
    id: 'agua',
    label: 'Disponibilidad de agua',
    value: 81,
    unit: '%',
    max: 100,
    status: 'Favorable',
    tone: 'good',
    delta: '+2,0',
    note: 'Ríos, quebradas y humedales con caudal dentro del rango esperado.',
    series: [74, 76, 78, 79, 78, 80, 81, 81, 82, 81, 80, 81],
  },
  {
    id: 'presas',
    label: 'Abundancia de presas',
    value: 64,
    unit: '%',
    max: 100,
    status: 'Atención',
    tone: 'mid',
    delta: '−4,0',
    note: 'Índice simulado de pecaríes, venados y roedores grandes.',
    series: [72, 71, 70, 69, 70, 68, 67, 67, 66, 65, 64, 64],
  },
  {
    id: 'conectividad',
    label: 'Conectividad del paisaje',
    value: 57,
    unit: '%',
    max: 100,
    status: 'En riesgo',
    tone: 'high',
    delta: '−3,0',
    note: 'Facilidad del jaguar para moverse entre fragmentos de bosque.',
    series: [64, 63, 62, 62, 61, 60, 59, 59, 58, 58, 57, 57],
  },
  {
    id: 'presion',
    label: 'Presión humana',
    value: 38,
    unit: '/100',
    max: 100,
    status: 'Vigilancia',
    tone: 'mid',
    delta: '+5,0',
    note: 'Índice simulado de vías, asentamientos y actividades en el entorno.',
    series: [28, 29, 30, 31, 32, 32, 33, 34, 35, 36, 37, 38],
  },
];

export const HABITAT_STATE = {
  title: 'Vigilancia preventiva',
  text:
    'El hábitat del escenario conserva buena cobertura y agua, pero la conectividad y la disponibilidad de presas muestran señales de atención. La presión humana va en aumento.',
  label: 'Estado general del hábitat',
};

export const HABITAT_ZONES = [
  {
    id: 'amazonia',
    name: 'Amazonía',
    icon: 'i-tree',
    state: 'Buen estado relativo',
    tone: 'good',
    text: 'Mayor extensión de bosque continuo y fuentes de agua estables. La presión se concentra en los bordes agrícolas y vías nuevas.',
  },
  {
    id: 'piedemonte',
    name: 'Piedemonte andino',
    icon: 'i-route',
    state: 'Conectividad en riesgo',
    tone: 'mid',
    text: 'Corredor clave entre Andes y Amazonía. La cobertura está fragmentada por cultivos, carreteras y asentamientos.',
  },
  {
    id: 'choco',
    name: 'Chocó',
    icon: 'i-leaf',
    state: 'Fragmentación crítica',
    tone: 'high',
    text: 'Bosque muy húmedo y biodiverso, pero reducido a remanentes. Cada fragmento protegido es vital para el jaguar.',
  },
];


export const DATA_SOURCE_STEPS = [
  { num: '01', title: 'Dispositivos en campo', text: 'Cámaras trampa, grabadores acústicos o collares transmiten registros cifrados.' },
  { num: '02', title: 'Validación y privacidad', text: 'El equipo confirma la especie y generaliza la ubicación a una celda amplia.' },
  { num: '03', title: 'Integración', text: 'Los registros agregados se integran al panel sin exponer ubicaciones sensibles.' },
  { num: '04', title: 'Panel público', text: 'La ciudadanía ve tendencias y alertas educativas, nunca animales localizables.' },
];
