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
    topbarLabel: 'Módulo 01 · Privacidad',
    topbarTitle: 'Ubicación aproximada',
    readout: 'Sin coordenadas exactas',
  },
  {
    id: 'mapa',
    index: '02',
    label: 'Mapa',
    short: 'Capas del territorio',
    icon: 'i-map',
    topbarLabel: 'Módulo 02 · Cartografía',
    topbarTitle: 'Mapa de monitoreo',
    readout: 'Capas simuladas',
  },
  {
    id: 'habitat',
    index: '03',
    label: 'Hábitat',
    short: 'Salud del hábitat',
    icon: 'i-tree',
    topbarLabel: 'Módulo 03 · Hábitat',
    topbarTitle: 'Estado del hábitat',
    readout: 'Indicadores simulados',
  },
  {
    id: 'peligros',
    index: '04',
    label: 'Peligros',
    short: 'Riesgo y alertas',
    icon: 'i-alert',
    topbarLabel: 'Módulo 04 · Peligros',
    topbarTitle: 'Peligros y alertas',
    readout: 'Alertas ilustrativas',
  },
  {
    id: 'sonidos',
    index: '05',
    label: 'Sonidos',
    short: 'Paisaje sonoro',
    icon: 'i-sound',
    topbarLabel: 'Módulo 05 · Sonido',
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
    zone: 'Amazonía norte · ilustrativo',
    title: 'Pérdida de cobertura arbórea',
    summary: 'El escenario simulado muestra pérdida de dosel en un área prioritaria para el jaguar.',
    why: 'Sin cobertura densa pierde refugio y presas, y queda más expuesto a la caza.',
    signals: ['Pérdida de dosel: 4,2 % en 12 meses', 'Nuevas trochas en el borde del bosque'],
    trend: 'Al alza',
    action: 'Confirmar con imágenes satelitales y reportes locales.',
    protocol: [
      'Contrastar la pérdida con imágenes de varias fechas.',
      'Verificar en campo solo si hay condiciones de seguridad.',
      'Reportar por canales oficiales sin exponer ubicaciones exactas.',
    ],
  },
  {
    id: 'incendio',
    name: 'Incendios forestales',
    icon: 'i-fire',
    risk: 'alto',
    lon: -77.72,
    lat: -2.42,
    zone: 'Amazonía sur · ilustrativo',
    title: 'Anomalías térmicas persistentes',
    summary: 'Focos de calor anómalos en un paisaje de bosque estacionalmente seco.',
    why: 'El fuego destruye refugios y presas y empuja al jaguar a parches más pequeños.',
    signals: ['Dos anomalías térmicas en 48 h', 'Humedad baja y viento del sureste'],
    trend: 'Temporada seca',
    action: 'Verificar la anomalía y priorizar la seguridad de las personas.',
    protocol: [
      'Confirmar el evento con varias fuentes satelitales.',
      'Coordinar con gestión de riesgos y comunidades.',
      'No exponer ubicaciones ni promover ingresos no autorizados.',
    ],
  },
  {
    id: 'fragmentacion',
    name: 'Fragmentación del hábitat',
    icon: 'i-fragment',
    risk: 'moderado',
    lon: -78.45,
    lat: -1.35,
    zone: 'Piedemonte andino · ilustrativo',
    title: 'Bosque dividido en parches',
    summary: 'Vías, cultivos y asentamientos separan los bloques de bosque del corredor andino-amazónico.',
    why: 'El aislamiento reduce el intercambio genético y obliga al jaguar a cruzar zonas riesgosas.',
    signals: ['Conectividad: 57 % del escenario base', 'Tres corredores con presión creciente'],
    trend: 'Estable con presión',
    action: 'Restaurar corredores riparios y pasos de fauna.',
    protocol: [
      'Mapear parches de bosque y rutas de conexión.',
      'Sumar fincas y comunidades dispuestas a restaurar.',
      'Monitorear los corredores con reportes locales.',
    ],
  },
  {
    id: 'actividad-humana',
    name: 'Actividades humanas cercanas',
    icon: 'i-people',
    risk: 'moderado',
    lon: -79.08,
    lat: 0.88,
    zone: 'Chocó ecuatoriano · ilustrativo',
    title: 'Presencia humana en zona sensible',
    summary: 'Registros simulados sugieren ingreso de personas a un sector sensible para el jaguar.',
    why: 'La presencia humana ahuyenta presas y aumenta el riesgo de cacería y represalias.',
    signals: ['Más ingresos en horario nocturno', 'Motores y luces en el borde del bosque'],
    trend: 'En observación',
    action: 'Revisar los registros y coordinar patrullajes locales.',
    protocol: [
      'Contrastar los registros con guardaparques y comunidades.',
      'Priorizar la seguridad de las personas y la fauna.',
      'Documentar por canales oficiales, sin difundir coordenadas.',
    ],
  },
  {
    id: 'conflicto',
    name: 'Conflictos fauna–comunidades',
    icon: 'i-target',
    risk: 'moderado',
    lon: -77.55,
    lat: -0.25,
    zone: 'Borde agrícola y ganadero · ilustrativo',
    title: 'Posible acercamiento al ganado',
    summary: 'Aumentan los reportes simulados de ataques a animales domésticos cerca de fragmentos de bosque.',
    why: 'Cuando escasean las presas, el jaguar se acerca al ganado y sufre represalias.',
    signals: ['Tres reportes comunitarios en el trimestre', 'Presas naturales a la baja'],
    trend: 'En aumento',
    action: 'Promover ganadería preventiva y acompañamiento técnico.',
    protocol: [
      'Escuchar a las familias afectadas y registrar los hechos.',
      'Proponer medidas preventivas y apoyo técnico.',
      'Mantener la información sensible en el equipo autorizado.',
    ],
  },
  {
    id: 'clima',
    name: 'Cambios en el entorno',
    icon: 'i-wave',
    risk: 'bajo',
    lon: -76.8,
    lat: -1.65,
    zone: 'Monitoreo regional · ilustrativo',
    title: 'Variabilidad del clima y sequías',
    summary: 'Lluvias por debajo del promedio y temperaturas algo más altas en el escenario simulado.',
    why: 'Las sequías reducen el agua y concentran presas y jaguares en pocos sitios húmedos.',
    signals: ['Lluvia 12 % bajo el promedio estacional', 'Quebradas en descenso'],
    trend: 'Seguimiento continuo',
    action: 'Proteger bosques riparios y humedales.',
    protocol: [
      'Seguir lluvia, temperatura y caudal de las quebradas.',
      'Identificar y proteger las fuentes de agua críticas.',
      'Compartir resultados con comunidades y equipos de conservación.',
    ],
  },
];

