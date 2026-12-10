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
    legendWire: 'Wireframe · Pending full exterior photography',
    modeHybrid: 'Hybrid (Verified + Wireframe)',
    modeHybridShort: 'Hybrid',
    modeWire: 'Full Wireframe',
    presets: {
      pool: 'Photo Angle / Pool',
      garden: 'Portico & Stairs',
      aerial: 'Aerial Plan',
      rear: 'Wireframe Rear',
    },
    controls: {
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      reset: 'Reset',
      orbit: 'Auto-Orbit',
      close: 'Close details',
    },
    hint: 'Drag to orbit · Scroll to zoom · Click markers to inspect',
    badgeVerified: 'Verified from photo',
    badgeMassing: 'Verified architecture',
    badgeWireframe: 'Wireframe · Awaiting photography',
    compass: { n: 'N', s: 'S', e: 'E', w: 'W' },
    hotspots: {
      pool: {
        label: 'Pool, Steps & 30° Bank',
        title: 'Flagstone Pool, Roman Steps & 30° Grass Bank',
        status: 'verified',
        body: 'Rectangular turquoise pool with irregular flagstone coping, curved white Roman steps in the near-left corner, rolled blue pool cover, and 4 dark loungers below a 30° stone-edged grass bank.',
        meta: 'Solid model · Verified from exterior photograph',
      },
      facade: {
        label: 'L-Shaped Roof & Dormer',
        title: 'L-Shaped Terracotta Roof, Chimney & Dormer',
        status: 'massing',
        body: 'Low-slung Lombard villa with barrel-tile hipped L-shaped roof, dark timber fascia overhangs, tall stucco chimney rising from the roof valley, and a flat-topped clerestory dormer.',
        meta: 'Solid model · Verified from exterior photograph',
      },
      pergola: {
        label: 'Covered Portico & Stairs',
        title: 'Deep Covered Portico & Lateral Garden Stairs',
        status: 'verified',
        body: 'Deep recessed loggia under the extended hip roof with ivy-wrapped column, outdoor dining table, covered lounge sofa, dark balustrade, and lateral stairs descending behind the pool cover.',
        meta: 'Solid model · Verified from exterior photograph',
      },
      annex: {
        label: 'North Elevation & Lower Level',
        title: 'Rear North Elevation & Lower Undercroft',
        status: 'wireframe',
        body: 'Unphotographed north elevation behind the roof ridge and the lower garden/basement level beneath the elevated portico, rendered strictly as CAD wireframe.',
        meta: 'Wireframe · Pending full exterior photography',
      },
      parking: {
        label: 'Left Wing End & Parking',
        title: 'Far-Left Wing Continuation & Private Parking',
        status: 'wireframe',
        body: 'Unphotographed far-left wing gable and north hillside arrival court with private parking bays, outlined in dashed architectural lines until photographed.',
        meta: 'Wireframe · Pending full exterior photography',
      },
    },
  },
  it: {
    ariaCanvas: 'Modello architettonico 3D interattivo di Villa with a View. Trascina per ruotare, scorri per ingrandire.',
    legendTitle: 'Studio Architettonico',
    legendScale: 'Longone al Segrino',
    legendSolid: 'Modellato da foto esterna e guida della villa',
    legendWire: 'Wireframe · In attesa di fotografie esterne complete',
    modeHybrid: 'Ibrido (Verificato + Wireframe)',
    modeHybridShort: 'Ibrido',
    modeWire: 'Solo Wireframe',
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
      orbit: 'Auto-Orbita',
      close: 'Chiudi dettagli',
    },
    hint: 'Trascina per ruotare · Scorri per zoom · Tocca i punti',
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
    legendWire: 'Fil de fer · En attente de photos extérieures complètes',
    modeHybrid: 'Hybride (Confirmé + Fil de fer)',
    modeHybridShort: 'Hybride',
    modeWire: 'Tout Fil de fer',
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
      orbit: 'Auto-Orbite',
      close: 'Fermer les détails',
    },
    hint: 'Glissez pour pivoter · Molette pour zoomer · Cliquez les repères',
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
    legendWire: 'Wireframe · Vollständige Außenfotos ausstehend',
    modeHybrid: 'Hybrid (Bestätigt + Wireframe)',
    modeHybridShort: 'Hybrid',
    modeWire: 'Komplett Wireframe',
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
      orbit: 'Auto-Orbit',
      close: 'Details schließen',
    },
    hint: 'Ziehen zum Drehen · Scrollen zum Zoomen · Marker anklicken',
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

// Camera presets: default 'pool' closely echoes the real photo from the 30° grass bank
const CAMERA_PRESETS = {
  pool: { yaw: -0.26, pitch: 0.27, zoom: 1.14, target: [0.6, 2.0, -0.5] },
  garden: { yaw: 0.58, pitch: 0.34, zoom: 1.24, target: [2.6, 1.8, -1.8] },
  aerial: { yaw: -0.24, pitch: 1.08, zoom: 0.88, target: [-0.4, 0.8, -2.0] },
  rear: { yaw: 2.62, pitch: 0.42, zoom: 0.98, target: [-1.4, 1.8, -6.2] },
};

