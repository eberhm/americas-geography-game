// @ts-nocheck
/* global ol */
import React, { useEffect, useMemo, useRef, useState } from "react";
import features from "./features";

// === Configuración de OpenLayers ===
const OL_VERSION = "v9.1.0";
const OL_CSS = `https://cdn.jsdelivr.net/npm/ol@${OL_VERSION}/ol.css`;
const OL_JS = `https://cdn.jsdelivr.net/npm/ol@${OL_VERSION}/dist/ol.js`;

function loadCssOnce(href) {
  if (document.querySelector(`link[data-ol-css][href="${href}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  link.setAttribute("data-ol-css", "1");
  document.head.appendChild(link);
}

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[data-ol-js][src="${src}"]`)) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.defer = true;
    s.setAttribute("data-ol-js", "1");
    s.onload = () => resolve();
    s.onerror = (e) => reject(e);
    document.head.appendChild(s);
  });
}

// === i18n: lenguas oficiales de España ===
const LANGS = [
  { code: 'es', label: 'Español' },
  { code: 'ca', label: 'Català' },
  { code: 'gl', label: 'Galego' },
  { code: 'eu', label: 'Euskara' },
  { code: 'oc', label: 'Aranés' },
];

const STRINGS = {
  title:     { es: 'Adivina el accidente', ca: "Endevina l'accident", gl: 'Adiviña o accidente', eu: 'Asmatu istripu geografikoa', oc: "Endevina l'accident" },
  mode:      { es: 'Modo', ca: 'Mode', gl: 'Modo', eu: 'Modua', oc: 'Mòde' },
  modePlace: { es: 'Adivina el lugar', ca: 'Endevina el lloc', gl: 'Adiviña o lugar', eu: 'Lekuaren bila', oc: 'Endevina lo lòc' },
  modeName:  { es: 'Adivina el nombre', ca: 'Endevina el nom', gl: 'Adiviña o nome', eu: 'Izenaren bila', oc: 'Endevina lo nom' },
  promptName:{ es: 'Escribe el nombre del accidente', ca: "Escriu el nom de l'accident", gl: 'Escribe o nome do accidente', eu: 'Idatzi istripuaren izena', oc: "Escriu lo nom de l'accident" },

  hits:      { es: 'Aciertos', ca: 'Encerts', gl: 'Aciertos', eu: 'Asmatzeak', oc: 'Encertes' },
  fails:     { es: 'Fallos', ca: 'Errades', gl: 'Erros', eu: 'Hutsegiteak', oc: 'Errors' },
  points:    { es: 'Puntos', ca: 'Punts', gl: 'Puntos', eu: 'Puntuak', oc: 'Punts' },
  pending:   { es: 'Pendientes', ca: 'Pendents', gl: 'Pendentes', eu: 'Zain', oc: 'En cors' },
  attempts:  { es: 'Intentos', ca: 'Intents', gl: 'Intentos', eu: 'Saiakerak', oc: 'Ensages' },

  chooseModeTitle: { es: 'Elige modalidad', ca: 'Tria modalitat', gl: 'Escolle modalidade', eu: 'Aukeratu modua', oc: 'Causissètz la modalitat' },
  chooseModeHint:  { es: 'Puedes cambiar reiniciando la partida.', ca: 'Pots canviar reiniciant la partida.', gl: 'Podes cambiar reiniciando a partida.', eu: 'Aldatu dezakezu partida berrabiaraziz.', oc: 'Podètz cambiar en reiniciant la partida.' },

  check:     { es: 'Comprobar', ca: 'Comprovar', gl: 'Comprobar', eu: 'Egiaztatu', oc: 'Verificar' },
  playAgain: { es: 'Jugar de nuevo', ca: 'Tornar a jugar', gl: 'Xogar de novo', eu: 'Berriro jokatu', oc: 'Tornar jogar' },
  copy:      { es: 'Copiar resultado', ca: 'Copiar resultat', gl: 'Copiar resultado', eu: 'Emaitza kopiatu', oc: 'Copiar resultat' },
  review:    { es: 'Repasar fallados', ca: 'Repasar fallats', gl: 'Repasar fallados', eu: 'Hutsak berrikusi', oc: 'Repassar los mancaments' },

  summary:   { es: 'Resumen de la partida', ca: 'Resum de la partida', gl: 'Resumo da partida', eu: 'Partidaren laburpena', oc: 'Resumit de la partida' },
  completed: { es: 'Has completado', ca: 'Has completat', gl: 'Completaches', eu: 'Osatu duzu', oc: 'Avètz acabat' },
  accidents: { es: 'accidentes geográficos', ca: 'accidents geogràfics', gl: 'accidentes xeográficos', eu: 'istripu geografiko', oc: 'accidents geografics' },
  accuracy:  { es: 'Precisión', ca: 'Precisió', gl: 'Precisión', eu: 'Zehaztasuna', oc: 'Precision' },
  avgPts:    { es: 'Puntos por accidente', ca: 'Punts per accident', gl: 'Puntos por accidente', eu: 'Puntuak/istripu', oc: 'Punts per accident' },
  failedAccs:{ es: 'Accidentes fallados', ca: 'Accidents fallats', gl: 'Accidentes fallados', eu: 'Huts egindako istripuak', oc: 'Accidents en errors' },
  details:   { es: 'Ver detalle de aciertos e intentos', ca: "Veure detall d'encerts i intents", gl: 'Ver detalle de acertos e intentos', eu: 'Xehetasunak (asmateak eta saiakerak)', oc: 'Veire lo detalh' },
  language:  { es: 'Idioma', ca: 'Idioma', gl: 'Idioma', eu: 'Hizkuntza', oc: 'Lenga' },

  // UI ajustes
  lineTolerance: { es: 'Precisión líneas', ca: 'Precisió línies', gl: 'Precisión liñas', eu: 'Lerroen zehaztasuna', oc: 'Precision de linhas' },
  px: { es: 'px', ca: 'px', gl: 'px', eu: 'px', oc: 'px' },
};

