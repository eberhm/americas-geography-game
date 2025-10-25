export default [
  /* ===================== LÍNEAS GEOGRÁFICAS ===================== */
  {
    "id": "equator",
    "type": "line",
    "category": "linea_geografica",
    "name": "Ecuador",
    "line": [[-81,0],[-70,0],[-60,0],[-50,0],[-40,0],[-30,0]]
  },
  {
    "id": "tropic_cancer",
    "type": "line",
    "category": "linea_geografica",
    "name": "Trópico de Cáncer",
    "line": [[-120,23.5],[-110,23.5],[-100,23.5],[-90,23.5],[-80,23.5],[-70,23.5]]
  },
  {
    "id": "tropic_capricorn",
    "type": "line",
    "category": "linea_geografica",
    "name": "Trópico de Capricornio",
    "line": [[-80,-23.5],[-70,-23.5],[-60,-23.5],[-50,-23.5],[-40,-23.5]]
  },
  {
    "id": "antarctic_circle",
    "type": "line",
    "category": "linea_geografica",
    "name": "Círculo Polar Antártico",
    "line": [[-90,-66.56],[-70,-66.56],[-50,-66.56]]
  },

  /* ===================== CORDILLERAS / LÍNEAS ===================== */
  {
    "id": "andes",
    "type": "line",
    "category": "cordillera",
    "name": "Cordillera de los Andes",
    "line": [[-79,9],[-77,6],[-78,-4],[-76,-12],[-74,-18],[-73,-23],[-73,-28],[-74,-35],[-73,-42],[-73,-50],[-72,-55]]
  },
  {
    "id": "appalachians",
    "type": "line",
    "category": "cordillera",
    "name": "Apalaches",
    "line": [[-81,38],[-80,36],[-79,34],[-78,32],[-77,30]]
  },

  /* ===================== RÍOS (LÍNEAS) ===================== */
  {
    "id": "amazon",
    "type": "line",
    "category": "rio",
    "name": "Río Amazonas",
    "line": [[-79,-3],[-74,-3],[-68,-3],[-62,-2],[-56,-1.5],[-50,-1]]
  },
  {
    "id": "orinoco",
    "type": "line",
    "category": "rio",
    "name": "Río Orinoco",
    "line": [[-72,4],[-69,5.5],[-66.5,7],[-63,9.5]]
  },
  {
    "id": "parana",
    "type": "line",
    "category": "rio",
    "name": "Río Paraná",
    "line": [[-58,-25],[-59,-27],[-60,-30],[-58,-33]]
  },
  {
    "id": "sao_francisco",
    "type": "line",
    "category": "rio",
    "name": "Río São Francisco",
    "line": [[-44,-21],[-43,-18],[-41,-15],[-39,-11]]
  },
  {
    "id": "magdalena",
    "type": "line",
    "category": "rio",
    "name": "Río Magdalena",
    "line": [[-76,10.8],[-75,9.0],[-74.6,7.5],[-74.8,5.5]]
  },

  /* ===================== CANALES / ESTRECHOS (LÍNEAS) ===================== */
  {
    "id": "panama_canal",
    "type": "line",
    "category": "canal",
    "name": "Canal de Panamá",
    "line": [[-79.92,9.35],[-79.7,9.2],[-79.55,9.1]]
  },
  {
    "id": "magellan",
    "type": "line",
    "category": "estrecho",
    "name": "Estrecho de Magallanes",
    "line": [[-74.7,-52.8],[-73.4,-52.8],[-71.6,-52.8]]
  },
  {
    "id": "beagle_channel",
    "type": "line",
    "category": "estrecho",
    "name": "Canal Beagle",
    "line": [[-68.7,-55.0],[-67.9,-54.9],[-67.2,-54.9]]
  },

  /* ===================== MARES / OCÉANOS (POLÍGONOS) ===================== */
  {
    "id": "caribbean",
    "type": "polygon",
    "category": "mar",
    "name": "Mar Caribe",
    "polygon": [[-88,22],[-85,23],[-82,24],[-78,23],[-74,22],[-70,20],[-68,18],[-66,16],[-64,14],[-62,12],[-60,10],[-65,8],[-70,9],[-75,10],[-80,11],[-84,12],[-87,14],[-89,16],[-90,18],[-88,20]]
  },
  {
    "id": "gulf_of_mexico",
    "type": "polygon",
    "category": "bahia",
    "name": "Golfo de México",
    "polygon": [[-97,30],[-94,30],[-91,30],[-88,29],[-85,28],[-82,26],[-80,24],[-82,22],[-84,21],[-86,20],[-90,18],[-94,18],[-97,20],[-98,22],[-97,24],[-96,26],[-97,28]]
  },
  {
    "id": "atlantic_south",
    "type": "polygon",
    "category": "oceano",
    "name": "Océano Atlántico (América del Sur)",
    "polygon": [[-70,15],[-60,15],[-55,10],[-50,5],[-45,0],[-40,-5],[-35,-10],[-30,-15],[-25,-20],[-20,-25],[-15,-30],[-10,-35],[-5,-40],[0,-45],[5,-50],[10,-55],[5,-60],[-10,-60],[-25,-55],[-40,-50],[-50,-45],[-55,-40],[-60,-35],[-65,-30],[-70,-25],[-70,-20],[-68,-15],[-66,-10],[-64,-5],[-62,0],[-60,5],[-58,10],[-60,12],[-65,14]]
  },
  {
    "id": "pacific_south",
    "type": "polygon",
    "category": "oceano",
    "name": "Océano Pacífico (América del Sur)",
    "polygon": [[-120,15],[-110,10],[-105,5],[-100,0],[-95,-5],[-90,-10],[-85,-15],[-82,-20],[-80,-25],[-78,-30],[-76,-35],[-74,-40],[-72,-45],[-70,-50],[-68,-55],[-75,-56],[-80,-55],[-85,-54],[-90,-53],[-95,-52],[-100,-51],[-105,-50],[-110,-49],[-115,-48],[-120,-47],[-125,-46],[-130,-45],[-135,-44],[-140,-43],[-145,-42],[-140,-30],[-135,-20],[-130,-10],[-125,0],[-120,10]]
  },
  {
    "id": "atlantic_north",
    "type": "polygon",
    "category": "oceano",
    "name": "Océano Atlántico (América del Norte)",
    "polygon": [[-95,45],[-90,50],[-85,55],[-80,60],[-75,65],[-70,68],[-65,70],[-60,70],[-55,68],[-50,65],[-45,60],[-40,55],[-35,50],[-30,45],[-25,40],[-20,35],[-15,30],[-10,25],[-5,20],[0,15],[5,10],[10,5],[5,0],[-5,-5],[-15,-10],[-25,-15],[-35,-20],[-45,-25],[-55,-30],[-65,-25],[-70,-20],[-75,-15],[-80,-10],[-85,-5],[-90,0]]
  },
  {
    "id": "pacific_north",
    "type": "polygon",
    "category": "oceano",
    "name": "Océano Pacífico (América del Norte)",
    "polygon": [[-180,70],[-175,68],[-170,66],[-165,64],[-160,62],[-155,60],[-150,58],[-145,56],[-140,54],[-135,52],[-130,50],[-125,48],[-120,46],[-115,44],[-110,42],[-105,40],[-100,38],[-95,36],[-90,34],[-85,32],[-80,30],[-85,28],[-90,26],[-95,24],[-100,22],[-105,20],[-110,18],[-115,16],[-120,15],[-125,16],[-130,18],[-135,20],[-140,22],[-145,24],[-150,26],[-155,28],[-160,30],[-165,32],[-170,34],[-175,36],[-180,38]]
  },

  /* ===================== ISLAS / ARCHIPIÉLAGOS (POLÍGONOS) ===================== */
  {
    "id": "cuba",
    "type": "polygon",
    "category": "isla",
    "name": "Cuba",
    "polygon": [[-84.9,23.2],[-82.0,23.2],[-79.2,23.1],[-77.2,22.4],[-74.5,20.2],[-76.2,19.8],[-78.3,20.0],[-80.5,21.5],[-82.5,21.5],[-84.9,22.5]]
  },
  {
    "id": "hispaniola",
    "type": "polygon",
    "category": "isla",
    "name": "La Española (Haití/Rep. Dominicana)",
    "polygon": [[-74.6,19.9],[-72.0,19.9],[-71.6,19.6],[-68.3,18.6],[-68.3,17.6],[-71.0,17.6],[-72.4,18.0],[-73.8,18.1],[-74.6,18.4]]
  },
  {
    "id": "puerto_rico",
    "type": "polygon",
    "category": "isla",
    "name": "Puerto Rico",
    "polygon": [[-67.3,18.5],[-66,18.5],[-66,18.0],[-67.3,18.0]]
  },
  {
    "id": "galapagos",
    "type": "polygon",
    "category": "isla",
    "name": "Islas Galápagos (aprox.)",
    "polygon": [[-92.0,1.4],[-89.2,1.4],[-89.2,-1.4],[-92.0,-1.4]]
  },
  {
    "id": "falklands",
    "type": "polygon",
    "category": "isla",
    "name": "Islas Malvinas / Falkland (aprox.)",
    "polygon": [[-60.0,-51.0],[-58.8,-51.0],[-58.6,-52.0],[-60.2,-52.2]]
  },

  /* ===================== DESIERTOS / REGIONES / LLANURAS (POLÍGONOS) ===================== */
  {
    "id": "atacama",
    "type": "polygon",
    "category": "desierto",
    "name": "Desierto de Atacama",
    "polygon": [[-71.5,-18.8],[-71.5,-27.5],[-67.2,-27.5],[-67.2,-18.8]]
  },
  {
    "id": "sechura",
    "type": "polygon",
    "category": "desierto",
    "name": "Desierto de Sechura",
    "polygon": [[-81.2,-5.0],[-80.5,-5.0],[-80.5,-7.2],[-81.2,-7.2]]
  },
  {
    "id": "pampas",
    "type": "polygon",
    "category": "llanura",
    "name": "Pampas",
    "polygon": [[-66,-38.8],[-66,-29.5],[-56,-29.5],[-53.5,-31.8],[-53.5,-35.5],[-57,-38.8]]
  },
  {
    "id": "llanos",
    "type": "polygon",
    "category": "llanura",
    "name": "Llanos",
    "polygon": [[-73.5,2.0],[-73.5,9.5],[-62.0,9.5],[-62.0,2.0]]
  },
  {
    "id": "gran_chaco",
    "type": "polygon",
    "category": "llanura",
    "name": "Gran Chaco",
    "polygon": [[-64,-18],[-64,-28],[-58,-28],[-58,-18]]
  },
  {
    "id": "mato_grosso",
    "type": "polygon",
    "category": "meseta",
    "name": "Mato Grosso",
    "polygon": [[-61,-9],[-61,-16],[-51,-16],[-51,-9]]
  },
  {
    "id": "patagonia",
    "type": "polygon",
    "category": "region",
    "name": "Patagonia",
    "polygon": [[-74.5,-40],[-74.5,-52.8],[-66.5,-54],[-62.5,-48],[-62.5,-40]]
  },
  {
    "id": "yucatan",
    "type": "polygon",
    "category": "peninsula",
    "name": "Península de Yucatán",
    "polygon": [[-91.5,21.5],[-87,21.5],[-86.5,19],[-90,18.2],[-91.5,19.5]]
  },
  {
    "id": "florida",
    "type": "polygon",
    "category": "peninsula",
    "name": "Península de Florida",
    "polygon": [[-83,30],[-80,30],[-80,25],[-83,25]]
  },
  {
    "id": "baja_california",
    "type": "polygon",
    "category": "peninsula",
    "name": "Península de Baja California (aprox.)",
    "polygon": [[-116,32],[-113,32],[-110,28],[-112,24],[-114,24],[-116,27]]
  },
  {
    "id": "hudson_bay",
    "type": "polygon",
    "category": "bahia",
    "name": "Bahía de Hudson",
    "polygon": [[-95,62],[-80,62],[-80,54],[-90,54],[-95,58]]
  },

  /* ===================== CUENCAS / LAGOS (POLÍGONOS) ===================== */
  {
    "id": "amazon_basin",
    "type": "polygon",
    "category": "cuenca",
    "name": "Cuenca del Amazonas",
    "polygon": [[-79,4.5],[-77,2],[-75,0],[-73,-2],[-70,-4],[-67,-6],[-64,-8],[-61,-10],[-58,-12],[-55,-14],[-52,-16],[-49,-18],[-46,-16],[-44,-14],[-42,-12],[-40,-10],[-42,-8],[-44,-6],[-46,-4],[-48,-2],[-50,0],[-52,2],[-54,4],[-56,5],[-58,6],[-60,6.5],[-62,7],[-64,7.2],[-66,7],[-68,6.5],[-70,6],[-72,5.5],[-74,5],[-76,4.8]]
  },
  {
    "id": "lake_titicaca",
    "type": "polygon",
    "category": "lago",
    "name": "Lago Titicaca",
    "polygon": [[-69.5,-15.6],[-69.1,-15.6],[-69.1,-16.1],[-69.5,-16.1]]
  },
  {
    "id": "lake_maracaibo",
    "type": "polygon",
    "category": "lago",
    "name": "Lago de Maracaibo",
    "polygon": [[-72.6,10.9],[-71.5,10.9],[-71.5,9.5],[-72.6,9.5]]
  }
]