export const HAZARD_MAP = Object.fromEntries(HAZARDS.map((hazard) => [hazard.id, hazard]));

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
    series: [28, 29, 30, 31, 32, 32, 33, 34, 35, 36, 37, 38],
  },
];

export const HABITAT_STATE = {
  title: 'Vigilancia preventiva',
  text: 'Buena cobertura y agua; conectividad y presas en atención. La presión humana va en aumento.',
  label: 'Estado general del hábitat',
};

export const HABITAT_ZONES = [
  {
    id: 'amazonia',
    name: 'Amazonía',
    icon: 'i-tree',
    state: 'Buen estado relativo',
    tone: 'good',
    text: 'Mayor extensión de bosque continuo y agua estable; la presión se concentra en los bordes agrícolas.',
  },
  {
    id: 'piedemonte',
    name: 'Piedemonte andino',
    icon: 'i-route',
    state: 'Conectividad en riesgo',
    tone: 'mid',
    text: 'Corredor clave entre Andes y Amazonía, fragmentado por cultivos, vías y asentamientos.',
  },
  {
    id: 'choco',
    name: 'Chocó',
    icon: 'i-leaf',
    state: 'Fragmentación crítica',
    tone: 'high',
    text: 'Bosque muy húmedo reducido a remanentes; cada fragmento protegido es vital.',
  },
];
