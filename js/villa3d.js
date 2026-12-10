// ============================================================================
// Villa with a View — External 3D Architectural Mockup Studio Viewer
// Rebuilt faithfully from real exterior photography of Longone al Segrino
// Zero-dependency ES module · High-DPI Canvas 2D · Hybrid Solid + CAD Wireframe
// ============================================================================

const LOCALE_STRINGS = {
  en: {
    ariaCanvas: 'Interactive 3D architectural model of Villa with a View. Drag to orbit, scroll to zoom.',
    legendTitle: 'Architectural Study',
    legendScale: 'Longone al Segrino',
    legendSolid: 'Modelled from exterior photo & villa guide',
    legendSolidShort: 'Verified solid',
    legendWire: 'Wireframe · Pending full exterior photography',
    legendWireShort: 'CAD wireframe',
    modeHybrid: 'Hybrid (Verified + Wireframe)',
    modeHybridShort: 'Hybrid',
    modeWire: 'Full Wireframe',
    modeWireShort: 'Wireframe',
    presets: {
      pool: 'Infinity Pool & Portico',
      garden: '30° Bank & Loungers',
      aerial: 'Satellite / Aerial',
      rear: 'Driveway & Garage',
    },
    controls: {
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      reset: 'Reset',
      resetShort: 'Reset',
      orbit: 'Auto-Orbit',
      orbitShort: 'Orbit',
      close: 'Close details',
    },
    hint: 'Drag to orbit · Scroll to zoom · Click markers to inspect',
    hintTouch: 'Drag to orbit · Pinch to zoom · Tap markers to inspect',
    badgeVerified: 'Verified from satellite & photos',
    badgeMassing: 'Verified architecture',
    badgeWireframe: 'Wireframe · Woodland side',
    compass: { n: 'N', s: 'S', e: 'E', w: 'W' },
    hotspots: {
      pool: {
        label: 'Apsed Infinity Pool',
        title: 'Raised Apsed Infinity Pool, White Weir & Roman Steps',
        status: 'verified',
        body: 'N–S aligned turquoise pool with semicircular north apse & ladder, crisp white west infinity-weir trough atop a 2.5 m ivy retaining wall, south-east Roman steps, rolled blue cover, and east loungers with orange & blue parasols.',
        meta: 'Solid model · Verified from satellite, 360° & photos',
      },
      facade: {
        label: 'Solar Roof & Terraces',
        title: 'L-Shaped Terracotta Roof, 2 Solar Arrays & 3 Recessed Terraces',
        status: 'verified',
        body: 'Pitched barrel-tile L-shaped roof featuring two photovoltaic banks (west & south slopes), three recessed flat roof terraces (NW, SW & east), central square clerestory skylight, and valley chimney.',
        meta: 'Solid model · Verified from satellite & exterior photos',
      },
      pergola: {
        label: '4-Column Portico',
        title: 'Deep 4-Column Covered Portico & Lateral Stairs',
        status: 'verified',
        body: 'Deep north loggia framed by 4 fluted square columns (two wrapped in ivy), exposed dark-timber ceiling rafters, 3 French glass bays, outdoor dining & lounge seating, and lateral stairs behind the pool cover.',
        meta: 'Solid model · Verified from exterior photos',
      },
      annex: {
        label: 'Lower Level & Wisteria',
        title: 'Espresso-Brown Lower Ground Level & Lower Lawn',
        status: 'verified',
        body: 'Walk-out lower garden level beneath the portico in rich dark-brown plaster with 3-pane curtained window & terracotta flower boxes, cascading purple wisteria, and lower lawn with white loungers.',
        meta: 'Solid model · Verified from exterior photos',
      },
      parking: {
        label: 'Via Parini 23 Garage',
        title: 'Street-Level Double Garage & Sliding Gate',
        status: 'verified',
        body: 'Via Giuseppe Parini 23 entry forecourt with expanded-metal sliding gate and double ribbed garage doors tucked beneath an ivy-draped overhanging concrete terrace slab.',
        meta: 'Solid model · Verified from Street View & satellite',
      },
    },
  },
  it: {
    ariaCanvas: 'Modello architettonico 3D interattivo di Villa with a View. Trascina per ruotare, scorri per ingrandire.',
    legendTitle: 'Studio Architettonico',
    legendScale: 'Longone al Segrino',
    legendSolid: 'Modellato da foto esterna e guida della villa',
    legendSolidShort: 'Solido',
    legendWire: 'Wireframe · In attesa di fotografie esterne complete',
    legendWireShort: 'Wireframe',
    modeHybrid: 'Ibrido (Verificato + Wireframe)',
    modeHybridShort: 'Ibrido',
    modeWire: 'Solo Wireframe',
    modeWireShort: 'Wireframe',
    presets: {
      pool: 'Vista Foto / Piscina',
      garden: 'Portico & Scale',
      aerial: 'Pianta Aerea',
      rear: 'Retro Wireframe',
    },
    controls: {
      zoomIn: 'Ingrandisci',
      zoomOut: 'Riduci',
      reset: 'Ripristina',
      resetShort: 'Reset',
      orbit: 'Auto-Orbita',
      orbitShort: 'Orbita',
      close: 'Chiudi dettagli',
    },
    hint: 'Trascina per ruotare · Scorri per zoom · Tocca i punti',
    hintTouch: 'Trascina per ruotare · Pizzica per zoom · Tocca i punti',
    badgeVerified: 'Verificato da foto',
    badgeMassing: 'Architettura verificata',
    badgeWireframe: 'Wireframe · In attesa di foto',
    compass: { n: 'N', s: 'S', e: 'E', w: 'O' },
    hotspots: {
      pool: {
        label: 'Piscina, Scala & Scarpata 30°',
        title: 'Piscina in Pietra, Scala Romana e Scarpata 30°',
        status: 'verified',
        body: 'Piscina rettangolare turchese con bordo in pietra irregolare, scala romana curva nell’angolo vicino, telo blu arrotolato e 4 lettini scuri sotto la scarpata erbosa a 30°.',
        meta: 'Modello solido · Verificato da fotografia esterna',
      },
      facade: {
        label: 'Tetto a L & Abbaino',
        title: 'Tetto a L in Coppi, Camino e Abbaino',
        status: 'massing',
        body: 'Villa lombarda dal profilo raccolto con tetto a padiglione a L in coppi, gronde scure sporgenti, alto camino in intonaco nella gola del tetto e abbaino ribassato.',
        meta: 'Modello solido · Verificato da fotografia esterna',
      },
      pergola: {
        label: 'Portico Profondo & Scale',
        title: 'Portico Coperto Profondo e Scale Laterali',
        status: 'verified',
        body: 'Ampia loggia coperta con pilastro avvolto dall’edera, tavolo da pranzo all’aperto, salotto coperto, balaustra scura e scala laterale che scende dietro il telo piscina.',
        meta: 'Modello solido · Verificato da fotografia esterna',
      },
      annex: {
        label: 'Prospetto Nord & Piano Basso',
        title: 'Prospetto Nord e Piano Giardino Inferiore',
        status: 'wireframe',
        body: 'Prospetto nord dietro il colmo del tetto e livello inferiore sotto il portico e la piscina, resi onestamente in wireframe CAD strutturale.',
        meta: 'Wireframe · In attesa di fotografie esterne complete',
      },
      parking: {
        label: 'Ala Sinistra & Parcheggio',
        title: 'Estremità Ala Sinistra e Parcheggio Privato',
        status: 'wireframe',
        body: 'Prolungamento non fotografato dell’ala sinistra e corte d’ingresso con posti auto privati sul lato nord, tracciati in linee CAD tratteggiate.',
        meta: 'Wireframe · In attesa di fotografie esterne complete',
      },
    },
  },
  fr: {
    ariaCanvas: 'Maquette architecturale 3D interactive de Villa with a View. Glissez pour pivoter, faites défiler pour zoomer.',
    legendTitle: 'Étude Architecturale',
    legendScale: 'Longone al Segrino',
    legendSolid: 'Modélisé d’après la photo extérieure et le guide',
    legendSolidShort: 'Plein',
    legendWire: 'Fil de fer · En attente de photos extérieures complètes',
    legendWireShort: 'Fil de fer',
    modeHybrid: 'Hybride (Confirmé + Fil de fer)',
    modeHybridShort: 'Hybride',
    modeWire: 'Tout Fil de fer',
    modeWireShort: 'Fil de fer',
    presets: {
      pool: 'Angle Photo / Piscine',
      garden: 'Portique & Escalier',
      aerial: 'Plan Aérien',
      rear: 'Arrière Fil de fer',
    },
    controls: {
      zoomIn: 'Zoomer',
      zoomOut: 'Dézoomer',
      reset: 'Réinitialiser',
      resetShort: 'Réinit.',
      orbit: 'Auto-Orbite',
      orbitShort: 'Orbite',
      close: 'Fermer les détails',
    },
    hint: 'Glissez pour pivoter · Molette pour zoomer · Cliquez les repères',
    hintTouch: 'Glissez pour pivoter · Pincez pour zoomer · Touchez les repères',
    badgeVerified: 'Confirmé par photo',
    badgeMassing: 'Architecture confirmée',
    badgeWireframe: 'Fil de fer · Photos à venir',
    compass: { n: 'N', s: 'S', e: 'E', w: 'O' },
    hotspots: {
      pool: {
        label: 'Piscine, Marches & Talus 30°',
        title: 'Piscine Dallée, Marches Romaines & Talus 30°',
        status: 'verified',
        body: 'Piscine rectangulaire turquoise bordée de dalles de pierre, marches romaines courbes à l’angle gauche, bâche bleue enroulée et 4 transats sombres sous le talus herbeux à 30°.',
        meta: 'Volume plein · Confirmé par photographie extérieure',
      },
      facade: {
        label: 'Toit en L & Lucarne',
        title: 'Toiture en L en Tuiles, Cheminée & Lucarne',
        status: 'massing',
        body: 'Villa lombarde basse à toiture en L en tuiles canal, débords sombres, haute cheminée en crépi dans la noue du toit et lucarne horizontale basse.',
        meta: 'Volume plein · Confirmé par photographie extérieure',
      },
      pergola: {
        label: 'Portique Profond & Escalier',
        title: 'Portique Couvert Profond & Escalier Latéral',
        status: 'verified',
        body: 'Profonde loggia couverte avec pilier habillé de lierre, table de repas, salon extérieur couvert, balustrade sombre et escalier latéral descendant derrière la bâche.',
        meta: 'Volume plein · Confirmé par photographie extérieure',
      },
      annex: {
        label: 'Façade Nord & Niveau Bas',
        title: 'Façade Nord & Soubassement Jardin',
        status: 'wireframe',
        body: 'Façade nord non photographiée derrière le faîtage et niveau inférieur sous le portique, représentés honnêtement en fil de fer CAO.',
        meta: 'Fil de fer · En attente de photos extérieures complètes',
      },
      parking: {
        label: 'Aile Gauche & Parking',
        title: 'Extrémité Aile Gauche & Parking Privé',
        status: 'wireframe',
        body: 'Extrémité non photographiée de l’aile gauche et cour d’arrivée nord avec emplacements de stationnement, tracés en pointillés CAO.',
        meta: 'Fil de fer · En attente de photos extérieures complètes',
      },
    },
  },
  de: {
    ariaCanvas: 'Interaktives 3D-Architekturmodell der Villa with a View. Ziehen zum Drehen, Scrollen zum Zoomen.',
    legendTitle: 'Architekturstudie',
    legendScale: 'Longone al Segrino',
    legendSolid: 'Nach Außenfoto & Hausguide modelliert',
    legendSolidShort: 'Massiv',
    legendWire: 'Wireframe · Vollständige Außenfotos ausstehend',
    legendWireShort: 'Wireframe',
    modeHybrid: 'Hybrid (Bestätigt + Wireframe)',
    modeHybridShort: 'Hybrid',
    modeWire: 'Komplett Wireframe',
    modeWireShort: 'Wireframe',
    presets: {
      pool: 'Fotowinkel / Pool',
      garden: 'Portikus & Treppe',
      aerial: 'Luftansicht',
      rear: 'Rückseite Wireframe',
    },
    controls: {
      zoomIn: 'Vergrößern',
      zoomOut: 'Verkleinern',
      reset: 'Zurücksetzen',
      resetShort: 'Zurück',
      orbit: 'Auto-Orbit',
      orbitShort: 'Orbit',
      close: 'Details schließen',
    },
    hint: 'Ziehen zum Drehen · Scrollen zum Zoomen · Marker anklicken',
    hintTouch: 'Ziehen zum Drehen · Zoomen per Geste · Marker antippen',
    badgeVerified: 'Durch Foto bestätigt',
    badgeMassing: 'Architektur bestätigt',
    badgeWireframe: 'Wireframe · Fotos ausstehend',
    compass: { n: 'N', s: 'S', e: 'O', w: 'W' },
    hotspots: {
      pool: {
        label: 'Pool, Stufen & 30°-Böschung',
        title: 'Naturstein-Pool, Römische Stufen & 30°-Hang',
        status: 'verified',
        body: 'Rechteckiger türkisfarbener Pool mit Natursteinrand, geschwungener weißer Einstiegstreppe vorn links, aufgerollter blauer Plane und 4 dunklen Liegen unter der 30°-Grasböschung.',
        meta: 'Massivmodell · Durch Außenfoto bestätigt',
      },
      facade: {
        label: 'L-Dach, Kamin & Gaube',
        title: 'L-förmiges Ziegeldach, Kamin & Flachgaube',
        status: 'massing',
        body: 'Niedrige lombardische Villa mit L-förmigem Mönch-Nonne-Walmdach, dunklen Dachüberständen, hellem Putzkamin in der Dachkehle und flacher Lichtband-Gaube.',
        meta: 'Massivmodell · Durch Außenfoto bestätigt',
      },
      pergola: {
        label: 'Tiefer Portikus & Treppe',
        title: 'Tiefer Überdachter Portikus & Seitentreppe',
        status: 'verified',
        body: 'Tief eingezogene Loggia unter dem Walmdach mit efeubewachsener Säule, Esstisch, überdachter Lounge, dunklem Geländer und seitlicher Treppe hinter der Poolplane.',
        meta: 'Massivmodell · Durch Außenfoto bestätigt',
      },
      annex: {
        label: 'Nordseite & Untergeschoss',
        title: 'Nordfassade & Untergeschoss am Hang',
        status: 'wireframe',
        body: 'Noch nicht fotografierte Nordfassade hinter dem Dachfirst sowie das Gartengeschoss unter Portikus und Poolterrasse, ehrlich als CAD-Wireframe dargestellt.',
        meta: 'Wireframe · Vollständige Außenfotos ausstehend',
      },
      parking: {
        label: 'Linker Flügel & Parkplatz',
        title: 'Linkes Flügelende & Privatparkplatz',
        status: 'wireframe',
        body: 'Nicht fotografiertes linkes Flügelende und nördlicher Zufahrtshof mit Stellplätzen, als gestrichelte Architektur-Grundrisslinien dargestellt.',
        meta: 'Wireframe · Vollständige Außenfotos ausstehend',
      },
    },
  },
};