const HOTSPOT_DEFS = [
  {
    id: 'pool',
    pos: [3.2, 0.4, 2.2],
    wireframe: false,
    focus: { yaw: -0.22, pitch: 0.32, zoom: 1.24, target: [2.8, 0.9, 1.6] },
  },
  {
    id: 'facade',
    pos: [-1.4, 6.2, -1.4],
    wireframe: false,
    focus: { yaw: -0.34, pitch: 0.26, zoom: 1.26, target: [-1.0, 3.6, -1.2] },
  },
  {
    id: 'pergola',
    pos: [2.6, 2.5, -2.2],
    wireframe: false,
    focus: { yaw: 0.52, pitch: 0.31, zoom: 1.32, target: [2.4, 2.0, -2.2] },
  },
  {
    id: 'annex',
    pos: [2.2, -0.8, -6.8],
    wireframe: true,
    focus: { yaw: 2.48, pitch: 0.38, zoom: 1.08, target: [0.8, 1.2, -5.6] },
  },
  {
    id: 'parking',
    pos: [-4.6, 0.9, -12.6],
    wireframe: true,
    focus: { yaw: 2.86, pitch: 0.52, zoom: 1.0, target: [-3.2, 1.0, -8.8] },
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
    const cTop = colors.top ?? colors.all;
    const cFront = colors.front ?? colors.side ?? colors.all;
    const cBack = colors.back ?? colors.side ?? colors.all;
    const cLeft = colors.left ?? colors.side ?? colors.all;
    const cRight = colors.right ?? colors.side ?? colors.all;
    const cBottom = colors.bottom ?? colors.all;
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
  // 1. STEPPED HILLSIDE TOPOGRAPHY & 30° GRASSY BANK ABOVE LOUNGERS (SOLID)
  // ==========================================================================
  const lawnGreen = [118, 144, 86];
  const bankGreen = [104, 132, 74];
  const valleyGreen = [92, 120, 68];
  const plinthEdge = [212, 203, 184];

  // Flat green lawn & pool terrace datum (y = 0, x: -11.5..10.2, z: -5.6..6.2)
  addBox(-11.5, -0.45, -5.6, 10.2, 0.0, 6.2, {
    top: lawnGreen,
    side: plinthEdge,
    bottom: [188, 178, 160],
  }, { stroke: 'rgba(20, 46, 42, 0.16)', strokeWidth: 0.68, tag: 'terrain' });

  // ~30° Grassy Hillside Incline rising ~1.7m above the row of 4 dark sun loungers (z: 6.2 -> 9.2)
  const bankTopY = 1.72;
  addFace(
    [
      [-11.5, 0.0, 6.2],
      [10.2, 0.0, 6.2],
      [10.2, bankTopY, 9.2],
      [-11.5, bankTopY, 9.2],
    ],
    bankGreen,
    { stroke: 'rgba(20, 46, 42, 0.18)', strokeWidth: 0.7, tag: 'terrain' }
  );
  // Top narrow viewing shelf behind the 30° bank (z: 9.2 -> 10.4)
  addFace(
    [
      [-11.5, bankTopY, 9.2],
      [10.2, bankTopY, 9.2],
      [10.2, bankTopY + 0.12, 10.4],
      [-11.5, bankTopY + 0.12, 10.4],
    ],
    [98, 124, 70],
    { stroke: 'rgba(20, 46, 42, 0.16)', strokeWidth: 0.65, tag: 'terrain' }
  );
  // Maquette cut-away sides for the 30° bank
  addFace(
    [
      [10.2, -0.45, 6.2],
      [10.2, -0.45, 10.4],
      [10.2, bankTopY + 0.12, 10.4],
      [10.2, bankTopY, 9.2],
      [10.2, 0.0, 6.2],
    ],
    plinthEdge,
    { stroke: 'rgba(20, 46, 42, 0.2)', tag: 'terrain' }
  );
  addFace(
    [
      [-11.5, -0.45, 10.4],
      [-11.5, -0.45, 6.2],
      [-11.5, 0.0, 6.2],
      [-11.5, bankTopY, 9.2],
      [-11.5, bankTopY + 0.12, 10.4],
    ],
    plinthEdge,
    { stroke: 'rgba(20, 46, 42, 0.2)', tag: 'terrain' }
  );
  addFace(
    [
      [-11.5, -0.45, 10.4],
      [10.2, -0.45, 10.4],
      [10.2, bankTopY + 0.12, 10.4],
      [-11.5, bankTopY + 0.12, 10.4],
    ],
    plinthEdge,
    { stroke: 'rgba(20, 46, 42, 0.2)', tag: 'terrain' }
  );

  // Low rustic cobble/stone edging along the base of the 30° grass bank (z ≈ 6.0..6.35)
  const cobbleLight = [182, 178, 168];
  const cobbleDark = [148, 144, 134];
  for (let cx = -3.8; cx <= 9.2; cx += 0.92) {
    const sw = 0.38 + 0.12 * Math.abs(Math.sin(cx * 2.1));
    const sh = 0.22 + 0.08 * Math.abs(Math.cos(cx * 1.7));
    addBox(
      cx - sw, 0.0, 5.95,
      cx + sw, sh, 6.38,
      { top: cobbleLight, side: cobbleDark },
      { stroke: 'rgba(20, 46, 42, 0.34)', strokeWidth: 0.6 }
    );
  }

  // Steep hillside drop-off beyond the pool toward the Brianza valley (+x: 10.2 -> 15.8)
  addFace(
    [
      [10.2, 0.0, 6.2],
      [15.8, -3.6, 6.2],
      [15.8, -4.4, -7.8],
      [10.2, -1.8, -7.8],
    ],
    valleyGreen,
    { stroke: 'rgba(20, 46, 42, 0.16)', strokeWidth: 0.65, tag: 'terrain' }
  );
  // Retaining drop wall under far-right pool edge
  addFace(
    [
      [10.2, -1.8, -5.6],
      [10.2, -0.45, 6.2],
      [10.2, 0.0, 6.2],
      [10.2, 0.0, -5.6],
    ],
    [172, 164, 148],
    { stroke: 'rgba(20, 46, 42, 0.22)', tag: 'stone' }
  );

  // ==========================================================================
  // 2. RECTANGULAR TURQUOISE POOL, FLAGSTONE COPING, ROMAN STEPS & BLUE COVER
  // ==========================================================================
  const flagstone = [178, 172, 158];
  const flagstoneTop = [194, 188, 172];
  // Pool basin footprint: x: 0.6..9.3, z: -1.4..3.0
  // Irregular flagstone stone coping around all 4 edges
  addBox(0.0, 0.0, 2.95, 9.85, 0.12, 3.62, { top: flagstoneTop, side: flagstone }, { stroke: 'rgba(20,46,42,0.28)', strokeWidth: 0.65 });
  addBox(0.0, 0.0, -2.02, 9.85, 0.12, -1.38, { top: flagstoneTop, side: flagstone }, { stroke: 'rgba(20,46,42,0.28)', strokeWidth: 0.65 });
  addBox(0.0, 0.0, -1.38, 0.62, 0.12, 2.95, { top: flagstoneTop, side: flagstone }, { stroke: 'rgba(20,46,42,0.28)', strokeWidth: 0.65 });
  addBox(9.25, 0.0, -1.38, 9.85, 0.12, 2.95, { top: flagstoneTop, side: flagstone }, { stroke: 'rgba(20,46,42,0.28)', strokeWidth: 0.65 });

  // Flagstone joint lines along foreground coping
  for (let fx = 0.8; fx < 9.4; fx += 0.95) {
    addEdge([fx, 0.13, 2.96], [fx + 0.14, 0.13, 3.6], { color: 'rgba(20, 46, 42, 0.26)', width: 0.6 });
  }

  // Bright turquoise-aqua pool water surface (animated shimmer in renderer)
  const waterY = 0.05;
  waterPanels.push({
    pts: [
      [0.62, waterY, 2.95],
      [9.25, waterY, 2.95],
      [9.25, waterY, -1.38],
      [0.62, waterY, -1.38],
    ],
    bounds: { x0: 0.62, x1: 9.25, z0: -1.38, z1: 2.95, y: waterY },
  });

  // Curved white Roman steps in the near-left corner of the pool (x=0.62, z=2.95)
  const stepRadii = [1.85, 1.38, 0.92];
  const stepColors = [
    [136, 212, 216],
    [176, 228, 230],
    [224, 244, 245],
  ];
  for (let s = 0; s < stepRadii.length; s++) {
    const r = stepRadii[s];
    const pts = [[0.64, waterY + 0.01 + s * 0.008, 2.93]];
    const segs = 6;
    for (let k = 0; k <= segs; k++) {
      const a = (k / segs) * (Math.PI * 0.5);
      pts.push([
        0.64 + Math.cos(a) * r,
        waterY + 0.01 + s * 0.008,
        2.93 - Math.sin(a) * r,
      ]);
    }
    addFace(pts, stepColors[s], {
      stroke: 'rgba(255, 255, 255, 0.52)',
      strokeWidth: 0.75,
      bias: 0.06 + s * 0.02,
      tag: 'water',
    });
  }

  // Rolled bright-blue pool tarpaulin / cover along back-left pool edge (x: 0.25..4.95, z: -1.78)
  const coverBlue = [42, 134, 206];
  const coverBlueLight = [72, 164, 228];
  const coverBlueDark = [26, 98, 164];
  const coverR = 0.28;
  const coverCy = 0.38;
  const coverCz = -1.78;
  const coverSegs = 8;
  const cX0 = 0.3;
  const cX1 = 4.95;
  for (let i = 0; i < coverSegs; i++) {
    const a0 = (i / coverSegs) * Math.PI * 2;
    const a1 = ((i + 1) / coverSegs) * Math.PI * 2;
    const y0 = coverCy + Math.sin(a0) * coverR;
    const z0 = coverCz + Math.cos(a0) * coverR;
    const y1 = coverCy + Math.sin(a1) * coverR;
    const z1 = coverCz + Math.cos(a1) * coverR;
    const col = Math.sin((a0 + a1) * 0.5) > 0.2 ? coverBlueLight : Math.sin((a0 + a1) * 0.5) < -0.2 ? coverBlueDark : coverBlue;
    addFace([[cX0, y0, z0], [cX1, y0, z0], [cX1, y1, z1], [cX0, y1, z1]], col, {
      stroke: 'rgba(20, 46, 42, 0.22)',
      strokeWidth: 0.5,
      bias: 0.08,
    });
  }
  // End caps of rolled blue tarpaulin
  const cap0 = [];
  const cap1 = [];
  for (let i = 0; i < coverSegs; i++) {
    const a = (i / coverSegs) * Math.PI * 2;
    cap0.push([cX0, coverCy + Math.sin(a) * coverR, coverCz + Math.cos(a) * coverR]);
    cap1.push([cX1, coverCy + Math.sin(a) * coverR, coverCz + Math.cos(a) * coverR]);
  }
  addFace(cap0.slice().reverse(), coverBlueDark, { stroke: 'rgba(20,46,42,0.35)', strokeWidth: 0.6 });
  addFace(cap1, coverBlueDark, { stroke: 'rgba(20,46,42,0.35)', strokeWidth: 0.6 });

  // 4 Dark Sun Loungers + dark low side table on the flat lawn below the 30° bank
  addBox(-0.65, 0.0, 4.45, 0.1, 0.34, 5.15, {
    top: [58, 64, 68],
    side: [44, 50, 54],
  }, { stroke: 'rgba(20, 32, 34, 0.5)', strokeWidth: 0.65 });
  addDarkLounger(1.25, 0.0, 4.65, -0.14);
  addDarkLounger(3.15, 0.0, 4.82, -0.14);
  addDarkLounger(4.65, 0.0, 4.92, -0.14);
  addDarkLounger(6.15, 0.0, 5.02, -0.14);

  // ==========================================================================
  // 3. LATERAL DESCENDING STAIRS BEHIND THE POOL TARPAULIN (SOLID VERIFIED)
  //    Runs laterally along +x behind the blue cover & portico balustrade
  // ==========================================================================
  const stairStone = [166, 158, 144];
  const stairTread = [188, 180, 166];
  const railTimber = [62, 46, 36];

  // Dark horizontal timber-slatted stair/portico retaining balustrade facing the pool
  addBox(0.2, 0.0, -2.42, 4.95, 1.05, -2.26, {
    top: railTimber,
    front: [76, 58, 44],
    back: [58, 44, 34],
    side: railTimber,
  }, { stroke: 'rgba(20, 46, 42, 0.45)', strokeWidth: 0.75 });
  // Horizontal timber slat lines on the balustrade face
  for (let sy = 0.25; sy <= 0.9; sy += 0.22) {
    addEdge([0.24, sy, -2.24], [4.92, sy, -2.24], { color: 'rgba(30, 22, 16, 0.55)', width: 0.75 });
  }

  // Descending lateral steps behind the pool cover (stepping down from x=0.6 to x=6.2 along z=-3.25..-2.42)
  const lateralSteps = 9;
  for (let s = 0; s < lateralSteps; s++) {
    const sx0 = 0.55 + s * 0.62;
    const sx1 = sx0 + 0.66;
    const stepTopY = 0.72 - s * 0.22;
    addBox(sx0, stepTopY - 0.26, -3.32, sx1, stepTopY, -2.42, {
      top: stairTread,
      front: stairStone,
      right: stairStone,
      left: stairStone,
      back: stairStone,
    }, { stroke: 'rgba(20, 46, 42, 0.34)', strokeWidth: 0.65 });
  }
  // Sloping handrail alongside the lateral stairs
  addEdge([0.55, 1.52, -2.42], [6.15, -0.35, -2.42], { color: 'rgba(42, 32, 24, 0.85)', width: 1.5 });
  addEdge([0.55, 1.52, -3.3], [6.15, -0.35, -3.3], { color: 'rgba(42, 32, 24, 0.72)', width: 1.25 });

  // ==========================================================================
  // 4. LOW-SLUNG LOMBARD VILLA — DEEP COVERED PORTICO & LEFT WING (SOLID)
  // ==========================================================================
  const stucco = [236, 229, 214];
  const stuccoShade = [212, 204, 188];
  const stuccoInner = [184, 176, 162];
  const ceilingSoffit = [156, 148, 134];
  const floorTerrace = [186, 178, 162];
  const darkFrame = [40, 44, 42];
  const glassDark = [34, 48, 52];
  const roofTerra = [166, 92, 64];
  const roofTerraSide = [148, 79, 54];
  const roofTerraLit = [180, 104, 74];
  const fasciaBrown = [74, 54, 40];

  const mainFloorY = 0.74;
  const eaveY = 3.55;

  // 4A. Left Wing (extending forward-left: x: -8.6..-1.7, z: -5.4..1.1)
  addBox(-8.6, 0.0, -5.4, -1.7, eaveY, 1.1, {
    top: stuccoShade,
    front: stucco,
    right: stuccoInner,
    left: stuccoShade,
    back: stuccoShade,
  }, { skip: { back: true, left: true, top: true }, stroke: 'rgba(20, 46, 42, 0.24)', strokeWidth: 0.8, tag: 'stucco' });

  // Left wing dark shuttered window & recessed dark doorway on front wall (z = 1.1)
  addFace(
    [[-7.2, 1.45, 1.13], [-5.3, 1.45, 1.13], [-5.3, 2.95, 1.13], [-7.2, 2.95, 1.13]],
    glassDark,
    { stroke: 'rgba(20, 46, 42, 0.65)', strokeWidth: 0.9, bias: 0.08, tag: 'glass' }
  );
  addFace(
    [[-4.75, 0.74, 1.13], [-3.45, 0.74, 1.13], [-3.45, 2.95, 1.13], [-4.75, 2.95, 1.13]],
    darkFrame,
    { stroke: 'rgba(20, 46, 42, 0.65)', strokeWidth: 0.9, bias: 0.08 }
  );

  // 4B. Deep Covered Portico / Loggia (x: -1.7..6.4, z: -5.4..0.25)
  // Elevated portico floor terrace slab (y = 0.52..0.74)
  addBox(-1.75, 0.52, -5.4, 6.45, mainFloorY, 0.25, {
    top: floorTerrace,
    front: [172, 164, 148],
    right: [164, 156, 140],
    left: [164, 156, 140],
  }, { skip: { back: true }, stroke: 'rgba(20, 46, 42, 0.28)', strokeWidth: 0.75 });

  // Deep shaded portico ceiling soffit (visible looking inside the portico!)
  addFace(
    [[-1.7, eaveY - 0.04, -5.3], [6.4, eaveY - 0.04, -5.3], [6.4, eaveY - 0.04, 0.25], [-1.7, eaveY - 0.04, 0.25]],
    ceilingSoffit,
    { twoSided: true, stroke: 'rgba(20, 46, 42, 0.2)', strokeWidth: 0.5, ao: 0.78 }
  );

  // Recessed cream-stucco back wall inside the deep portico (z = -5.3)
  addFace(
    [[-1.7, mainFloorY, -5.3], [6.2, mainFloorY, -5.3], [6.2, eaveY, -5.3], [-1.7, eaveY, -5.3]],
    stuccoInner,
    { stroke: 'rgba(20, 46, 42, 0.28)', strokeWidth: 0.75, ao: 0.78, tag: 'stucco' }
  );
  // Dark-framed glass doors & wide panoramic window on the recessed portico back wall
  // Left French glass door opening into dining area
  addFace(
    [[-0.85, mainFloorY, -5.26], [0.95, mainFloorY, -5.26], [0.95, 3.05, -5.26], [-0.85, 3.05, -5.26]],
    glassDark,
    { stroke: 'rgba(20, 32, 34, 0.7)', strokeWidth: 0.95, bias: 0.08, tag: 'glass' }
  );
  // Wide dark-framed window above the lounge area
  addFace(
    [[1.65, 1.52, -5.26], [3.85, 1.52, -5.26], [3.85, 3.02, -5.26], [1.65, 3.02, -5.26]],
    glassDark,
    { stroke: 'rgba(20, 32, 34, 0.7)', strokeWidth: 0.95, bias: 0.08, tag: 'glass' }
  );
  // Side glass door on far-right inner return
  addFace(
    [[4.35, mainFloorY, -5.26], [5.55, mainFloorY, -5.26], [5.55, 3.02, -5.26], [4.35, 3.02, -5.26]],
    glassDark,
    { stroke: 'rgba(20, 32, 34, 0.7)', strokeWidth: 0.95, bias: 0.08, tag: 'glass' }
  );

  // Square Stucco Portico Columns supporting the extended hipped roof
  const colPositions = [
    [-0.95, -0.05], // Front-left main column (ivy-wrapped in photo!)
    [6.15, -1.65],  // Far-right pool-side corner column
    [6.15, -5.15],  // Far-right back corner column
    [3.1, -5.15],   // Mid-back structural pier
  ];
  for (const [cx, cz] of colPositions) {
    addBox(cx - 0.24, mainFloorY, cz - 0.24, cx + 0.24, eaveY, cz + 0.24, {
      all: stucco,
      left: stuccoShade,
      back: stuccoShade,
    }, { stroke: 'rgba(20, 46, 42, 0.34)', strokeWidth: 0.75, tag: 'stucco' });
  }

  // Dark Timber / Iron Portico Balustrade along the far-right & valley edge
  const balY = mainFloorY + 0.92;
  const balCol = 'rgba(34, 30, 26, 0.88)';
  // East valley edge balustrade (x = 6.32, z: -5.2..-1.65)
  addEdge([6.32, balY, -5.2], [6.32, balY, -1.65], { color: balCol, width: 1.5 });
  addEdge([6.32, mainFloorY + 0.14, -5.2], [6.32, mainFloorY + 0.14, -1.65], { color: balCol, width: 1.0 });
  for (let bz = -5.0; bz <= -1.8; bz += 0.45) {
    addEdge([6.32, mainFloorY, bz], [6.32, balY, bz], { color: 'rgba(34, 30, 26, 0.65)', width: 0.8 });
  }
  // Pool-side portico balustrade (z = -1.72, x: 4.5..6.32)
  addEdge([4.5, balY, -1.72], [6.32, balY, -1.72], { color: balCol, width: 1.5 });
  for (let bx = 4.65; bx <= 6.2; bx += 0.42) {
    addEdge([bx, mainFloorY, -1.72], [bx, balY, -1.72], { color: 'rgba(34, 30, 26, 0.65)', width: 0.8 });
  }

  // Inside the Deep Portico: Outdoor Dining Table & Chairs (left/front side)
  addBox(-0.15, mainFloorY + 0.72, -1.85, 1.95, mainFloorY + 0.82, -0.55, {
    top: [232, 226, 212],
    side: [142, 128, 112],
  }, { stroke: 'rgba(20, 46, 42, 0.35)', strokeWidth: 0.65 });
  for (const [lx, lz] of [[0.0, -1.7], [1.8, -1.7], [0.0, -0.7], [1.8, -0.7]]) {
    addEdge([lx, mainFloorY, lz], [lx, mainFloorY + 0.74, lz], { color: 'rgba(46, 42, 38, 0.8)', width: 1.1 });
  }
  // Dining chairs around table
  for (const [cx, cz] of [[0.3, -0.25], [1.25, -0.25], [0.3, -2.15], [1.25, -2.15], [-0.45, -1.2]]) {
    addBox(cx - 0.22, mainFloorY + 0.42, cz - 0.22, cx + 0.22, mainFloorY + 0.48, cz + 0.22, {
      all: [198, 214, 212],
    }, { stroke: 'rgba(20, 46, 42, 0.38)', strokeWidth: 0.55 });
  }

  // Inside the Deep Portico: Covered Lounge Sofa Seating Area (right/far side)
  const sofaCol = [48, 52, 54];
  const sofaCushion = [72, 78, 80];
  // L-shaped outdoor sofa along the back/right corner
  addBox(2.65, mainFloorY, -4.75, 5.45, mainFloorY + 0.58, -3.85, {
    top: sofaCushion,
    side: sofaCol,
  }, { stroke: 'rgba(20, 32, 34, 0.5)', strokeWidth: 0.65 });
  addBox(4.65, mainFloorY, -3.85, 5.45, mainFloorY + 0.58, -2.25, {
    top: sofaCushion,
    side: sofaCol,
  }, { stroke: 'rgba(20, 32, 34, 0.5)', strokeWidth: 0.65 });
  // Low lounge coffee table
  addBox(3.15, mainFloorY, -3.35, 4.2, mainFloorY + 0.34, -2.55, {
    top: [94, 82, 70],
    side: [62, 54, 46],
  }, { stroke: 'rgba(20, 32, 34, 0.45)', strokeWidth: 0.6 });

  // ==========================================================================
  // 5. TRUE L-SHAPED HIPPED TERRACOTTA ROOF, FASCIA, CHIMNEY & DORMER (SOLID)
  // ==========================================================================
  // Dark brown overhanging fascia/eaves band wrapping the L-shaped roofline
  const fBot = eaveY - 0.06;
  const fTop = eaveY + 0.22;
  // Left wing front fascia (x: -9.1..-1.2, z: 1.72)
  addBox(-9.1, fBot, 1.48, -1.2, fTop, 1.78, { all: fasciaBrown }, { stroke: 'rgba(20,46,42,0.45)', strokeWidth: 0.65 });
  // Portico main front fascia (x: -1.4..6.95, z: 0.58 -> -1.95 step)
  addBox(-1.45, fBot, 0.36, 1.55, fTop, 0.66, { all: fasciaBrown }, { stroke: 'rgba(20,46,42,0.45)', strokeWidth: 0.65 });
  addBox(1.35, fBot, -2.1, 6.95, fTop, -1.8, { all: fasciaBrown }, { stroke: 'rgba(20,46,42,0.45)', strokeWidth: 0.65 });
  // Portico connecting fascia return & east fascia
  addBox(1.28, fBot, -2.05, 1.56, fTop, 0.62, { all: fasciaBrown }, { stroke: 'rgba(20,46,42,0.45)', strokeWidth: 0.65 });
  addBox(6.65, fBot, -5.85, 6.95, fTop, -1.8, { all: fasciaBrown }, { stroke: 'rgba(20,46,42,0.45)', strokeWidth: 0.65 });

  // 5A. Left Wing Pitched Terracotta Barrel-Tile Roof (rising from z=1.78 to ridge z=-2.15)
  const lwRidgeY = 6.25;
  addFace(
    [
      [-9.1, fTop, 1.78],
      [-1.25, fTop, 1.78],
      [-1.85, lwRidgeY, -2.15],
      [-9.1, lwRidgeY, -2.15],
    ],
    roofTerraLit,
    { stroke: 'rgba(42, 26, 18, 0.42)', strokeWidth: 0.9, tag: 'terracotta' }
  );
  // Barrel-tile rib texture lines on left wing roof
  for (let rx = -8.5; rx <= -1.9; rx += 0.68) {
    const f = (rx - -9.1) / (-1.25 - -9.1);
    const tx = -9.1 + f * (-1.85 - -9.1);
    addEdge([rx, fTop + 0.03, 1.75], [tx, lwRidgeY + 0.03, -2.12], {
      color: 'rgba(84, 42, 26, 0.34)',
      width: 0.7,
      bias: 0.08,
    });
  }

  // 5B. Main Central Hipped Roof Peak (above left-center of portico, with dormer!)
  const peakY = 6.82;
  const peakA = [-0.85, peakY, -3.55];
  const peakB = [1.85, peakY, -3.55];
  // Front-left slope (facing photo left-center, where chimney & dormer sit!)
  addFace(
    [
      [-1.45, fTop, 0.66],
      [1.55, fTop, 0.66],
      peakB,
      peakA,
    ],
    roofTerra,
    { stroke: 'rgba(42, 26, 18, 0.45)', strokeWidth: 0.95, tag: 'terracotta' }
  );
  // Right hip slope sweeping from main peak toward the portico roof
  addFace(
    [
      [1.55, fTop, 0.66],
      [6.95, fTop, -1.8],
      [3.65, 5.25, -3.85],
      peakB,
    ],
    roofTerraLit,
    { stroke: 'rgba(42, 26, 18, 0.45)', strokeWidth: 0.95, tag: 'terracotta' }
  );
  // Far-right portico extended hipped roof slope (wrapping out over the lounge sofa)
  addFace(
    [
      [6.95, fTop, -1.8],
      [6.95, fTop, -5.85],
      [3.65, 5.25, -3.85],
    ],
    roofTerraSide,
    { stroke: 'rgba(42, 26, 18, 0.42)', strokeWidth: 0.9, tag: 'terracotta' }
  );
  // Barrel-tile rib lines on main front & portico roof slopes
  for (let i = 1; i <= 5; i++) {
    const t = i / 6;
    const bx = -1.45 + (1.55 - -1.45) * t;
    const tx = peakA[0] + (peakB[0] - peakA[0]) * t;
    addEdge([bx, fTop + 0.03, 0.62], [tx, peakY + 0.03, -3.52], {
      color: 'rgba(84, 42, 26, 0.34)',
      width: 0.7,
      bias: 0.08,
    });
  }
  for (let i = 1; i <= 6; i++) {
    const t = i / 7;
    const bx = 1.55 + (6.95 - 1.55) * t;
    const bz = 0.66 + (-1.8 - 0.66) * t;
    const tx = peakB[0] + (3.65 - peakB[0]) * t;
    const ty = peakY + (5.25 - peakY) * t;
    const tz = -3.55 + (-3.85 - -3.55) * t;
    addEdge([bx, fTop + 0.03, bz], [tx, ty + 0.03, tz], {
      color: 'rgba(84, 42, 26, 0.34)',
      width: 0.7,
      bias: 0.08,
    });
  }
  // Crisp hip ridge tile highlight lines
  addEdge([1.55, fTop + 0.05, 0.66], peakB, { color: 'rgba(92, 46, 28, 0.85)', width: 1.7, bias: 0.14 });
  addEdge([-1.45, fTop + 0.05, 0.66], peakA, { color: 'rgba(92, 46, 28, 0.82)', width: 1.6, bias: 0.14 });
  addEdge(peakA, peakB, { color: 'rgba(92, 46, 28, 0.85)', width: 1.7, bias: 0.14 });

  // 5C. Tall Light-Stucco Chimney rising right out of the roof valley!
  addBox(-2.42, 4.35, -1.72, -1.78, 7.62, -1.12, {
    top: [210, 202, 186],
    front: [232, 226, 212],
    right: [224, 218, 204],
    left: [208, 200, 186],
    back: [204, 196, 182],
  }, { stroke: 'rgba(20, 46, 42, 0.38)', strokeWidth: 0.85 });
  // Chimney terracotta/stone crown cap
  addBox(-2.52, 7.62, -1.82, -1.68, 7.82, -1.02, {
    top: [142, 134, 122],
    side: [122, 114, 104],
  }, { stroke: 'rgba(20, 46, 42, 0.42)', strokeWidth: 0.75 });

  // 5D. Low-Profile Flat-Topped Dormer / Clerestory Window tucked into main roof slope
  addBox(-1.15, 5.25, -2.35, 0.85, 6.08, -0.75, {
    top: fasciaBrown,
    front: stuccoShade,
    side: fasciaBrown,
  }, { stroke: 'rgba(20, 46, 42, 0.45)', strokeWidth: 0.8 });
  // Overhanging flat dark dormer cap roof
  addBox(-1.35, 6.05, -2.55, 1.05, 6.24, -0.48, {
    top: [82, 62, 48],
    side: fasciaBrown,
  }, { stroke: 'rgba(20, 46, 42, 0.5)', strokeWidth: 0.8 });
  // Horizontal clerestory window strip on the dormer face
  addFace(
    [[-0.85, 5.42, -0.72], [0.55, 5.42, -0.72], [0.55, 5.88, -0.72], [-0.85, 5.88, -0.72]],
    [224, 218, 202],
    { stroke: 'rgba(40, 32, 24, 0.75)', strokeWidth: 0.9, bias: 0.1 }
  );

  // ==========================================================================
  // 6. AUTHENTIC ROUGH MEDITERRANEAN FOLIAGE (MATCHING PHOTO)
  // ==========================================================================
  // 6A. Near-Left 30° Bank: Lush White Flowering Spirea Shrub Mass
  const spireaWhite = [244, 246, 238];
  const spireaCream = [228, 234, 218];
  const spireaLeaf = [76, 108, 62];
  addShrubBlob(-4.6, 1.15, 6.5, 2.35, 1.45, 2.1, spireaWhite, spireaCream);
  addShrubBlob(-2.5, 0.95, 6.2, 1.65, 1.15, 1.55, spireaWhite, spireaLeaf);
  addShrubBlob(-6.6, 1.35, 6.9, 2.1, 1.35, 1.9, spireaCream, spireaLeaf);
  addShrubBlob(-3.4, 0.75, 4.9, 1.35, 0.95, 1.25, spireaLeaf, spireaWhite);

  // 6B. Climbing Green Ivy wrapping the front-left portico column (-0.95, -0.05)
  const ivyDark = [54, 88, 46];
  const ivyBright = [76, 114, 58];
  addShrubBlob(-0.95, 1.45, 0.05, 0.56, 0.72, 0.52, ivyDark, ivyBright);
  addShrubBlob(-0.92, 2.45, 0.02, 0.62, 0.78, 0.56, ivyBright, ivyDark);
  addShrubBlob(-1.18, 3.15, 0.12, 0.72, 0.45, 0.45, ivyDark, ivyBright);

  // 6C. Low trimmed green hedge along the portico/stair balustrade
  addBox(4.75, 0.12, -2.42, 6.45, 1.18, -1.78, {
    top: [82, 114, 62],
    side: [62, 92, 48],
  }, { stroke: 'rgba(20, 46, 42, 0.25)', strokeWidth: 0.6, tag: 'foliage' });

  // 6D. Lavender-Purple Wisteria / Flowering Bush at far-right corner past the portico
  const wisteriaLilac = [164, 146, 206];
  const wisteriaDeep = [132, 112, 182];
  addShrubBlob(7.75, 0.85, -3.55, 1.25, 1.15, 1.15, wisteriaLilac, wisteriaDeep);
  addShrubBlob(8.45, 0.55, -4.15, 0.95, 0.85, 0.95, wisteriaDeep, wisteriaLilac);

  // 6E. Beyond the Pool / Valley Drop-Off: Tall Mediterranean Pine Trees & Lush Deciduous Canopy
  addMedPine(12.2, -2.8, -5.8, 9.6, 1.05);
  addMedPine(14.1, -3.4, -3.2, 8.8, 0.96);
  addMedPine(11.4, -2.6, -7.2, 8.2, 0.9);
  addShrubBlob(11.8, -1.8, -1.2, 2.2, 1.4, 2.1, [82, 114, 62], [104, 134, 76]);
  addShrubBlob(12.8, -2.2, 2.4, 2.4, 1.5, 2.2, [74, 106, 56], [96, 126, 70]);
  addShrubBlob(-5.2, 5.2, -6.2, 2.6, 2.1, 2.2, [84, 116, 66], [104, 136, 78]);

  // ==========================================================================
  // 7. AMBIGUOUS / UNPHOTOGRAPHED ZONES — STRICT CRISP CAD WIREFRAME
  // ==========================================================================
  const wireInk = 'rgba(20, 46, 42, 0.78)';
  const wireAccent = 'rgba(160, 67, 43, 0.84)';
  const wireSubtle = 'rgba(20, 46, 42, 0.42)';
  const wireSlab = 'rgba(160, 67, 43, 0.48)';

  // 7A. Lower Garden / Basement Level beneath Portico & Pool Terrace (y: -2.2..0.52)
  addWireBox(-1.75, -2.2, -5.5, 6.45, 0.52, -1.65, {
    color: wireInk,
    dashed: true,
    dashPattern: [6, 4],
    width: 1.15,
    fillColor: [20, 46, 42],
    fillAlpha: 0.04,
    skip: { top: true },
  });
  // Suggested lower-level garden doors/windows under the portico
  for (const lx of [0.2, 3.2]) {
    const pts = [[lx - 0.85, -2.15, -5.52], [lx + 0.85, -2.15, -5.52], [lx + 0.85, -0.1, -5.52], [lx - 0.85, -0.1, -5.52]];
    for (let i = 0; i < 4; i++) {
      addEdge(pts[i], pts[(i + 1) % 4], { color: wireSubtle, dashed: true, dashPattern: [4, 3], width: 0.9 });
    }
  }

  // 7B. Rear (North) Elevation behind the Roof Ridge (x: -8.6..6.4, z: -9.8..-5.4)
  addWireBox(-8.6, 0.0, -9.8, 6.4, eaveY, -5.4, {
    color: wireInk,
    dashed: true,
    dashPattern: [6, 4],
    width: 1.15,
    fillColor: [20, 46, 42],
    fillAlpha: 0.038,
    skip: { front: true, top: true, bottom: true },
  });
  // Rear roof back-slope wireframe connecting peaks down to north eaves (z = -10.35)
  const rzNorth = -10.35;
  const rearRoofWire = [
    [[-9.1, fTop, rzNorth], [6.95, fTop, rzNorth]],
    [[-9.1, fTop, -5.4], [-9.1, fTop, rzNorth]],
    [[6.95, fTop, -5.85], [6.95, fTop, rzNorth]],
    [[-9.1, lwRidgeY, -2.15], [-9.1, fTop, rzNorth]],
    [peakA, [-2.2, fTop, rzNorth]],
    [peakB, [2.4, fTop, rzNorth]],
    [[3.65, 5.25, -3.85], [6.95, fTop, rzNorth]],
  ];
  for (const [a, b] of rearRoofWire) {
    addEdge(a, b, { color: wireAccent, dashed: true, dashPattern: [7, 4], width: 1.2 });
  }
  // Rear north floorplate datum & suggested fenestration rectangles
  addEdge([-8.6, mainFloorY, -9.8], [6.4, mainFloorY, -9.8], { color: wireSlab, dashed: true, dashPattern: [3, 4], width: 0.95 });
  for (const wx of [-6.0, -2.2, 1.4, 4.4]) {
    const pts = [[wx - 0.72, 1.35, -9.82], [wx + 0.72, 1.35, -9.82], [wx + 0.72, 2.9, -9.82], [wx - 0.72, 2.9, -9.82]];
    for (let i = 0; i < 4; i++) {
      addEdge(pts[i], pts[(i + 1) % 4], { color: wireSubtle, dashed: true, dashPattern: [4, 3], width: 0.9 });
    }
  }

  // 7C. Far-Left Wing End Continuation (x: -11.6..-8.6, z: -5.4..1.1)
  addWireBox(-11.6, 0.0, -5.4, -8.6, eaveY, 1.1, {
    color: wireInk,
    dashed: true,
    dashPattern: [5, 4],
    width: 1.1,
    fillColor: [160, 67, 43],
    fillAlpha: 0.032,
    skip: { right: true, top: true, bottom: true },
  });
  // Far-left roof wireframe continuation
  const leftEndRoof = [
    [[-12.0, fTop, 1.78], [-9.1, fTop, 1.78]],
    [[-12.0, fTop, -5.8], [-9.1, fTop, -5.8]],
    [[-12.0, fTop, 1.78], [-12.0, fTop, -5.8]],
    [[-11.2, lwRidgeY, -2.15], [-9.1, lwRidgeY, -2.15]],
    [[-12.0, fTop, 1.78], [-11.2, lwRidgeY, -2.15]],
    [[-12.0, fTop, -5.8], [-11.2, lwRidgeY, -2.15]],
  ];
  for (const [a, b] of leftEndRoof) {
    addEdge(a, b, { color: wireAccent, dashed: true, dashPattern: [6, 4], width: 1.15 });
  }

  // 7D. Driveway & Private Parking Court (North Entry Side, z: -15.4..-10.6)
  const py = 0.06;
  const courtPts = [
    [-11.2, py, -10.6],
    [5.8, py, -10.6],
    [5.8, py, -15.4],
    [-11.2, py, -15.4],
  ];
  for (let i = 0; i < 4; i++) {
    addEdge(courtPts[i], courtPts[(i + 1) % 4], { color: wireInk, dashed: true, dashPattern: [7, 5], width: 1.1 });
  }
  // 3 Dashed Architectural Parking Bays
  for (let b = 0; b < 3; b++) {
    const bx0 = -3.4 + b * 2.6;
    const bx1 = bx0 + 2.38;
    const bz0 = -14.9;
    const bz1 = -11.2;
    addEdge([bx0, py, bz0], [bx1, py, bz0], { color: wireAccent, dashed: true, dashPattern: [4, 3], width: 0.95 });
    addEdge([bx1, py, bz0], [bx1, py, bz1], { color: wireAccent, dashed: true, dashPattern: [4, 3], width: 0.95 });
    addEdge([bx1, py, bz1], [bx0, py, bz1], { color: wireAccent, dashed: true, dashPattern: [4, 3], width: 0.95 });
    addEdge([bx0, py, bz1], [bx0, py, bz0], { color: wireAccent, dashed: true, dashPattern: [4, 3], width: 0.95 });
    addEdge([bx0 + 0.35, py, bz0 + 0.45], [bx1 - 0.35, py, bz1 - 0.45], {
      color: 'rgba(160, 67, 43, 0.25)',
      dashed: true,
      dashPattern: [2, 4],
      width: 0.7,
    });
  }
  // Entry gate pillars (wireframe)
  addWireBox(-11.4, 0.0, -15.6, -10.7, 1.85, -14.9, { color: wireInk, dashed: true, dashPattern: [3, 3], width: 0.95, phantomFill: false });
  addWireBox(-6.6, 0.0, -15.6, -5.9, 1.85, -14.9, { color: wireInk, dashed: true, dashPattern: [3, 3], width: 0.95, phantomFill: false });

  // Architectural drafting ground frame
  addEdge([-13.2, -0.45, -16.6], [16.4, -0.45, -16.6], { color: 'rgba(20,46,42,0.14)', width: 0.75 });
  addEdge([-13.2, -0.45, 11.4], [16.4, -0.45, 11.4], { color: 'rgba(20,46,42,0.14)', width: 0.75 });
  addEdge([-13.2, -0.45, -16.6], [-13.2, -0.45, 11.4], { color: 'rgba(20,46,42,0.14)', width: 0.75 });
  addEdge([16.4, -0.45, -16.6], [16.4, -0.45, 11.4], { color: 'rgba(20,46,42,0.14)', width: 0.75 });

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
  // Localization & HUD Sync
  // ==========================================================================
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
    renderCallout();
  }

  function closeCallout() {
    activeHotspotId = null;
    calloutEl.hidden = true;
    for (const pin of pinElements.values()) {
      pin.classList.remove('is-active');
    }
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
    legend.querySelector('[data-v3d="legendSolid"]').textContent = s.legendSolid;
    legend.querySelector('[data-v3d="legendWire"]').textContent = s.legendWire;

    const compact = containerEl.clientWidth > 0 && containerEl.clientWidth < 680;
    btnHybrid.textContent = compact ? s.modeHybridShort : s.modeHybrid;
    btnWire.textContent = s.modeWire;

    for (const [key, btn] of Object.entries(presetButtons)) {
      btn.textContent = s.presets[key];
    }

    btnZoomIn.setAttribute('aria-label', s.controls.zoomIn);
    btnZoomOut.setAttribute('aria-label', s.controls.zoomOut);
    btnReset.textContent = s.controls.reset;
    btnOrbit.textContent = s.controls.orbit;
    hintEl.textContent = s.hint;

    for (const hs of HOTSPOT_DEFS) {
      const pin = pinElements.get(hs.id);
      if (pin) {
        const label = s.hotspots[hs.id]?.label || hs.id;
        pin.querySelector('.villa3d-pin-label').textContent = label;
      }
    }

    renderCallout();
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
  let dragging = false;
  let pointerId = null;
  let lastX = 0;
  let lastY = 0;

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragging = true;
    pointerId = e.pointerId;
    lastX = e.clientX;
    lastY = e.clientY;
    cam.velYaw = 0;
    cam.velPitch = 0;
    if (autoOrbit) {
      autoOrbit = false;
      btnOrbit.setAttribute('aria-pressed', 'false');
    }
    canvas.classList.add('is-dragging');
    try {
      canvas.setPointerCapture(pointerId);
    } catch {
      // ignore
    }
    dismissHint();
  };

  const onPointerMove = (e) => {
    if (!dragging || e.pointerId !== pointerId) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;

    const rotScale = 0.0068;
    cam.yawTarget -= dx * rotScale;
    cam.pitchTarget = clamp(cam.pitchTarget + dy * rotScale * 0.85, MIN_PITCH, MAX_PITCH);
    cam.velYaw = -dx * rotScale * 0.42;
    cam.velPitch = dy * rotScale * 0.3;
    activePreset = '';
    syncPresetButtons();
  };

  const onPointerUp = (e) => {
    if (!dragging || e.pointerId !== pointerId) return;
    dragging = false;
    canvas.classList.remove('is-dragging');
    try {
      canvas.releasePointerCapture(pointerId);
    } catch {
      // ignore
    }
    pointerId = null;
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
    width = Math.max(320, Math.round(rect.width));
    height = Math.max(320, Math.round(rect.height));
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

    if (autoOrbit && !dragging && !prefersReducedMotion) {
      cam.yawTarget += dt * 0.14;
    }

    if (!dragging) {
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

    for (const hs of HOTSPOT_DEFS) {
      const pin = pinElements.get(hs.id);
      if (!pin) continue;
      const pr = project(hs.pos);
      if (!pr || pr.x < 16 || pr.x > width - 16 || pr.y < 16 || pr.y > height - 16) {
        pin.classList.add('is-hidden');
        continue;
      }
      pin.classList.remove('is-hidden');
      pin.style.transform = `translate3d(${pr.x.toFixed(1)}px, ${pr.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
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
