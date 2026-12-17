# YAGUARÍ

Plataforma educativa e interactiva para conocer y proteger al jaguar ecuatoriano y su hábitat.

Proyecto **React + Vite** (v2). Conserva la base visual y los componentes desarrollados de YAGUARÍ e incluye la expedición virtual por los hábitats del jaguar, el centro de monitoreo, la mascota YAGUI, cuatro juegos y un sistema de puntos e insignias.

## Ejecutar en local

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # genera dist/
npm run preview  # sirve dist/ en http://127.0.0.1:4173
```

## Secciones

1. **Inicio** — portada con la especie focal y acceso directo a «Conoce al jaguar» y «Juegos».
2. **Conoce al jaguar** — especie, cuerpo, alimentación, comportamiento, hábitat y rol ecológico.
3. **Centro de monitoreo** — complementa la información del jaguar con un panel de 6 módulos: Ubicación (privacidad por diseño), Mapa (capas de presencia, recorridos, conservación, amenazas y cambios), Hábitat (indicadores y series), Peligros (riesgo alto/moderado/bajo, alertas y protocolos), Actividad (ritmo de 24 horas) y Sonidos (paisaje sonoro demostrativo).
4. **Expedición virtual** — recorrido guiado por YAGUI con tres paradas por los hábitats del jaguar en Ecuador (Amazonía, Chocó y bosques de montaña). Incluye mapa de regiones amplias, fotografías, clima, vegetación, fauna interactiva, pistas con curiosidades y una felicitación con resumen al descubrir todas las pistas de las tres paradas. El progreso se guarda en el navegador.
5. **Juegos** — Trivia del Jaguar, Rompecabezas Salvaje (3×3, 4×4 y 5×5), Memoria de la Selva (8 parejas) y Misión: Salvar la Selva (6 decisiones y 3 finales). Cada juego otorga puntos e insignias.
6. **Conservación** — cinco compromisos personales, notas de convivencia y guía para reportar amenazas.

## Datos y privacidad

- **Todo el monitoreo es demostrativo**: los datos de los módulos del Centro de monitoreo son escenarios simulados con fines educativos y así se indica en la interfaz.
- **Privacidad por diseño**: nunca se muestran coordenadas exactas ni ubicaciones precisas de jaguares silvestres. Los mapas usan regiones amplias.
- **Progreso local**: puntos, insignias y compromisos se guardan en `localStorage` del navegador (sin cuentas ni servidores).

## Estructura

```
src/
  App.jsx                 estado global, scroll spy, toasts y YAGUI
  main.jsx                entrada + hojas de estilo
  context/SiteContext.jsx contexto compartido
  hooks/useRewards.js     progreso, insignias y actividades (localStorage)
  data/                   contenido, ecosistemas, animales, trivia, misión, monitoreo y mapas
  utils/                  almacenamiento local
  components/             secciones, expedición virtual, juegos, monitoreo y YAGUI
  styles/                 base.css (sistema visual existente) + estilos de las secciones nuevas
public/assets/            fotografías de referencia, fauna y mapa
```

## Créditos

Fotografías de jaguares y paisajes: Wikimedia Commons (ver créditos completos en el pie de página). Mapa base: geoBoundaries (ECU ADM1, CC0). Estado de conservación: UICN y fuentes citadas en el pie de página.
