// ============================================================================
// Villa with a View — External 3D Architectural Mockup Studio Viewer
// Zero-dependency ES module · High-DPI Canvas 2D · Hybrid Solid + CAD Wireframe
// ============================================================================

const LOCALE_STRINGS = {
  en: {
    ariaCanvas: 'Interactive 3D architectural model of Villa with a View. Drag to orbit, scroll to zoom.',
    legendTitle: 'Architectural Study',
    legendScale: 'Longone al Segrino',
    legendSolid: 'Modelled from available photos & villa guide',
    legendWire: 'Wireframe · Pending full exterior photography',
    modeHybrid: 'Hybrid (Verified + Wireframe)',
    modeHybridShort: 'Hybrid',
    modeWire: 'Full Wireframe',
    presets: {
      pool: 'Pool & View',
      garden: 'Garden & Dining',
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
    hint: 'Drag to orbit · Scroll to zoom · Click pins to inspect',
    badgeVerified: 'Verified from material',
    badgeMassing: 'Verified massing',
    badgeWireframe: 'Wireframe · Awaiting photography',
    compass: { n: 'N', s: 'S', e: 'E', w: 'W' },
    hotspots: {
      pool: {
        label: 'Infinity Pool & Terrace',
        title: 'Infinity Pool & Travertine Sun Terrace',
        status: 'verified',
        body: 'Cantilevered limestone terrace with a south-facing infinity pool, overflow weir edge, Roman entry steps, and sun loungers overlooking the Brianza lakes and Prealps.',
        meta: 'Solid model · Confirmed from pool & terrace photography',
      },
      facade: {
        label: 'Main Lombard Facade & Balcony',
        title: 'Main Lombard Facade & Upper Balcony',
        status: 'massing',
        body: 'Warm cream-limestone stucco elevation with terracotta pitched roof, overhanging eaves, stone fireplace chimney, ground-floor loggia doors, and panoramic upper balcony.',
        meta: 'Solid massing · Confirmed from exterior & villa guide material',
      },
      pergola: {
        label: 'Alfresco Dining Pergola',
        title: 'Garden Dining Pergola & Olive Terrace',
        status: 'verified',
        body: 'Shaded east-side pergola housing a long convivial dining table for 16+ guests, framed by olive trees and dry-stone garden terraces.',
        meta: 'Solid model · Confirmed from terrace & dining guide',
      },
      annex: {
        label: 'North Wing & Annex',
        title: 'North Elevation & Guest Annex Wing',
        status: 'wireframe',
        body: 'Unphotographed north elevation and adjoining guest suite wing rendered honestly as structural wireframe showing approximate volume, roof pitch, and floorplate datum.',
        meta: 'Wireframe · Pending full exterior photography',
      },
      parking: {
        label: 'Private Parking & Entry',
        title: 'Driveway, Entry Court & Private Parking',
        status: 'wireframe',
        body: 'Private hillside arrival court and gated parking bays on the north entry side, outlined in architectural CAD lines until full site photography is captured.',
        meta: 'Wireframe · Pending full exterior photography',
      },
    },
  },
  it: {
    ariaCanvas: 'Modello architettonico 3D interattivo di Villa with a View. Trascina per ruotare, scorri per ingrandire.',
    legendTitle: 'Studio Architettonico',
    legendScale: 'Longone al Segrino',
    legendSolid: 'Modellato da foto disponibili e guida della villa',
    legendWire: 'Wireframe · In attesa di fotografie esterne complete',
    modeHybrid: 'Ibrido (Verificato + Wireframe)',
    modeHybridShort: 'Ibrido',
    modeWire: 'Solo Wireframe',
    presets: {
      pool: 'Piscina & Vista',
      garden: 'Giardino & Pranzo',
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
    badgeVerified: 'Verificato dal materiale',
    badgeMassing: 'Volumetria verificata',
    badgeWireframe: 'Wireframe · In attesa di foto',
    compass: { n: 'N', s: 'S', e: 'E', w: 'O' },
    hotspots: {
      pool: {
        label: 'Piscina a Sfioro & Terrazza',
        title: 'Piscina a Sfioro e Solarium in Travertino',
        status: 'verified',
        body: 'Terrazza in pietra calcarea a sbalzo con piscina a sfioro esposta a sud, bordo sfioratore panoramico, scala romana e lettini affacciati sui laghi e sulle Prealpi.',
        meta: 'Modello solido · Confermato dalle foto di piscina e terrazza',
      },
      facade: {
        label: 'Facciata Lombarda & Balcone',
        title: 'Facciata Principale Lombarda e Balcone',
        status: 'massing',
        body: 'Intonaco caldo crema-calce con tetto in coppi di terracotta, gronde sporgenti, camino in pietra, aperture a loggia al piano terra e balcone panoramico superiore.',
        meta: 'Volumetria solida · Confermata da foto e guida della villa',
      },
      pergola: {
        label: 'Pergola Pranzo all’Aperto',
        title: 'Pergola per Cene all’Aperto e Ulivi',
        status: 'verified',
        body: 'Pergola ombreggiata sul lato est con grande tavolo conviviale per oltre 16 ospiti, incorniciata da ulivi e terrazzamenti in pietra.',
        meta: 'Modello solido · Confermato dalla guida degli esterni',
      },
      annex: {
        label: 'Ala Nord & Dependance',
        title: 'Prospetto Nord e Ala Dependance',
        status: 'wireframe',
        body: 'Prospetto nord non ancora fotografato e ala ospiti adiacente resi onestamente in wireframe strutturale con volumi, falde e quote di piano indicativi.',
        meta: 'Wireframe · In attesa di fotografie esterne complete',
      },
      parking: {
        label: 'Parcheggio Privato & Ingresso',
        title: 'Viale d’Accesso e Parcheggio Privato',
        status: 'wireframe',
        body: 'Corte d’arrivo privata e posti auto sul lato nord d’ingresso, tracciati in linee CAD architettoniche in attesa dei rilievi fotografici.',
        meta: 'Wireframe · In attesa di fotografie esterne complete',
      },
    },
  },
  fr: {
    ariaCanvas: 'Maquette architecturale 3D interactive de Villa with a View. Glissez pour pivoter, faites défiler pour zoomer.',
    legendTitle: 'Étude Architecturale',
    legendScale: 'Longone al Segrino',
    legendSolid: 'Modélisé d’après les photos et le guide disponibles',
    legendWire: 'Fil de fer · En attente de photos extérieures complètes',
    modeHybrid: 'Hybride (Confirmé + Fil de fer)',
    modeHybridShort: 'Hybride',
    modeWire: 'Tout Fil de fer',
    presets: {
      pool: 'Piscine & Vue',
      garden: 'Jardin & Repas',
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
    hint: 'Glissez pour pivoter · Molette pour zoomer · Cliquez sur les repères',
    badgeVerified: 'Confirmé par les visuels',
    badgeMassing: 'Volumétrie confirmée',
    badgeWireframe: 'Fil de fer · Photos à venir',
    compass: { n: 'N', s: 'S', e: 'E', w: 'O' },
    hotspots: {
      pool: {
        label: 'Piscine à Débordement',
        title: 'Piscine à Débordement & Terrasse en Travertin',
        status: 'verified',
        body: 'Terrasse en pierre calcaire en porte-à-faux dotée d’une piscine à débordement plein sud, lame d’eau panoramique, marches romaines et transats face aux lacs.',
        meta: 'Volume plein · Confirmé par les photos de la piscine et terrasse',
      },
      facade: {
        label: 'Façade Lombarde & Balcon',
        title: 'Façade Lombarde Principale & Balcon',
        status: 'massing',
        body: 'Enduit crème calcaire chaleureux, toiture en tuiles de terre cuite à débords, cheminée en pierre, loggia ouvrant sur la piscine et balcon panoramique à l’étage.',
        meta: 'Volumétrie pleine · Confirmée par les visuels et le guide',
      },
      pergola: {
        label: 'Pergola Repas en Plein Air',
        title: 'Pergola de Table d’Été & Terrasse d’Oliviers',
        status: 'verified',
        body: 'Pergola ajourée à l’est abritant une grande table conviviale pour 16+ convives, bordée d’oliviers et de murets en pierre sèche.',
        meta: 'Volume plein · Confirmé par le guide extérieur de la villa',
      },
      annex: {
        label: 'Aile Nord & Annexe',
        title: 'Façade Nord & Aile Annexe Invités',
        status: 'wireframe',
        body: 'Façade nord non photographiée et aile d’amis représentées honnêtement en fil de fer architectural indiquant volume, pente de toit et niveaux de plancher.',
        meta: 'Fil de fer · En attente de photos extérieures complètes',
      },
      parking: {
        label: 'Parking Privé & Entrée',
        title: 'Allée d’Arrivée & Parking Privé',
        status: 'wireframe',
        body: 'Cour d’accès privée et emplacements de stationnement côté nord, esquissés en tracé CAO en attendant la couverture photo complète.',
        meta: 'Fil de fer · En attente de photos extérieures complètes',
      },
    },
  },
  de: {
    ariaCanvas: 'Interaktives 3D-Architekturmodell der Villa with a View. Ziehen zum Drehen, Scrollen zum Zoomen.',
    legendTitle: 'Architekturstudie',
    legendScale: 'Longone al Segrino',
    legendSolid: 'Nach vorhandenen Fotos & Hausguide modelliert',
    legendWire: 'Wireframe · Vollständige Außenfotos ausstehend',
    modeHybrid: 'Hybrid (Bestätigt + Wireframe)',
    modeHybridShort: 'Hybrid',
    modeWire: 'Komplett Wireframe',
    presets: {
      pool: 'Pool & Aussicht',
      garden: 'Garten & Esstisch',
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
    hint: 'Ziehen zum Drehen · Scrollen zum Zoomen · Pins anklicken',
    badgeVerified: 'Durch Material bestätigt',
    badgeMassing: 'Baukörper bestätigt',
    badgeWireframe: 'Wireframe · Fotos ausstehend',
    compass: { n: 'N', s: 'S', e: 'O', w: 'W' },
    hotspots: {
      pool: {
        label: 'Infinity-Pool & Terrasse',
        title: 'Infinity-Pool & Travertin-Sonnenterrasse',
        status: 'verified',
        body: 'Auskragende Kalksteinterrasse mit nach Süden ausgerichtetem Infinity-Pool, Überlaufkante, römischer Treppe und Sonnenliegen mit Blick auf Seen und Voralpen.',
        meta: 'Massivmodell · Bestätigt durch Pool- & Terrassenfotos',
      },
      facade: {
        label: 'Lombardische Fassade',
        title: 'Lombardische Südfassade & Panoramabalkon',
        status: 'massing',
        body: 'Warmer Kalkputz, klassisches Terrakotta-Walmdach mit Dachüberstand, Steinkamin für den Winter, schattige Loggia-Türen zum Pool und oberer Panoramabalkon.',
        meta: 'Massiv-Baukörper · Bestätigt durch Außenmaterial & Hausguide',
      },
      pergola: {
        label: 'Esstisch-Pergola',
        title: 'Alfresco-Pergola & Oliventerrasse',
        status: 'verified',
        body: 'Schlanke Pergola auf der Ostseite über einer langen Tafel für 16+ Gäste, umrahmt von Olivenbäumen und Trockenstein-Gartenterrassen.',
        meta: 'Massivmodell · Bestätigt durch Terrassen- & Hausguide',
      },
      annex: {
        label: 'Nordflügel & Anbau',
        title: 'Nordansicht & Gäste-Anbauflügel',
        status: 'wireframe',
        body: 'Noch nicht fotografierte Nordfassade und seitlicher Gästeanbau ehrlich als transparentes CAD-Wireframe mit Kubatur, Dachneigung und Geschosslinien dargestellt.',
        meta: 'Wireframe · Vollständige Außenfotos ausstehend',
      },
      parking: {
        label: 'Privatparkplatz & Zufahrt',
        title: 'Zufahrt, Eingangshof & Privatparkplätze',
        status: 'wireframe',
        body: 'Privater Ankunftshof und Stellplätze auf der nördlichen Eingangsseite, als präzise Architektur-Grundrisslinien bis zur vollständigen Fotodokumentation.',
        meta: 'Wireframe · Vollständige Außenfotos ausstehend',
      },
    },
  },
};

const CAMERA_PRESETS = {
  pool: { yaw: 0.46, pitch: 0.38, zoom: 1.08, target: [0.0, 1.9, 1.4] },
  garden: { yaw: 1.24, pitch: 0.42, zoom: 1.12, target: [2.4, 2.0, 0.8] },
  aerial: { yaw: 0.34, pitch: 1.08, zoom: 0.9, target: [-0.4, 1.0, 0.2] },
  rear: { yaw: 2.66, pitch: 0.44, zoom: 1.02, target: [-1.4, 2.1, -3.2] },
};

const HOTSPOT_DEFS = [
  {
    id: 'pool',
    pos: [-1.4, 0.7, 6.4],
    wireframe: false,
    focus: { yaw: 0.42, pitch: 0.37, zoom: 1.18, target: [-1.0, 1.4, 4.4] },
  },
  {
    id: 'facade',
    pos: [-0.6, 5.2, 2.6],
    wireframe: false,
    focus: { yaw: 0.28, pitch: 0.34, zoom: 1.22, target: [-0.4, 3.2, 1.2] },
  },
  {
    id: 'pergola',
    pos: [8.1, 3.3, 1.8],
    wireframe: false,
    focus: { yaw: 1.15, pitch: 0.4, zoom: 1.2, target: [5.4, 2.0, 1.4] },
  },
  {
    id: 'annex',
    pos: [-8.6, 4.2, -3.2],
    wireframe: true,
    focus: { yaw: -2.42, pitch: 0.44, zoom: 1.12, target: [-4.6, 2.2, -2.6] },
  },
  {
    id: 'parking',
    pos: [1.6, 0.8, -8.4],
    wireframe: true,
    focus: { yaw: 2.86, pitch: 0.54, zoom: 1.04, target: [-0.5, 1.2, -4.8] },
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
// Architectural Geometry Builder (Hybrid Solid + CAD Wireframe)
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
      strokeWidth: opts.strokeWidth ?? 0.75,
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
      width: opts.width ?? 1.15,
      bias: opts.bias ?? 0.12,
      wireOnly: Boolean(opts.wireOnly),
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
    // Top (+y)
    if (!skip.top) {
      addFace(
        [
          [x0, y1, z1],
          [x1, y1, z1],
          [x1, y1, z0],
          [x0, y1, z0],
        ],
        cTop,
        opts
      );
    }
    // Bottom (-y)
    if (!skip.bottom) {
      addFace(
        [
          [x0, y0, z0],
          [x1, y0, z0],
          [x1, y0, z1],
          [x0, y0, z1],
        ],
        cBottom,
        opts
      );
    }
    // South (+z)
    if (!skip.front) {
      addFace(
        [
          [x0, y0, z1],
          [x1, y0, z1],
          [x1, y1, z1],
          [x0, y1, z1],
        ],
        cFront,
        opts
      );
    }
    // North (-z)
    if (!skip.back) {
      addFace(
        [
          [x1, y0, z0],
          [x0, y0, z0],
          [x0, y1, z0],
          [x1, y1, z0],
        ],
        cBack,
        opts
      );
    }
    // East (+x)
    if (!skip.right) {
      addFace(
        [
          [x1, y0, z1],
          [x1, y0, z0],
          [x1, y1, z0],
          [x1, y1, z1],
        ],
        cRight,
        opts
      );
    }
    // West (-x)
    if (!skip.left) {
      addFace(
        [
          [x0, y0, z0],
          [x0, y0, z1],
          [x0, y1, z1],
          [x0, y1, z0],
        ],
        cLeft,
        opts
      );
    }
  }

  // Wireframe box (CAD edges + ultra-light translucent volume shell)
  function addWireBox(x0, y0, z0, x1, y1, z1, opts = {}) {
    const col = opts.color ?? 'rgba(20, 46, 42, 0.72)';
    const dashed = opts.dashed ?? true;
    const width = opts.width ?? 1.1;
    const corners = [
      [x0, y0, z0],
      [x1, y0, z0],
      [x1, y0, z1],
      [x0, y0, z1],
      [x0, y1, z0],
      [x1, y1, z0],
      [x1, y1, z1],
      [x0, y1, z1],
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
      const faceOpts = {
        wireframeVolume: true,
        stroke: 'none',
        alpha: opts.fillAlpha ?? 0.045,
        bias: -0.05,
        tag: 'wire-shell',
      };
      addBox(x0, y0, z0, x1, y1, z1, { all: fillCol }, { ...faceOpts, skip: opts.skip || {} });
    }
  }

  // Architectural cypress tree (sculpted multi-tier geometric spire)
  function addCypress(x, y, z, height = 5.4, radius = 0.72) {
    // Slim trunk
    addBox(x - 0.12, y, z - 0.12, x + 0.12, y + height * 0.22, z + 0.12, {
      all: [94, 72, 54],
    }, { stroke: 'rgba(20,46,42,0.18)', strokeWidth: 0.5 });

    // 6-sided tapered geometric spire
    const sides = 6;
    const baseY = y + height * 0.18;
    const midY = y + height * 0.58;
    const topPt = [x, y + height, z];
    const rBase = radius * 0.85;
    const rMid = radius;

    const ring0 = [];
    const ring1 = [];
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2 + 0.3;
      ring0.push([x + Math.cos(a) * rBase, baseY, z + Math.sin(a) * rBase]);
      ring1.push([x + Math.cos(a) * rMid, midY, z + Math.sin(a) * rMid]);
    }
    const foliage = [50, 82, 60];
    const foliageTop = [58, 92, 67];
    for (let i = 0; i < sides; i++) {
      const next = (i + 1) % sides;
      addFace([ring0[i], ring0[next], ring1[next], ring1[i]], foliage, {
        stroke: 'rgba(20, 46, 42, 0.18)',
        strokeWidth: 0.6,
        tag: 'foliage',
      });
      addFace([ring1[i], ring1[next], topPt], foliageTop, {
        stroke: 'rgba(20, 46, 42, 0.16)',
        strokeWidth: 0.55,
        tag: 'foliage',
      });
    }
  }

  // Architectural olive tree (sculpted low-poly silver-green canopy)
  function addOliveTree(x, y, z, scale = 1.0) {
    const trunkH = 1.65 * scale;
    addBox(
      x - 0.16 * scale,
      y,
      z - 0.16 * scale,
      x + 0.16 * scale,
      y + trunkH,
      z + 0.16 * scale,
      { all: [108, 92, 74] },
      { stroke: 'rgba(20,46,42,0.2)', strokeWidth: 0.6 }
    );

    const clusters = [
      { ox: 0, oy: trunkH + 0.75 * scale, oz: 0, rx: 1.5 * scale, ry: 0.9 * scale, rz: 1.35 * scale, col: [112, 134, 96] },
      { ox: 0.75 * scale, oy: trunkH + 0.55 * scale, oz: 0.45 * scale, rx: 0.95 * scale, ry: 0.68 * scale, rz: 0.95 * scale, col: [126, 146, 108] },
      { ox: -0.7 * scale, oy: trunkH + 0.6 * scale, oz: -0.35 * scale, rx: 0.95 * scale, ry: 0.66 * scale, rz: 0.9 * scale, col: [102, 124, 88] },
    ];
    for (const c of clusters) {
      const sides = 6;
      const top = [x + c.ox, y + c.oy + c.ry, z + c.oz];
      const bot = [x + c.ox, y + c.oy - c.ry * 0.55, z + c.oz];
      const ring = [];
      for (let i = 0; i < sides; i++) {
        const a = (i / sides) * Math.PI * 2 + 0.25;
        ring.push([
          x + c.ox + Math.cos(a) * c.rx,
          y + c.oy,
          z + c.oz + Math.sin(a) * c.rz,
        ]);
      }
      for (let i = 0; i < sides; i++) {
        const next = (i + 1) % sides;
        addFace([ring[i], ring[next], top], c.col, {
          stroke: 'rgba(20, 46, 42, 0.14)',
          strokeWidth: 0.55,
          tag: 'foliage',
        });
        addFace([ring[next], ring[i], bot], [c.col[0] - 14, c.col[1] - 14, c.col[2] - 12], {
          stroke: 'rgba(20, 46, 42, 0.12)',
          strokeWidth: 0.45,
          tag: 'foliage',
        });
      }
    }
  }

  // Minimalist sun lounger on pool terrace
  function addLounger(x, y, z, angleY = 0) {
    const cos = Math.cos(angleY);
    const sin = Math.sin(angleY);
    const rot = (lx, ly, lz) => [
      x + lx * cos - lz * sin,
      y + ly,
      z + lx * sin + lz * cos,
    ];
    const w = 0.42;
    // Teak base frame
    const p = [
      rot(-w, 0.24, -0.92),
      rot(w, 0.24, -0.92),
      rot(w, 0.24, 0.92),
      rot(-w, 0.24, 0.92),
    ];
    addFace([p[3], p[2], p[1], p[0]], [242, 236, 222], {
      stroke: 'rgba(20,46,42,0.28)',
      strokeWidth: 0.7,
      twoSided: true,
    });
    // Reclined backrest
    const back = [
      rot(-w, 0.25, -0.35),
      rot(w, 0.25, -0.35),
      rot(w, 0.68, -0.94),
      rot(-w, 0.68, -0.94),
    ];
    addFace([back[0], back[1], back[2], back[3]], [246, 241, 229], {
      stroke: 'rgba(20,46,42,0.28)',
      strokeWidth: 0.7,
      twoSided: true,
    });
    // Terracotta / lake-stripe towel accent across foot
    const towel = [
      rot(-w + 0.04, 0.26, 0.28),
      rot(w - 0.04, 0.26, 0.28),
      rot(w - 0.04, 0.26, 0.76),
      rot(-w + 0.04, 0.26, 0.76),
    ];
    addFace([towel[3], towel[2], towel[1], towel[0]], [176, 86, 62], {
      stroke: 'rgba(20,46,42,0.18)',
      strokeWidth: 0.5,
      bias: 0.08,
      twoSided: true,
    });
    // Subtle dark legs
    const legPts = [
      [rot(-w + 0.05, 0, -0.78), rot(-w + 0.05, 0.24, -0.78)],
      [rot(w - 0.05, 0, -0.78), rot(w - 0.05, 0.24, -0.78)],
      [rot(-w + 0.05, 0, 0.78), rot(-w + 0.05, 0.24, 0.78)],
      [rot(w - 0.05, 0, 0.78), rot(w - 0.05, 0.24, 0.78)],
    ];
    for (const [a, b] of legPts) {
      addEdge(a, b, { color: 'rgba(72, 54, 40, 0.75)', width: 1.1 });
    }
  }

  // ==========================================================================
  // 1. STEPPED HILLSIDE SLOPE & ARCHITECTURAL BASEPLATE (SOLID VERIFIED)
  // ==========================================================================
  const grassUpper = [132, 152, 108];
  const grassMid = [118, 140, 96];
  const grassLow = [104, 127, 84];
  const plinthEdge = [212, 203, 184];

  // Upper hillside plateau (villa & garden level, y = 0)
  addBox(-15.5, -0.45, -12.5, 15.5, 0.0, 9.2, {
    top: grassUpper,
    side: plinthEdge,
    bottom: [190, 180, 162],
  }, { stroke: 'rgba(20, 46, 42, 0.16)', strokeWidth: 0.7, tag: 'terrain' });

  // Stepped mid hillside terrace sloping toward South valley (+z: 9.2 -> 13.6)
  addFace(
    [
      [-15.5, -2.55, 9.2],
      [15.5, -2.55, 9.2],
      [15.5, -3.15, 13.6],
      [-15.5, -3.15, 13.6],
    ],
    grassMid,
    { stroke: 'rgba(20, 46, 42, 0.15)', strokeWidth: 0.7, tag: 'terrain' }
  );
  // Lower valley drop-off slope (+z: 13.6 -> 17.6)
  addFace(
    [
      [-15.5, -3.15, 13.6],
      [15.5, -3.15, 13.6],
      [15.5, -4.55, 17.6],
      [-15.5, -4.55, 17.6],
    ],
    grassLow,
    { stroke: 'rgba(20, 46, 42, 0.15)', strokeWidth: 0.7, tag: 'terrain' }
  );
  // South front maquette plinth edge
  addFace(
    [
      [-15.5, -5.0, 17.6],
      [15.5, -5.0, 17.6],
      [15.5, -4.55, 17.6],
      [-15.5, -4.55, 17.6],
    ],
    plinthEdge,
    { stroke: 'rgba(20, 46, 42, 0.22)', tag: 'terrain' }
  );
  // East cut-away hillside profile
  addFace(
    [
      [15.5, -5.0, 17.6],
      [15.5, -5.0, 9.2],
      [15.5, -2.55, 9.2],
      [15.5, -3.15, 13.6],
      [15.5, -4.55, 17.6],
    ],
    plinthEdge,
    { stroke: 'rgba(20, 46, 42, 0.2)', tag: 'terrain' }
  );
  // West cut-away hillside profile
  addFace(
    [
      [-15.5, -5.0, 9.2],
      [-15.5, -5.0, 17.6],
      [-15.5, -4.55, 17.6],
      [-15.5, -3.15, 13.6],
      [-15.5, -2.55, 9.2],
    ],
    plinthEdge,
    { stroke: 'rgba(20, 46, 42, 0.2)', tag: 'terrain' }
  );
  // Sloped upper embankment on West & East outside the retaining wall
  addFace(
    [
      [-15.5, -2.55, 9.2],
      [-8.4, -2.55, 9.2],
      [-8.4, 0.0, 9.2],
      [-15.5, -0.45, 9.2],
    ],
    [116, 136, 94],
    { stroke: 'rgba(20,46,42,0.14)', tag: 'terrain' }
  );
  addFace(
    [
      [7.4, -2.55, 9.2],
      [15.5, -2.55, 9.2],
      [15.5, -0.45, 9.2],
      [7.4, 0.0, 9.2],
    ],
    [116, 136, 94],
    { stroke: 'rgba(20,46,42,0.14)', tag: 'terrain' }
  );

  // Subtle topographic contour lines across the lower slope
  for (const [zLine, yLine] of [
    [11.4, -2.84],
    [13.6, -3.14],
    [15.6, -3.84],
  ]) {
    addEdge([-15.3, yLine, zLine], [15.3, yLine, zLine], {
      color: 'rgba(20, 46, 42, 0.16)',
      width: 0.75,
      dashed: true,
      dashPattern: [4, 5],
      bias: 0.08,
    });
  }

  // ==========================================================================
  // 2. DRY-STONE / LIMESTONE RETAINING WALL & GARDEN STEPS (SOLID VERIFIED)
  // ==========================================================================
  const stoneWall = [194, 184, 165];
  const stoneDark = [168, 157, 139];
  const travertine = [234, 224, 202];
  const travertineTop = [240, 232, 212];

  // Main cantilevered stone retaining wall supporting the pool deck
  addBox(-8.4, -2.55, 8.65, 7.4, 0.05, 9.25, {
    top: travertineTop,
    front: stoneWall,
    back: stoneDark,
    left: stoneDark,
    right: stoneWall,
  }, { stroke: 'rgba(20, 46, 42, 0.25)', strokeWidth: 0.85, tag: 'stone' });

  // Horizontal coursed stone joints along the south retaining wall
  for (let yCourse = -2.1; yCourse < -0.15; yCourse += 0.48) {
    addEdge([-8.35, yCourse, 9.28], [7.35, yCourse, 9.28], {
      color: 'rgba(20, 46, 42, 0.22)',
      width: 0.7,
      bias: 0.14,
    });
  }
  // Limestone coping ledge along top of retaining wall
  addBox(-8.52, -0.04, 8.6, 7.52, 0.18, 9.38, {
    top: travertineTop,
    side: travertine,
  }, { stroke: 'rgba(20, 46, 42, 0.24)', strokeWidth: 0.75 });

  // Cascading limestone garden steps on the east end of the retaining wall
  const stepCount = 6;
  for (let i = 0; i < stepCount; i++) {
    const syTop = -0.05 - i * 0.42;
    const sz0 = 9.25 + i * 0.52;
    addBox(5.2, syTop - 0.42, sz0, 7.2, syTop, sz0 + 0.56, {
      top: travertineTop,
      side: stoneWall,
    }, { stroke: 'rgba(20, 46, 42, 0.22)', strokeWidth: 0.65 });
  }

  // ==========================================================================
  // 3. PANORAMIC INFINITY POOL & TRAVERTINE SUN TERRACE (SOLID VERIFIED)
  // ==========================================================================
  // Travertine sun deck slab surrounding the pool
  // Back deck strip (between villa facade z=2.2 and pool north edge z=4.1)
  addBox(-8.3, 0.0, 2.1, 7.3, 0.18, 4.1, {
    top: travertineTop,
    side: travertine,
  }, { stroke: 'rgba(20, 46, 42, 0.18)', strokeWidth: 0.7 });
  // West sun deck wing
  addBox(-8.3, 0.0, 4.1, -6.5, 0.18, 8.7, {
    top: travertineTop,
    side: travertine,
  }, { stroke: 'rgba(20, 46, 42, 0.18)', strokeWidth: 0.7 });
  // East sun deck lounge terrace
  addBox(3.5, 0.0, 4.1, 7.3, 0.18, 8.7, {
    top: travertineTop,
    side: travertine,
  }, { stroke: 'rgba(20, 46, 42, 0.18)', strokeWidth: 0.7 });

  // Subtle travertine paving lines
  for (let x = -7.5; x <= 6.5; x += 2.0) {
    addEdge([x, 0.19, 2.2], [x, 0.19, 4.08], { color: 'rgba(20,46,42,0.1)', width: 0.55 });
  }
  for (let z = 4.6; z <= 8.2; z += 1.2) {
    addEdge([3.55, 0.19, z], [7.25, 0.19, z], { color: 'rgba(20,46,42,0.1)', width: 0.55 });
  }

  // Infinity Pool Water Basin (x: -6.5..3.5, z: 4.1..8.65)
  const poolRim = [226, 217, 196];
  // Pool north/west/east coping walls
  addBox(-6.6, 0.0, 4.0, 3.6, 0.22, 4.18, { top: travertineTop, side: poolRim }, { stroke: 'rgba(20,46,42,0.22)', strokeWidth: 0.6 });
  addBox(-6.6, 0.0, 4.18, -6.42, 0.22, 8.68, { top: travertineTop, side: poolRim }, { stroke: 'rgba(20,46,42,0.22)', strokeWidth: 0.6 });
  addBox(3.42, 0.0, 4.18, 3.6, 0.22, 8.68, { top: travertineTop, side: poolRim }, { stroke: 'rgba(20,46,42,0.22)', strokeWidth: 0.6 });

  // Infinity weir edge lip along South (z = 8.65) — sleek dark slate
  addBox(-6.45, -0.32, 8.56, 3.45, 0.16, 8.74, {
    top: [44, 128, 152],
    front: [56, 146, 168],
    side: [58, 76, 82],
  }, { stroke: 'rgba(20, 46, 42, 0.26)', strokeWidth: 0.65, tag: 'water' });

  // Main shimmering turquoise-cerulean water surface (animated in renderer)
  const waterY = 0.16;
  waterPanels.push({
    pts: [
      [-6.42, waterY, 8.62],
      [3.42, waterY, 8.62],
      [3.42, waterY, 4.18],
      [-6.42, waterY, 4.18],
    ],
    bounds: { x0: -6.42, x1: 3.42, z0: 4.18, z1: 8.62, y: waterY },
  });

  // Shallow Roman steps inside east corner of pool
  for (let s = 0; s < 3; s++) {
    const sx0 = 2.4 + s * 0.34;
    addFace(
      [
        [sx0, waterY + 0.005, 5.9],
        [3.4, waterY + 0.005, 5.9],
        [3.4, waterY + 0.005, 4.25],
        [sx0, waterY + 0.005, 4.25],
      ],
      [96 + s * 14, 186 + s * 10, 198 + s * 6],
      { stroke: 'rgba(255,255,255,0.28)', strokeWidth: 0.55, bias: 0.06, tag: 'water' }
    );
  }

  // Minimalist Sun Loungers on East terrace & North poolside
  addLounger(4.65, 0.18, 5.4, -0.08);
  addLounger(6.0, 0.18, 5.4, -0.08);
  addLounger(4.65, 0.18, 7.35, -0.08);
  addLounger(-4.6, 0.18, 3.15, 0.0);

  // ==========================================================================
  // 4. MAIN LOMBARD VILLA CORE — SOUTH / POOL-FACING FACADE (SOLID VERIFIED)
  //    Solid verified front half: x: -6.4..5.2, z: -2.2..2.2, y: 0.15..6.45
  // ==========================================================================
  const stucco = [239, 231, 214];
  const stuccoWarm = [232, 222, 202];
  const plinthStone = [204, 194, 174];
  const shutterGreen = [52, 82, 68];
  const glassDeep = [46, 74, 82];
  const terracottaMain = [176, 82, 54];
  const terracottaDeep = [154, 67, 43];
  const eaveWood = [118, 86, 62];

  // Ground stone plinth
  addBox(-6.45, 0.15, -2.2, 5.25, 0.78, 2.25, {
    top: plinthStone,
    front: plinthStone,
    right: plinthStone,
    left: plinthStone,
    back: plinthStone,
  }, { skip: { back: true }, stroke: 'rgba(20,46,42,0.22)', strokeWidth: 0.7 });

  // Main Lombard Villa Stucco Body (skip north back face — transitions to wireframe!)
  addBox(-6.4, 0.78, -2.2, 5.2, 6.45, 2.2, {
    top: stuccoWarm,
    front: stucco,
    right: stuccoWarm,
    left: stuccoWarm,
  }, { skip: { back: true, top: true }, stroke: 'rgba(20, 46, 42, 0.24)', strokeWidth: 0.85, tag: 'stucco' });

  // Subtle travertine stringcourse cornice between Ground and Upper floor
  addBox(-6.48, 3.22, -2.2, 5.28, 3.42, 2.3, {
    top: travertineTop,
    front: travertine,
    right: travertine,
    left: travertine,
  }, { skip: { back: true }, stroke: 'rgba(20,46,42,0.2)', strokeWidth: 0.65 });

  // Ground-Floor Shaded Loggia / French Doors facing the Pool (3 wide bays)
  const bayXs = [-4.2, -0.6, 3.0];
  for (const bx of bayXs) {
    // Recessed dark interior reveal + glazing
    addFace(
      [
        [bx - 0.92, 0.78, 2.22],
        [bx + 0.92, 0.78, 2.22],
        [bx + 0.92, 2.95, 2.22],
        [bx - 0.92, 2.95, 2.22],
      ],
      glassDeep,
      { stroke: 'rgba(20,46,42,0.55)', strokeWidth: 0.9, bias: 0.08, tag: 'glass' }
    );
    // Limestone door surround frame
    addEdge([bx - 0.96, 0.78, 2.24], [bx - 0.96, 2.98, 2.24], { color: 'rgba(20,46,42,0.45)', width: 1.0 });
    addEdge([bx + 0.96, 0.78, 2.24], [bx + 0.96, 2.98, 2.24], { color: 'rgba(20,46,42,0.45)', width: 1.0 });
    addEdge([bx - 0.96, 2.98, 2.24], [bx + 0.96, 2.98, 2.24], { color: 'rgba(20,46,42,0.45)', width: 1.1 });
    // French door center mullion
    addEdge([bx, 0.78, 2.24], [bx, 2.95, 2.24], { color: 'rgba(246,242,231,0.65)', width: 0.9 });
    // Open Lombard shutters flanking each bay
    addFace(
      [
        [bx - 1.38, 0.88, 2.24],
        [bx - 0.98, 0.88, 2.24],
        [bx - 0.98, 2.92, 2.24],
        [bx - 1.38, 2.92, 2.24],
      ],
      shutterGreen,
      { stroke: 'rgba(20,46,42,0.35)', strokeWidth: 0.6, bias: 0.1 }
    );
    addFace(
      [
        [bx + 0.98, 0.88, 2.24],
        [bx + 1.38, 0.88, 2.24],
        [bx + 1.38, 2.92, 2.24],
        [bx + 0.98, 2.92, 2.24],
      ],
      shutterGreen,
      { stroke: 'rgba(20,46,42,0.35)', strokeWidth: 0.6, bias: 0.1 }
    );
  }

  // Upper-Floor Panoramic Balcony (cantilevered travertine slab + iron railing)
  addBox(-5.2, 3.22, 2.2, 4.0, 3.46, 3.55, {
    top: travertineTop,
    front: travertine,
    left: travertine,
    right: travertine,
    bottom: [198, 188, 168],
  }, { skip: { back: true }, stroke: 'rgba(20, 46, 42, 0.25)', strokeWidth: 0.75 });

  // Balcony architectural dark-iron railing
  const railY = 4.42;
  const railColor = 'rgba(20, 46, 42, 0.82)';
  addEdge([-5.15, railY, 3.5], [3.95, railY, 3.5], { color: railColor, width: 1.45 });
  addEdge([-5.15, railY, 2.22], [-5.15, railY, 3.5], { color: railColor, width: 1.35 });
  addEdge([3.95, railY, 2.22], [3.95, railY, 3.5], { color: railColor, width: 1.35 });
  addEdge([-5.15, 3.56, 3.5], [3.95, 3.56, 3.5], { color: 'rgba(20,46,42,0.45)', width: 0.9 });
  for (let rx = -5.15; rx <= 3.96; rx += 0.65) {
    addEdge([rx, 3.46, 3.5], [rx, railY, 3.5], { color: 'rgba(20,46,42,0.52)', width: 0.8 });
  }
  for (let rz = 2.55; rz <= 3.3; rz += 0.55) {
    addEdge([-5.15, 3.46, rz], [-5.15, railY, rz], { color: 'rgba(20,46,42,0.48)', width: 0.75 });
    addEdge([3.95, 3.46, rz], [3.95, railY, rz], { color: 'rgba(20,46,42,0.48)', width: 0.75 });
  }

  // Upper-floor French doors & windows opening onto the balcony
  for (const bx of bayXs) {
    addFace(
      [
        [bx - 0.66, 3.48, 2.22],
        [bx + 0.66, 3.48, 2.22],
        [bx + 0.66, 5.62, 2.22],
        [bx - 0.66, 5.62, 2.22],
      ],
      glassDeep,
      { stroke: 'rgba(20,46,42,0.52)', strokeWidth: 0.85, bias: 0.08, tag: 'glass' }
    );
    addEdge([bx, 3.48, 2.24], [bx, 5.62, 2.24], { color: 'rgba(246,242,231,0.6)', width: 0.85 });
    // Upper shutters
    addFace(
      [
        [bx - 1.06, 3.54, 2.24],
        [bx - 0.7, 3.54, 2.24],
        [bx - 0.7, 5.58, 2.24],
        [bx - 1.06, 5.58, 2.24],
      ],
      shutterGreen,
      { stroke: 'rgba(20,46,42,0.34)', strokeWidth: 0.55, bias: 0.1 }
    );
    addFace(
      [
        [bx + 0.7, 3.54, 2.24],
        [bx + 1.06, 3.54, 2.24],
        [bx + 1.06, 5.58, 2.24],
        [bx + 0.7, 5.58, 2.24],
      ],
      shutterGreen,
      { stroke: 'rgba(20,46,42,0.34)', strokeWidth: 0.55, bias: 0.1 }
    );
  }

  // East facade verified window opening onto the dining pergola
  addFace(
    [
      [5.22, 3.7, -0.8],
      [5.22, 3.7, 0.8],
      [5.22, 5.5, 0.8],
      [5.22, 5.5, -0.8],
    ],
    glassDeep,
    { stroke: 'rgba(20,46,42,0.48)', strokeWidth: 0.8, bias: 0.08, tag: 'glass' }
  );

  // Classic Lombard Terracotta Hipped Roof (South verified half: z: -2.2..2.92)
  const rEaveY = 6.38;
  const rPeakY = 8.95;
  const rx0 = -7.12;
  const rx1 = 5.92;
  const rzSouth = 2.94;
  const rzMid = -2.2;
  const ridgeX0 = -4.1;
  const ridgeX1 = 2.9;
  const ridgeZ = -0.35;

  // Under-eave wooden soffit lip along South, East, West
  addFace(
    [
      [rx0, rEaveY, rzSouth],
      [rx1, rEaveY, rzSouth],
      [5.2, rEaveY, 2.2],
      [-6.4, rEaveY, 2.2],
    ],
    eaveWood,
    { stroke: 'rgba(20,46,42,0.28)', strokeWidth: 0.65, twoSided: true }
  );
  // South terracotta roof slope
  addFace(
    [
      [rx0, rEaveY, rzSouth],
      [rx1, rEaveY, rzSouth],
      [ridgeX1, rPeakY, ridgeZ],
      [ridgeX0, rPeakY, ridgeZ],
    ],
    terracottaMain,
    { stroke: 'rgba(20, 46, 42, 0.34)', strokeWidth: 0.95, tag: 'terracotta' }
  );
  // East terracotta hip slope (verified front portion)
  addFace(
    [
      [rx1, rEaveY, rzSouth],
      [rx1, rEaveY, rzMid],
      [ridgeX1, rPeakY, ridgeZ],
    ],
    terracottaDeep,
    { stroke: 'rgba(20, 46, 42, 0.32)', strokeWidth: 0.9, tag: 'terracotta' }
  );
  // West terracotta hip slope (verified front portion)
  addFace(
    [
      [rx0, rEaveY, rzMid],
      [rx0, rEaveY, rzSouth],
      [ridgeX0, rPeakY, ridgeZ],
    ],
    terracottaDeep,
    { stroke: 'rgba(20, 46, 42, 0.32)', strokeWidth: 0.9, tag: 'terracotta' }
  );
  // Subtle roof tile rib lines on south slope
  for (let t = 1; t <= 7; t++) {
    const f = t / 8;
    const bx = rx0 + (rx1 - rx0) * f;
    const tx = ridgeX0 + (ridgeX1 - ridgeX0) * f;
    addEdge([bx, rEaveY + 0.03, rzSouth - 0.04], [tx, rPeakY + 0.02, ridgeZ + 0.03], {
      color: 'rgba(92, 34, 20, 0.25)',
      width: 0.65,
      bias: 0.09,
    });
  }
  // Ridge cap accent line
  addEdge([ridgeX0, rPeakY + 0.04, ridgeZ], [ridgeX1, rPeakY + 0.04, ridgeZ], {
    color: 'rgba(120, 42, 24, 0.78)',
    width: 1.6,
    bias: 0.14,
  });

  // Stone Fireplace Chimney (winter fireplace from villa booklet)
  addBox(-4.65, 6.7, -0.3, -3.65, 9.85, 0.65, {
    top: travertineTop,
    front: stoneWall,
    back: stoneDark,
    left: stoneDark,
    right: stoneWall,
  }, { stroke: 'rgba(20, 46, 42, 0.28)', strokeWidth: 0.8 });
  // Classic pitched terracotta chimney cap
  addBox(-4.8, 9.85, -0.42, -3.5, 10.05, 0.77, {
    top: terracottaMain,
    side: terracottaDeep,
  }, { stroke: 'rgba(20, 46, 42, 0.32)', strokeWidth: 0.75 });

  // ==========================================================================
  // 5. GARDEN DINING PERGOLA & MEDITERRANEAN ACCENTS (SOLID VERIFIED)
  // ==========================================================================
  // East stone dining patio
  addBox(5.2, 0.0, -1.2, 11.4, 0.16, 4.4, {
    top: travertineTop,
    side: travertine,
  }, { stroke: 'rgba(20, 46, 42, 0.18)', strokeWidth: 0.65 });

  // Slim dark-bronze/timber architectural pergola (x: 5.5..10.9, z: -0.6..4.0, y: 0.16..3.2)
  const pergCol = [68, 56, 46];
  const postCoords = [
    [5.6, -0.5],
    [10.8, -0.5],
    [5.6, 3.9],
    [10.8, 3.9],
  ];
  for (const [px, pz] of postCoords) {
    addBox(px - 0.1, 0.16, pz - 0.1, px + 0.1, 3.16, pz + 0.1, {
      all: pergCol,
    }, { stroke: 'rgba(20,46,42,0.35)', strokeWidth: 0.6 });
  }
  // Pergola perimeter beams
  addBox(5.45, 3.06, -0.62, 10.95, 3.24, -0.4, { all: pergCol }, { stroke: 'rgba(20,46,42,0.3)' });
  addBox(5.45, 3.06, 3.8, 10.95, 3.24, 4.02, { all: pergCol }, { stroke: 'rgba(20,46,42,0.3)' });
  addBox(5.48, 3.06, -0.5, 5.7, 3.24, 3.9, { all: pergCol }, { stroke: 'rgba(20,46,42,0.3)' });
  addBox(10.7, 3.06, -0.5, 10.92, 3.24, 3.9, { all: pergCol }, { stroke: 'rgba(20,46,42,0.3)' });

  // Slatted overhead pergola rafters
  for (let pz = -0.1; pz <= 3.55; pz += 0.58) {
    addEdge([5.6, 3.22, pz], [10.8, 3.22, pz], {
      color: 'rgba(72, 58, 46, 0.78)',
      width: 1.5,
      bias: 0.12,
    });
  }

  // Long convivial alfresco dining table (seats 16+)
  addBox(7.2, 0.86, 0.05, 9.2, 0.96, 3.35, {
    top: [164, 126, 88],
    side: [134, 98, 66],
  }, { stroke: 'rgba(20,46,42,0.32)', strokeWidth: 0.75 });
  // Table legs
  for (const [lx, lz] of [[7.35, 0.25], [9.05, 0.25], [7.35, 3.15], [9.05, 3.15]]) {
    addEdge([lx, 0.16, lz], [lx, 0.88, lz], { color: 'rgba(64,48,36,0.8)', width: 1.4 });
  }
  // Benches flanking the long table
  addBox(6.48, 0.46, 0.35, 6.92, 0.54, 3.05, {
    top: [178, 142, 104],
    side: [138, 104, 72],
  }, { stroke: 'rgba(20,46,42,0.25)', strokeWidth: 0.6 });
  addBox(9.48, 0.46, 0.35, 9.92, 0.54, 3.05, {
    top: [178, 142, 104],
    side: [138, 104, 72],
  }, { stroke: 'rgba(20,46,42,0.25)', strokeWidth: 0.6 });

  // Mediterranean Cypresses & Olive Trees
  addCypress(-10.8, 0.0, 6.8, 6.4, 0.78);
  addCypress(-12.2, 0.0, 4.9, 5.6, 0.68);
  addCypress(-10.0, 0.0, 8.1, 4.9, 0.64);
  addCypress(-11.4, -3.0, 12.6, 5.8, 0.74);
  addCypress(12.2, -2.9, 12.1, 5.4, 0.7);
  addOliveTree(12.4, 0.0, 3.8, 1.05);
  addOliveTree(11.6, 0.0, 7.6, 0.92);
  addOliveTree(-4.2, -2.95, 12.4, 0.96);

  // ==========================================================================
  // 6. ARCHITECTURAL WIREFRAME ZONES (AMBIGUOUS / PENDING PHOTOGRAPHY)
  // ==========================================================================
  const wireInk = 'rgba(20, 46, 42, 0.74)';
  const wireAccent = 'rgba(160, 67, 43, 0.82)';
  const wireSubtle = 'rgba(20, 46, 42, 0.38)';
  const wireSlab = 'rgba(160, 67, 43, 0.44)';

  // 6A. Rear (North) Elevation Volume Continuation (x: -6.4..5.2, z: -5.2..-2.2)
  addWireBox(-6.4, 0.15, -5.2, 5.2, 6.45, -2.2, {
    color: wireInk,
    dashed: true,
    dashPattern: [6, 4],
    width: 1.15,
    fillColor: [20, 46, 42],
    fillAlpha: 0.04,
    skip: { front: true, top: true, bottom: true },
  });

  // Interior floorplate datum line at y = 3.28 inside the wireframe rear volume
  const floorY = 3.28;
  addEdge([-6.4, floorY, -5.2], [5.2, floorY, -5.2], { color: wireSlab, dashed: true, dashPattern: [3, 4], width: 1.0 });
  addEdge([-6.4, floorY, -5.2], [-6.4, floorY, -2.2], { color: wireSlab, dashed: true, dashPattern: [3, 4], width: 1.0 });
  addEdge([5.2, floorY, -5.2], [5.2, floorY, -2.2], { color: wireSlab, dashed: true, dashPattern: [3, 4], width: 1.0 });
  // Interior slab grid hints
  for (const gx of [-3.5, -0.6, 2.3]) {
    addEdge([gx, floorY, -5.2], [gx, floorY, -2.2], { color: 'rgba(20,46,42,0.2)', dashed: true, dashPattern: [2, 5], width: 0.7 });
  }

  // Rear North Roof Slope Wireframe (connects solid ridge to north eaves z = -5.85)
  const rzNorth = -5.85;
  const roofWireEdges = [
    [[rx0, rEaveY, rzMid], [rx0, rEaveY, rzNorth]],
    [[rx1, rEaveY, rzMid], [rx1, rEaveY, rzNorth]],
    [[rx0, rEaveY, rzNorth], [rx1, rEaveY, rzNorth]],
    [[rx0, rEaveY, rzNorth], [ridgeX0, rPeakY, ridgeZ]],
    [[rx1, rEaveY, rzNorth], [ridgeX1, rPeakY, ridgeZ]],
  ];
  for (const [a, b] of roofWireEdges) {
    addEdge(a, b, { color: wireAccent, dashed: true, dashPattern: [7, 4], width: 1.25 });
  }
  // Subtle roof rafter wire hints on north slope
  for (let t = 1; t <= 4; t++) {
    const f = t / 5;
    const bx = rx0 + (rx1 - rx0) * f;
    const tx = ridgeX0 + (ridgeX1 - ridgeX0) * f;
    addEdge([bx, rEaveY, rzNorth], [tx, rPeakY, ridgeZ], {
      color: 'rgba(160, 67, 43, 0.34)',
      dashed: true,
      dashPattern: [3, 5],
      width: 0.75,
    });
  }

  // Suggested Rear (North) Elevation Fenestration & Main Entry Doorway Wireframes
  // Entry doorway hint (center north wall z = -5.2)
  const addWireRectZ = (cx, y0, y1, halfW, z, color = wireSubtle) => {
    const pts = [
      [cx - halfW, y0, z],
      [cx + halfW, y0, z],
      [cx + halfW, y1, z],
      [cx - halfW, y1, z],
    ];
    for (let i = 0; i < 4; i++) {
      addEdge(pts[i], pts[(i + 1) % 4], { color, dashed: true, dashPattern: [4, 3], width: 0.95 });
    }
    // Center mullion
    addEdge([cx, y0, z], [cx, y1, z], { color: 'rgba(20,46,42,0.24)', dashed: true, dashPattern: [2, 3], width: 0.7 });
  };
  addWireRectZ(-0.6, 0.2, 2.75, 0.95, -5.22, wireAccent); // Main north entry hint
  addWireRectZ(-4.1, 1.0, 2.65, 0.7, -5.22);
  addWireRectZ(2.9, 1.0, 2.65, 0.7, -5.22);
  addWireRectZ(-4.1, 3.9, 5.45, 0.7, -5.22);
  addWireRectZ(-0.6, 3.9, 5.45, 0.75, -5.22);
  addWireRectZ(2.9, 3.9, 5.45, 0.7, -5.22);

  // 6B. North-West Guest Annex / Dependance Wing (Pure Architectural Wireframe)
  // x: -11.6..-6.4, z: -5.4..0.2, y: 0.15..4.15 + pitched wireframe roof up to 5.65
  addWireBox(-11.6, 0.15, -5.4, -6.4, 4.15, 0.2, {
    color: wireInk,
    dashed: true,
    dashPattern: [5, 4],
    width: 1.1,
    fillColor: [160, 67, 43],
    fillAlpha: 0.035,
    skip: { right: true, bottom: true, top: true },
  });
  // Annex gable/pitched roof wireframe
  const aRidgeZ = -2.6;
  const aPeakY = 5.55;
  const annexRoof = [
    [[-12.0, 4.1, -5.7], [-6.4, 4.1, -5.7]],
    [[-12.0, 4.1, 0.5], [-6.4, 4.1, 0.5]],
    [[-12.0, 4.1, -5.7], [-12.0, 4.1, 0.5]],
    [[-11.2, aPeakY, aRidgeZ], [-6.4, aPeakY, aRidgeZ]],
    [[-12.0, 4.1, -5.7], [-11.2, aPeakY, aRidgeZ]],
    [[-12.0, 4.1, 0.5], [-11.2, aPeakY, aRidgeZ]],
  ];
  for (const [a, b] of annexRoof) {
    addEdge(a, b, { color: wireAccent, dashed: true, dashPattern: [6, 4], width: 1.15 });
  }
  // Annex floor slab & suggested window frames
  addEdge([-11.6, 2.35, -5.4], [-6.4, 2.35, -5.4], { color: wireSlab, dashed: true, dashPattern: [3, 4], width: 0.85 });
  addEdge([-11.6, 2.35, 0.2], [-6.4, 2.35, 0.2], { color: wireSlab, dashed: true, dashPattern: [3, 4], width: 0.85 });
  addEdge([-11.6, 2.35, -5.4], [-11.6, 2.35, 0.2], { color: wireSlab, dashed: true, dashPattern: [3, 4], width: 0.85 });
  addWireRectZ(-9.0, 0.85, 2.65, 0.85, 0.22, wireSubtle);
  addWireRectZ(-9.0, 0.85, 2.65, 0.85, -5.42, wireSubtle);

  // 6C. Private Driveway, Entry Court & Parking Bays (Ground-Plane Wireframe, North)
  const py = 0.06;
  const courtPts = [
    [-11.2, py, -6.2],
    [8.8, py, -6.2],
    [8.8, py, -11.4],
    [-11.2, py, -11.4],
  ];
  for (let i = 0; i < 4; i++) {
    addEdge(courtPts[i], courtPts[(i + 1) % 4], {
      color: wireInk,
      dashed: true,
      dashPattern: [7, 5],
      width: 1.1,
    });
  }
  // Entry walkway axis from court to north door
  addEdge([-1.55, py, -6.2], [-1.55, py, -5.2], { color: wireAccent, dashed: true, dashPattern: [4, 3], width: 0.95 });
  addEdge([0.35, py, -6.2], [0.35, py, -5.2], { color: wireAccent, dashed: true, dashPattern: [4, 3], width: 0.95 });

  // 3 Dashed Architectural Parking Bays (x: 0.4..8.0, z: -10.8..-6.9)
  for (let b = 0; b < 3; b++) {
    const bx0 = 0.4 + b * 2.55;
    const bx1 = bx0 + 2.35;
    const bz0 = -10.9;
    const bz1 = -7.0;
    addEdge([bx0, py, bz0], [bx1, py, bz0], { color: wireAccent, dashed: true, dashPattern: [4, 3], width: 0.95 });
    addEdge([bx1, py, bz0], [bx1, py, bz1], { color: wireAccent, dashed: true, dashPattern: [4, 3], width: 0.95 });
    addEdge([bx1, py, bz1], [bx0, py, bz1], { color: wireAccent, dashed: true, dashPattern: [4, 3], width: 0.95 });
    addEdge([bx0, py, bz1], [bx0, py, bz0], { color: wireAccent, dashed: true, dashPattern: [4, 3], width: 0.95 });
    // Diagonal CAD cross inside bay
    addEdge([bx0 + 0.35, py, bz0 + 0.5], [bx1 - 0.35, py, bz1 - 0.5], {
      color: 'rgba(160, 67, 43, 0.25)',
      dashed: true,
      dashPattern: [2, 4],
      width: 0.7,
    });
  }

  // Entry gate pillars (wireframe) on north-west driveway entrance
  addWireBox(-11.4, 0.0, -11.6, -10.7, 1.9, -10.9, {
    color: wireInk,
    dashed: true,
    dashPattern: [3, 3],
    width: 0.95,
    phantomFill: false,
  });
  addWireBox(-6.6, 0.0, -11.6, -5.9, 1.9, -10.9, {
    color: wireInk,
    dashed: true,
    dashPattern: [3, 3],
    width: 0.95,
    phantomFill: false,
  });

  // Ground-plane architectural drafting ticks around baseplate
  addEdge([-16.8, -0.45, -13.6], [16.8, -0.45, -13.6], { color: 'rgba(20,46,42,0.14)', width: 0.75 });
  addEdge([-16.8, -0.45, 18.6], [16.8, -0.45, 18.6], { color: 'rgba(20,46,42,0.14)', width: 0.75 });
  addEdge([-16.8, -0.45, -13.6], [-16.8, -0.45, 18.6], { color: 'rgba(20,46,42,0.14)', width: 0.75 });
  addEdge([16.8, -0.45, -13.6], [16.8, -0.45, 18.6], { color: 'rgba(20,46,42,0.14)', width: 0.75 });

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
  let autoOrbit = !prefersReducedMotion;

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

  // Build scene once
  const scene = buildVillaScene();
  const sunDir = norm3([0.52, 0.76, 0.44]);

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

  // Top row: Legend + Render Mode Toggle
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

  // Bottom row: Viewpoint Presets + Zoom/Orbit Controls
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

  // Create 3D-projected hotspot pin buttons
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
      garden: 'garden',
      'garden & dining': 'garden',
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

  // Pointer Orbit & Inertia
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

    // Gentle auto-orbit when active
    if (autoOrbit && !dragging && !prefersReducedMotion) {
      cam.yawTarget += dt * 0.14;
    }

    // Apply pointer inertia after release
    if (!dragging) {
      if (Math.abs(cam.velYaw) > 0.0002 || Math.abs(cam.velPitch) > 0.0002) {
        cam.yawTarget += cam.velYaw;
        cam.pitchTarget = clamp(cam.pitchTarget + cam.velPitch, MIN_PITCH, MAX_PITCH);
        const damp = Math.pow(0.88, dt * 60);
        cam.velYaw *= damp;
        cam.velPitch *= damp;
      }
    }

    // Smooth camera interpolation
    const ease = 1 - Math.exp(-dt * 8.5);
    cam.yaw += shortestAngleDelta(cam.yaw, cam.yawTarget) * ease;
    cam.pitch += (cam.pitchTarget - cam.pitch) * ease;
    cam.zoom += (cam.zoomTarget - cam.zoom) * ease;
    cam.target[0] += (cam.targetGoal[0] - cam.target[0]) * ease;
    cam.target[1] += (cam.targetGoal[1] - cam.target[1]) * ease;
    cam.target[2] += (cam.targetGoal[2] - cam.target[2]) * ease;

    // Camera basis
    const camDist = 38.0;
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

    // Clear canvas & draw subtle architectural drafting grid backdrop
    ctx.clearRect(0, 0, width, height);
    drawStudioBackdrop(ctx, width, height, renderMode === 'wireframe');

    const fullWire = renderMode === 'wireframe';
    const drawList = [];

    // 1. Collect solid & phantom wireframe faces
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

      const avgZ = zSum / proj.length - f.bias;
      drawList.push({
        kind: 'face',
        z: avgZ,
        face: f,
        proj,
        facing,
      });
    }

    // 2. Collect infinity pool water panel (with animated caustic shimmer)
    for (const wp of scene.waterPanels) {
      const proj = wp.pts.map(project);
      if (proj.some((p) => !p)) continue;
      const avgZ = proj.reduce((acc, p) => acc + p.z, 0) / proj.length - 0.04;
      drawList.push({
        kind: 'water',
        z: avgZ,
        panel: wp,
        proj,
      });
    }

    // 3. Collect architectural wireframe & detail edges
    for (const edge of scene.edges) {
      const a = project(edge.p0);
      const b = project(edge.p1);
      if (!a || !b) continue;
      const avgZ = (a.z + b.z) * 0.5 - edge.bias;
      drawList.push({
        kind: 'edge',
        z: avgZ,
        edge,
        a,
        b,
      });
    }

    // Painter's depth sort (farthest first)
    drawList.sort((a, b) => b.z - a.z);

    // Draw sorted primitives
    const waterPhase = prefersReducedMotion ? 0 : now * 0.0014;
    for (const item of drawList) {
      if (item.kind === 'face') {
        const f = item.face;
        ctx.beginPath();
        ctx.moveTo(item.proj[0].x, item.proj[0].y);
        for (let i = 1; i < item.proj.length; i++) {
          ctx.lineTo(item.proj[i].x, item.proj[i].y);
        }
        ctx.closePath();

        if (f.wireframeVolume) {
          ctx.fillStyle = `rgba(${f.color[0]},${f.color[1]},${f.color[2]},${fullWire ? f.alpha * 0.6 : f.alpha})`;
          ctx.fill();
        } else if (fullWire) {
          // Blueprint wireframe mode for all verified solid faces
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
          // Lambertian directional sun + warm sky hemisphere + AO
          const ndl = Math.max(0, dot3(f.normal, sunDir));
          const sky = 0.5 + 0.5 * f.normal[1];
          const shade = (0.58 + 0.34 * ndl + 0.14 * sky) * f.ao;
          const warm = ndl * 0.65;
          ctx.fillStyle = shadeRGB(f.color, shade, warm);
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
          ctx.fillStyle = 'rgba(46, 146, 168, 0.14)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(46, 146, 168, 0.78)';
          ctx.lineWidth = 1.1;
          ctx.setLineDash([5, 3]);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          const grad = ctx.createLinearGradient(p[3].x, p[3].y, p[0].x, p[0].y);
          grad.addColorStop(0, '#2a8fa6');
          grad.addColorStop(0.55, '#3da8be');
          grad.addColorStop(1, '#55bfd1');
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(20, 46, 42, 0.28)';
          ctx.lineWidth = 0.85;
          ctx.stroke();

          // Subtle animated water caustic shimmer ribbons
          ctx.save();
          ctx.clip();
          const { x0, x1, z0, z1, y } = item.panel.bounds;
          ctx.lineCap = 'round';
          for (let r = 0; r < 6; r++) {
            const frac = (r + 0.5) / 6;
            const zBase = z0 + (z1 - z0) * frac;
            const drift = Math.sin(waterPhase + r * 1.35) * 0.28;
            const xStart = x0 + 0.6 + ((r * 1.9) % 3.2) + drift;
            const xEnd = Math.min(x1 - 0.5, xStart + 2.8 + Math.cos(waterPhase * 0.8 + r) * 0.5);
            const pa = project([xStart, y + 0.01, zBase]);
            const pb = project([xEnd, y + 0.01, zBase + Math.sin(waterPhase + r) * 0.12]);
            if (pa && pb) {
              ctx.beginPath();
              ctx.moveTo(pa.x, pa.y);
              ctx.lineTo(pb.x, pb.y);
              ctx.strokeStyle = `rgba(244, 252, 255, ${0.24 + 0.12 * Math.sin(waterPhase * 1.4 + r)})`;
              ctx.lineWidth = 1.6;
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

    // 4. Draw subtle 3D compass labels on the architectural baseplate
    const compassStr = getStrings().compass;
    const compassPts = [
      [compassStr.n, [0, -0.35, -14.8]],
      [compassStr.s, [0, -4.6, 19.3]],
      [compassStr.e, [18.0, -0.35, 1.5]],
      [compassStr.w, [-18.0, -0.35, 1.5]],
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

    // 5. Update 3D-projected HTML Hotspot Pins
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
      // Subtle depth opacity for pins on the far side of the model
      const isFar = pr.z > camDist + 4.8 && activeHotspotId !== hs.id;
      pin.classList.toggle('is-occluded', isFar);
    }
  }

  function drawStudioBackdrop(context, w, h, blueprint) {
    // Architectural drafting paper subtle grid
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