// i18n de categorías (clave -> traducción)
const CAT_STRINGS = {
  linea_geografica: { es: 'línea geográfica', ca: 'línia geogràfica', gl: 'liña xeográfica', eu: 'lerro geografikoa', oc: 'linha geografica' },
  cordillera: { es: 'cordillera', ca: 'serralada', gl: 'cordilleira', eu: 'mendi-katea', oc: 'cadena montanhosa' },
  rio: { es: 'río', ca: 'riu', gl: 'río', eu: 'ibaia', oc: 'riu' },
  canal: { es: 'canal', ca: 'canal', gl: 'canle', eu: 'kanala', oc: 'canal' },
  estrecho: { es: 'estrecho', ca: 'estret', gl: 'estreito', eu: 'itsasartea', oc: 'estrech' },
  mar: { es: 'mar', ca: 'mar', gl: 'mar', eu: 'itsasoa', oc: 'mar' },
  oceano: { es: 'océano', ca: 'oceà', gl: 'océano', eu: 'ozeanoa', oc: 'ocean' },
  isla: { es: 'isla', ca: 'illa', gl: 'illa', eu: 'uhartea', oc: 'ilha' },
  desierto: { es: 'desierto', ca: 'desert', gl: 'deserto', eu: 'basamortua', oc: 'desert' },
  llanura: { es: 'llanura', ca: 'planura', gl: 'chaira', eu: 'ordokia', oc: 'planura' },
  meseta: { es: 'meseta', ca: 'altiplà', gl: 'chaira alta', eu: 'meseta', oc: 'platèu' },
  region: { es: 'región', ca: 'regió', gl: 'rexión', eu: 'eskualdea', oc: 'region' },
  peninsula: { es: 'península', ca: 'península', gl: 'península', eu: 'penintsula', oc: 'peninsula' },
  bahia: { es: 'bahía', ca: 'badia', gl: 'baía', eu: 'badia', oc: 'baia' },
  cuenca: { es: 'cuenca', ca: 'conca', gl: 'conca', eu: 'arroila', oc: 'conca' },
  lago: { es: 'lago', ca: 'llac', gl: 'lago', eu: 'aintzira', oc: 'lac' },
};
function tCat(lang, key){ return (CAT_STRINGS[key] && (CAT_STRINGS[key][lang] || CAT_STRINGS[key].es)) || key; }

function useI18n() {
  const [lang, setLang] = useState(() => (typeof localStorage !== 'undefined' && localStorage.getItem('lang')) || 'es');
  const t = (key) => (STRINGS[key] && (STRINGS[key][lang] || STRINGS[key].es)) || String(key);
  const setLanguage = (code) => { setLang(code); try { localStorage.setItem('lang', code); } catch {} };
  return { lang, setLanguage, t, LANGS };
}