// Camera presets aligned to Satellite + Photo 1 + Photo 2 + Street View
// Coordinate axes: +Z = North (pool & valley), -Z = South (woodland),
// +X = East (30° bank & loungers), -X = West (lower lawn, wisteria & Via Parini garage)
const CAMERA_PRESETS = {
  pool: { yaw: -0.18, pitch: 0.28, zoom: 0.96, target: [-0.8, 1.4, 5.2] },
  garden: { yaw: 0.62, pitch: 0.30, zoom: 1.02, target: [0.4, 1.8, 4.2] },
  aerial: { yaw: 0.08, pitch: 1.12, zoom: 0.78, target: [-0.4, 0.4, 3.2] },
  rear: { yaw: -2.28, pitch: 0.34, zoom: 0.88, target: [-3.2, 0.8, 0.5] },
};

const HOTSPOT_DEFS = [
  {
    id: 'pool',
    pos: [0.9, 0.25, 13.4],
    wireframe: false,
    focus: { yaw: -0.14, pitch: 0.30, zoom: 1.04, target: [0.4, 0.4, 11.2] },
  },
  {
    id: 'facade',
    pos: [-0.4, 6.2, -1.8],
    wireframe: false,
    focus: { yaw: 0.32, pitch: 0.92, zoom: 0.92, target: [-0.2, 2.8, -0.8] },
  },
  {
    id: 'pergola',
    pos: [-1.8, 2.2, 5.2],
    wireframe: false,
    focus: { yaw: -0.12, pitch: 0.22, zoom: 1.18, target: [-1.6, 1.8, 4.8] },
  },
  {
    id: 'annex',
    pos: [-4.4, -1.1, 6.8],
    wireframe: false,
    focus: { yaw: -0.58, pitch: 0.22, zoom: 1.12, target: [-4.6, -0.6, 6.4] },
  },
  {
    id: 'parking',
    pos: [-10.2, -1.0, 10.6],
    wireframe: false,
    focus: { yaw: -1.42, pitch: 0.28, zoom: 1.02, target: [-8.8, -0.8, 9.6] },
  },
];