// === Utilidades a nivel módulo (para tests y juego) ===
function shuffle(a) { const arr = [...a]; for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }
function pointInPolygon(pt, poly) { const [x, y] = pt; let inside = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; const denom = (yj - yi); const intersect = ((yi > y) !== (yj > y)) && x < (xj - xi) * (y - yi) / (Math.abs(denom) < 1e-9 ? (denom < 0 ? -1e-9 : 1e-9) : denom) + xi; if (intersect) inside = !inside; } return inside; }
function featureFromLonLatLine(line, color) {
  const coords = line.map(([lon, lat]) => ol.proj.fromLonLat([lon, lat]));
  const geom = new ol.geom.LineString(coords);
  const feat = new ol.Feature(geom);
  feat.setStyle(new ol.style.Style({ stroke: new ol.style.Stroke({ color, width: 3 }) }));
  return feat;
}
function isHit(item, coordinate3857, map){
  if (item.type === 'polygon'){
    const [lon, lat] = ol.proj.toLonLat(coordinate3857);
    return pointInPolygon([lon, lat], item.polygon);
  }
  // línea: comprobar proximidad en píxeles
  const coords = item.line.map(([lon, lat]) => ol.proj.fromLonLat([lon, lat]));
  const geom = new ol.geom.LineString(coords);
  const closest = geom.getClosestPoint(coordinate3857);
  const p1 = map.getPixelFromCoordinate(coordinate3857);
  const p2 = map.getPixelFromCoordinate(closest);
  const dx = p1[0]-p2[0], dy = p1[1]-p2[1];
  const dist = Math.hypot(dx,dy);
  return dist <= (lineHitPxRef?.current || 10); // tolerancia configurable
}
function centroidLonLat(ring){ let x=0,y=0,a=0; for(let i=0;i<ring.length;i++){ const [x1,y1]=ring[i], [x2,y2]=ring[(i+1)%ring.length]; const cross=x1*y2-x2*y1; a+=cross; x+=(x1+x2)*cross; y+=(y1+y2)*cross; } a*=0.5; if (Math.abs(a) < 1e-9){ const s=ring.reduce((acc,[lo,la])=>[acc[0]+lo,acc[1]+la],[0,0]); return [s[0]/ring.length, s[1]/ring.length]; } return [x/(6*a), y/(6*a)]; }
function featureFromLonLatPolygon(polygon, color) {
  const needsClose = polygon.length && (polygon[0][0] !== polygon[polygon.length-1][0] || polygon[0][1] !== polygon[polygon.length-1][1]);
  const closed = needsClose ? [...polygon, polygon[0]] : polygon;
  const ring = closed.map(([lon, lat]) => ol.proj.fromLonLat([lon, lat]));
  const poly = new ol.geom.Polygon([ring]);
  const feat = new ol.Feature(poly);
  let fillColor;
  if (color === "#22c55e") fillColor = "rgba(34,197,94,0.25)"; // verde
  else if (color === "#ef4444") fillColor = "rgba(239,68,68,0.25)"; // rojo
  else fillColor = `${color}55`;
  feat.setStyle(new ol.style.Style({ stroke: new ol.style.Stroke({ color, width: 2 }), fill: new ol.style.Fill({ color: fillColor }) }));
  return feat;
}
function scoreFromAttemptsLeft(attempts){ return Math.max(0, Math.min(3, attempts|0)); }
function maxPointsFor(total){ return Math.max(0, (total|0) * 3); }
function normalize(s){ return (s||"").toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s]/g,'').replace(/\s+/g,' ').trim(); }
function showTooltipOverlay(map, coordinate3857, title, imgUrl, color = "#111", opts = { autoShow: true, showTitle: true }){
  if (!map) return null;
  const { autoShow = true, showTitle = true } = opts || {};
  const el = document.createElement('div');
  el.className = 'ol-tooltip-card';
  el.style.position = 'relative';
  el.style.pointerEvents = 'auto';
  el.style.background = 'white';
  el.style.border = `2px solid ${color}`;
  el.style.borderRadius = '12px';
  el.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
  el.style.padding = '8px';
  el.style.minWidth = '140px';
  el.style.maxWidth = '220px';
  el.style.transition = 'opacity .25s ease';
  el.style.opacity = autoShow ? '1' : '0';

  if (imgUrl){
    const img = document.createElement('img');
    img.src = imgUrl; img.alt = title || 'imagen'; img.style.width='100%'; img.style.height='auto'; img.style.borderRadius='8px'; img.style.display='block';
    if (showTitle && title) img.style.marginBottom='6px';
    el.appendChild(img);
  }
  if (showTitle && title){
    const h = document.createElement('div');
    h.textContent = title;
    h.style.fontSize = '14px';
    h.style.fontWeight = '600';
    h.style.color = '#0f172a';
    el.appendChild(h);
  }

  if (autoShow) setTimeout(() => { el.style.opacity = '0'; }, 3000);

  const ov = new ol.Overlay({ element: el, position: coordinate3857, positioning: 'bottom-center', offset: [0, -8], stopEvent: false });
  map.addOverlay(ov);
  return ov;
}

export default function App() {
  useEffect(() => { loadCssOnce(OL_CSS); }, []);
  const { lang, setLanguage, t, LANGS } = useI18n();

  // === Datos de juego ===
  function normCat(raw){
    const s = (raw||'').toLowerCase();
    if (s.includes('línea')||s.includes('linea')) return 'linea_geografica';
    if (s.includes('cordiller')) return 'cordillera';
    if (s.includes('río')||s.includes('rio')) return 'rio';
    if (s.includes('canal')) return 'canal';
    if (s.includes('estrech')) return 'estrecho';
    if (s.includes('océano')||s.includes('oceano')) return 'oceano';
    if (s.includes('mar')) return 'mar';
    if (s.includes('isla')||s.includes('illa')) return 'isla';
    if (s.includes('desiert')) return 'desierto';
    if (s.includes('llanur')||s.includes('plana')||s.includes('plains')) return 'llanura';
    if (s.includes('meseta')||s.includes('altipl')) return 'meseta';
    if (s.includes('región')||s.includes('region')) return 'region';
    if (s.includes('peníns')||s.includes('penins')) return 'peninsula';
    if (s.includes('bah')||s.includes('bay')) return 'bahia';
    if (s.includes('cuenca')||s.includes('basin')) return 'cuenca';
    if (s.includes('lago')||s.includes('lake')) return 'lago';
    return raw||'region';
  }

  // Geometrías simplificadas (puedes sustituir por tu JSON completo)
  const allFeatures = useMemo(() => features, []);

  // Alias aceptados por id (para "Adivina el nombre")
  const ALIASES = useMemo(() => ({
    equator: ['ecuador', 'paralelo 0', 'parallel 0', 'equator'],
    tropic_cancer: ['trópico de cáncer', 'tropico de cancer', 'cancer tropic'],
    tropic_capricorn: ['trópico de capricornio', 'tropico de capricornio', 'capricorn tropic'],
    andes: ['andes', 'cordillera andes', 'cordillera de los andes'],
    amazon: ['amazonas', 'rio amazonas', 'amazon river'],
    orinoco: ['orinoco', 'rio orinoco'],
    parana: ['paraná', 'parana', 'rio paraná', 'rio parana'],
    panama_canal: ['canal de panamá', 'panama canal'],
    magellan: ['estrecho de magallanes', 'magallanes'],
    caribbean: ['mar caribe', 'caribe'],
    atlantic_south: ['atlántico', 'atlantico', 'océano atlántico', 'oceano atlantico'],
    pacific_south: ['pacífico', 'pacifico', 'océano pacífico', 'oceano pacifico'],
    cuba: ['cuba'],
    puerto_rico: ['puerto rico'],
    atacama: ['desierto de atacama', 'atacama'],
    pampas: ['pampas', 'la pampa'],
    llanos: ['llanos'],
    mato_grosso: ['mato grosso'],
    gran_chaco: ['gran chaco', 'el chaco', 'chaco'],
    patagonia: ['patagonia'],
    yucatan: ['península de yucatán', 'peninsula de yucatan', 'yucatán', 'yucatan'],
    florida: ['península de florida', 'peninsula de florida', 'florida'],
    hudson_bay: ['bahía de hudson', 'bahia de hudson', 'hudson bay'],
  }), []);

  // Imagen representativa por accidente (solo polígonos)
  const IMAGES = {
    caribbean: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Caribbean_Sea.jpg/320px-Caribbean_Sea.jpg",
    atlantic_south: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Atlantic_Ocean_-_en.png/400px-Atlantic_Ocean_-_en.png",
    pacific_south: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Pacific_Ocean_-_en.png/400px-Pacific_Ocean_-_en.png",
    cuba: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Cuba_%28satellite_image%29.jpg/320px-Cuba_%28satellite_image%29.jpg",
    puerto_rico: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Puerto_Rico_Topographic_Map-en.png/320px-Puerto_Rico_Topographic_Map-en.png",
    atacama: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Atacama_Desert_Dunes.jpg/320px-Atacama_Desert_Dunes.jpg",
    pampas: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Argentine_Pampas.jpg/512px-Argentine_Pampas.jpg",
    llanos: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Llanos_venezuela.jpg/320px-Llanos_venezuela.jpg",
    mato_grosso: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Mato_Grosso.jpg/320px-Mato_Grosso.jpg",
    gran_chaco: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Gran_Chaco_region_map.png/320px-Gran_Chaco_region_map.png",
    patagonia: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Torres_del_Paine%2C_Patagonia.jpg/320px-Torres_del_Paine%2C_Patagonia.jpg",
    yucatan: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Yucatan_Peninsula_topographic_map-es.svg/320px-Yucatan_Peninsula_topographic_map-es.svg.png",
    florida: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Florida_topographic_map-en.png/320px-Florida_topographic_map-en.png",
    hudson_bay: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Hudson_Bay_-_en.png/320px-Hudson_Bay_-_en.png",
  };

  // Estado de juego
  const [queue, setQueue] = useState(() => shuffle(allFeatures));
  const [idx, setIdx] = useState(0);
  const [points, setPoints] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [fails, setFails] = useState(0);
  const [failed, setFailed] = useState([]);
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState(null);
  const [streak, setStreak] = useState(0);
  const [ended, setEnded] = useState(false);
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [mode, setMode] = useState(null); // 'place' | 'name'
  const [guess, setGuess] = useState("");
  const [lineHitPx, setLineHitPx] = useState(10);
  const lineHitPxRef = useRef(lineHitPx);
  useEffect(()=>{ lineHitPxRef.current = lineHitPx; }, [lineHitPx]);

  // Refs para evitar cierres obsoletos
  const idxRef = useRef(idx);
  const queueRef = useRef(queue);
  const attemptsRef = useRef(attemptsLeft);
  const endedRef = useRef(ended);
  const modeRef = useRef(mode);
  useEffect(() => { idxRef.current = idx; }, [idx]);
  useEffect(() => { queueRef.current = queue; }, [queue]);
  useEffect(() => { attemptsRef.current = attemptsLeft; }, [attemptsLeft]);
  useEffect(() => { endedRef.current = ended; }, [ended]);
  useEffect(() => { modeRef.current = mode; }, [mode]);

  // Mapa y overlays
  const mapEl = useRef(null);
  const polyLayerRef = useRef(null);
  const mapRef = useRef(null);
  const overlaysRef = useRef([]); // overlays de polígonos coloreados
  const neutralRef = useRef(null); // feature neutral del objetivo actual (solo modo "name")
  const neutralOverlayRef = useRef(null);

  useEffect(() => {
    (async () => {
      await loadScriptOnce(OL_JS);
      const physicalLayer = new ol.layer.Tile({
        source: new ol.source.XYZ({ url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}", attributions: "© Esri, USGS, NOAA" })
      });
      const polySource = new ol.source.Vector();
      const polyLayer = new ol.layer.Vector({ source: polySource });
      const map = new ol.Map({ target: mapEl.current, layers: [physicalLayer, polyLayer], view: new ol.View({ center: ol.proj.fromLonLat([-60, -15]), zoom: 4 }) });
      mapRef.current = map;

      // Hover: mostrar tooltip del polígono bajo el puntero
      map.on('pointermove', (evt) => {
        const feature = map.forEachFeatureAtPixel(evt.pixel, f => f);
        overlaysRef.current.forEach((ov) => { const el = ov && ov.getElement && ov.getElement(); if (el) el.style.opacity = '0'; });
        if (feature && feature.get && feature.get('overlay')) {
          const ov = feature.get('overlay'); const el = ov.getElement && ov.getElement(); if (el) el.style.opacity = '1';
        }
      });

      // Click solo en modo "place"
      map.on("click", (evt) => {
        if (endedRef.current) return;
        if (modeRef.current !== 'place') return;
        const current = queueRef.current[idxRef.current];
        if (!current) return;

        const hit = isHit(current, evt.coordinate, map);
        if (hit) {
          const add = scoreFromAttemptsLeft(attemptsRef.current);
          const attemptsUsed = 4 - attemptsRef.current;
          setPoints((p) => p + add);
          setCorrect((c) => c + 1);
          setStreak((t) => t + 1);
          setResults((r) => [...r, { id: current.id, name: current.name, category: current.category, attempts: attemptsUsed, points: add, success: true }]);

          // Dibujar éxito (verde)
          const src = polyLayerRef.current.getSource();
          let feat;
          if (current.type === 'polygon') {
            feat = featureFromLonLatPolygon(current.polygon, "#22c55e");
          } else {
            feat = featureFromLonLatLine(current.line, "#22c55e");
          }
          feat.setId(current.id); feat.set('title', current.name); feat.set('img', IMAGES[current.id] || null);
          src.addFeature(feat);

          // Tooltip (sin foto si es línea)
          const cLL = current.type === 'polygon' ? centroidLonLat(current.polygon) : current.line[Math.floor(current.line.length/2)];
          const img = IMAGES[current.id] || null;
          const ov = showTooltipOverlay(mapRef.current, ol.proj.fromLonLat(cLL), current.name, img, "#22c55e", { autoShow: true, showTitle: true && !!img });
          if (ov) { feat.set('overlay', ov); overlaysRef.current.push(ov); }

          clearNeutral();
          next();
        } else {
          const left = Math.max(0, attemptsRef.current - 1);
          setAttemptsLeft(left);
          setStreak(0);
          if (left <= 0) {
            const current = queueRef.current[idxRef.current];
            setFails((f) => f + 1);
            setFailed((arr) => (arr.find((x) => x.id === current.id) ? arr : [...arr, current]));
            setResults((r) => [...r, { id: current.id, name: current.name, category: current.category, attempts: 3, points: 0, success: false }]);

            // Dibujar fallo (rojo)
            const src = polyLayerRef.current.getSource();
            let feat;
            if (current.type === 'polygon') {
              feat = featureFromLonLatPolygon(current.polygon, "#ef4444");
            } else {
              feat = featureFromLonLatLine(current.line, "#ef4444");
            }
            feat.setId(current.id); feat.set('title', current.name); feat.set('img', IMAGES[current.id] || null);
            src.addFeature(feat);

            const cLL = current.type === 'polygon' ? centroidLonLat(current.polygon) : current.line[Math.floor(current.line.length/2)];
            const img = IMAGES[current.id] || null;
            const ov = showTooltipOverlay(mapRef.current, ol.proj.fromLonLat(cLL), current.name, img, "#ef4444", { autoShow: true, showTitle: true && !!img });
            if (ov) { feat.set('overlay', ov); overlaysRef.current.push(ov); }
            clearNeutral();
            next();
          }
        }
      });

      polyLayerRef.current = polyLayer;
    })();
  }, []);

  // Cuando el usuario selecciona modo
  function startMode(m) {
    if (!m) return;
    setMode(m);
    setAttemptsLeft(3);
    setIdx(0);
    setEnded(false);
    setPoints(0); setCorrect(0); setFails(0); setFailed([]); setResults([]);
    // Mostrar el polígono/linea neutral si es modo nombre
    setTimeout(() => { if (m === 'name') showNeutralForCurrent(); }, 0);
  }

  // Mostrar neutral (solo objetivo actual, modo "name")
  function showNeutralForCurrent() {
    try {
      const cur = queueRef.current[idxRef.current]; if (!cur) return;
      const src = polyLayerRef.current && polyLayerRef.current.getSource && polyLayerRef.current.getSource(); if (!src) return;
      clearNeutral();
      let feat, geom;
      if (cur.type === 'polygon') {
        const srcRing = cur.polygon;
        const needsClose = srcRing.length && (srcRing[0][0] !== srcRing[srcRing.length-1][0] || srcRing[0][1] !== srcRing[srcRing.length-1][1]);
        const closed = needsClose ? [...srcRing, srcRing[0]] : srcRing;
        const ring = closed.map(([lon, lat]) => ol.proj.fromLonLat([lon, lat]));
        geom = new ol.geom.Polygon([ring]);
        feat = new ol.Feature(geom);
        feat.setStyle(new ol.style.Style({ stroke: new ol.style.Stroke({ color: '#0284c7', width: 2, lineDash: [6,4] }), fill: new ol.style.Fill({ color: 'rgba(2,132,199,0.12)' }) }));
      } else {
        const coords = cur.line.map(([lon, lat]) => ol.proj.fromLonLat([lon, lat]));
        geom = new ol.geom.LineString(coords);
        feat = new ol.Feature(geom);
        feat.setStyle(new ol.style.Style({ stroke: new ol.style.Stroke({ color: '#0284c7', width: 3, lineDash: [6,4] }) }));
      }
      feat.set('title', cur.name); feat.set('img', IMAGES[cur.id] || null);
      src.addFeature(feat);
      neutralRef.current = feat;
      try { const view = mapRef.current && mapRef.current.getView && mapRef.current.getView(); if (view && geom.getExtent) view.fit(geom.getExtent(), { padding: [60, 60, 60, 60], duration: 500, maxZoom: 6 }); } catch {}
      const img = IMAGES[cur.id] || null;
      if (img) {
        const cLL = cur.type === 'polygon' ? centroidLonLat(cur.polygon) : cur.line[Math.floor(cur.line.length/2)];
        const ov = showTooltipOverlay(mapRef.current, ol.proj.fromLonLat(cLL), '', img, '#0284c7', { autoShow: true, showTitle: false });
        neutralOverlayRef.current = ov;
        if (ov) { feat.set('overlay', ov); overlaysRef.current.push(ov); }
      }
    } catch (e) { /* noop */ }
  }

  function clearNeutral() {
    try {
      const src = polyLayerRef.current && polyLayerRef.current.getSource && polyLayerRef.current.getSource();
      if (neutralRef.current && src && src.removeFeature) { src.removeFeature(neutralRef.current); neutralRef.current = null; }
      if (neutralOverlayRef.current) {
        const el = neutralOverlayRef.current.getElement && neutralOverlayRef.current.getElement(); if (el) el.style.opacity = '0';
        overlaysRef.current = overlaysRef.current.filter((ov) => ov !== neutralOverlayRef.current);
        neutralOverlayRef.current = null;
      }
    } catch {}
  }

  function next() {
    setGuess("");
    setAttemptsLeft(3);
    setIdx((i) => (i + 1 >= queueRef.current.length ? (setEnded(true), i) : i + 1));
    setTimeout(() => { if (!endedRef.current && modeRef.current === 'name') showNeutralForCurrent(); }, 0);
  }

  // Reiniciar partida completa (volver a elegir modo)
  function resetGame() {
    setMode(null);
    setQueue(shuffle(allFeatures));
    setIdx(0);
    setPoints(0);
    setCorrect(0);
    setFails(0);
    setFailed([]);
    setResults([]);
    setStreak(0);
    setEnded(false);
    setAttemptsLeft(3);
    setGuess("");
    clearNeutral();
    try { const src = polyLayerRef.current && polyLayerRef.current.getSource && polyLayerRef.current.getSource(); if (src && src.clear) src.clear(); } catch (e) { console.warn("Error clearing source", e && e.message); }
  }

  // Modo repaso (mantiene modo actual)
  function reviewFailed() {
    if (!failed.length) return;
    setQueue(shuffle(failed));
    setIdx(0);
    setAttemptsLeft(3);
    setEnded(false);
    setPoints(0); setCorrect(0); setFails(0); setFailed([]); setResults([]);
    clearNeutral();
    try { const src = polyLayerRef.current && polyLayerRef.current.getSource && polyLayerRef.current.getSource(); if (src && src.clear) src.clear(); } catch (e) { console.warn("Error clearing source", e && e.message); }
    setTimeout(() => { if (modeRef.current === 'name') showNeutralForCurrent(); }, 0);
  }

  const pending = Math.max(0, queue.length - idx - (ended ? 0 : 1));
  const total = queue.length;
  const maxPtsVal = maxPointsFor(total);
  const accuracy = total ? Math.round((correct / total) * 100) : 0;
  const avgPts = total ? (points / total).toFixed(2) : "0.00";
  const current = queue[idx];

  // === Lógica de "Adivina el nombre" ===
  function checkNameGuess(){
    if (!current) return;
    const norm = normalize(guess);
    const accepted = new Set([normalize(current.name), ...((ALIASES[current.id]||[]).map(normalize))]);
    if (accepted.has(norm)) {
      const add = scoreFromAttemptsLeft(attemptsRef.current);
      const attemptsUsed = 4 - attemptsRef.current;
      setPoints((p) => p + add);
      setCorrect((c) => c + 1);
      setStreak((t) => t + 1);
      setResults((r) => [...r, { id: current.id, name: current.name, attempts: attemptsUsed, points: add, success: true }]);
      // añadir geometría verde y tooltip
      const src = polyLayerRef.current && polyLayerRef.current.getSource && polyLayerRef.current.getSource();
      let feat;
      if (current.type === 'polygon') {
        feat = featureFromLonLatPolygon(current.polygon, "#22c55e");
      } else {
        feat = featureFromLonLatLine(current.line, "#22c55e");
      }
      feat.setId(current.id); feat.set('title', current.name); feat.set('img', IMAGES[current.id] || null);
      if (src && src.addFeature) src.addFeature(feat);
      const centerLL = current.type === 'polygon' ? centroidLonLat(current.polygon) : current.line[Math.floor(current.line.length/2)];
      const ov = showTooltipOverlay(mapRef.current, ol.proj.fromLonLat(centerLL), current.name, IMAGES[current.id] || null, "#22c55e", { autoShow: true, showTitle: !!IMAGES[current.id] });
      if (ov) { feat.set('overlay', ov); overlaysRef.current.push(ov); }
      clearNeutral();
      next();
    } else {
      const left = Math.max(0, attemptsRef.current - 1);
      setAttemptsLeft(left);
      setStreak(0);
      if (left <= 0) {
        setFails((f) => f + 1);
        setFailed((arr) => (arr.find((x) => x.id === current.id) ? arr : [...arr, current]));
        setResults((r) => [...r, { id: current.id, name: current.name, attempts: 3, points: 0, success: false }]);
        const src = polyLayerRef.current && polyLayerRef.current.getSource && polyLayerRef.current.getSource();
        let feat;
        if (current.type === 'polygon') {
          feat = featureFromLonLatPolygon(current.polygon, "#ef4444");
        } else {
          feat = featureFromLonLatLine(current.line, "#ef4444");
        }
        feat.setId(current.id); feat.set('title', current.name); feat.set('img', IMAGES[current.id] || null);
        if (src && src.addFeature) src.addFeature(feat);
        const centerLL = current.type === 'polygon' ? centroidLonLat(current.polygon) : current.line[Math.floor(current.line.length/2)];
        const ov = showTooltipOverlay(mapRef.current, ol.proj.fromLonLat(centerLL), current.name, IMAGES[current.id] || null, "#ef4444", { autoShow: true, showTitle: !!IMAGES[current.id] });
        if (ov) { feat.set('overlay', ov); overlaysRef.current.push(ov); }
        clearNeutral();
        next();
      }
    }
  }

  function handleGuessKey(e){ if (e.key === 'Enter') checkNameGuess(); }

  return (
    <div className="w-full h-screen bg-sky-100 text-slate-800">
      {/* HUD superior */}
      <div className="absolute top-3 left-3 right-3 mx-auto max-w-5xl z-10">
        <div className="bg-white/90 p-4 rounded-2xl shadow flex flex-col gap-2">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h1 className="text-xl font-semibold">🌎 {t('title')}</h1>
              <div className="text-xs text-slate-500">{t('mode')}: {mode === 'place' ? t('modePlace') : mode === 'name' ? t('modeName') : '–'}</div>
              <div>{ended ? "Juego terminado" : (mode === 'place' ? (current ? `${tCat(lang, normCat(current.category))} • ${current.name}` : '') : (current ? `${tCat(lang, normCat(current.category))}` : ''))}</div>
            </div>
            <div className="text-sm space-x-4 whitespace-nowrap">
              {/* Selector de idioma */}
              <label className="mr-1 text-xs text-slate-500">{t('language')}:</label>
              <select className="px-2 py-1 border rounded" value={lang} onChange={(e)=>setLanguage(e.target.value)}>
                {LANGS.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
              </select>
              <label className="ml-3 mr-1 text-xs text-slate-500">{t('lineTolerance')}:</label>
              <input type="range" min={6} max={20} value={lineHitPx} onChange={(e)=>setLineHitPx(parseInt(e.target.value,10)||10)} title={`${t('lineTolerance')}: ${lineHitPx}${t('px')}`} />
              <span>✅ {t('hits')}: {correct}</span>
              <span>❌ {t('fails')}: {fails}</span> <span>⭐ {t('points')}: {points}</span>
              <span>🗺️ {t('pending')}: {pending}</span>
              <span>❤️ {t('attempts')}: {attemptsLeft}</span>
            </div>
          </div>

          {/* Input solo en modo "Adivina el nombre" */}
          {mode === 'name' && !ended && (
            <div className="flex gap-2 items-center">
              <input className="flex-1 px-3 py-2 rounded-lg border border-slate-300" placeholder={`${t('promptName')}...`} value={guess} onChange={(e)=>setGuess(e.target.value)} onKeyDown={handleGuessKey} aria-label={t('promptName')} />
              <button className="px-3 py-2 rounded-lg bg-emerald-600 text-white hover:opacity-90" onClick={checkNameGuess}>{t('check')}</button>
            </div>
          )}

          {message && <div className="text-sm p-2 bg-slate-100 border rounded">{message}</div>}
        </div>
      </div>

      {/* Mapa */}
      <div ref={mapEl} className="w-full h-full" />

      {/* Selector de modo al inicio */}
      {mode === null && (
        <div className="absolute inset-0 z-20 grid place-items-center bg-black/40">
          <div className="bg-white rounded-3xl shadow-2xl w-[92%] max-w-xl p-6 sm:p-8 text-center">
            <h2 className="text-2xl font-bold mb-2">{t('chooseModeTitle')}</h2>
            <p className="text-slate-600 mb-6">{t('chooseModeHint')}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <button className="px-4 py-3 rounded-xl bg-sky-600 text-white hover:opacity-90" onClick={()=>startMode('place')}>{t('modePlace')}</button>
              <button className="px-4 py-3 rounded-xl bg-emerald-600 text-white hover:opacity-90" onClick={()=>startMode('name')}>{t('modeName')}</button>
            </div>
          </div>
        </div>
      )}

      {/* Card de resumen final */}
      {ended && (
        <div className="absolute inset-0 z-20 grid place-items-center bg-black/40">
          <div className="bg-white rounded-3xl shadow-2xl w-[92%] max-w-xl p-6 sm:p-8 text-center">
            <h2 className="text-3xl font-extrabold mb-2">{t('summary')}</h2>
            <p className="text-slate-600 mb-6">{t('completed')} {total} {t('accidents')}.</p>
            <div className="grid grid-cols-2 gap-3 text-left mb-6">
              <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-xs uppercase text-slate-500">{t('points')}</div><div className="text-2xl font-bold">{points}/{maxPtsVal}</div></div>
              <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-xs uppercase text-slate-500">{t('hits')}</div><div className="text-2xl font-bold">{correct} / {total}</div></div>
              <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-xs uppercase text-slate-500">{t('fails')}</div><div className="text-2xl font-bold">{fails}</div></div>
              <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-xs uppercase text-slate-500">{t('accuracy')}</div><div className="text-2xl font-bold">{accuracy}%</div></div>
              <div className="p-3 rounded-xl bg-slate-50 border col-span-2"><div className="text-xs uppercase text-slate-500">{t('avgPts')}</div><div className="text-2xl font-bold">{avgPts}</div></div>
            </div>

            {fails > 0 && (
              <div className="text-left mb-6">
                <div className="text-xs uppercase text-slate-500 mb-2">{t('failedAccs')}</div>
                <ul className="max-h-40 overflow-auto pr-2 space-y-1">
                  {failed.map((f) => (
                    <li key={f.id} className="flex items-center gap-2 text-slate-700">
                      <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span>{f.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {results.length > 0 && (
              <details className="text-left mb-6">
                <summary className="cursor-pointer select-none text-slate-700 hover:underline">{t('details')}</summary>
                <ul className="mt-3 space-y-1 max-h-48 overflow-auto pr-2">
                  {results.map((r, i) => (
                    <li key={`${r.id}-${i}`} className="flex items-center justify-between gap-2 text-sm">
                      <span className="flex items-center gap-2">
                        <span className={`inline-block w-2.5 h-2.5 rounded-full ${r.success ? 'bg-emerald-500/80' : 'bg-red-500/80'}`} />
                        <span>{r.name}</span>
                      </span>
                      <span className="text-slate-600">
                        {r.success ? '✅' : '❌'} {r.attempts} {r.attempts === 1 ? 'intento' : 'intentos'} → +{r.points}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            )}

            <div className="flex flex-wrap justify-center gap-3">
              <button className="px-4 py-2 rounded-xl bg-sky-600 text-white hover:opacity-90" onClick={resetGame}>{t('playAgain')}</button>
              <button className="px-4 py-2 rounded-xl bg-slate-700 text-white hover:opacity-90" onClick={() => navigator.clipboard && navigator.clipboard.writeText && navigator.clipboard.writeText(`Puntos: ${points}, Aciertos: ${correct}/${total}, Fallos: ${fails}, Precisión: ${accuracy}%`)}>{t('copy')}</button>
              <button className="px-4 py-2 rounded-xl bg-rose-600 text-white hover:opacity-90 disabled:opacity-50" onClick={reviewFailed} disabled={!failed.length}>{t('review')} ({failed.length})</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// === Tests rápidos en consola ===
(function tests(){
  try {
    // Score mapping
    console.assert(scoreFromAttemptsLeft(3) === 3, "1er intento debe dar 3 puntos");
    console.assert(scoreFromAttemptsLeft(2) === 2, "2º intento debe dar 2 puntos");
    console.assert(scoreFromAttemptsLeft(1) === 1, "3er intento debe dar 1 punto");
    console.assert(scoreFromAttemptsLeft(0) === 0, "0 intentos restantes => 0 puntos");

    // PIP básico
    const square = [[0,0],[1,0],[1,1],[0,1]];
    console.assert(pointInPolygon([0.5,0.5], square) === true, "PIP interior debe ser true");
    console.assert(pointInPolygon([1.5,0.5], square) === false, "PIP exterior debe ser false");

    // Centroid simple
    const c = centroidLonLat(square);
    console.assert(Math.abs(c[0]-0.5)<1e-6 && Math.abs(c[1]-0.5)<1e-6, "centroid cuadrado (0.5,0.5)");

    // Normalización de nombres
    console.assert(normalize("Selvá Amazónica!!") === "selva amazonica", "normalización acentos/puntuación");

    // isHit en líneas: distancia 0 siempre acierta (con tolerancia 10 por defecto)
    const fakeMap = { getPixelFromCoordinate: () => [100,100] };
    const lineItem = { type:'line', line: [[0,0],[1,1]] };
    const coord = [0,0];
    // Monkey-patch de ol.proj para esta aserción aislada
    const _to = ol.proj.toLonLat; const _from = ol.proj.fromLonLat;
    try {
      ol.proj.toLonLat = (xy)=>xy; ol.proj.fromLonLat = (xy)=>xy;
      console.assert(isHit(lineItem, coord, fakeMap) === true, "isHit(line): click exacto debe acertar");
    } finally {
      ol.proj.toLonLat = _to; ol.proj.fromLonLat = _from;
    }

    // i18n categorías
    console.assert(tCat('es','rio') === 'río', "tCat español río");
    console.assert(tCat('ca','bahia') === 'badia', "tCat català badia");
  } catch (e) {
    console.warn("Tests omitidos (OL o entorno no listo)", e && e.message);
  }
})();