// ============================================================================
// Vector & Color Helpers
// ============================================================================
function sub3(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function cross3(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function dot3(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function norm3(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function shortestAngleDelta(from, to) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function shadeRGB(base, factor, warmTint = 0) {
  const r = clamp(Math.round(base[0] * factor + warmTint * 10), 0, 255);
  const g = clamp(Math.round(base[1] * factor + warmTint * 4), 0, 255);
  const b = clamp(Math.round(base[2] * factor - warmTint * 6), 0, 255);
  return `rgb(${r},${g},${b})`;
}

// ============================================================================
// Photo-Accurate Architectural Geometry Builder (Hybrid Solid + CAD Wireframe)
// ============================================================================
function buildVillaScene() {
  const faces = [];
  const edges = [];
  const waterPanels = [];

  function addFace(pts, color, opts = {}) {
    const e1 = sub3(pts[1], pts[0]);
    const e2 = sub3(pts[2], pts[0]);
    const normal = norm3(cross3(e1, e2));
    let cx = 0;
    let cy = 0;
    let cz = 0;
    for (const p of pts) {
      cx += p[0];
      cy += p[1];
      cz += p[2];
    }
    const inv = 1 / pts.length;
    faces.push({
      pts,
      normal,
      center: [cx * inv, cy * inv, cz * inv],
      color,
      wireframeVolume: Boolean(opts.wireframeVolume),
      twoSided: Boolean(opts.twoSided),
      stroke: opts.stroke ?? 'rgba(20, 46, 42, 0.22)',
      strokeWidth: opts.strokeWidth ?? 0.72,
      ao: opts.ao ?? 1.0,
      bias: opts.bias ?? 0,
      tag: opts.tag ?? 'solid',
      alpha: opts.alpha ?? 1,
    });
  }

  function addEdge(p0, p1, opts = {}) {
    edges.push({
      p0,
      p1,
      mid: [(p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5, (p0[2] + p1[2]) * 0.5],
      dashed: Boolean(opts.dashed),
      dashPattern: opts.dashPattern ?? [6, 4],
      color: opts.color ?? 'rgba(20, 46, 42, 0.72)',
      width: opts.width ?? 1.1,
      bias: opts.bias ?? 0.12,
      tag: opts.tag ?? 'wire',
    });
  }

  // Axis-aligned solid box with outward CCW normals
  function addBox(x0, y0, z0, x1, y1, z1, colors, opts = {}) {
    const fallback = colors.all ?? colors.side ?? colors.front ?? colors.top ?? [198, 192, 178];
    const cTop = colors.top ?? fallback;
    const cFront = colors.front ?? colors.side ?? fallback;
    const cBack = colors.back ?? colors.side ?? fallback;
    const cLeft = colors.left ?? colors.side ?? fallback;
    const cRight = colors.right ?? colors.side ?? fallback;
    const cBottom = colors.bottom ?? fallback;
    const skip = opts.skip || {};

    if (!skip.top) {
      addFace([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], cTop, opts);
    }
    if (!skip.bottom) {
      addFace([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], cBottom, opts);
    }
    if (!skip.front) {
      addFace([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], cFront, opts);
    }
    if (!skip.back) {
      addFace([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], cBack, opts);
    }
    if (!skip.right) {
      addFace([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], cRight, opts);
    }
    if (!skip.left) {
      addFace([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], cLeft, opts);
    }
  }

  // Crisp CAD Wireframe box (dashed architectural lines + ultra-light volume shell)
  function addWireBox(x0, y0, z0, x1, y1, z1, opts = {}) {
    const col = opts.color ?? 'rgba(20, 46, 42, 0.74)';
    const dashed = opts.dashed ?? true;
    const width = opts.width ?? 1.1;
    const corners = [
      [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1],
      [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1],
    ];
    const pairs = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];
    for (const [i, j] of pairs) {
      addEdge(corners[i], corners[j], {
        color: col,
        dashed,
        width,
        dashPattern: opts.dashPattern ?? [6, 4],
        bias: 0.16,
      });
    }
    if (opts.phantomFill !== false) {
      const fillCol = opts.fillColor ?? [20, 46, 42];
      addBox(
        x0, y0, z0, x1, y1, z1,
        { all: fillCol },
        {
          wireframeVolume: true,
          stroke: 'none',
          alpha: opts.fillAlpha ?? 0.04,
          bias: -0.05,
          tag: 'wire-shell',
          skip: opts.skip || {},
        }
      );
    }
  }

  // Faceted organic shrub cluster (for white spirea, lavender wisteria, climbing ivy, deciduous canopy)
  function addShrubBlob(cx, cy, cz, rx, ry, rz, color, accentColor = null) {
    const sides = 7;
    const top = [cx, cy + ry, cz];
    const bot = [cx, cy - ry * 0.45, cz];
    const ring = [];
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2 + (cx * 0.37 + cz * 0.21);
      const jitter = 0.84 + 0.26 * Math.abs(Math.sin(i * 2.3 + cx));
      ring.push([
        cx + Math.cos(a) * rx * jitter,
        cy + Math.sin(i * 1.7) * ry * 0.14,
        cz + Math.sin(a) * rz * jitter,
      ]);
    }
    for (let i = 0; i < sides; i++) {
      const next = (i + 1) % sides;
      const colTop = accentColor && i % 2 === 0 ? accentColor : color;
      addFace([ring[i], ring[next], top], colTop, {
        stroke: 'rgba(20, 46, 42, 0.13)',
        strokeWidth: 0.5,
        tag: 'foliage',
      });
      addFace(
        [ring[next], ring[i], bot],
        [Math.max(20, color[0] - 24), Math.max(20, color[1] - 22), Math.max(20, color[2] - 20)],
        { stroke: 'rgba(20, 46, 42, 0.1)', strokeWidth: 0.4, tag: 'foliage' }
      );
    }
  }

  // Tall Mediterranean Pine Tree (authentic tall trunks + irregular layered umbrella/pine crowns)
  function addMedPine(x, y, z, height = 8.4, scale = 1.0) {
    const trunkTopY = y + height * 0.64;
    addBox(
      x - 0.18 * scale, y, z - 0.18 * scale,
      x + 0.18 * scale, trunkTopY, z + 0.18 * scale,
      { all: [108, 86, 66] },
      { stroke: 'rgba(20, 46, 42, 0.22)', strokeWidth: 0.55 }
    );
    const pineDark = [62, 92, 54];
    const pineMid = [78, 110, 66];
    const pineLight = [92, 124, 74];
    addShrubBlob(x, trunkTopY + 1.5 * scale, z, 2.2 * scale, 1.3 * scale, 2.0 * scale, pineMid, pineLight);
    addShrubBlob(x - 1.0 * scale, trunkTopY + 0.6 * scale, z + 0.6 * scale, 1.5 * scale, 0.9 * scale, 1.4 * scale, pineDark, pineMid);
    addShrubBlob(x + 1.1 * scale, trunkTopY + 0.9 * scale, z - 0.5 * scale, 1.6 * scale, 0.95 * scale, 1.5 * scale, pineMid, pineLight);
    addShrubBlob(x + 0.2 * scale, trunkTopY + 2.4 * scale, z + 0.1 * scale, 1.4 * scale, 0.85 * scale, 1.3 * scale, pineLight);
  }

  // Dark charcoal-slate sun lounger (matching the 4 dark loungers in the photo)
  function addDarkLounger(x, y, z, angleY = 0.08) {
    const cos = Math.cos(angleY);
    const sin = Math.sin(angleY);
    const rot = (lx, ly, lz) => [x + lx * cos - lz * sin, y + ly, z + lx * sin + lz * cos];
    const w = 0.38;
    const charcoal = [58, 64, 68];
    const charcoalTop = [72, 79, 84];
    // Flat lower deck
    const flat = [rot(-w, 0.24, -0.92), rot(w, 0.24, -0.92), rot(w, 0.24, 0.42), rot(-w, 0.24, 0.42)];
    addFace([flat[3], flat[2], flat[1], flat[0]], charcoalTop, {
      stroke: 'rgba(20, 32, 34, 0.55)',
      strokeWidth: 0.7,
      twoSided: true,
    });
    // Reclined backrest angled away from the pool (up toward the 30° bank)
    const back = [rot(-w, 0.24, 0.42), rot(w, 0.24, 0.42), rot(w, 0.66, 1.0), rot(-w, 0.66, 1.0)];
    addFace([back[3], back[2], back[1], back[0]], charcoal, {
      stroke: 'rgba(20, 32, 34, 0.55)',
      strokeWidth: 0.7,
      twoSided: true,
    });
    // Slim dark legs
    for (const [lx, lz] of [[-w + 0.04, -0.82], [w - 0.04, -0.82], [-w + 0.04, 0.42], [w - 0.04, 0.42]]) {
      addEdge(rot(lx, 0, lz), rot(lx, 0.24, lz), { color: 'rgba(26, 32, 34, 0.82)', width: 1.0 });
    }
  }

  // ==========================================================================
  // 1. SATELLITE-ACCURATE STEPPED TOPOGRAPHY (Via Giuseppe Parini 23)
  //    +Z = North (pool & valley) | -Z = South (woodland)
  //    +X = East (30° bank, stone wall & loungers) | -X = West (lower lawn & garage)
  //    Y = 0.0 (upper pool deck datum) | Y = -2.5 (lower garden & driveway datum)
  // ==========================================================================
  const lawnGreen = [116, 144, 84];
  const lowerLawnGreen = [104, 134, 76];
  const bankGreen = [102, 130, 72];
  const plinthEdge = [208, 199, 180];
  const stoneWallLight = [180, 174, 160];
  const stoneWallDark = [144, 138, 126];
  const ivyDark = [54, 88, 46];
  const ivyBright = [76, 114, 58];
  const asphaltGrey = [116, 118, 122];

  // 1A. Lower West Lawn & Street-Level Datum (y = -2.5, x: -13.5..-1.6, z: -8.5..19.0)
  addBox(-13.5, -3.1, -8.5, -1.6, -2.5, 19.0, {
    top: lowerLawnGreen,
    side: plinthEdge,
    bottom: [182, 172, 154],
  }, { stroke: 'rgba(20, 46, 42, 0.16)', strokeWidth: 0.65, tag: 'terrain' });

  // Via Giuseppe Parini paved driveway forecourt (x: -13.5..-7.4, z: 7.4..17.6, y = -2.47)
  addFace(
    [[-13.4, -2.47, 7.6], [-7.5, -2.47, 7.6], [-7.5, -2.47, 17.6], [-13.4, -2.47, 17.6]],
    asphaltGrey,
    { stroke: 'rgba(20, 46, 42, 0.25)', strokeWidth: 0.65, tag: 'terrain' }
  );

  // 1B. Upper Pool Deck & Main House Ground Datum (y = 0.0, x: -1.6..6.4, z: -8.5..19.0)
  addBox(-1.6, -2.5, -8.5, 6.4, 0.0, 19.0, {
    top: lawnGreen,
    side: plinthEdge,
    left: ivyDark, // Tall ~2.5m ivy-draped retaining wall facing the lower west lawn!
    bottom: [182, 172, 154],
  }, { stroke: 'rgba(20, 46, 42, 0.18)', strokeWidth: 0.68, tag: 'terrain' });

  // Extra thick green ivy drape cladding along the tall 2.5m pool retaining wall (x = -1.65, z: 6.6..18.2)
  for (let iz = 7.0; iz <= 17.6; iz += 1.55) {
    addShrubBlob(-1.72, -1.05 + (iz % 2) * 0.25, iz, 0.42, 1.15, 0.92, ivyDark, ivyBright);
  }

  // 1C. East Dry-Stone Retaining Wall (~0.9m high) + 30° Sloped Grassy Bank (+X: 6.4 -> 10.6)
  // Rustic dry-stone wall capped with river cobbles along x = 6.2..6.55
  addBox(6.15, 0.0, 0.2, 6.55, 0.86, 17.8, {
    top: stoneWallLight,
    left: stoneWallDark,
    front: stoneWallDark,
    back: stoneWallDark,
  }, { stroke: 'rgba(20, 46, 42, 0.34)', strokeWidth: 0.65, tag: 'stone' });
  for (let cz = 0.6; cz <= 17.4; cz += 1.15) {
    addBox(6.12, 0.86, cz - 0.38, 6.58, 1.02, cz + 0.38, {
      top: [192, 186, 174],
      side: stoneWallDark,
    }, { stroke: 'rgba(20, 46, 42, 0.3)', strokeWidth: 0.55 });
  }

  // 30° Grassy Hillside Bank rising from y = 0.86 at x = 6.4 up to y = 3.15 at x = 10.4
  const bankTopY = 3.15;
  addFace(
    [[6.4, 0.86, -8.5], [10.4, bankTopY, -8.5], [10.4, bankTopY, 19.0], [6.4, 0.86, 19.0]],
    bankGreen,
    { stroke: 'rgba(20, 46, 42, 0.16)', strokeWidth: 0.65, tag: 'terrain' }
  );
  // Cut-away maquette edges for east 30° bank
  addFace([[6.4, -2.5, 19.0], [10.4, -2.5, 19.0], [10.4, bankTopY, 19.0], [6.4, 0.86, 19.0]], plinthEdge, { stroke: 'rgba(20,46,42,0.18)', tag: 'terrain' });
  addFace([[10.4, -2.5, -8.5], [10.4, -2.5, 19.0], [10.4, bankTopY, 19.0], [10.4, bankTopY, -8.5]], plinthEdge, { stroke: 'rgba(20,46,42,0.18)', tag: 'terrain' });
  addFace([[10.4, -2.5, -8.5], [6.4, -2.5, -8.5], [6.4, 0.86, -8.5], [10.4, bankTopY, -8.5]], plinthEdge, { stroke: 'rgba(20,46,42,0.18)', tag: 'terrain' });

  // Diagonal NE Stone Garden Steps climbing the 30° east bank (visible in satellite! z: 13.5..16.5)
  for (let s = 0; s < 7; s++) {
    const sx = 6.35 + s * 0.46;
    const sz = 16.4 - s * 0.34;
    const sy = 0.32 + s * 0.34;
    addBox(sx, sy - 0.18, sz - 0.45, sx + 0.54, sy, sz + 0.45, {
      top: [194, 188, 174],
      side: stoneWallDark,
    }, { stroke: 'rgba(20, 46, 42, 0.34)', strokeWidth: 0.6 });
  }

  // ==========================================================================
  // 2. APSED RAISED INFINITY POOL, WHITE WEIR, ROMAN STEPS & BLUE COVER
  //    Aligned N-S (+Z): Rectangular south end (z=7.4), semicircular north apse (z=15.0..17.6)
  // ==========================================================================
  const flagstoneTop = [194, 188, 172];
  const flagstoneSide = [174, 168, 154];
  const weirWhite = [242, 244, 242];
  const poolX0 = -1.35; // West infinity edge
  const poolX1 = 3.25;  // East flagstone edge
  const poolZ0 = 7.4;   // South straight end (nearest portico)
  const poolZRect = 15.1;
  const apseCx = (poolX0 + poolX1) * 0.5; // +0.95
  const apseR = (poolX1 - poolX0) * 0.5;  // 2.30m radius
  const waterY = 0.06;

  // Crisp White Infinity-Weir Overflow Trough along the entire West edge (x = -1.62..-1.35)
  addBox(-1.66, 0.0, poolZ0 - 0.35, -1.32, 0.16, poolZRect + 0.6, {
    top: weirWhite,
    left: [222, 224, 220],
    right: [228, 232, 230],
    front: weirWhite,
    back: weirWhite,
  }, { stroke: 'rgba(20, 46, 42, 0.28)', strokeWidth: 0.65 });

  // Crazy-paving flagstone coping along East & South edges + curved North apse
  addBox(poolX1, 0.0, poolZ0 - 0.45, poolX1 + 0.85, 0.12, poolZRect, { top: flagstoneTop, side: flagstoneSide }, { stroke: 'rgba(20,46,42,0.26)', strokeWidth: 0.6 });
  addBox(poolX0 - 0.2, 0.0, poolZ0 - 0.55, poolX1 + 0.85, 0.12, poolZ0, { top: flagstoneTop, side: flagstoneSide }, { stroke: 'rgba(20,46,42,0.26)', strokeWidth: 0.6 });

  // Apse curved flagstone coping segments (10 segments around semicircular north end)
  const apseSegs = 10;
  for (let i = 0; i < apseSegs; i++) {
    const a0 = (i / apseSegs) * Math.PI;
    const a1 = ((i + 1) / apseSegs) * Math.PI;
    const ix0 = apseCx + Math.cos(a0) * apseR;
    const iz0 = poolZRect + Math.sin(a0) * apseR;
    const ix1 = apseCx + Math.cos(a1) * apseR;
    const iz1 = poolZRect + Math.sin(a1) * apseR;
    const ox0 = apseCx + Math.cos(a0) * (apseR + 0.72);
    const oz0 = poolZRect + Math.sin(a0) * (apseR + 0.72);
    const ox1 = apseCx + Math.cos(a1) * (apseR + 0.72);
    const oz1 = poolZRect + Math.sin(a1) * (apseR + 0.72);
    addFace([[ix0, 0.12, iz0], [ox0, 0.12, oz0], [ox1, 0.12, oz1], [ix1, 0.12, iz1]], flagstoneTop, {
      stroke: 'rgba(20, 46, 42, 0.26)',
      strokeWidth: 0.6,
    });
  }

  // Turquoise-aqua apsed pool water polygon (rectangular body + semicircular north apse)
  const poolWaterPts = [
    [poolX0, waterY, poolZ0],
    [poolX1, waterY, poolZ0],
  ];
  for (let i = 0; i <= apseSegs; i++) {
    const a = (i / apseSegs) * Math.PI;
    poolWaterPts.push([
      apseCx + Math.cos(a) * apseR,
      waterY,
      poolZRect + Math.sin(a) * apseR,
    ]);
  }
  waterPanels.push({
    pts: poolWaterPts,
    bounds: { x0: poolX0, x1: poolX1, z0: poolZ0, z1: poolZRect + apseR, y: waterY },
  });

  // Curved white Roman walk-in steps at the South-East corner (x = poolX1, z = poolZ0)
  const stepRadii = [1.75, 1.30, 0.86];
  const stepColors = [[132, 212, 218], [176, 228, 232], [226, 246, 248]];
  for (let s = 0; s < stepRadii.length; s++) {
    const r = stepRadii[s];
    const pts = [[poolX1 - 0.02, waterY + 0.01 + s * 0.008, poolZ0 + 0.02]];
    for (let k = 0; k <= 6; k++) {
      const a = (k / 6) * (Math.PI * 0.5);
      pts.push([
        poolX1 - 0.02 - Math.cos(a) * r,
        waterY + 0.01 + s * 0.008,
        poolZ0 + 0.02 + Math.sin(a) * r,
      ]);
    }
    addFace(pts, stepColors[s], { stroke: 'rgba(255,255,255,0.55)', strokeWidth: 0.75, bias: 0.06 + s * 0.02, tag: 'water' });
  }

  // Stainless-steel pool ladder at the curved north apse end (z = poolZRect + apseR)
  const ladZ = poolZRect + apseR;
  for (const lx of [apseCx - 0.28, apseCx + 0.28]) {
    addEdge([lx, waterY - 0.2, ladZ - 0.12], [lx, 0.82, ladZ - 0.12], { color: 'rgba(210, 220, 226, 0.92)', width: 1.5 });
    addEdge([lx, 0.82, ladZ - 0.12], [lx, 0.82, ladZ + 0.24], { color: 'rgba(210, 220, 226, 0.92)', width: 1.5 });
    addEdge([lx, 0.82, ladZ + 0.24], [lx, 0.12, ladZ + 0.24], { color: 'rgba(210, 220, 226, 0.92)', width: 1.4 });
  }

  // Rolled bright-blue pool cover / tarpaulin spanning the full south short end (z = 7.02)
  const coverBlue = [40, 134, 208];
  const coverBlueLight = [72, 166, 232];
  const coverBlueDark = [24, 96, 162];
  const cZ = 7.05;
  const cY = 0.36;
  const cR = 0.28;
  for (let i = 0; i < 8; i++) {
    const a0 = (i / 8) * Math.PI * 2;
    const a1 = ((i + 1) / 8) * Math.PI * 2;
    const y0 = cY + Math.sin(a0) * cR;
    const z0 = cZ + Math.cos(a0) * cR;
    const y1 = cY + Math.sin(a1) * cR;
    const z1 = cZ + Math.cos(a1) * cR;
    const col = Math.sin((a0 + a1) * 0.5) > 0.2 ? coverBlueLight : Math.sin((a0 + a1) * 0.5) < -0.2 ? coverBlueDark : coverBlue;
    addFace([[poolX0 - 0.05, y0, z0], [poolX1 + 0.05, y0, z0], [poolX1 + 0.05, y1, z1], [poolX0 - 0.05, y1, z1]], col, {
      stroke: 'rgba(20, 46, 42, 0.22)',
      strokeWidth: 0.45,
      bias: 0.08,
    });
  }

  // East Lawn Loungers + Vibrant Orange & Blue Sun Parasols (verified in Photo 2 & Satellite!)
  addDarkLounger(4.95, 0.0, 8.6, 1.48);
  addDarkLounger(4.95, 0.0, 10.1, 1.48);
  addDarkLounger(4.95, 0.0, 11.6, 1.48);
  addDarkLounger(4.95, 0.0, 13.1, 1.48);

  // Helper for hexagonal sun parasol
  function addParasol(px, py, pz, radius, canopyColor) {
    addEdge([px, py, pz], [px, py + 2.35, pz], { color: 'rgba(42, 42, 40, 0.85)', width: 1.5 });
    const top = [px, py + 2.45, pz];
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      pts.push([px + Math.cos(a) * radius, py + 2.02, pz + Math.sin(a) * radius]);
    }
    for (let i = 0; i < 6; i++) {
      addFace([pts[i], pts[(i + 1) % 6], top], canopyColor, {
        stroke: 'rgba(20, 32, 30, 0.28)',
        strokeWidth: 0.55,
        twoSided: true,
      });
    }
  }
  addParasol(5.35, 0.0, 9.2, 1.32, [234, 116, 42]); // Bright orange parasol
  addParasol(5.45, 0.0, 7.6, 1.05, [54, 152, 214]); // Bright blue parasol

  // Lower West Lawn: 2 White Sun Loungers + Small Turquoise Side Table (verified in Photo 2 & Satellite!)
  for (const lz of [11.0, 12.6]) {
    addBox(-4.6, -2.5, lz - 0.36, -2.75, -2.26, lz + 0.36, {
      top: [242, 240, 234],
      side: [210, 208, 202],
    }, { stroke: 'rgba(20, 46, 42, 0.28)', strokeWidth: 0.55 });
  }
  addBox(-4.35, -2.5, 9.85, -3.75, -2.12, 10.45, {
    top: [54, 186, 204],
    side: [44, 156, 174],
  }, { stroke: 'rgba(20, 46, 42, 0.3)', strokeWidth: 0.5 });

  // ==========================================================================
  // 3. LOWER GROUND / WALK-OUT LEVEL (ESPRESSO-BROWN PLASTER — VERIFIED PHOTO 2!)
  //    Directly beneath the NW portico terrace (x: -6.8..-1.6, z: 1.4..6.5, y: -2.5..0.55)
  // ==========================================================================
  const brownWall = [84, 52, 42];
  const brownWallShade = [66, 40, 32];
  const stucco = [238, 232, 218];
  const stuccoShade = [214, 206, 190];
  const stuccoInner = [188, 180, 166];
  const ceilingTimber = [104, 78, 58];
  const floorTerrace = [186, 178, 162];
  const glassDark = [34, 48, 52];
  const railTimber = [62, 46, 36];

  addBox(-6.8, -2.5, 1.4, -1.6, 0.55, 6.5, {
    front: brownWall,
    left: brownWallShade,
    right: brownWallShade,
    back: brownWallShade,
    top: floorTerrace,
  }, { skip: { top: true }, stroke: 'rgba(20, 32, 30, 0.38)', strokeWidth: 0.75 });

  // 3-pane white-curtained lower-level window with terracotta flower boxes (facing north onto lower lawn!)
  addFace([[-5.65, -1.72, 6.53], [-3.25, -1.72, 6.53], [-3.25, -0.35, 6.53], [-5.65, -0.35, 6.53]], [236, 232, 224], {
    stroke: 'rgba(62, 42, 32, 0.85)',
    strokeWidth: 1.0,
    bias: 0.08,
  });
  for (const mx of [-4.85, -4.05]) {
    addEdge([mx, -1.72, 6.55], [mx, -0.35, 6.55], { color: 'rgba(62, 42, 32, 0.85)', width: 1.1 });
  }
  // Terracotta window flower boxes
  addBox(-5.55, -1.92, 6.52, -3.35, -1.72, 6.82, { top: [176, 94, 66], side: [148, 76, 52] }, { stroke: 'rgba(20,32,30,0.4)', strokeWidth: 0.55 });
  // Small lower patio threshold slab
  addBox(-6.8, -2.5, 6.5, -1.8, -2.4, 7.6, { top: [188, 184, 174], side: [164, 160, 152] }, { stroke: 'rgba(20,46,42,0.22)', strokeWidth: 0.5 });

  // ==========================================================================
  // 4. LATERAL STAIRS DESCENDING BEHIND THE POOL TARPAULIN (VERIFIED PHOTO 1)
  // ==========================================================================
  for (let s = 0; s < 8; s++) {
    const sx0 = 2.6 - s * 0.55;
    const sy = 0.55 - s * 0.28;
    addBox(sx0 - 0.52, sy - 0.24, 6.05, sx0, sy, 6.72, {
      top: [188, 180, 166],
      side: [160, 152, 138],
    }, { stroke: 'rgba(20, 46, 42, 0.34)', strokeWidth: 0.6 });
  }

  // ==========================================================================
  // 5. MAIN LOMBARD VILLA — DEEP 4-COLUMN PORTICO & L-SHAPED MASSING (SOLID)
  // ==========================================================================
  const mainFloorY = 0.70;
  const eaveY = 3.65;

  // 5A. Deep Covered North Portico Floor Slab (x: -6.8..3.2, z: 2.2..6.65)
  addBox(-6.85, 0.52, 2.2, 3.25, mainFloorY, 6.65, {
    top: floorTerrace,
    front: [172, 164, 148],
    left: [164, 156, 140],
    right: [164, 156, 140],
  }, { skip: { back: true }, stroke: 'rgba(20, 46, 42, 0.28)', strokeWidth: 0.72 });

  // Exposed dark-timber raftered ceiling soffit inside the deep portico
  addFace([[-6.8, eaveY - 0.04, 2.2], [3.2, eaveY - 0.04, 2.2], [3.2, eaveY - 0.04, 6.65], [-6.8, eaveY - 0.04, 6.65]], ceilingTimber, {
    twoSided: true,
    stroke: 'rgba(20, 46, 42, 0.25)',
    strokeWidth: 0.5,
    ao: 0.8,
  });
  for (let rx = -6.2; rx <= 2.8; rx += 0.9) {
    addEdge([rx, eaveY - 0.08, 2.3], [rx, eaveY - 0.08, 6.6], { color: 'rgba(46, 32, 22, 0.65)', width: 1.0 });
  }

  // Recessed cream-white stucco portico back wall (z = 2.32) with 3 French glass door bays & warm sconce
  addFace([[-6.75, mainFloorY, 2.32], [3.2, mainFloorY, 2.32], [3.2, eaveY, 2.32], [-6.75, eaveY, 2.32]], stuccoInner, {
    stroke: 'rgba(20, 46, 42, 0.28)',
    strokeWidth: 0.75,
    ao: 0.84,
    tag: 'stucco',
  });
  for (const [gx0, gx1] of [[-5.6, -3.7], [-2.5, -0.6], [0.55, 2.45]]) {
    addFace([[gx0, mainFloorY, 2.36], [gx1, mainFloorY, 2.36], [gx1, 3.05, 2.36], [gx0, 3.05, 2.36]], glassDark, {
      stroke: 'rgba(24, 34, 34, 0.78)',
      strokeWidth: 0.95,
      bias: 0.08,
      tag: 'glass',
    });
  }
  // Warm round exterior wall sconce light between central bays
  addBox(-0.1, 2.25, 2.35, 0.16, 2.52, 2.48, { all: [248, 222, 152] }, { stroke: 'rgba(120,84,32,0.5)', strokeWidth: 0.5 });

  // 4 Sturdy Square Fluted Concrete/Stucco Portico Columns along z = 6.45 (VERIFIED PHOTO 2!)
  const porticoCols = [
    { x: 2.9, ivy: true },   // East corner column (ivy-wrapped)
    { x: 0.05, ivy: false }, // Mid-east bare column
    { x: -2.95, ivy: true }, // Mid-west column (ivy-wrapped)
    { x: -6.5, ivy: false }, // NW corner bare column
  ];
  for (const c of porticoCols) {
    addBox(c.x - 0.24, mainFloorY, 6.22, c.x + 0.24, eaveY, 6.68, {
      all: [204, 200, 192],
      left: [176, 172, 164],
      back: [176, 172, 164],
    }, { stroke: 'rgba(20, 46, 42, 0.36)', strokeWidth: 0.75, tag: 'stucco' });
    if (c.ivy) {
      addShrubBlob(c.x, 1.55, 6.45, 0.48, 0.78, 0.48, ivyDark, ivyBright);
      addShrubBlob(c.x, 2.55, 6.45, 0.52, 0.72, 0.50, ivyBright, ivyDark);
    }
  }

  // Dark Timber Portico Balustrade along North (z = 6.58) & West (x = -6.78) edges
  const balY = mainFloorY + 0.95;
  addEdge([-6.78, balY, 6.58], [3.15, balY, 6.58], { color: 'rgba(42, 32, 24, 0.9)', width: 1.6 });
  addEdge([-6.78, balY, 2.3], [-6.78, balY, 6.58], { color: 'rgba(42, 32, 24, 0.9)', width: 1.6 });
  for (let bx = -6.6; bx <= 3.0; bx += 0.55) {
    addEdge([bx, mainFloorY, 6.58], [bx, balY, 6.58], { color: 'rgba(42, 32, 24, 0.6)', width: 0.8 });
  }
  for (let bz = 2.6; bz <= 6.4; bz += 0.55) {
    addEdge([-6.78, mainFloorY, bz], [-6.78, balY, bz], { color: 'rgba(42, 32, 24, 0.6)', width: 0.8 });
  }

  // Inside the Deep Portico: Outdoor Dining Table (east half) & L-Shaped Lounge Sofa (west half)
  addBox(0.35, mainFloorY + 0.72, 3.65, 2.55, mainFloorY + 0.82, 4.95, { top: [232, 226, 212], side: [142, 128, 112] }, { stroke: 'rgba(20,46,42,0.34)', strokeWidth: 0.6 });
  addBox(-5.75, mainFloorY, 3.2, -3.2, mainFloorY + 0.58, 4.15, { top: [72, 78, 80], side: [48, 52, 54] }, { stroke: 'rgba(20,32,34,0.48)', strokeWidth: 0.6 });
  addBox(-5.75, mainFloorY, 4.15, -4.85, mainFloorY + 0.58, 5.75, { top: [72, 78, 80], side: [48, 52, 54] }, { stroke: 'rgba(20,32,34,0.48)', strokeWidth: 0.6 });

  // 5B. Main L-Shaped House Body (East/South Wing: x: -6.8..6.2, z: -6.8..2.32 + East Wing x: 3.2..6.2, z: -6.8..0.8)
  addBox(-6.8, 0.0, -6.8, 6.2, eaveY, 2.32, {
    front: stucco,
    right: stucco,
    left: stuccoShade,
    back: stuccoShade,
  }, { skip: { back: true, top: true, front: true }, stroke: 'rgba(20, 46, 42, 0.24)', strokeWidth: 0.78, tag: 'stucco' });
  // East wing front face (facing the pool loungers: x: 3.2..6.2, z = 0.8)
  addFace([[3.2, 0.0, 0.8], [6.2, 0.0, 0.8], [6.2, eaveY, 0.8], [3.2, eaveY, 0.8]], stucco, {
    stroke: 'rgba(20, 46, 42, 0.26)',
    strokeWidth: 0.78,
    tag: 'stucco',
  });
  addFace([[3.9, 1.25, 0.84], [5.4, 1.25, 0.84], [5.4, 2.85, 0.84], [3.9, 2.85, 0.84]], glassDark, {
    stroke: 'rgba(20, 46, 42, 0.65)',
    strokeWidth: 0.9,
    bias: 0.08,
  });

  // ==========================================================================
  // 6. SATELLITE-VERIFIED L-SHAPED TERRACOTTA ROOF, 2 SOLAR BANKS & 3 RECESSED TERRACES
  // ==========================================================================
  const roofTerra = [164, 90, 62];
  const roofTerraLit = [180, 102, 72];
  const roofTerraSide = [146, 78, 52];
  const fasciaBrown = [68, 48, 36];
  const terraceGrey = [156, 158, 154];
  const solarBlue = [42, 68, 96];
  const solarGrid = 'rgba(218, 232, 246, 0.68)';

  const fBot = eaveY - 0.06;
  const fTop = eaveY + 0.24;
  const peakY = 6.95;

  // Dark overhanging fascia eaves wrapping the full L-shaped roof perimeter
  addBox(-7.35, fBot, 6.85, 3.65, fTop, 7.15, { all: fasciaBrown }, { stroke: 'rgba(20,46,42,0.45)', strokeWidth: 0.65 }); // North portico eave
  addBox(3.45, fBot, 1.05, 6.75, fTop, 1.35, { all: fasciaBrown }, { stroke: 'rgba(20,46,42,0.45)', strokeWidth: 0.65 });  // East wing north eave
  addBox(6.45, fBot, -7.25, 6.75, fTop, 1.35, { all: fasciaBrown }, { stroke: 'rgba(20,46,42,0.45)', strokeWidth: 0.65 }); // East eave
  addBox(-7.35, fBot, -7.25, -7.05, fTop, 7.15, { all: fasciaBrown }, { stroke: 'rgba(20,46,42,0.45)', strokeWidth: 0.65 }); // West eave
  addBox(-7.35, fBot, -7.25, 6.75, fTop, -6.95, { all: fasciaBrown }, { stroke: 'rgba(20,46,42,0.45)', strokeWidth: 0.65 }); // South eave

  // Main Hipped Roof Slopes meeting at central ridge (x: -1.8..1.2, z: -1.0..1.4, peakY = 6.95)
  const rNW = [-1.8, peakY, 1.4];
  const rNE = [1.0, peakY, 1.4];
  const rSE = [1.8, peakY - 0.35, -1.6];
  const rSW = [-2.0, peakY - 0.2, -1.6];

  // North portico roof slope (wide sweeping terracotta slope facing the pool!)
  addFace([[-7.35, fTop, 7.15], [3.65, fTop, 7.15], rNE, rNW], roofTerraLit, { stroke: 'rgba(42,26,18,0.45)', strokeWidth: 0.9, tag: 'terracotta' });
  // West roof slope (facing lower lawn & Via Parini)
  addFace([[-7.35, fTop, -7.25], [-7.35, fTop, 7.15], rNW, rSW], roofTerraSide, { stroke: 'rgba(42,26,18,0.45)', strokeWidth: 0.9, tag: 'terracotta' });
  // South roof slope (holding the big E-W solar array!)
  addFace([[6.75, fTop, -7.25], [-7.35, fTop, -7.25], rSW, rSE], roofTerra, { stroke: 'rgba(42,26,18,0.45)', strokeWidth: 0.9, tag: 'terracotta' });
  // East roof slopes (L-stepped over east wing)
  addFace([[3.65, fTop, 7.15], [3.65, fTop, 1.35], rNE], roofTerraSide, { stroke: 'rgba(42,26,18,0.45)', strokeWidth: 0.85, tag: 'terracotta' });
  addFace([[3.65, fTop, 1.35], [6.75, fTop, 1.35], [6.75, fTop, -7.25], rSE, rNE], roofTerraLit, { stroke: 'rgba(42,26,18,0.45)', strokeWidth: 0.9, tag: 'terracotta' });
  // Central ridge cap plateau
  addFace([rNW, rNE, rSE, rSW], roofTerra, { stroke: 'rgba(42,26,18,0.45)', strokeWidth: 0.85, tag: 'terracotta' });

  // Central Square Clerestory Skylight / Cupola (visible in Satellite + Photo 2!)
  addBox(-1.1, 6.55, 0.2, 0.7, 7.35, 2.0, {
    top: fasciaBrown,
    front: [42, 46, 48],
    side: fasciaBrown,
  }, { stroke: 'rgba(20, 46, 42, 0.5)', strokeWidth: 0.85 });

  // Tall Light-Stucco Chimney rising on the East roof valley (visible in Photo 1 & 2!)
  addBox(1.55, 4.9, 1.05, 2.15, 7.75, 1.65, {
    top: [204, 196, 182],
    front: stucco,
    right: stuccoShade,
    left: stuccoShade,
    back: stuccoShade,
  }, { stroke: 'rgba(20, 46, 42, 0.42)', strokeWidth: 0.8 });

  // 3 Satellite-Verified Recessed Flat Roof Terraces (NW, SW, East + small East pitched projection)
  // (a) NW Recessed L-Terrace
  addBox(-5.6, 4.65, 2.6, -2.0, 4.82, 5.4, { top: terraceGrey, side: stuccoShade }, { stroke: 'rgba(20,46,42,0.4)', strokeWidth: 0.7 });
  // (b) SW Recessed Attic Terrace
  addBox(-6.0, 4.65, -6.2, -1.6, 4.82, -2.6, { top: terraceGrey, side: stuccoShade }, { stroke: 'rgba(20,46,42,0.4)', strokeWidth: 0.7 });
  // (c) East Recessed Terrace + small pitched terracotta projection jutting east!
  addBox(4.4, 4.55, -3.8, 6.2, 4.72, -1.2, { top: terraceGrey, side: stuccoShade }, { stroke: 'rgba(20,46,42,0.4)', strokeWidth: 0.7 });
  addBox(6.2, 3.6, -3.6, 8.0, 4.85, -2.0, { top: roofTerraLit, side: stucco }, { stroke: 'rgba(20,46,42,0.38)', strokeWidth: 0.7 });

  // 2 Satellite-Verified Photovoltaic Solar Panel Banks (resting on West & South roof slopes!)
  // West N-S bank (7 panels)
  addFace([[-4.6, 5.15, 2.0], [-2.8, 6.18, 2.0], [-2.8, 6.08, -2.4], [-4.6, 5.08, -2.4]], solarBlue, {
    stroke: solarGrid,
    strokeWidth: 0.9,
    bias: 0.14,
  });
  for (let i = 1; i < 7; i++) {
    const pz = 2.0 - (i / 7) * 4.4;
    addEdge([-4.6, 5.13, pz], [-2.8, 6.14, pz], { color: solarGrid, width: 0.75, bias: 0.16 });
  }
  // South E-W bank (12 panels)
  addFace([[-2.4, 5.35, -4.8], [2.8, 5.25, -4.8], [2.8, 6.12, -2.8], [-2.4, 6.22, -2.8]], solarBlue, {
    stroke: solarGrid,
    strokeWidth: 0.9,
    bias: 0.14,
  });
  for (let i = 1; i < 6; i++) {
    const px = -2.4 + (i / 6) * 5.2;
    addEdge([px, 5.32, -4.8], [px, 6.18, -2.8], { color: solarGrid, width: 0.75, bias: 0.16 });
  }
  addEdge([-2.4, 5.78, -3.8], [2.8, 5.68, -3.8], { color: solarGrid, width: 0.75, bias: 0.16 });

  // ==========================================================================
  // 7. STREET-LEVEL DOUBLE GARAGE & ENTRY GATE (Via Giuseppe Parini 23 — VERIFIED STREET VIEW!)
  //    Tucked under an ivy-draped concrete overhanging slab on the West/NW side
  // ==========================================================================
  // Concrete garage structure (x: -11.4..-7.4, z: 3.2..7.8, y: -2.5..0.2)
  addBox(-11.4, -2.5, 3.2, -7.4, 0.15, 7.8, {
    front: [186, 182, 174],
    left: [170, 166, 158],
    top: lawnGreen,
  }, { stroke: 'rgba(20, 46, 42, 0.34)', strokeWidth: 0.7 });
  // Two light horizontal-ribbed double garage doors facing north onto the driveway forecourt
  for (const [dx0, dx1] of [[-11.0, -9.5], [-9.2, -7.7]]) {
    addFace([[dx0, -2.45, 7.84], [dx1, -2.45, 7.84], [dx1, -0.45, 7.84], [dx0, -0.45, 7.84]], [226, 228, 222], {
      stroke: 'rgba(40, 46, 44, 0.65)',
      strokeWidth: 0.85,
      bias: 0.08,
    });
  }
  // Thick trimmed ivy overhang along the garage roof slab edge
  addBox(-11.6, -0.35, 7.55, -7.25, 0.48, 8.15, { top: ivyBright, side: ivyDark }, { stroke: 'rgba(20,46,42,0.28)', strokeWidth: 0.6, tag: 'foliage' });
  // Expanded-metal sliding driveway gate & #23 entry pillar
  addFace([[-13.2, -2.45, 12.6], [-8.8, -2.45, 12.6], [-8.8, -0.85, 12.6], [-13.2, -0.85, 12.6]], [176, 184, 188], {
    twoSided: true,
    stroke: 'rgba(20, 32, 34, 0.72)',
    strokeWidth: 1.0,
  });
  addBox(-13.45, -2.5, 12.35, -13.0, -0.55, 12.85, { all: [212, 208, 198] }, { stroke: 'rgba(20,46,42,0.4)', strokeWidth: 0.7 });

  // ==========================================================================
  // 8. AUTHENTIC FOLIAGE (WISTERIA, LAUREL HEDGE, PALMS, SPIREA & PINES)
  // ==========================================================================
  // Cascading Purple Wisteria Tree right at the NW corner beside the dark-brown lower level!
  const wisteriaLilac = [164, 142, 208];
  const wisteriaDeep = [128, 106, 180];
  addShrubBlob(-7.6, -0.15, 6.2, 1.55, 1.45, 1.45, wisteriaLilac, wisteriaDeep);
  addShrubBlob(-8.4, -0.85, 6.8, 1.15, 1.05, 1.1, wisteriaDeep, wisteriaLilac);

  // Tall manicured laurel/privet privacy hedge + 2-rail timber fence behind curved north pool end
  addBox(-1.6, 0.0, 18.2, 6.2, 2.35, 18.95, { top: ivyBright, side: ivyDark }, { stroke: 'rgba(20,46,42,0.25)', strokeWidth: 0.6, tag: 'foliage' });
  addEdge([-1.4, 0.85, 18.05], [5.8, 0.85, 18.05], { color: 'rgba(62, 46, 36, 0.85)', width: 1.4 });
  addEdge([-1.4, 0.42, 18.05], [5.8, 0.42, 18.05], { color: 'rgba(62, 46, 36, 0.85)', width: 1.2 });

  // Low trimmed green hedge along portico railing (between pool cover and portico)
  addBox(-1.8, 0.12, 6.55, 1.8, 1.35, 7.05, { top: ivyBright, side: ivyDark }, { stroke: 'rgba(20,46,42,0.26)', strokeWidth: 0.6, tag: 'foliage' });

  // White flowering spirea bush on the east 30° bank near the portico
  addShrubBlob(7.4, 1.85, 6.4, 1.85, 1.25, 1.75, [244, 246, 238], [224, 232, 214]);
  // Two Mediterranean Palm Trees on the east hillside bank (verified in Photo 2!)
  for (const [px, pz] of [[8.4, 4.2], [9.2, 7.8]]) {
    addBox(px - 0.16, 1.8, pz - 0.16, px + 0.16, 6.4, pz + 0.16, { all: [118, 96, 72] }, { stroke: 'rgba(20,46,42,0.25)', strokeWidth: 0.5 });
    addShrubBlob(px, 6.7, pz, 1.55, 0.85, 1.55, [86, 122, 64], [108, 144, 78]);
  }
  // Tall Mediterranean pines beyond the lower-west slope (verified in Photo 1 & 2)
  addMedPine(-10.8, -2.5, 16.5, 8.6, 0.95);
  addMedPine(-12.2, -2.5, 14.0, 9.2, 1.0);

  // ==========================================================================
  // 9. CRISP CAD WIREFRAME — ONLY FOR GENUINELY UNPHOTOGRAPHED SOUTH WOODLAND FACE
  // ==========================================================================
  const wireInk = 'rgba(20, 46, 42, 0.78)';
  const wireAccent = 'rgba(160, 67, 43, 0.84)';
  const wireSubtle = 'rgba(20, 46, 42, 0.42)';

  // South woodland rear elevation (z = -6.8) & lower south undercroft wireframe
  addWireBox(-6.8, -2.2, -6.85, 6.2, eaveY, -6.8, {
    color: wireInk,
    dashed: true,
    dashPattern: [6, 4],
    width: 1.15,
    fillColor: [20, 46, 42],
    fillAlpha: 0.04,
  });
  for (const wx of [-4.6, -1.6, 1.4, 4.2]) {
    const pts = [[wx - 0.75, 1.25, -6.88], [wx + 0.75, 1.25, -6.88], [wx + 0.75, 2.85, -6.88], [wx - 0.75, 2.85, -6.88]];
    for (let i = 0; i < 4; i++) {
      addEdge(pts[i], pts[(i + 1) % 4], { color: wireSubtle, dashed: true, dashPattern: [4, 3], width: 0.9 });
    }
  }
  // Interior structural floorplate datum hint (terracotta dashed line)
  addEdge([-6.8, mainFloorY, -6.85], [6.2, mainFloorY, -6.85], { color: wireAccent, dashed: true, dashPattern: [4, 4], width: 1.0 });

  // Architectural drafting ground frame
  addEdge([-14.5, -3.1, -9.5], [11.5, -3.1, -9.5], { color: 'rgba(20,46,42,0.14)', width: 0.75 });
  addEdge([-14.5, -3.1, 20.0], [11.5, -3.1, 20.0], { color: 'rgba(20,46,42,0.14)', width: 0.75 });
  addEdge([-14.5, -3.1, -9.5], [-14.5, -3.1, 20.0], { color: 'rgba(20,46,42,0.14)', width: 0.75 });
  addEdge([11.5, -3.1, -9.5], [11.5, -3.1, 20.0], { color: 'rgba(20,46,42,0.14)', width: 0.75 });

  return { faces, edges, waterPanels };
}

// ============================================================================
// Main Exported Controller
// ============================================================================
export function initVilla3D({ containerEl, getLocale } = {}) {
  if (!containerEl) {
    return { setLocale() {}, setPreset() {}, destroy() {} };
  }

  const resolveLocale = () => {
    const raw = typeof getLocale === 'function' ? getLocale() : 'en';
    return Object.hasOwn(LOCALE_STRINGS, raw) ? raw : 'en';
  };

  let locale = resolveLocale();
  let renderMode = 'hybrid'; // 'hybrid' | 'wireframe'
  let activePreset = 'pool';
  let activeHotspotId = null;

  const reducedMotionQuery =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
  let prefersReducedMotion = Boolean(reducedMotionQuery?.matches);
  let autoOrbit = false; // Start locked on the iconic Photo Angle; user can toggle Auto-Orbit anytime

  // Camera state (current + spring targets)
  const initial = CAMERA_PRESETS.pool;
  const cam = {
    yaw: initial.yaw,
    pitch: initial.pitch,
    zoom: initial.zoom,
    target: [...initial.target],
    yawTarget: initial.yaw,
    pitchTarget: initial.pitch,
    zoomTarget: initial.zoom,
    targetGoal: [...initial.target],
    velYaw: 0,
    velPitch: 0,
  };

  const scene = buildVillaScene();
  const sunDir = norm3([-0.38, 0.78, 0.52]);

  // ==========================================================================
  // Mount DOM Structure
  // ==========================================================================
  containerEl.innerHTML = '';
  containerEl.classList.add('villa3d-root');

  const canvas = document.createElement('canvas');
  canvas.className = 'villa3d-canvas';
  canvas.setAttribute('role', 'img');
  canvas.tabIndex = 0;

  const vignette = document.createElement('div');
  vignette.className = 'villa3d-vignette';
  vignette.setAttribute('aria-hidden', 'true');

  const hotspotsLayer = document.createElement('div');
  hotspotsLayer.className = 'villa3d-hotspots';

  const hintEl = document.createElement('div');
  hintEl.className = 'villa3d-hint';
  hintEl.setAttribute('aria-hidden', 'true');

  const calloutEl = document.createElement('aside');
  calloutEl.className = 'villa3d-callout';
  calloutEl.hidden = true;
  calloutEl.setAttribute('aria-live', 'polite');

  const hud = document.createElement('div');
  hud.className = 'villa3d-hud';

  const hudTop = document.createElement('div');
  hudTop.className = 'villa3d-hud-top';

  const legend = document.createElement('div');
  legend.className = 'villa3d-legend';
  legend.innerHTML = `
    <div class="villa3d-legend-head">
      <span class="villa3d-legend-title" data-v3d="legendTitle"></span>
      <span class="villa3d-legend-scale" data-v3d="legendScale"></span>
    </div>
    <div class="villa3d-legend-items">
      <div class="villa3d-legend-item">
        <span class="villa3d-swatch villa3d-swatch--solid" aria-hidden="true"></span>
        <span data-v3d="legendSolid"></span>
      </div>
      <div class="villa3d-legend-item">
        <span class="villa3d-swatch villa3d-swatch--wireframe" aria-hidden="true"></span>
        <span data-v3d="legendWire"></span>
      </div>
    </div>
  `;

  const modeToggle = document.createElement('div');
  modeToggle.className = 'villa3d-mode-toggle';
  modeToggle.setAttribute('role', 'group');

  const btnHybrid = document.createElement('button');
  btnHybrid.type = 'button';
  btnHybrid.className = 'villa3d-mode-btn';
  btnHybrid.dataset.mode = 'hybrid';
  btnHybrid.setAttribute('aria-pressed', 'true');

  const btnWire = document.createElement('button');
  btnWire.type = 'button';
  btnWire.className = 'villa3d-mode-btn';
  btnWire.dataset.mode = 'wireframe';
  btnWire.setAttribute('aria-pressed', 'false');

  modeToggle.append(btnHybrid, btnWire);
  hudTop.append(legend, modeToggle);

  const hudBottom = document.createElement('div');
  hudBottom.className = 'villa3d-hud-bottom';

  const presetsWrap = document.createElement('div');
  presetsWrap.className = 'villa3d-presets';
  presetsWrap.setAttribute('role', 'group');

  const presetButtons = {};
  for (const key of ['pool', 'garden', 'aerial', 'rear']) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'villa3d-preset-btn';
    btn.dataset.preset = key;
    btn.setAttribute('aria-pressed', String(key === activePreset));
    presetsWrap.appendChild(btn);
    presetButtons[key] = btn;
  }

  const controlsWrap = document.createElement('div');
  controlsWrap.className = 'villa3d-controls';

  const btnZoomIn = document.createElement('button');
  btnZoomIn.type = 'button';
  btnZoomIn.className = 'villa3d-ctrl-btn villa3d-ctrl-btn--icon';
  btnZoomIn.textContent = '+';

  const btnZoomOut = document.createElement('button');
  btnZoomOut.type = 'button';
  btnZoomOut.className = 'villa3d-ctrl-btn villa3d-ctrl-btn--icon';
  btnZoomOut.textContent = '−';

  const sep1 = document.createElement('span');
  sep1.className = 'villa3d-ctrl-sep';
  sep1.setAttribute('aria-hidden', 'true');

  const btnReset = document.createElement('button');
  btnReset.type = 'button';
  btnReset.className = 'villa3d-ctrl-btn';

  const sep2 = document.createElement('span');
  sep2.className = 'villa3d-ctrl-sep';
  sep2.setAttribute('aria-hidden', 'true');

  const btnOrbit = document.createElement('button');
  btnOrbit.type = 'button';
  btnOrbit.className = 'villa3d-ctrl-btn';
  btnOrbit.setAttribute('aria-pressed', String(autoOrbit));

  controlsWrap.append(btnZoomIn, btnZoomOut, sep1, btnReset, sep2, btnOrbit);
  hudBottom.append(presetsWrap, controlsWrap);

  hud.append(hudTop, hudBottom);
  containerEl.append(canvas, vignette, hotspotsLayer, hintEl, hud, calloutEl);

  const pinElements = new Map();
  for (const hs of HOTSPOT_DEFS) {
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = `villa3d-pin${hs.wireframe ? ' is-wireframe' : ''}`;
    pin.dataset.hotspot = hs.id;
    pin.innerHTML = `<span class="villa3d-pin-dot" aria-hidden="true"></span><span class="villa3d-pin-label"></span>`;
    pin.addEventListener('click', (e) => {
      e.stopPropagation();
      dismissHint();
      if (activeHotspotId === hs.id) {
        closeCallout();
      } else {
        openCallout(hs.id);
      }
    });
    hotspotsLayer.appendChild(pin);
    pinElements.set(hs.id, pin);
  }

  // ==========================================================================
  // Localization, Cached HUD Exclusion Boxes & HUD Sync
  // ==========================================================================
  let hudExclusionRects = [];
  const pinSizeCache = new Map();

  function updateHudExclusionRects() {
    const pad = 6;
    hudExclusionRects = [];
    const rootRect = containerEl.getBoundingClientRect();
    if (rootRect.width > 0 && rootRect.height > 0) {
      const topRect = hudTop.getBoundingClientRect();
      const botRect = hudBottom.getBoundingClientRect();
      const hudTopBottom = Math.max(0, topRect.bottom - rootRect.top);
      const hudBottomTop = Math.min(rootRect.height, botRect.top - rootRect.top);
      const calloutTop = Math.ceil(hudTopBottom + 8);
      const calloutMaxH = Math.max(120, Math.floor(hudBottomTop - hudTopBottom - 16));
      containerEl.style.setProperty('--v3d-callout-top', `${calloutTop}px`);
      containerEl.style.setProperty('--v3d-callout-max-h', `${calloutMaxH}px`);

      for (const el of [legend, modeToggle, presetsWrap, controlsWrap, calloutEl]) {
        if (!el || el.hidden) continue;
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        hudExclusionRects.push({
          left: r.left - rootRect.left - pad,
          top: r.top - rootRect.top - pad,
          right: r.right - rootRect.left + pad,
          bottom: r.bottom - rootRect.top + pad,
        });
      }
    }
    for (const hs of HOTSPOT_DEFS) {
      const pin = pinElements.get(hs.id);
      if (!pin) continue;
      const pw = pin.offsetWidth || 120;
      const ph = pin.offsetHeight || 28;
      pinSizeCache.set(hs.id, { w: pw, h: ph });
    }
  }

  function getStrings() {
    return LOCALE_STRINGS[locale] || LOCALE_STRINGS.en;
  }

  function renderCallout() {
    if (!activeHotspotId) {
      calloutEl.hidden = true;
      return;
    }
    const s = getStrings();
    const info = s.hotspots[activeHotspotId];
    if (!info) {
      calloutEl.hidden = true;
      return;
    }
    const badgeClass =
      info.status === 'wireframe'
        ? 'villa3d-callout-badge--wireframe'
        : 'villa3d-callout-badge--verified';
    const badgeText =
      info.status === 'wireframe'
        ? s.badgeWireframe
        : info.status === 'massing'
          ? s.badgeMassing
          : s.badgeVerified;

    calloutEl.innerHTML = `
      <div class="villa3d-callout-top">
        <span class="villa3d-callout-badge ${badgeClass}">${badgeText}</span>
        <button type="button" class="villa3d-callout-close" aria-label="${s.controls.close}">×</button>
      </div>
      <h3 class="villa3d-callout-title">${info.title}</h3>
      <p class="villa3d-callout-body">${info.body}</p>
      <p class="villa3d-callout-meta">${info.meta}</p>
    `;
    calloutEl.hidden = false;
    calloutEl.querySelector('.villa3d-callout-close')?.addEventListener('click', closeCallout);
  }

  function openCallout(id) {
    activeHotspotId = id;
    const def = HOTSPOT_DEFS.find((h) => h.id === id);
    if (def?.focus) {
      autoOrbit = false;
      btnOrbit.setAttribute('aria-pressed', 'false');
      cam.yawTarget = def.focus.yaw;
      cam.pitchTarget = def.focus.pitch;
      cam.zoomTarget = def.focus.zoom;
      cam.targetGoal = [...def.focus.target];
      activePreset = '';
      syncPresetButtons();
    }
    for (const [hid, pin] of pinElements.entries()) {
      pin.classList.toggle('is-active', hid === id);
    }
    updateHudExclusionRects();
    renderCallout();
    updateHudExclusionRects();
  }

  function closeCallout() {
    activeHotspotId = null;
    calloutEl.hidden = true;
    for (const pin of pinElements.values()) {
      pin.classList.remove('is-active');
    }
    updateHudExclusionRects();
  }

  function syncPresetButtons() {
    for (const [key, btn] of Object.entries(presetButtons)) {
      btn.setAttribute('aria-pressed', String(key === activePreset));
    }
  }

  function applyLocale(code) {
    locale = Object.hasOwn(LOCALE_STRINGS, code) ? code : 'en';
    const s = getStrings();
    canvas.setAttribute('aria-label', s.ariaCanvas);
    legend.querySelector('[data-v3d="legendTitle"]').textContent = s.legendTitle;
    legend.querySelector('[data-v3d="legendScale"]').textContent = s.legendScale;

    const cw = containerEl.clientWidth || width;
    const ch = containerEl.clientHeight || height;
    const compactMode = (cw > 0 && cw < 760) || (ch > 0 && ch < 460);
    const compactOrbit = cw > 0 && cw < 460;
    const compactReset = cw > 0 && cw < 400;

    legend.querySelector('[data-v3d="legendSolid"]').textContent = compactMode
      ? s.legendSolidShort
      : s.legendSolid;
    legend.querySelector('[data-v3d="legendWire"]').textContent = compactMode
      ? s.legendWireShort
      : s.legendWire;

    btnHybrid.textContent = compactMode ? s.modeHybridShort : s.modeHybrid;
    btnWire.textContent = compactMode ? s.modeWireShort : s.modeWire;

    for (const [key, btn] of Object.entries(presetButtons)) {
      btn.textContent = s.presets[key];
    }

    btnZoomIn.setAttribute('aria-label', s.controls.zoomIn);
    btnZoomOut.setAttribute('aria-label', s.controls.zoomOut);
    btnReset.textContent = compactReset ? s.controls.resetShort : s.controls.reset;
    btnReset.setAttribute('aria-label', s.controls.reset);
    btnOrbit.textContent = compactOrbit ? s.controls.orbitShort : s.controls.orbit;
    btnOrbit.setAttribute('aria-label', s.controls.orbit);

    const isTouchDevice =
      Boolean(window.matchMedia?.('(pointer: coarse)')?.matches) ||
      (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
    hintEl.textContent = isTouchDevice ? s.hintTouch || s.hint : s.hint;

    for (const hs of HOTSPOT_DEFS) {
      const pin = pinElements.get(hs.id);
      if (pin) {
        const label = s.hotspots[hs.id]?.label || hs.id;
        pin.querySelector('.villa3d-pin-label').textContent = label;
      }
    }

    renderCallout();
    updateHudExclusionRects();
  }

  let hintDismissed = false;
  function dismissHint() {
    if (hintDismissed) return;
    hintDismissed = true;
    hintEl.classList.add('is-dismissed');
  }

  // ==========================================================================
  // Controls & Interaction Handlers
  // ==========================================================================
  function setPreset(name) {
    const normalized = String(name || '').toLowerCase().trim();
    const aliasMap = {
      pool: 'pool',
      'pool & view': 'pool',
      'photo angle / pool': 'pool',
      garden: 'garden',
      'garden & dining': 'garden',
      'portico & stairs': 'garden',
      aerial: 'aerial',
      'aerial plan': 'aerial',
      rear: 'rear',
      'wireframe rear': 'rear',
    };
    const key = aliasMap[normalized] || 'pool';
    const p = CAMERA_PRESETS[key];
    if (!p) return;
    activePreset = key;
    cam.yawTarget = p.yaw;
    cam.pitchTarget = p.pitch;
    cam.zoomTarget = p.zoom;
    cam.targetGoal = [...p.target];
    cam.velYaw = 0;
    cam.velPitch = 0;
    syncPresetButtons();
    dismissHint();
  }

  function setRenderMode(mode) {
    renderMode = mode === 'wireframe' ? 'wireframe' : 'hybrid';
    btnHybrid.setAttribute('aria-pressed', String(renderMode === 'hybrid'));
    btnWire.setAttribute('aria-pressed', String(renderMode === 'wireframe'));
    containerEl.classList.toggle('is-wireframe-mode', renderMode === 'wireframe');
  }

  btnHybrid.addEventListener('click', () => setRenderMode('hybrid'));
  btnWire.addEventListener('click', () => setRenderMode('wireframe'));

  for (const [key, btn] of Object.entries(presetButtons)) {
    btn.addEventListener('click', () => {
      closeCallout();
      setPreset(key);
    });
  }

  btnZoomIn.addEventListener('click', () => {
    cam.zoomTarget = clamp(cam.zoomTarget * 1.18, 0.65, 1.95);
    dismissHint();
  });

  btnZoomOut.addEventListener('click', () => {
    cam.zoomTarget = clamp(cam.zoomTarget / 1.18, 0.65, 1.95);
    dismissHint();
  });

  btnReset.addEventListener('click', () => {
    closeCallout();
    setPreset('pool');
    setRenderMode('hybrid');
  });

  btnOrbit.addEventListener('click', () => {
    autoOrbit = !autoOrbit;
    btnOrbit.setAttribute('aria-pressed', String(autoOrbit));
    dismissHint();
  });

  const MIN_PITCH = (12 * Math.PI) / 180;
  const MAX_PITCH = (68 * Math.PI) / 180;
  const activePointers = new Map();
  let gestureMode = 'none'; // 'none' | 'orbit' | 'pinch'
  let lastX = 0;
  let lastY = 0;
  let pinchPrevDist = 0;
  let pinchPrevMidX = 0;
  let pinchPrevMidY = 0;
  let tapCandidate = false;
  let tapMoved = false;

  function getTwoPointers() {
    const iter = activePointers.values();
    return [iter.next().value, iter.next().value];
  }

  function panTargetBy(dx, dy) {
    const cosP = Math.cos(cam.pitch);
    const sinP = Math.sin(cam.pitch);
    const sinY = Math.sin(cam.yaw);
    const cosY = Math.cos(cam.yaw);
    const rightX = cosY;
    const rightZ = -sinY;
    const upX = -sinP * sinY;
    const upY = cosP;
    const upZ = -sinP * cosY;
    const panScale = 0.032 / Math.max(0.5, cam.zoom);

    cam.targetGoal[0] = clamp(
      cam.targetGoal[0] - dx * panScale * rightX + dy * panScale * upX,
      -12,
      12
    );
    cam.targetGoal[1] = clamp(cam.targetGoal[1] + dy * panScale * upY, -2, 6);
    cam.targetGoal[2] = clamp(
      cam.targetGoal[2] - dx * panScale * rightZ + dy * panScale * upZ,
      -8,
      16
    );
  }

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    activePointers.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      type: e.pointerType,
    });
    cam.velYaw = 0;
    cam.velPitch = 0;
    if (autoOrbit) {
      autoOrbit = false;
      btnOrbit.setAttribute('aria-pressed', 'false');
    }
    canvas.classList.add('is-dragging');
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    dismissHint();

    if (activePointers.size === 1) {
      gestureMode = 'orbit';
      lastX = e.clientX;
      lastY = e.clientY;
      tapCandidate = true;
      tapMoved = false;
    } else if (activePointers.size >= 2) {
      gestureMode = 'pinch';
      tapCandidate = false;
      tapMoved = true;
      const [p1, p2] = getTwoPointers();
      pinchPrevDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      pinchPrevMidX = (p1.x + p2.x) * 0.5;
      pinchPrevMidY = (p1.y + p2.y) * 0.5;
    }
  };

  const onPointerMove = (e) => {
    const ptr = activePointers.get(e.pointerId);
    if (!ptr) return;
    ptr.x = e.clientX;
    ptr.y = e.clientY;

    if (activePointers.size === 1 && gestureMode === 'orbit') {
      const totalDist = Math.hypot(ptr.x - ptr.startX, ptr.y - ptr.startY);
      if (totalDist >= 6) tapMoved = true;

      const dx = ptr.x - lastX;
      const dy = ptr.y - lastY;
      lastX = ptr.x;
      lastY = ptr.y;

      const rotScale = 0.0068;
      cam.yawTarget -= dx * rotScale;
      cam.pitchTarget = clamp(cam.pitchTarget + dy * rotScale * 0.85, MIN_PITCH, MAX_PITCH);
      cam.velYaw = -dx * rotScale * 0.42;
      cam.velPitch = dy * rotScale * 0.3;
      if (tapMoved) {
        activePreset = '';
        syncPresetButtons();
      }
    } else if (activePointers.size >= 2) {
      const [p1, p2] = getTwoPointers();
      const dist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      const midX = (p1.x + p2.x) * 0.5;
      const midY = (p1.y + p2.y) * 0.5;
      const ratio = dist / Math.max(10, pinchPrevDist);

      cam.zoomTarget = clamp(cam.zoomTarget * ratio, 0.65, 1.95);
      panTargetBy(midX - pinchPrevMidX, midY - pinchPrevMidY);

      pinchPrevDist = dist;
      pinchPrevMidX = midX;
      pinchPrevMidY = midY;
      activePreset = '';
      syncPresetButtons();
    }
  };

  const onPointerUp = (e) => {
    if (!activePointers.has(e.pointerId)) return;
    const wasTap =
      e.type === 'pointerup' &&
      activePointers.size === 1 &&
      gestureMode === 'orbit' &&
      tapCandidate &&
      !tapMoved;

    activePointers.delete(e.pointerId);
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    if (activePointers.size >= 2) {
      const [p1, p2] = getTwoPointers();
      pinchPrevDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      pinchPrevMidX = (p1.x + p2.x) * 0.5;
      pinchPrevMidY = (p1.y + p2.y) * 0.5;
      gestureMode = 'pinch';
    } else if (activePointers.size === 1) {
      const remaining = activePointers.values().next().value;
      lastX = remaining.x;
      lastY = remaining.y;
      gestureMode = 'orbit';
      tapCandidate = false;
      cam.velYaw = 0;
      cam.velPitch = 0;
    } else {
      gestureMode = 'none';
      tapCandidate = false;
      canvas.classList.remove('is-dragging');
      if (wasTap && activeHotspotId) {
        closeCallout();
      }
    }
  };

  const onWheel = (e) => {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 0.92 : 1.08;
    cam.zoomTarget = clamp(cam.zoomTarget * factor, 0.65, 1.95);
    dismissHint();
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && activeHotspotId) {
      closeCallout();
      return;
    }
    if (document.activeElement !== canvas) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      cam.yawTarget -= 0.14;
      autoOrbit = false;
      btnOrbit.setAttribute('aria-pressed', 'false');
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      cam.yawTarget += 0.14;
      autoOrbit = false;
      btnOrbit.setAttribute('aria-pressed', 'false');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cam.pitchTarget = clamp(cam.pitchTarget + 0.08, MIN_PITCH, MAX_PITCH);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      cam.pitchTarget = clamp(cam.pitchTarget - 0.08, MIN_PITCH, MAX_PITCH);
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      cam.zoomTarget = clamp(cam.zoomTarget * 1.12, 0.65, 1.95);
    } else if (e.key === '-') {
      e.preventDefault();
      cam.zoomTarget = clamp(cam.zoomTarget / 1.12, 0.65, 1.95);
    }
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  document.addEventListener('keydown', onKeyDown);

  const onReducedMotionChange = (e) => {
    prefersReducedMotion = Boolean(e.matches);
    if (prefersReducedMotion && autoOrbit) {
      autoOrbit = false;
      btnOrbit.setAttribute('aria-pressed', 'false');
    }
  };
  reducedMotionQuery?.addEventListener?.('change', onReducedMotionChange);

  // ==========================================================================
  // High-DPI Canvas Sizing
  // ==========================================================================
  const ctx = canvas.getContext('2d');
  let width = 800;
  let height = 560;
  let dpr = 1;

  function resize() {
    const rect = containerEl.getBoundingClientRect();
    width = Math.max(160, Math.round(rect.width));
    height = Math.max(200, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    applyLocale(locale);
  }

  let resizeObserver = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(containerEl);
  }
  window.addEventListener('resize', resize);
  resize();

  // ==========================================================================
  // 3D Projection & Render Loop
  // ==========================================================================
  let rafId = 0;
  let destroyed = false;
  let lastTime = performance.now();

  function render(now) {
    if (destroyed) return;
    rafId = requestAnimationFrame(render);

    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    const isInteracting = activePointers.size > 0;
    if (autoOrbit && !isInteracting && !prefersReducedMotion) {
      cam.yawTarget += dt * 0.14;
    }

    if (!isInteracting) {
      if (Math.abs(cam.velYaw) > 0.0002 || Math.abs(cam.velPitch) > 0.0002) {
        cam.yawTarget += cam.velYaw;
        cam.pitchTarget = clamp(cam.pitchTarget + cam.velPitch, MIN_PITCH, MAX_PITCH);
        const damp = Math.pow(0.88, dt * 60);
        cam.velYaw *= damp;
        cam.velPitch *= damp;
      }
    }

    const ease = 1 - Math.exp(-dt * 8.5);
    cam.yaw += shortestAngleDelta(cam.yaw, cam.yawTarget) * ease;
    cam.pitch += (cam.pitchTarget - cam.pitch) * ease;
    cam.zoom += (cam.zoomTarget - cam.zoom) * ease;
    cam.target[0] += (cam.targetGoal[0] - cam.target[0]) * ease;
    cam.target[1] += (cam.targetGoal[1] - cam.target[1]) * ease;
    cam.target[2] += (cam.targetGoal[2] - cam.target[2]) * ease;

    const camDist = 35.0;
    const cosP = Math.cos(cam.pitch);
    const sinP = Math.sin(cam.pitch);
    const sinY = Math.sin(cam.yaw);
    const cosY = Math.cos(cam.yaw);

    const camPos = [
      cam.target[0] + camDist * cosP * sinY,
      cam.target[1] + camDist * sinP,
      cam.target[2] + camDist * cosP * cosY,
    ];

    const forward = norm3(sub3(cam.target, camPos));
    const right = norm3(cross3(forward, [0, 1, 0]));
    const up = cross3(right, forward);

    const focal = Math.min(width, height) * 1.18 * cam.zoom;
    const halfW = width * 0.5;
    const halfH = height * 0.52;

    const project = (p) => {
      const vx = p[0] - camPos[0];
      const vy = p[1] - camPos[1];
      const vz = p[2] - camPos[2];
      const cz = vx * forward[0] + vy * forward[1] + vz * forward[2];
      if (cz <= 0.8) return null;
      const cx = vx * right[0] + vy * right[1] + vz * right[2];
      const cy = vx * up[0] + vy * up[1] + vz * up[2];
      const s = focal / cz;
      return { x: halfW + cx * s, y: halfH - cy * s, z: cz };
    };

    ctx.clearRect(0, 0, width, height);
    drawStudioBackdrop(ctx, width, height, renderMode === 'wireframe');

    const fullWire = renderMode === 'wireframe';
    const drawList = [];

    for (const f of scene.faces) {
      const toCam = sub3(camPos, f.center);
      const facing = dot3(f.normal, toCam);
      if (!f.twoSided && !f.wireframeVolume && !fullWire && facing <= 0) continue;

      const proj = [];
      let zSum = 0;
      let valid = true;
      for (const pt of f.pts) {
        const pr = project(pt);
        if (!pr) {
          valid = false;
          break;
        }
        proj.push(pr);
        zSum += pr.z;
      }
      if (!valid) continue;

      drawList.push({
        kind: 'face',
        z: zSum / proj.length - f.bias,
        face: f,
        proj,
      });
    }

    for (const wp of scene.waterPanels) {
      const proj = wp.pts.map(project);
      if (proj.some((p) => !p)) continue;
      const avgZ = proj.reduce((acc, p) => acc + p.z, 0) / proj.length - 0.04;
      drawList.push({ kind: 'water', z: avgZ, panel: wp, proj });
    }

    for (const edge of scene.edges) {
      const a = project(edge.p0);
      const b = project(edge.p1);
      if (!a || !b) continue;
      drawList.push({ kind: 'edge', z: (a.z + b.z) * 0.5 - edge.bias, edge, a, b });
    }

    drawList.sort((a, b) => b.z - a.z);

    const waterPhase = prefersReducedMotion ? 0 : now * 0.0014;
    for (const item of drawList) {
      if (item.kind === 'face') {
        const f = item.face;
        ctx.beginPath();
        ctx.moveTo(item.proj[0].x, item.proj[0].y);
        for (let i = 1; i < item.proj.length; i++) ctx.lineTo(item.proj[i].x, item.proj[i].y);
        ctx.closePath();

        if (f.wireframeVolume) {
          ctx.fillStyle = `rgba(${f.color[0]},${f.color[1]},${f.color[2]},${fullWire ? f.alpha * 0.6 : f.alpha})`;
          ctx.fill();
        } else if (fullWire) {
          ctx.fillStyle = 'rgba(251, 249, 242, 0.22)';
          ctx.fill();
          ctx.strokeStyle =
            f.tag === 'terracotta'
              ? 'rgba(160, 67, 43, 0.72)'
              : f.tag === 'terrain'
                ? 'rgba(20, 46, 42, 0.28)'
                : 'rgba(20, 46, 42, 0.58)';
          ctx.lineWidth = f.tag === 'terrain' ? 0.65 : 0.95;
          ctx.setLineDash([]);
          ctx.stroke();
        } else {
          const ndl = Math.max(0, dot3(f.normal, sunDir));
          const sky = 0.5 + 0.5 * f.normal[1];
          const shade = (0.58 + 0.34 * ndl + 0.14 * sky) * f.ao;
          ctx.fillStyle = shadeRGB(f.color, shade, ndl * 0.6);
          ctx.fill();

          if (f.stroke && f.stroke !== 'none') {
            ctx.strokeStyle = f.stroke;
            ctx.lineWidth = f.strokeWidth;
            ctx.setLineDash([]);
            ctx.stroke();
          }
        }
      } else if (item.kind === 'water') {
        const p = item.proj;
        ctx.beginPath();
        ctx.moveTo(p[0].x, p[0].y);
        for (let i = 1; i < p.length; i++) ctx.lineTo(p[i].x, p[i].y);
        ctx.closePath();

        if (fullWire) {
          ctx.fillStyle = 'rgba(46, 168, 178, 0.14)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(46, 146, 168, 0.78)';
          ctx.lineWidth = 1.1;
          ctx.setLineDash([5, 3]);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          const grad = ctx.createLinearGradient(p[3].x, p[3].y, p[1].x, p[1].y);
          grad.addColorStop(0, '#46b8c4');
          grad.addColorStop(0.55, '#5ac9d2');
          grad.addColorStop(1, '#3aaab8');
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(20, 46, 42, 0.28)';
          ctx.lineWidth = 0.85;
          ctx.stroke();

          ctx.save();
          ctx.clip();
          const { x0, x1, z0, z1, y } = item.panel.bounds;
          ctx.lineCap = 'round';
          for (let r = 0; r < 6; r++) {
            const frac = (r + 0.5) / 6;
            const zBase = z0 + (z1 - z0) * frac;
            const drift = Math.sin(waterPhase + r * 1.35) * 0.26;
            const xStart = x0 + 0.8 + ((r * 1.7) % 3.0) + drift;
            const xEnd = Math.min(x1 - 0.4, xStart + 2.6 + Math.cos(waterPhase * 0.8 + r) * 0.45);
            const pa = project([xStart, y + 0.01, zBase]);
            const pb = project([xEnd, y + 0.01, zBase + Math.sin(waterPhase + r) * 0.1]);
            if (pa && pb) {
              ctx.beginPath();
              ctx.moveTo(pa.x, pa.y);
              ctx.lineTo(pb.x, pb.y);
              ctx.strokeStyle = `rgba(244, 253, 255, ${0.22 + 0.12 * Math.sin(waterPhase * 1.4 + r)})`;
              ctx.lineWidth = 1.5;
              ctx.stroke();
            }
          }
          ctx.restore();
        }
      } else if (item.kind === 'edge') {
        const e = item.edge;
        ctx.beginPath();
        ctx.moveTo(item.a.x, item.a.y);
        ctx.lineTo(item.b.x, item.b.y);
        ctx.strokeStyle = e.color;
        ctx.lineWidth = e.width;
        ctx.setLineDash(e.dashed ? e.dashPattern : []);
        ctx.stroke();
      }
    }
    ctx.setLineDash([]);

    const compassStr = getStrings().compass;
    const compassPts = [
      [compassStr.n, [1.0, -0.35, -17.4]],
      [compassStr.s, [1.0, 1.85, 12.1]],
      [compassStr.e, [17.2, -2.8, -1.5]],
      [compassStr.w, [-14.2, -0.35, -1.5]],
    ];
    ctx.font = '600 10px "Helvetica Neue", -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(20, 46, 42, 0.52)';
    for (const [label, pt] of compassPts) {
      const pr = project(pt);
      if (pr && pr.x > 24 && pr.x < width - 24 && pr.y > 24 && pr.y < height - 24) {
        ctx.fillText(label, pr.x, pr.y);
      }
    }

    const edgeMargin = 8;
    const siblingGap = 4;
    const maxDrift = Math.max(110, width * 0.34);
    const rectsOverlap = (a, b) =>
      !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);

    const projectedPins = [];
    for (const hs of HOTSPOT_DEFS) {
      const pin = pinElements.get(hs.id);
      if (!pin) continue;
      const pr = project(hs.pos);
      if (!pr || pr.x < -36 || pr.x > width + 36 || pr.y < -36 || pr.y > height + 36) {
        pin.classList.add('is-hidden');
        continue;
      }
      projectedPins.push({ hs, pin, pr });
    }

    projectedPins.sort((a, b) => {
      if (a.hs.id === activeHotspotId) return -1;
      if (b.hs.id === activeHotspotId) return 1;
      return a.pr.z - b.pr.z;
    });

    const placedPinRects = [];
    for (const { hs, pin, pr } of projectedPins) {
      const size = pinSizeCache.get(hs.id) || { w: 120, h: 28 };
      const hw = size.w * 0.5;
      const hh = size.h * 0.5;
      const minX = hw + edgeMargin;
      const maxX = Math.max(minX, width - hw - edgeMargin);
      const minY = hh + edgeMargin;
      const maxY = Math.max(minY, height - hh - edgeMargin);

      const baseX = clamp(pr.x, minX, maxX);
      const baseY = clamp(pr.y, minY, maxY);

      const candidates = [
        [baseX, baseY],
        [baseX, baseY - (size.h + 6)],
        [baseX, baseY + (size.h + 6)],
        [baseX, baseY - (size.h + 6) * 1.85],
        [baseX, baseY + (size.h + 6) * 1.85],
        [baseX + size.w * 0.52, baseY],
        [baseX - size.w * 0.52, baseY],
        [baseX + size.w * 0.42, baseY - (size.h + 6)],
        [baseX - size.w * 0.42, baseY - (size.h + 6)],
        [baseX + size.w * 0.42, baseY + (size.h + 6)],
        [baseX - size.w * 0.42, baseY + (size.h + 6)],
      ];

      for (const box of hudExclusionRects) {
        const probe = {
          left: baseX - hw,
          top: baseY - hh,
          right: baseX + hw,
          bottom: baseY + hh,
        };
        if (rectsOverlap(probe, box)) {
          candidates.push([baseX, box.top - hh - 2], [baseX, box.bottom + hh + 2]);
        }
      }

      let chosen = null;
      for (const [rawX, rawY] of candidates) {
        const cx = clamp(rawX, minX, maxX);
        const cy = clamp(rawY, minY, maxY);
        if (Math.hypot(cx - pr.x, cy - pr.y) > maxDrift) continue;

        const candRect = {
          left: cx - hw,
          top: cy - hh,
          right: cx + hw,
          bottom: cy + hh,
        };

        let blocked = false;
        for (const box of hudExclusionRects) {
          if (rectsOverlap(candRect, box)) {
            blocked = true;
            break;
          }
        }
        if (blocked) continue;

        for (const prev of placedPinRects) {
          if (rectsOverlap(candRect, prev)) {
            blocked = true;
            break;
          }
        }
        if (!blocked) {
          chosen = { cx, cy, rect: candRect };
          break;
        }
      }

      if (!chosen) {
        pin.classList.add('is-hidden');
        continue;
      }

      placedPinRects.push({
        left: chosen.rect.left - siblingGap,
        top: chosen.rect.top - siblingGap,
        right: chosen.rect.right + siblingGap,
        bottom: chosen.rect.bottom + siblingGap,
      });
      pin.classList.remove('is-hidden');
      pin.style.transform = `translate3d(${chosen.cx.toFixed(1)}px, ${chosen.cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      const isFar = pr.z > camDist + 4.8 && activeHotspotId !== hs.id;
      pin.classList.toggle('is-occluded', isFar);
    }
  }

  function drawStudioBackdrop(context, w, h, blueprint) {
    const step = 36;
    context.save();
    context.strokeStyle = blueprint
      ? 'rgba(20, 46, 42, 0.065)'
      : 'rgba(20, 46, 42, 0.038)';
    context.lineWidth = 1;
    context.beginPath();
    for (let x = step; x < w; x += step) {
      context.moveTo(x + 0.5, 0);
      context.lineTo(x + 0.5, h);
    }
    for (let y = step; y < h; y += step) {
      context.moveTo(0, y + 0.5);
      context.lineTo(w, y + 0.5);
    }
    context.stroke();
    context.restore();
  }

  applyLocale(locale);
  requestAnimationFrame(() => updateHudExclusionRects());
  rafId = requestAnimationFrame(render);

  // ==========================================================================
  // Public Controller API
  // ==========================================================================
  return {
    setLocale(code) {
      applyLocale(code);
    },
    setPreset(name) {
      setPreset(name);
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('keydown', onKeyDown);
      reducedMotionQuery?.removeEventListener?.('change', onReducedMotionChange);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      containerEl.innerHTML = '';
      containerEl.classList.remove('villa3d-root', 'is-wireframe-mode');
    },
  };
}
