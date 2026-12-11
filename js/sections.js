/**
 * Villa with a View — Content, Photo Gallery, Reviews & Social / Events Module
 * Longone al Segrino, Lake Como, Italy
 */

import { SITE_CONFIG } from './config.js';

const SUPPORTED_LOCALES = ['en', 'it', 'fr', 'de'];

const PALETTE_TONES = {
  forest: {
    bg: '#142e2a',
    ink: '#f6f3e8',
    badgeBg: 'rgba(246, 243, 232, 0.16)',
    accent: '#e3f081',
  },
  linen: {
    bg: '#e8e5d8',
    ink: '#142e2a',
    badgeBg: 'rgba(20, 46, 42, 0.1)',
    accent: '#a0432b',
  },
  sage: {
    bg: '#d5dfcc',
    ink: '#142e2a',
    badgeBg: 'rgba(20, 46, 42, 0.1)',
    accent: '#26463c',
  },
  sand: {
    bg: '#e9d7be',
    ink: '#142e2a',
    badgeBg: 'rgba(20, 46, 42, 0.1)',
    accent: '#a0432b',
  },
  mist: {
    bg: '#d8e1ec',
    ink: '#142e2a',
    badgeBg: 'rgba(20, 46, 42, 0.1)',
    accent: '#233b58',
  },
};

const I18N = {
  en: {
    gallery: {
      previewsHeading: 'Featured visuals · Ready to explore',
      filterLabel: 'Filter gallery by category',
      categories: {
        all: 'All',
        pool: 'Pool & Views',
        interiors: 'Interiors',
        bedrooms: 'Bedrooms',
        gardens: 'Gardens',
        lakes: 'Lake Como',
      },
      comingSoon: 'Photo coming soon',
      slotLabel: 'Slot',
      close: 'Close lightbox',
      prev: 'Previous photo',
      next: 'Next photo',
      empty: 'No photographs in this category yet.',
    },
    google: {
      ratingSuffix: '/ 5.0',
      reviewsLabel: 'verified guest reviews',
      viewGoogle: 'View Google Page ↗',
      directions: 'Directions on Google Maps ↗',
      writeReview: 'Write a Review ↗',
      starsLabel: '5 out of 5 stars',
      verifiedStay: 'Verified stay',
    },
    instagram: {
      igTitle: '@villa_with_a_view',
      igSubtitle: 'Golden-hour swims, morning espresso over Lago del Segrino, and long dinners under the pergola.',
      followBtn: 'Follow @villa_with_a_view on Instagram ↗',
      tagBtn: 'Tag #VillaWithAView',
      tagCopied: 'Copied #VillaWithAView',
      eventsHeading: 'What’s On Around the Lakes',
      eventsFilterLabel: 'Filter events by season',
      seasons: {
        all: 'All Seasons',
        spring: 'Spring',
        summer: 'Summer',
        autumn: 'Autumn',
        winter: 'Winter',
      },
      showOnMap: 'Show on 3D Map →',
      noEvents: 'No seasonal events match this filter.',
    },
  },
  it: {
    gallery: {
      previewsHeading: 'Anteprime visive · Subito disponibili',
      filterLabel: 'Filtra la galleria per categoria',
      categories: {
        all: 'Tutte',
        pool: 'Piscina & Viste',
        interiors: 'Interni',
        bedrooms: 'Camere',
        gardens: 'Giardini',
        lakes: 'Lago di Como',
      },
      comingSoon: 'Foto in arrivo',
      slotLabel: 'Scatto',
      close: 'Chiudi galleria',
      prev: 'Foto precedente',
      next: 'Foto successiva',
      empty: 'Nessuna fotografia in questa categoria.',
    },
    google: {
      ratingSuffix: '/ 5,0',
      reviewsLabel: 'recensioni verificate',
      viewGoogle: 'Pagina Google ↗',
      directions: 'Indicazioni su Google Maps ↗',
      writeReview: 'Scrivi una recensione ↗',
      starsLabel: '5 stelle su 5',
      verifiedStay: 'Soggiorno verificato',
    },
    instagram: {
      igTitle: '@villa_with_a_view',
      igSubtitle: 'Bagni al tramonto, caffè del mattino sul Lago del Segrino e lunghe tavolate sotto il pergolato.',
      followBtn: 'Segui @villa_with_a_view su Instagram ↗',
      tagBtn: 'Tagga #VillaWithAView',
      tagCopied: 'Copiato #VillaWithAView',
      eventsHeading: 'Cosa succede intorno ai laghi',
      eventsFilterLabel: 'Filtra gli eventi per stagione',
      seasons: {
        all: 'Tutte le stagioni',
        spring: 'Primavera',
        summer: 'Estate',
        autumn: 'Autunno',
        winter: 'Inverno',
      },
      showOnMap: 'Mostra sulla mappa 3D →',
      noEvents: 'Nessun evento per questa stagione.',
    },
  },
  fr: {
    gallery: {
      previewsHeading: 'Aperçus visuels · Déjà disponibles',
      filterLabel: 'Filtrer la galerie par catégorie',
      categories: {
        all: 'Toutes',
        pool: 'Piscine & Vues',
        interiors: 'Intérieurs',
        bedrooms: 'Chambres',
        gardens: 'Jardins',
        lakes: 'Lac de Côme',
      },
      comingSoon: 'Photo bientôt disponible',
      slotLabel: 'Vue',
      close: 'Fermer la visionneuse',
      prev: 'Photo précédente',
      next: 'Photo suivante',
      empty: 'Aucune photographie dans cette catégorie.',
    },
    google: {
      ratingSuffix: '/ 5,0',
      reviewsLabel: 'avis vérifiés',
      viewGoogle: 'Voir la page Google ↗',
      directions: 'Itinéraire Google Maps ↗',
      writeReview: 'Rédiger un avis ↗',
      starsLabel: '5 étoiles sur 5',
      verifiedStay: 'Séjour vérifié',
    },
    instagram: {
      igTitle: '@villa_with_a_view',
      igSubtitle: 'Bains au coucher du soleil, espresso face au lac du Segrino et grandes tablées sous la pergola.',
      followBtn: 'Suivre @villa_with_a_view sur Instagram ↗',
      tagBtn: 'Taguer #VillaWithAView',
      tagCopied: '#VillaWithAView copié',
      eventsHeading: 'À voir autour des lacs',
      eventsFilterLabel: 'Filtrer les événements par saison',
      seasons: {
        all: 'Toutes saisons',
        spring: 'Printemps',
        summer: 'Été',
        autumn: 'Automne',
        winter: 'Hiver',
      },
      showOnMap: 'Voir sur la carte 3D →',
      noEvents: 'Aucun événement pour cette saison.',
    },
  },
  de: {
    gallery: {
      previewsHeading: 'Sofort verfügbar · Ausgewählte Ansichten',
      filterLabel: 'Galerie nach Kategorie filtern',
      categories: {
        all: 'Alle',
        pool: 'Pool & Ausblick',
        interiors: 'Innenräume',
        bedrooms: 'Schlafzimmer',
        gardens: 'Gärten',
        lakes: 'Comer See',
      },
      comingSoon: 'Foto folgt in Kürze',
      slotLabel: 'Motiv',
      close: 'Lightbox schließen',
      prev: 'Vorheriges Foto',
      next: 'Nächstes Foto',
      empty: 'In dieser Kategorie gibt es noch keine Fotos.',
    },
    google: {
      ratingSuffix: '/ 5,0',
      reviewsLabel: 'verifizierte Bewertungen',
      viewGoogle: 'Google-Seite ansehen ↗',
      directions: 'Route auf Google Maps ↗',
      writeReview: 'Bewertung schreiben ↗',
      starsLabel: '5 von 5 Sternen',
      verifiedStay: 'Verifizierter Aufenthalt',
    },
    instagram: {
      igTitle: '@villa_with_a_view',
      igSubtitle: 'Abendschwimmen im goldenen Licht, Espresso über dem Lago del Segrino und lange Tafeln unter der Pergola.',
      followBtn: '@villa_with_a_view auf Instagram folgen ↗',
      tagBtn: '#VillaWithAView markieren',
      tagCopied: '#VillaWithAView kopiert',
      eventsHeading: 'Veranstaltungen rund um die Seen',
      eventsFilterLabel: 'Veranstaltungen nach Jahreszeit filtern',
      seasons: {
        all: 'Alle Jahreszeiten',
        spring: 'Frühling',
        summer: 'Sommer',
        autumn: 'Herbst',
        winter: 'Winter',
      },
      showOnMap: 'Auf 3D-Karte zeigen →',
      noEvents: 'Für diese Jahreszeit sind keine Termine hinterlegt.',
    },
  },
};

const GALLERY_SLOTS = [
  {
    id: 'slot-01',
    slot: '01',
    category: 'pool',
    featured: true,
    src: 'https://a0.muscache.com/im/pictures/miso/Hosting-31345194/original/841d3ee9-1bd0-4ed9-96e7-5400aa02cbc7.jpeg',
    expectedPath: 'airbnb/infinity-pool.jpg',
    tone: 'forest',
    motif: 'horizon',
    title: {
      en: 'Heated Infinity Pool Overlooking the Hills',
      it: 'Piscina a sfioro riscaldata sulle colline',
      fr: 'Piscine à débordement chauffée face aux collines',
      de: 'Beheizter Infinity-Pool mit Hügelblick',
    },
    description: {
      en: 'Private infinity pool above Longone al Segrino with sun loungers, views toward Cornizzolo, and all-day sunshine.',
      it: 'Piscina privata a sfioro sopra Longone al Segrino con lettini, vista sul Cornizzolo e sole tutto il giorno.',
      fr: 'Piscine privée à débordement sur les hauteurs de Longone al Segrino, bains de soleil et vue vers le Cornizzolo.',
      de: 'Privater Infinity-Pool oberhalb von Longone al Segrino mit Sonnenliegen und weitem Blick zum Monte Cornizzolo.',
    },
  },
  {
    id: 'slot-02',
    slot: '02',
    category: 'gardens',
    src: 'assets/photos/02-terrace-dining.jpg',
    expectedPath: 'assets/photos/02-terrace-dining.jpg',
    tone: 'sand',
    motif: 'arch',
    title: {
      en: 'Al Fresco Terrace Dining Table',
      it: 'Tavola all’aperto in terrazza',
      fr: 'Grande table en terrasse pour dîner dehors',
      de: 'Esstisch auf der Außenterrasse',
    },
    description: {
      en: 'Long dining table shaded by stone arches for family lunches, aperitivo, and private-chef dinners.',
      it: 'Lunga tavolata riparata dagli archi in pietra per pranzi in famiglia, aperitivi e cene con chef privato.',
      fr: 'Grande tablée abritée sous les arcades en pierre pour les déjeuners en famille, l’apéritif et les dîners privés.',
      de: 'Lange Tafel im Schutz der Steinbögen für Familienessen, Aperitivo und Abende mit Privatkoch.',
    },
  },
  {
    id: 'slot-03',
    slot: '03',
    category: 'interiors',
    src: 'assets/photos/03-living-room.jpg',
    expectedPath: 'assets/photos/03-living-room.jpg',
    tone: 'linen',
    motif: 'interior',
    title: {
      en: 'Main Salon, Fireplace & Piano',
      it: 'Salone principale con camino e pianoforte',
      fr: 'Grand salon avec cheminée et piano',
      de: 'Hauptsalon mit Kamin und Klavier',
    },
    description: {
      en: 'Generous gathering salon with stone hearth, piano, guitar, and French doors opening onto the terrace.',
      it: 'Ampio salone conviviale con camino in pietra, pianoforte, chitarra e porte-finestre sulla terrazza.',
      fr: 'Vaste salon avec cheminée en pierre, piano, guitare et portes-fenêtres ouvrant sur la terrasse.',
      de: 'Großzügiger Wohnbereich mit Steinkamin, Klavier, Gitarre und Fenstertüren zur Terrasse.',
    },
  },
  {
    id: 'slot-04',
    slot: '04',
    category: 'bedrooms',
    src: 'assets/photos/04-master-suite.jpg',
    expectedPath: 'assets/photos/04-master-suite.jpg',
    tone: 'mist',
    motif: 'window',
    title: {
      en: 'Master Suite with Valley Balcony',
      it: 'Suite padronale con balcone sulla valle',
      fr: 'Suite principale avec balcon sur la vallée',
      de: 'Hauptsuite mit Talbalkon',
    },
    description: {
      en: 'Air-conditioned primary bedroom bathed in morning light with private balcony and tranquil views across the valley.',
      it: 'Camera padronale climatizzata illuminata dalla luce del mattino, con balcone privato e vista sulla valle.',
      fr: 'Chambre principale climatisée baignée de lumière matinale, dotée d’un balcon privé sur la vallée.',
      de: 'Klimatisiertes Hauptschlafzimmer im Morgenlicht mit eigenem Balkon und ruhigem Blick ins Tal.',
    },
  },
  {
    id: 'slot-05',
    slot: '05',
    category: 'interiors',
    src: 'assets/photos/05-kitchen.jpg',
    expectedPath: 'assets/photos/05-kitchen.jpg',
    tone: 'sage',
    motif: 'interior',
    title: {
      en: 'Country Kitchen & Espresso Bar',
      it: 'Cucina attrezzata e angolo caffè',
      fr: 'Cuisine équipée et coin espresso',
      de: 'Landhausküche & Espressobar',
    },
    description: {
      en: 'Fully equipped kitchen built for group cooking, complete with dishwashers, espresso station, and market prep island.',
      it: 'Cucina attrezzata per cucinare in gruppo, con lavastoviglie, angolo caffè espresso e ampio piano di lavoro.',
      fr: 'Cuisine pensée pour cuisiner à plusieurs, avec lave-vaisselle, coin espresso et grand plan de travail.',
      de: 'Voll ausgestattete Gruppenküche mit Geschirrspüler, Espressostation und viel Platz für Markt-Einkäufe.',
    },
  },
  {
    id: 'slot-06',
    slot: '06',
    category: 'gardens',
    src: 'assets/photos/06-garden-olive-trees.jpg',
    expectedPath: 'assets/photos/06-garden-olive-trees.jpg',
    tone: 'sage',
    motif: 'botanical',
    title: {
      en: 'Terraced Olive Trees & Lawn',
      it: 'Giardino terrazzato con ulivi',
      fr: 'Jardin en restanques et oliviers',
      de: 'Terrassierter Garten mit Olivenbäumen',
    },
    description: {
      en: 'Enclosed hillside garden with mature olive trees, lawn for outdoor games, and stone barbecue corner.',
      it: 'Giardino collinare recintato con ulivi maturi, prato per giocare all’aperto e zona barbecue in pietra.',
      fr: 'Jardin clos sur la colline planté d’oliviers, pelouse soignée et coin barbecue en pierre.',
      de: 'Eingefriedeter Hanggarten mit alten Olivenbäumen, Rasenfläche für Spiele und Grillplatz.',
    },
  },
  {
    id: 'slot-07',
    slot: '07',
    category: 'lakes',
    src: 'assets/photos/07-lake-segrino-view.jpg',
    expectedPath: 'assets/photos/07-lake-segrino-view.jpg',
    tone: 'mist',
    motif: 'horizon',
    title: {
      en: 'Morning Light Over Lago del Segrino',
      it: 'Luce del mattino sul Lago del Segrino',
      fr: 'Lumière du matin sur le lac du Segrino',
      de: 'Morgenlicht über dem Lago del Segrino',
    },
    description: {
      en: 'The protected emerald glacial lake just below the villa, circled by a traffic-free 5 km walking and cycling path.',
      it: 'Il lago glaciale protetto proprio sotto la villa, circondato da un percorso pedonale e ciclabile di 5 km.',
      fr: 'Le lac glaciaire protégé juste en contrebas de la villa, bordé d’une boucle piétonne et cyclable de 5 km.',
      de: 'Der geschützte smaragdgrüne Gletschersee unterhalb der Villa mit seinem autofreien 5-km-Rundweg.',
    },
  },
  {
    id: 'slot-08',
    slot: '08',
    category: 'bedrooms',
    src: 'assets/photos/08-guest-bedroom.jpg',
    expectedPath: 'assets/photos/08-guest-bedroom.jpg',
    tone: 'sand',
    motif: 'window',
    title: {
      en: 'Linen-Dressed Guest Bedroom',
      it: 'Camera degli ospiti con dettagli in lino',
      fr: 'Chambre d’amis aux tonalités de lin',
      de: 'Gästezimmer in ruhigen Leinentönen',
    },
    description: {
      en: 'Calm, airy guest bedroom with crisp Italian linens, warm timber accents, and views into the greenery.',
      it: 'Camera luminosa e silenziosa con biancheria italiana, dettagli in legno caldo e affaccio sul verde.',
      fr: 'Chambre calme et lumineuse avec linge italien, boiseries chaleureuses et vue sur la verdure.',
      de: 'Ruhiges, luftiges Gästezimmer mit italienischer Bettwäsche, warmen Holzakzenten und Blick ins Grüne.',
    },
  },
  {
    id: 'slot-09',
    slot: '09',
    category: 'pool',
    src: 'assets/photos/09-pool-sunset.jpg',
    expectedPath: 'assets/photos/09-pool-sunset.jpg',
    tone: 'forest',
    motif: 'horizon',
    title: {
      en: 'Poolside Dusk & Aperitivo Hour',
      it: 'Tramonto a bordo piscina per l’aperitivo',
      fr: 'Crépuscule et apéritif au bord de la piscine',
      de: 'Poolterrasse zur blauen Stunde',
    },
    description: {
      en: 'Warm evening glow across the pool deck as dusk settles over the Prealps and Lombardy hills.',
      it: 'Luce dorata della sera sul bordo piscina mentre il crepuscolo avvolge le Prealpi e le colline.',
      fr: 'Douce lueur du soir sur la plage de la piscine tandis que les Préalpes s’illuminent au crépuscule.',
      de: 'Warmes Abendlicht über der Poolterrasse, wenn die Dämmerung über die Voralpen zieht.',
    },
  },
  {
    id: 'slot-10',
    slot: '10',
    category: 'gardens',
    src: 'assets/photos/10-pergola-breakfast.jpg',
    expectedPath: 'assets/photos/10-pergola-breakfast.jpg',
    tone: 'linen',
    motif: 'arch',
    title: {
      en: 'Breakfast Under the Pergola',
      it: 'Colazione sotto il pergolato',
      fr: 'Petit déjeuner sous la pergola',
      de: 'Frühstück unter der Pergola',
    },
    description: {
      en: 'Fresh brioche from Pasticceria Roda, seasonal fruit, and coffee served outdoors before a day on the water.',
      it: 'Brioche fresche di Pasticceria Roda, frutta di stagione e caffè serviti all’aperto prima di scendere al lago.',
      fr: 'Viennoiseries de la Pasticceria Roda, fruits de saison et café servis au grand air avant de partir sur l’eau.',
      de: 'Frisches Gebäck von Roda, saisonales Obst und Kaffee im Freien vor dem Ausflug an den See.',
    },
  },
  {
    id: 'slot-11',
    slot: '11',
    category: 'bedrooms',
    src: 'assets/photos/11-bathroom-spa.jpg',
    expectedPath: 'assets/photos/11-bathroom-spa.jpg',
    tone: 'mist',
    motif: 'interior',
    title: {
      en: 'Travertine Bath & Rain Shower',
      it: 'Bagno in travertino e doccia a pioggia',
      fr: 'Salle de bain en travertin et douche pluie',
      de: 'Travertin-Bad mit Regendusche',
    },
    description: {
      en: 'One of four bathrooms finished in natural stone with walk-in rain showers and plush cotton towels.',
      it: 'Uno dei quattro bagni rifiniti in pietra naturale con ampie docce a pioggia e morbidi asciugamani.',
      fr: 'L’une des quatre salles de bain en pierre naturelle avec douche à l’italienne et linge épais.',
      de: 'Eines von vier Bädern aus Naturstein mit begehbarer Regendusche und flauschigen Handtüchern.',
    },
  },
  {
    id: 'slot-12',
    slot: '12',
    category: 'lakes',
    featured: true,
    src: 'assets/photos/12-lake-como-bellagio.jpg',
    expectedPath: 'assets/photos/12-lake-como-bellagio.jpg',
    tone: 'forest',
    motif: 'horizon',
    title: {
      en: 'Bellagio & the Central Lake Shore',
      it: 'Bellagio e il centro del Lago di Como',
      fr: 'Bellagio et le cœur du lac de Côme',
      de: 'Bellagio & die Seemitte des Comer Sees',
    },
    description: {
      en: 'Only 25 minutes north: cobbled lanes, Villa Melzi gardens, and ferry crossings to Varenna and Menaggio.',
      it: 'A soli 25 minuti verso nord: vicoli acciottolati, giardini di Villa Melzi e battelli per Varenna e Menaggio.',
      fr: 'À seulement 25 minutes au nord : ruelles pavées, jardins de la Villa Melzi et ferries vers Varenna.',
      de: 'Nur 25 Minuten nördlich: Kopfsteinpflastergassen, die Gärten der Villa Melzi und Fähren nach Varenna.',
    },
  },
];

const FEATURED_PREVIEWS = [
  {
    id: 'preview-panorama',
    slot: '01A',
    category: 'lakes',
    src: 'assets/images/hero-panorama.jpg',
    tone: 'forest',
    motif: 'horizon',
    title: {
      en: 'Longone & Prealpine Panorama',
      it: 'Panorama di Longone e delle Prealpi',
      fr: 'Panorama sur Longone et les Préalpes',
      de: 'Panorama auf Longone und die Voralpen',
    },
    description: {
      en: 'Sweeping Lombardy hillside view uniting Lago del Segrino, Lago di Pusiano, and the peaks toward Lake Como.',
      it: 'Ampia vista sulle colline lombarde tra il Lago del Segrino, Pusiano e le vette verso il Lario.',
      fr: 'Vue panoramique sur les collines lombardes, entre les lacs du Segrino, de Pusiano et le lac de Côme.',
      de: 'Weiter Blick über die lombardischen Hügel zwischen Lago del Segrino, Pusiano und den Gipfeln am Comer See.',
    },
  },
  {
    id: 'preview-terrace',
    slot: '01B',
    category: 'pool',
    src: 'https://a0.muscache.com/im/pictures/miso/Hosting-31345194/original/326ffc52-c6b4-46b2-a3b1-f69db9b9037b.jpeg',
    tone: 'sand',
    motif: 'arch',
    title: {
      en: 'Outdoor Pool Deck & Stone Terrace',
      it: 'Terrazza in pietra e solarium piscina',
      fr: 'Terrasse en pierre et solarium piscine',
      de: 'Sonnendeck & Steinterrasse am Pool',
    },
    description: {
      en: 'Directly connected to the main living level so your group flows effortlessly between pool, shade, and table.',
      it: 'Collegata direttamente al piano giorno per passare con naturalezza tra piscina, ombra e tavola.',
      fr: 'De plain-pied avec le salon pour passer aisément de la piscine à l’ombre de la terrasse.',
      de: 'Direkt an die Wohnebene angebunden für fließende Übergänge zwischen Pool, Schatten und Esstisch.',
    },
  },
  {
    id: 'preview-chef',
    slot: '01C',
    category: 'interiors',
    src: 'https://images.unsplash.com/photo-1750943082640-66f9fd0a4608?auto=format&fit=crop&w=1000&q=82',
    tone: 'linen',
    motif: 'interior',
    title: {
      en: 'Private Chef Supper · Editorial Preview',
      it: 'Cena con chef privato · Anteprima editoriale',
      fr: 'Dîner avec chef privé · Aperçu éditorial',
      de: 'Privatkoch-Abend · Redaktionelle Vorschau',
    },
    description: {
      en: 'Bespoke seasonal menus prepared in the villa kitchen and served under the stars — arranged on request with Barbara.',
      it: 'Menu stagionali preparati nella cucina della villa e serviti sotto le stelle, organizzati su richiesta con Barbara.',
      fr: 'Menus de saison préparés dans la cuisine de la villa et servis sous les étoiles, organisés avec Barbara.',
      de: 'Saisonale Menüs, frisch in der Villaküche zubereitet und auf Wunsch mit Barbara arrangiert.',
    },
  },
];

const FALLBACK_REVIEWS = [
  {
    id: 'rev-1',
    source: 'Google',
    rating: 5,
    author: 'Marco',
    origin: { en: 'Milan, Italy', it: 'Milano, Italia', fr: 'Milan, Italie', de: 'Mailand, Italien' },
    date: { en: 'September 2025', it: 'Settembre 2025', fr: 'Septembre 2025', de: 'September 2025' },
    quote: {
      en: 'Villa with a View gave our extended family a dream week. Having the heated infinity pool warmed ahead of our arrival made morning swims magical, and Barbara’s tips for Bellagio and Pusiano were spot on.',
      it: 'Villa with a View ha regalato alla nostra famiglia una settimana da sogno. Trovare la piscina a sfioro già riscaldata all’arrivo è stato meraviglioso, e i consigli di Barbara su Bellagio e Pusiano impeccabili.',
      fr: 'Villa with a View a offert à toute notre famille une semaine de rêve. Avoir la piscine à débordement chauffée dès notre arrivée a été magique, et les conseils de Barbara pour Bellagio étaient parfaits.',
      de: 'Die Villa with a View hat unserer Familie eine Traumwoche beschert. Der vor Anreise beheizte Infinity-Pool war ein Highlight, und Barbaras Tipps für Bellagio und Pusiano waren goldwert.',
    },
  },
  {
    id: 'rev-2',
    source: 'Airbnb',
    rating: 5,
    author: 'Charlotte',
    origin: { en: 'London, UK', it: 'Londra, Regno Unito', fr: 'Londres, Royaume-Uni', de: 'London, Großbritannien' },
    date: { en: 'August 2025', it: 'Agosto 2025', fr: 'Août 2025', de: 'August 2025' },
    quote: {
      en: 'Quiet hills above Longone al Segrino yet so easy to reach Lake Como, Lecco, and Varenna ferries. Barbara greeted us warmly, arranged a private chef dinner in the garden, and replied within minutes all week.',
      it: 'Colline silenziose sopra Longone al Segrino ma comodissime per raggiungere il Lago di Como, Lecco e i battelli di Varenna. Barbara ci ha accolti con calore e ha organizzato una cena indimenticabile in giardino.',
      fr: 'Des collines paisibles au-dessus de Longone al Segrino tout en restant proches de Côme, Lecco et des ferries de Varenna. Barbara nous a accueillis chaleureusement et a organisé un dîner privé mémorable.',
      de: 'Ruhige Hügellage über Longone al Segrino und dennoch ganz nah am Comer See, Lecco und den Fähren ab Varenna. Barbara empfing uns herzlich und organisierte ein wunderbares Privatdinner im Garten.',
    },
  },
  {
    id: 'rev-3',
    source: 'Google',
    rating: 5,
    author: 'Sophie',
    origin: { en: 'Lyon, France', it: 'Lione, Francia', fr: 'Lyon, France', de: 'Lyon, Frankreich' },
    date: { en: 'July 2025', it: 'Luglio 2025', fr: 'Juillet 2025', de: 'Juli 2025' },
    quote: {
      en: 'We were ten friends celebrating a 40th birthday. Plenty of privacy across the bedrooms, spotless bathrooms, and walking down to Lago del Segrino for morning coffee at Roda quickly became our daily ritual.',
      it: 'Eravamo dieci amici per un quarantesimo compleanno. Grande privacy nelle camere, bagni impeccabili e la passeggiata mattutina al Lago del Segrino per il caffè da Roda è diventata il nostro rito quotidiano.',
      fr: 'Nous étions dix amis pour fêter un 40e anniversaire. De beaux espaces pour chacun, des salles de bain impeccables et le café du matin chez Roda après le tour du Segrino est vite devenu notre rituel.',
      de: 'Wir waren zehn Freunde zum 40. Geburtstag. Viel Privatsphäre in den Schlafzimmern, makellose Bäder und der morgendliche Spaziergang zum Lago del Segrino samt Kaffee bei Roda wurden sofort unser Ritual.',
    },
  },
  {
    id: 'rev-4',
    source: 'Google',
    rating: 5,
    author: 'Thomas',
    origin: { en: 'Munich, Germany', it: 'Monaco, Germania', fr: 'Munich, Allemagne', de: 'München, Deutschland' },
    date: { en: 'October 2025', it: 'Ottobre 2025', fr: 'Octobre 2025', de: 'Oktober 2025' },
    quote: {
      en: 'Autumn colors in the Corni di Canzo and chestnut forests were unforgettable. Returning to the heated infinity pool and fireplace in the evening felt like having our own private Lombardy estate.',
      it: 'I colori autunnali sui Corni di Canzo e nei castagneti erano indimenticabili. Tornare la sera tra piscina riscaldata e camino ci ha fatto sentire in una tenuta privata tutta nostra.',
      fr: 'Les couleurs d’automne aux Corni di Canzo étaient superbes. Retrouver la piscine chauffée et la cheminée le soir donnait le sentiment d’avoir un domaine privé rien que pour nous.',
      de: 'Die Herbstfarben rund um die Corni di Canzo waren unvergesslich. Abends in den beheizten Infinity-Pool und ans Kaminfeuer zurückzukehren, fühlte sich an wie ein eigenes Anwesen in der Lombardei.',
    },
  },
  {
    id: 'rev-5',
    source: 'Airbnb',
    rating: 5,
    author: 'Giulia',
    origin: { en: 'Zurich, Switzerland', it: 'Zurigo, Svizzera', fr: 'Zurich, Suisse', de: 'Zürich, Schweiz' },
    date: { en: 'June 2025', it: 'Giugno 2025', fr: 'Juin 2025', de: 'Juni 2025' },
    quote: {
      en: 'Spotlessly clean, thoughtfully stocked kitchen, and breathtaking serenity away from the crowded lakefront towns — yet Bellagio and Lecco are right around the corner whenever you want ferry hopping.',
      it: 'Pulizia impeccabile, cucina fornita di tutto e una quiete rigenerante lontano dalla folla, restando a pochi minuti da Bellagio e Lecco per le gite in battello.',
      fr: 'Propreté irréprochable, cuisine très bien équipée et vraie sérénité loin de la foule, tout en rejoignant Bellagio et Lecco très facilement en voiture ou en bateau.',
      de: 'Makellos sauber, bestens ausgestattete Küche und wohltuende Ruhe abseits des Trubels – dabei sind Bellagio und Lecco für Bootstouren im Nu erreichbar.',
    },
  },
  {
    id: 'rev-6',
    source: 'Google',
    rating: 5,
    author: 'Hendrik',
    origin: { en: 'Amsterdam, Netherlands', it: 'Amsterdam, Paesi Bassi', fr: 'Amsterdam, Pays-Bas', de: 'Amsterdam, Niederlande' },
    date: { en: 'May 2025', it: 'Maggio 2025', fr: 'Mai 2025', de: 'Mai 2025' },
    quote: {
      en: 'Barbara made everything effortless from check-in to boat rental advice in Lecco. Waking up to birdsong over Longone al Segrino with croissants on the terrace is something we already miss.',
      it: 'Barbara ha reso tutto semplice, dal check-in ai consigli per noleggiare una barca a Lecco. Svegliarsi con il canto degli uccelli su Longone al Segrino ci manca già.',
      fr: 'Barbara a tout facilité, de l’arrivée aux conseils de location de bateau à Lecco. Se réveiller au chant des oiseaux sur Longone al Segrino nous manque déjà.',
      de: 'Barbara hat alles mühelos organisiert, vom Check-in bis zur Bootsmiete in Lecco. Das Aufwachen mit Vogelgezwitscher über Longone al Segrino vermissen wir jetzt schon.',
    },
  },
];

const FALLBACK_INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: 'https://a0.muscache.com/im/pictures/miso/Hosting-31345194/original/841d3ee9-1bd0-4ed9-96e7-5400aa02cbc7.jpeg',
    likes: 184,
    date: { en: '2 days ago', it: '2 giorni fa', fr: 'Il y a 2 jours', de: 'Vor 2 Tagen' },
    caption: {
      en: 'First light across the infinity pool in Longone al Segrino. Quiet mornings before the lakes wake.',
      it: 'Prima luce sulla piscina a sfioro a Longone al Segrino. Mattine silenziose prima che i laghi si sveglino.',
      fr: 'Première lueur sur la piscine à débordement à Longone al Segrino. Matins paisibles avant l’éveil des lacs.',
      de: 'Erstes Morgenlicht am Infinity-Pool in Longone al Segrino. Stille Stunden, bevor die Seen erwachen.',
    },
    tone: 'forest',
  },
  {
    id: 'ig-2',
    image: 'assets/images/season-spring.jpg',
    likes: 142,
    date: { en: '1 week ago', it: '1 settimana fa', fr: 'Il y a 1 sem.', de: 'Vor 1 Woche' },
    caption: {
      en: 'Spring blossoms along the 5 km Lago del Segrino path — followed by espresso at Pasticceria Roda.',
      it: 'Fioriture primaverili lungo i 5 km del Lago del Segrino, poi espresso da Pasticceria Roda.',
      fr: 'Floraisons de printemps sur la boucle de 5 km du Segrino, suivies d’un espresso chez Roda.',
      de: 'Frühlingsblüte entlang des 5-km-Wegs am Lago del Segrino – danach Espresso bei Roda.',
    },
    tone: 'sage',
  },
  {
    id: 'ig-3',
    image: 'assets/images/season-summer.jpg',
    likes: 219,
    date: { en: '2 weeks ago', it: '2 settimane fa', fr: 'Il y a 2 sem.', de: 'Vor 2 Wochen' },
    caption: {
      en: 'Summer afternoon paddles on Lago di Pusiano before lighting the garden barbecue back at the villa.',
      it: 'Pomeriggi d’estate in kayak sul Lago di Pusiano prima di accendere il barbecue in giardino.',
      fr: 'Après-midi d’été en kayak sur le lac de Pusiano avant d’allumer le barbecue au jardin.',
      de: 'Sommernachtmittage mit dem Kajak auf dem Lago di Pusiano, bevor daheim gegrillt wird.',
    },
    tone: 'mist',
  },
  {
    id: 'ig-4',
    image: 'assets/images/hero-panorama.jpg',
    likes: 263,
    date: { en: '3 weeks ago', it: '3 settimane fa', fr: 'Il y a 3 sem.', de: 'Vor 3 Wochen' },
    caption: {
      en: 'Looking out toward the Prealps and both arms of Lake Como. 25 minutes from Bellagio’s ferries.',
      it: 'Sguardo verso le Prealpi e i due rami del Lario. A 25 minuti dai battelli di Bellagio.',
      fr: 'Vue vers les Préalpes et les deux bras du lac de Côme. À 25 minutes des ferries de Bellagio.',
      de: 'Blick hinüber zu den Voralpen und beiden Armen des Comer Sees. 25 Minuten bis Bellagio.',
    },
    tone: 'forest',
  },
  {
    id: 'ig-5',
    image: 'assets/images/season-autumn.jpg',
    likes: 176,
    date: { en: '1 month ago', it: '1 mese fa', fr: 'Il y a 1 mois', de: 'Vor 1 Monat' },
    caption: {
      en: 'Copper chestnuts up on Corni di Canzo and slow lunches at Trattoria Alla Pergola in Pusiano.',
      it: 'Castagni color rame ai Corni di Canzo e pranzi lenti alla Trattoria Alla Pergola a Pusiano.',
      fr: 'Châtaigniers cuivrés aux Corni di Canzo et déjeuners tranquilles à Alla Pergola à Pusiano.',
      de: 'Kupferfarbene Kastanienwälder an den Corni di Canzo und gemütliches Mittagessen in Pusiano.',
    },
    tone: 'sand',
  },
  {
    id: 'ig-6',
    image: 'assets/images/season-winter.jpg',
    likes: 158,
    date: { en: '2 months ago', it: '2 mesi fa', fr: 'Il y a 2 mois', de: 'Vor 2 Monaten' },
    caption: {
      en: 'Fresh powder at Piani di Bobbio by morning, piano and fireplace warmth in the villa by night.',
      it: 'Neve fresca ai Piani di Bobbio al mattino, pianoforte e camino acceso in villa la sera.',
      fr: 'Neige fraîche à Piani di Bobbio le matin, piano et feu de cheminée à la villa le soir.',
      de: 'Frischer Pulverschnee in Piani di Bobbio am Morgen, Klavier und Kaminwärme am Abend.',
    },
    tone: 'linen',
  },
];

const SEASONAL_EVENTS = [
  {
    id: 'evt-gardens',
    seasons: ['spring'],
    primarySeason: 'spring',
    dateBadge: { en: 'Spring · Mar – May', it: 'Primavera · Mar – Mag', fr: 'Printemps · Mar – Mai', de: 'Frühling · Mär – Mai' },
    location: 'Bellagio & Tremezzina',
    mapPlace: 'bellagio',
    title: {
      en: 'Villa Carlotta & Villa Melzi Botanical Gardens Reopen',
      it: 'Riapertura dei Giardini di Villa Carlotta e Villa Melzi',
      fr: 'Réouverture des jardins de Villa Carlotta et Villa Melzi',
      de: 'Wiedereröffnung der Gärten von Villa Carlotta & Villa Melzi',
    },
    description: {
      en: 'Azaleas, camellias, and historic lakeside terraces burst into bloom along Bellagio and Tremezzina — ideal paired with a mid-lake ferry loop.',
      it: 'Azalee, camelie e terrazze storiche sul lago esplodono di colori tra Bellagio e Tremezzina, perfette con un giro in battello nel centro lago.',
      fr: 'Azalées, camélias et terrasses historiques fleurissent entre Bellagio et Tremezzina — parfait avec une boucle en ferry.',
      de: 'Azaleen, Kamelien und historische Uferterrassen blühen zwischen Bellagio und Tremezzina auf – ideal mit der Seefähre.',
    },
  },
  {
    id: 'evt-segrino-erba',
    seasons: ['spring', 'summer'],
    primarySeason: 'spring',
    dateBadge: { en: 'Spring–Summer · Thursdays', it: 'Primavera–Estate · Giovedì', fr: 'Printemps–Été · Jeudis', de: 'Frühling–Sommer · Donnerstags' },
    location: 'Longone al Segrino & Erba',
    mapPlace: 'segrino',
    title: {
      en: 'Lago del Segrino Dawn Loop & Erba Thursday Market',
      it: 'Giro del Lago del Segrino e Mercato del Giovedì a Erba',
      fr: 'Boucle du Segrino à l’aube & marché du jeudi à Erba',
      de: 'Morgenrunde am Lago del Segrino & Donnerstagsmarkt in Erba',
    },
    description: {
      en: 'Walk or cycle the 5 km nature reserve loop at sunrise, then pick up Alpine cheeses, seasonal produce, and focaccia at Erba’s open-air market.',
      it: 'Passeggiata o bici lungo i 5 km dell’oasi naturale all’alba, poi formaggi alpini, frutta di stagione e focaccia al mercato di Erba.',
      fr: 'Parcourez la boucle naturelle de 5 km à l’aube puis faites le plein de fromages alpins et produits frais au marché d’Erba.',
      de: 'Umrunden Sie früh den 5 km langen Naturschutzsee und holen Sie Bergkäse, Obst und Focaccia auf dem Wochenmarkt in Erba.',
    },
  },
  {
    id: 'evt-regatta',
    seasons: ['summer'],
    primarySeason: 'summer',
    dateBadge: { en: 'Summer · Jun – Aug', it: 'Estate · Giu – Ago', fr: 'Été · Juin – Août', de: 'Sommer · Jun – Aug' },
    location: 'Central Lake Como · Bellagio',
    mapPlace: 'bellagio',
    title: {
      en: 'Lake Como Wooden Boat & Regatta Season',
      it: 'Stagione delle Barche Storiche e Regate sul Lario',
      fr: 'Saison des bateaux en bois et régates sur le Lario',
      de: 'Holzboot-Klassiker & Regattasaison am Comer See',
    },
    description: {
      en: 'Classic Riva runs, Lucia wooden rowing boats, and summer regattas animate the central lake waters between Bellagio, Menaggio, and Varenna.',
      it: 'Motoscafi Riva d’epoca, tradizionali barche Lucia a remi e regate estive animano il centro lago tra Bellagio, Menaggio e Varenna.',
      fr: 'Canots Riva classiques, barques traditionnelles Lucia et régates d’été animent les eaux entre Bellagio, Menaggio et Varenna.',
      de: 'Klassische Riva-Boote, traditionelle Lucia-Ruderboote und Sommerregatten beleben die Seemitte vor Bellagio und Varenna.',
    },
  },
  {
    id: 'evt-ferry',
    seasons: ['summer'],
    primarySeason: 'summer',
    dateBadge: { en: 'Summer · Jun – Sep', it: 'Estate · Giu – Set', fr: 'Été · Juin – Sept.', de: 'Sommer · Jun – Sep' },
    location: 'Varenna · Bellagio · Menaggio',
    mapPlace: 'varenna',
    title: {
      en: 'Navigazione Laghi Ferry Timetable Updates',
      it: 'Orari Estivi Navigazione Laghi',
      fr: 'Horaires d’été Navigazione Laghi',
      de: 'Sommer-Fährplan der Navigazione Laghi',
    },
    description: {
      en: 'Frequent fast hydrofoils and sunset crossings link Varenna’s Passeggiata degli Innamorati with Bellagio and Tremezzina.',
      it: 'Aliscafi frequenti e corse al tramonto collegano la Passeggiata degli Innamorati di Varenna con Bellagio e Tremezzina.',
      fr: 'Hydroglisseurs fréquents et traversées au coucher du soleil relient Varenna à Bellagio et Tremezzina.',
      de: 'Dichte Tragflügelboot-Verbindungen und Abendfahrten verbinden Varenna mit Bellagio und Tremezzina.',
    },
  },
  {
    id: 'evt-viandante',
    seasons: ['spring', 'autumn'],
    primarySeason: 'autumn',
    dateBadge: { en: 'Spring & Autumn · Apr – Oct', it: 'Primavera & Autunno · Apr – Ott', fr: 'Printemps & Automne · Avr – Oct', de: 'Frühling & Herbst · Apr – Okt' },
    location: 'Eastern Shore · Varenna to Lecco',
    mapPlace: 'varenna',
    title: {
      en: 'Sentiero del Viandante Guided Hikes',
      it: 'Escursioni Guidate sul Sentiero del Viandante',
      fr: 'Randonnées guidées sur le Sentiero del Viandante',
      de: 'Geführte Wanderungen am Sentiero del Viandante',
    },
    description: {
      en: 'Ancient mule tracks suspended above the eastern shore of Lake Como wind through olive groves, medieval towers, and panoramic viewpoints.',
      it: 'Antiche mulattiere panoramiche sospese sulla sponda orientale del Lario tra uliveti, torri medievali e belvederi sul lago.',
      fr: 'Anciens sentiers muletiers surplombant la rive est du lac de Côme entre oliveraies, tours médiévales et belvédères.',
      de: 'Historische Saumpfade hoch über dem Ostufer des Comer Sees durch Olivenhaine, mittelalterliche Türme und Aussichtspunkte.',
    },
  },
  {
    id: 'evt-sagre',
    seasons: ['autumn'],
    primarySeason: 'autumn',
    dateBadge: { en: 'Autumn · Sep – Nov', it: 'Autunno · Set – Nov', fr: 'Automne · Sept. – Nov.', de: 'Herbst · Sep – Nov' },
    location: 'Corni di Canzo & Valsassina',
    mapPlace: 'canzo',
    title: {
      en: 'Valsassina Taleggio & Chestnut Sagre',
      it: 'Sagre delle Castagne e del Taleggio in Valsassina',
      fr: 'Fêtes de la châtaigne et du Taleggio en Valsassina',
      de: 'Kastanien- & Taleggio-Feste im Valsassina',
    },
    description: {
      en: 'Harvest weekends celebrate roasted chestnuts, aged Taleggio DOP, polenta taragna, and wood-sculpture walks in the Corni di Canzo forest.',
      it: 'Weekend d’autunno tra caldarroste, Taleggio DOP, polenta taragna e passeggiate tra le sculture nel bosco dei Corni di Canzo.',
      fr: 'Les week-ends d’automne célèbrent châtaignes grillées, Taleggio DOP, polenta taragna et balades forestières à Canzo.',
      de: 'Herbstfeste feiern geröstete Maroni, gereiften Taleggio DOP, Polenta Taragna und Waldwege an den Corni di Canzo.',
    },
  },
  {
    id: 'evt-bobbio',
    seasons: ['winter'],
    primarySeason: 'winter',
    dateBadge: { en: 'Winter · Dec – Feb', it: 'Inverno · Dic – Feb', fr: 'Hiver · Déc. – Févr.', de: 'Winter · Dez – Feb' },
    location: 'Piani di Bobbio & Piani d’Erna',
    mapPlace: 'bobbio',
    title: {
      en: 'Piani di Bobbio & Piani d’Erna Alpine Winter',
      it: 'Inverno Alpino ai Piani di Bobbio e Piani d’Erna',
      fr: 'Hiver alpin à Piani di Bobbio et Piani d’Erna',
      de: 'Alpiner Winter am Piani di Bobbio & Piani d’Erna',
    },
    description: {
      en: 'Just 35 minutes away in Barzio: downhill ski slopes, snowshoe trails, and sunny mountain refuges before returning to the villa fireplace.',
      it: 'A soli 35 minuti verso Barzio: piste da sci, ciaspolate e rifugi soleggiati prima di rientrare davanti al camino della villa.',
      fr: 'À 35 minutes vers Barzio : pistes de ski, sentiers en raquettes et refuges ensoleillés avant de retrouver la cheminée.',
      de: 'Nur 35 Minuten entfernt bei Barzio: Skipisten, Schneeschuhrouten und sonnige Hütten vor dem Kaminabend in der Villa.',
    },
  },
  {
    id: 'evt-lecco-winter',
    seasons: ['winter'],
    primarySeason: 'winter',
    dateBadge: { en: 'Winter · Dec – Jan', it: 'Inverno · Dic – Gen', fr: 'Hiver · Déc. – Janv.', de: 'Winter · Dez – Jan' },
    location: 'Lecco Waterfront',
    mapPlace: 'lecco',
    title: {
      en: 'Lecco Lakefront Lights & Winter Markets',
      it: 'Luci sul Lungolago di Lecco e Mercatini',
      fr: 'Lumières du lac à Lecco et marchés d’hiver',
      de: 'Winterlichter & Märkte am Seeufer von Lecco',
    },
    description: {
      en: 'Evening projections on Piazza XX Settembre, artisan stalls beneath Mount Resegone, and lakeside hot chocolate before dinner.',
      it: 'Proiezioni serali in Piazza XX Settembre, bancarelle artigianali sotto il Resegone e cioccolata calda sul lungolago.',
      fr: 'Illuminations sur la Piazza XX Settembre, chalets artisanaux sous le mont Resegone et chocolat chaud au bord de l’eau.',
      de: 'Abendliche Lichtprojektionen an der Piazza XX Settembre, Kunsthandwerk unter dem Resegone und heiße Schokolade am Ufer.',
    },
  },
];

function normalizeLocale(code) {
  const short = String(code || 'en').slice(0, 2).toLowerCase();
  return SUPPORTED_LOCALES.includes(short) ? short : 'en';
}

function pickLocalized(entry, locale) {
  if (typeof entry === 'string') return entry;
  if (!entry || typeof entry !== 'object') return '';
  return entry[locale] ?? entry.en ?? Object.values(entry)[0] ?? '';
}

function safeHref(url, fallback = '#') {
  if (typeof url !== 'string' || !url.trim()) return fallback;
  const trimmed = url.trim();
  if (/^(https?:|mailto:|tel:|#|\/|assets\/)/i.test(trimmed)) return trimmed;
  return fallback;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getGoogleLinks() {
  const g = SITE_CONFIG?.google || {};
  const placeId = (g.placeId || '').trim();
  const queryBase = 'https://www.google.com/maps/search/?api=1&query=Villa+with+a+View+Longone+al+Segrino';
  const businessProfileUrl = safeHref(
    g.businessProfileUrl || (placeId ? `${queryBase}&query_place_id=${encodeURIComponent(placeId)}` : queryBase),
    queryBase
  );
  const directionsUrl = safeHref(
    g.directionsUrl ||
      `https://www.google.com/maps/dir/?api=1&destination=Villa+with+a+View+Longone+al+Segrino${
        placeId ? `&destination_place_id=${encodeURIComponent(placeId)}` : ''
      }`,
    'https://www.google.com/maps/dir/?api=1&destination=Villa+with+a+View+Longone+al+Segrino'
  );
  let writeReviewUrl = g.writeReviewUrl || '';
  if (placeId && writeReviewUrl.includes('YOUR_GOOGLE_PLACE_ID')) {
    writeReviewUrl = writeReviewUrl.replace('YOUR_GOOGLE_PLACE_ID', encodeURIComponent(placeId));
  }
  if (!writeReviewUrl) {
    writeReviewUrl = placeId
      ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`
      : businessProfileUrl;
  }
  return {
    businessProfileUrl,
    directionsUrl,
    writeReviewUrl: safeHref(writeReviewUrl, businessProfileUrl),
    reviewsEndpoint: g.reviewsEndpoint || '/api/google-reviews',
  };
}

function renderArchitecturalSvg(motif, strokeColor, accentColor) {
  const motifs = {
    horizon: `
      <svg viewBox="0 0 280 180" fill="none" aria-hidden="true" class="photo-placeholder-art vwv-art">
        <rect x="14" y="14" width="252" height="152" rx="10" stroke="${strokeColor}" stroke-opacity="0.3" stroke-width="1.4"/>
        <path d="M28 118 Q84 74 134 102 T252 88" stroke="${strokeColor}" stroke-width="1.7" stroke-opacity="0.72"/>
        <path d="M28 134 H252" stroke="${strokeColor}" stroke-width="1.2" stroke-opacity="0.45"/>
        <path d="M56 146 H224" stroke="${accentColor}" stroke-width="2.2" stroke-opacity="0.9"/>
        <circle cx="82" cy="58" r="14" stroke="${accentColor}" stroke-width="1.7"/>
      </svg>`,
    arch: `
      <svg viewBox="0 0 280 180" fill="none" aria-hidden="true" class="photo-placeholder-art vwv-art">
        <rect x="14" y="14" width="252" height="152" rx="10" stroke="${strokeColor}" stroke-opacity="0.3" stroke-width="1.4"/>
        <path d="M62 152 V86 C62 48 102 36 102 36 C102 36 142 48 142 86 V152" stroke="${strokeColor}" stroke-width="1.7" stroke-opacity="0.72"/>
        <path d="M142 152 V86 C142 48 180 36 180 36 C180 36 218 48 218 86 V152" stroke="${strokeColor}" stroke-width="1.7" stroke-opacity="0.48"/>
        <line x1="40" y1="152" x2="240" y2="152" stroke="${accentColor}" stroke-width="2.2"/>
      </svg>`,
    interior: `
      <svg viewBox="0 0 280 180" fill="none" aria-hidden="true" class="photo-placeholder-art vwv-art">
        <rect x="14" y="14" width="252" height="152" rx="10" stroke="${strokeColor}" stroke-opacity="0.3" stroke-width="1.4"/>
        <rect x="66" y="42" width="148" height="96" rx="4" stroke="${strokeColor}" stroke-width="1.5" stroke-opacity="0.7"/>
        <line x1="140" y1="42" x2="140" y2="138" stroke="${strokeColor}" stroke-opacity="0.42"/>
        <line x1="66" y1="90" x2="214" y2="90" stroke="${strokeColor}" stroke-opacity="0.42"/>
        <circle cx="140" cy="90" r="18" stroke="${accentColor}" stroke-width="1.8"/>
      </svg>`,
    window: `
      <svg viewBox="0 0 280 180" fill="none" aria-hidden="true" class="photo-placeholder-art vwv-art">
        <rect x="14" y="14" width="252" height="152" rx="10" stroke="${strokeColor}" stroke-opacity="0.3" stroke-width="1.4"/>
        <path d="M96 144 V78 A44 44 0 0 1 184 78 V144 Z" stroke="${strokeColor}" stroke-width="1.7" stroke-opacity="0.75"/>
        <path d="M108 118 Q138 96 172 114" stroke="${accentColor}" stroke-width="1.9"/>
        <line x1="82" y1="144" x2="198" y2="144" stroke="${strokeColor}" stroke-width="1.5" stroke-opacity="0.5"/>
      </svg>`,
    botanical: `
      <svg viewBox="0 0 280 180" fill="none" aria-hidden="true" class="photo-placeholder-art vwv-art">
        <rect x="14" y="14" width="252" height="152" rx="10" stroke="${strokeColor}" stroke-opacity="0.3" stroke-width="1.4"/>
        <path d="M140 144 C140 100 140 70 140 42" stroke="${strokeColor}" stroke-width="1.7" stroke-opacity="0.7"/>
        <path d="M140 106 C114 96 102 74 114 62 C128 70 136 86 140 106 Z" stroke="${accentColor}" stroke-width="1.7"/>
        <path d="M140 88 C166 78 178 58 166 46 C152 54 144 70 140 88 Z" stroke="${strokeColor}" stroke-width="1.7" stroke-opacity="0.72"/>
        <path d="M84 144 H196" stroke="${strokeColor}" stroke-width="1.5" stroke-opacity="0.48"/>
      </svg>`,
  };
  return motifs[motif] || motifs.horizon;
}

function renderGoogleMarkSvg() {
  return `
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"/>
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.1A11.99 11.99 0 0 0 12 24z"/>
      <path fill="#FBBC05" d="M5.28 14.28A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.99-3.1z"/>
      <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.94 1.19 15.23 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.99 3.1c.95-2.85 3.6-4.96 6.72-4.96z"/>
    </svg>`;
}

function renderStars(count = 5) {
  const n = Math.max(1, Math.min(5, Math.round(Number(count) || 5)));
  return '★'.repeat(n) + '☆'.repeat(5 - n);
}

function injectSupplementalStyles() {
  if (typeof document === 'undefined' || document.getElementById('vwv-sections-supplement')) return;
  const style = document.createElement('style');
  style.id = 'vwv-sections-supplement';
  style.textContent = `
    .vwv-gallery-controls {
      margin-bottom: 24px;
    }
    .gallery-card .photo-placeholder-art.vwv-art {
      width: min(190px, 68%);
      height: auto;
      opacity: 0.92;
    }
    .lightbox-stage .photo-placeholder {
      min-height: 360px;
      padding: 32px;
      text-align: center;
      justify-content: center;
      align-items: center;
      gap: 16px;
    }
    .lightbox-stage .photo-placeholder-top {
      width: 100%;
      max-width: 420px;
    }
    .lightbox-stage .photo-placeholder-art.vwv-art {
      width: min(290px, 76%);
      height: auto;
      opacity: 0.95;
      margin: 6px auto;
    }
    .vwv-previews-block {
      margin-top: 32px;
      padding-top: 24px;
      border-top: 1px solid var(--rule, rgba(20, 46, 42, 0.16));
    }
    .vwv-previews-title {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--ink-muted, #5b6e69);
      margin-bottom: 14px;
    }
    .vwv-previews-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;
    }
    .vwv-previews-grid .gallery-card {
      grid-column: auto;
    }
    .gallery-card.vwv-span-6 {
      grid-column: span 6;
      aspect-ratio: 16 / 10;
    }
    .vwv-slot-pill {
      position: absolute;
      top: 12px;
      left: 12px;
      z-index: 2;
      padding: 4px 10px;
      border-radius: 0;
      background: rgba(16, 36, 33, 0.8);
      color: #f6f3e8;
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.08em;
    }
    dialog.gallery-lightbox {
      border-radius: 0;
      overscroll-behavior: contain;
    }
    .lightbox-stage {
      touch-action: pan-y;
    }
    .vwv-ig-likes {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.72rem;
      font-weight: 650;
      opacity: 0.9;
      margin-top: 6px;
    }
    .vwv-ig-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }
    @media (max-width: 1024px) {
      .vwv-ig-actions button,
      .vwv-ig-actions a {
        min-height: 44px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
    }
    @media (max-width: 940px) {
      .vwv-previews-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .gallery-card.vwv-span-6 {
        grid-column: span 6;
      }
    }
    @media (max-width: 680px) {
      .vwv-previews-grid {
        grid-template-columns: 1fr;
      }
      .gallery-card,
      .gallery-card.featured,
      .gallery-card.tall,
      .gallery-card.vwv-span-6 {
        grid-column: span 12;
        width: 100%;
        min-width: 0;
        aspect-ratio: auto;
        min-height: 248px;
      }
      .gallery-card img {
        min-height: 248px;
        max-height: 320px;
      }
      .gallery-card .photo-placeholder {
        min-height: 248px;
        padding: 14px;
        gap: 8px;
      }
      .gallery-card .photo-placeholder-top {
        flex-wrap: wrap;
        gap: 6px;
      }
      .gallery-card .photo-slot-badge {
        font-size: 0.62rem;
        padding: 3px 8px;
      }
      .gallery-card .photo-placeholder-art.vwv-art {
        max-height: 90px;
        width: auto;
        max-width: 72%;
      }
      .gallery-card .photo-placeholder-meta strong {
        font-size: clamp(0.98rem, 4vw, 1.15rem);
        line-height: 1.2;
      }
      .photo-placeholder-meta code {
        overflow-wrap: anywhere;
      }
      .gallery-card-overlay {
        padding: 14px 14px 12px;
      }
      .ig-tile-overlay {
        padding: 10px;
      }
      .ig-caption {
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        font-size: 0.75rem;
        line-height: 1.32;
      }
      .ig-tile .photo-placeholder-art.vwv-art {
        max-height: 72px;
        width: auto;
        max-width: 72%;
      }
    }
    @media (max-width: 680px), (max-height: 540px) {
      .lightbox-stage .photo-placeholder {
        min-height: 210px;
        padding: 18px 14px;
        gap: 10px;
      }
      .lightbox-stage .photo-placeholder-art.vwv-art {
        width: min(210px, 64%);
        max-height: 110px;
      }
    }
    @media (max-width: 520px) {
      .vwv-ig-actions {
        width: 100%;
      }
      .vwv-ig-actions button,
      .vwv-ig-actions a {
        flex: 1 1 auto;
        white-space: normal;
        text-align: center;
        max-width: 100%;
      }
    }
    @media (max-width: 420px) {
      .gallery-card-overlay span {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .vwv-ig-likes span:last-child {
        display: none;
      }
    }
  `;
  document.head.appendChild(style);
}

/**
 * Initialize Gallery + Lightbox, Google Business Profile & Reviews, and Instagram + What's On sections.
 * @param {{ galleryEl?: HTMLElement|null, googleEl?: HTMLElement|null, instagramEl?: HTMLElement|null, getLocale?: () => string }} options
 * @returns {{ setLocale: (code: string) => void }}
 */
export function initSections({ galleryEl, googleEl, instagramEl, getLocale } = {}) {
  injectSupplementalStyles();

  let locale = normalizeLocale(typeof getLocale === 'function' ? getLocale() : 'en');
  let activeCategory = 'all';
  let activeSeason = 'all';
  let liveReviewsState = {
    rating: SITE_CONFIG?.google?.rating || 5.0,
    reviewCount: SITE_CONFIG?.google?.reviewCount || 6,
    reviews: FALLBACK_REVIEWS,
  };
  let liveInstagramPosts = FALLBACK_INSTAGRAM_POSTS;

  const failedPhotoIds = new Set();
  const failedIgIds = new Set();

  let lightboxEl = null;
  let lightboxPool = [];
  let lightboxIndex = 0;
  let lastTriggerEl = null;

  function t() {
    return I18N[locale] || I18N.en;
  }

  // ---------------------------------------------------------------------------
  // 1. Photo Gallery & Native <dialog> Lightbox
  // ---------------------------------------------------------------------------

  function renderPlaceholderMarkup(item, forLightbox = false) {
    const tone = PALETTE_TONES[item.tone] || PALETTE_TONES.linen;
    const text = t().gallery;
    const title = pickLocalized(item.title, locale);
    const caption = pickLocalized(item.description, locale);
    const filename = item.expectedPath || item.src;

    return `
      <div class="photo-placeholder" style="--ph-bg:${tone.bg};--ph-ink:${tone.ink};">
        <div class="photo-placeholder-top">
          <span class="photo-slot-badge" style="background:${tone.badgeBg};">${escapeHtml(text.comingSoon)}</span>
          <span class="photo-slot-badge" style="background:${tone.badgeBg};">${escapeHtml(text.slotLabel)} ${escapeHtml(item.slot)}</span>
        </div>
        ${renderArchitecturalSvg(item.motif, tone.ink, tone.accent)}
        <div class="photo-placeholder-meta">
          <strong>${escapeHtml(title)}</strong>
          ${forLightbox ? `<span style="font-size:0.88rem;opacity:0.85;">${escapeHtml(caption)}</span>` : ''}
          <code>${escapeHtml(filename)}</code>
        </div>
      </div>`;
  }

  function getFilteredSlots() {
    if (activeCategory === 'all') return GALLERY_SLOTS;
    return GALLERY_SLOTS.filter((item) => item.category === activeCategory);
  }

  function ensureLightbox() {
    if (!galleryEl) return null;
    if (lightboxEl && galleryEl.contains(lightboxEl)) return lightboxEl;

    const dialog = document.createElement('dialog');
    dialog.className = 'gallery-lightbox';
    dialog.setAttribute('aria-modal', 'true');

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
        return;
      }
      const actionBtn = event.target.closest('[data-lightbox-action]');
      if (!actionBtn) return;
      const action = actionBtn.dataset.lightboxAction;
      if (action === 'close') dialog.close();
      if (action === 'prev') stepLightbox(-1);
      if (action === 'next') stepLightbox(1);
    });

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      }
    });

    let swipeState = null;
    let lastTouchSwipeAt = 0;

    dialog.addEventListener(
      'touchstart',
      (event) => {
        if (event.touches.length !== 1) {
          swipeState = null;
          return;
        }
        const stage = event.target.closest('.lightbox-stage');
        if (!stage || event.target.closest('[data-lightbox-action]')) {
          swipeState = null;
          return;
        }
        const touch = event.touches[0];
        swipeState = {
          mode: 'touch',
          startX: touch.clientX,
          startY: touch.clientY,
        };
      },
      { passive: true }
    );

    dialog.addEventListener(
      'touchmove',
      (event) => {
        if (swipeState && swipeState.mode === 'touch' && event.touches.length > 1) {
          swipeState = null;
        }
      },
      { passive: true }
    );

    dialog.addEventListener(
      'touchend',
      (event) => {
        if (!swipeState || swipeState.mode !== 'touch' || !event.changedTouches.length) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - swipeState.startX;
        const dy = touch.clientY - swipeState.startY;
        swipeState = null;
        lastTouchSwipeAt = Date.now();
        if (Math.abs(dx) >= 40 && Math.abs(dy) < 40) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    dialog.addEventListener('touchcancel', () => {
      if (swipeState && swipeState.mode === 'touch') {
        swipeState = null;
      }
    });

    dialog.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse') return;
      if (swipeState && swipeState.mode === 'touch') return;
      const stage = event.target.closest('.lightbox-stage');
      if (!stage || event.target.closest('[data-lightbox-action]')) return;
      swipeState = {
        mode: 'pointer',
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
      };
    });

    dialog.addEventListener('pointerup', (event) => {
      if (Date.now() - lastTouchSwipeAt < 250) return;
      if (!swipeState || swipeState.mode !== 'pointer' || swipeState.pointerId !== event.pointerId) return;
      const dx = event.clientX - swipeState.startX;
      const dy = event.clientY - swipeState.startY;
      swipeState = null;
      if (Math.abs(dx) >= 40 && Math.abs(dy) < 40) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    });

    dialog.addEventListener('pointercancel', (event) => {
      if (swipeState && swipeState.mode === 'pointer' && swipeState.pointerId === event.pointerId) {
        swipeState = null;
      }
    });

    dialog.addEventListener('close', () => {
      swipeState = null;
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus({ preventScroll: true });
      }
      lastTriggerEl = null;
    });

    galleryEl.appendChild(dialog);
    lightboxEl = dialog;
    return dialog;
  }

  function renderLightboxContents() {
    if (!lightboxEl || !lightboxPool.length) return;
    const item = lightboxPool[lightboxIndex];
    const text = t().gallery;
    const categoryLabel = text.categories[item.category] || item.category;
    const title = pickLocalized(item.title, locale);
    const description = pickLocalized(item.description, locale);
    const isPlaceholder = failedPhotoIds.has(item.id);
    const counter = `${lightboxIndex + 1} / ${lightboxPool.length}`;

    lightboxEl.setAttribute('aria-label', title);
    lightboxEl.innerHTML = `
      <div class="lightbox-shell">
        <div class="lightbox-top">
          <span class="pill-label">${escapeHtml(categoryLabel)} · ${escapeHtml(counter)}</span>
          <button type="button" class="lightbox-close" data-lightbox-action="close" aria-label="${escapeHtml(text.close)}">×</button>
        </div>
        <div class="lightbox-stage">
          ${
            isPlaceholder
              ? renderPlaceholderMarkup(item, true)
              : `<img src="${escapeHtml(safeHref(item.src))}" alt="${escapeHtml(title)}" decoding="async">`
          }
          <button type="button" class="lightbox-nav prev" data-lightbox-action="prev" aria-label="${escapeHtml(text.prev)}">‹</button>
          <button type="button" class="lightbox-nav next" data-lightbox-action="next" aria-label="${escapeHtml(text.next)}">›</button>
        </div>
        <div class="lightbox-caption">
          <div>
            <strong style="display:block;font-size:1.05rem;">${escapeHtml(title)}</strong>
            <span style="font-size:0.88rem;opacity:0.82;">${escapeHtml(description)}</span>
          </div>
          <span class="pill-label" style="opacity:0.8;">${escapeHtml(counter)}</span>
        </div>
      </div>`;

    if (!isPlaceholder) {
      const img = lightboxEl.querySelector('.lightbox-stage img');
      if (img) {
        img.addEventListener(
          'error',
          () => {
            failedPhotoIds.add(item.id);
            renderLightboxContents();
            syncGalleryImages();
          },
          { once: true }
        );
      }
    }
  }

  function stepLightbox(delta) {
    if (!lightboxPool.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxPool.length) % lightboxPool.length;
    renderLightboxContents();
  }

  function openLightbox(pool, index, trigger) {
    if (!pool.length) return;
    const dialog = ensureLightbox();
    if (!dialog) return;
    lightboxPool = pool;
    lightboxIndex = Math.max(0, Math.min(index, pool.length - 1));
    lastTriggerEl = trigger || document.activeElement;
    renderLightboxContents();
    if (!dialog.open) {
      dialog.showModal();
    }
    const closeBtn = dialog.querySelector('[data-lightbox-action="close"]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function getCardSpanClass(item, index, total) {
    if (activeCategory === 'all') {
      if (item.featured) return ' featured';
      if (index === 8 || index === 9) return ' vwv-span-6';
      return '';
    }
    if (total === 2) return ' vwv-span-6';
    return '';
  }

  function renderGalleryCard(item, index, total, poolName) {
    const title = pickLocalized(item.title, locale);
    const desc = pickLocalized(item.description, locale);
    const isPlaceholder = failedPhotoIds.has(item.id);
    const extraClass = poolName === 'slots' ? getCardSpanClass(item, index, total) : '';

    const innerHtml = isPlaceholder
      ? renderPlaceholderMarkup(item, false)
      : `
        <span class="vwv-slot-pill">${escapeHtml(item.slot)}</span>
        <img src="${escapeHtml(safeHref(item.src))}" alt="${escapeHtml(title)}" loading="lazy" decoding="async">
        <div class="gallery-card-overlay">
          <strong>${escapeHtml(title)}</strong>
          <span>${escapeHtml(desc)}</span>
        </div>`;

    return `
      <button type="button" class="gallery-card${extraClass}" data-gallery-open="${escapeHtml(poolName)}" data-gallery-index="${index}" data-item-id="${escapeHtml(item.id)}">
        ${innerHtml}
      </button>`;
  }

  function syncGalleryImages() {
    if (!galleryEl) return;
    galleryEl.querySelectorAll('.gallery-card').forEach((card) => {
      const id = card.dataset.itemId;
      const item = GALLERY_SLOTS.find((s) => s.id === id) || FEATURED_PREVIEWS.find((p) => p.id === id);
      if (!item) return;
      const img = card.querySelector('img');
      if (!img) return;
      const applyFallback = () => {
        failedPhotoIds.add(item.id);
        card.innerHTML = renderPlaceholderMarkup(item, false);
      };
      img.addEventListener('error', applyFallback, { once: true });
      if (img.complete && img.naturalWidth === 0) applyFallback();
    });
  }

  function renderGallery() {
    if (!galleryEl) return;
    const text = t().gallery;
    const filtered = getFilteredSlots();
    const categoryKeys = ['all', 'pool', 'interiors', 'bedrooms', 'gardens', 'lakes'];

    const pillsHtml = categoryKeys
      .map((key) => {
        const label = key === 'all' ? `${text.categories.all} (${GALLERY_SLOTS.length})` : text.categories[key];
        const pressed = activeCategory === key ? 'true' : 'false';
        return `<button type="button" class="filter-pill" data-gallery-cat="${key}" aria-pressed="${pressed}">${escapeHtml(label)}</button>`;
      })
      .join('');

    const cardsHtml = filtered.length
      ? filtered.map((item, idx) => renderGalleryCard(item, idx, filtered.length, 'slots')).join('')
      : `<p class="lead">${escapeHtml(text.empty)}</p>`;

    const previewsHtml = FEATURED_PREVIEWS.map((item, idx) =>
      renderGalleryCard(item, idx, FEATURED_PREVIEWS.length, 'previews')
    ).join('');

    const existingDialog = lightboxEl && galleryEl.contains(lightboxEl) ? lightboxEl : null;

    const container = document.createElement('div');
    container.innerHTML = `
      <div class="filter-pills vwv-gallery-controls" role="group" aria-label="${escapeHtml(text.filterLabel)}">
        ${pillsHtml}
      </div>
      <div class="gallery-grid">
        ${cardsHtml}
      </div>
      <div class="vwv-previews-block">
        <p class="vwv-previews-title">${escapeHtml(text.previewsHeading)}</p>
        <div class="vwv-previews-grid">
          ${previewsHtml}
        </div>
      </div>`;

    galleryEl.innerHTML = '';
    galleryEl.appendChild(container);
    if (existingDialog) {
      galleryEl.appendChild(existingDialog);
      if (existingDialog.open) renderLightboxContents();
    } else {
      ensureLightbox();
    }
    syncGalleryImages();
  }

  function bindGalleryEvents() {
    if (!galleryEl) return;
    galleryEl.addEventListener('click', (event) => {
      const filterBtn = event.target.closest('[data-gallery-cat]');
      if (filterBtn) {
        activeCategory = filterBtn.dataset.galleryCat || 'all';
        renderGallery();
        const activeBtn = galleryEl.querySelector(`[data-gallery-cat="${activeCategory}"]`);
        if (activeBtn) activeBtn.focus({ preventScroll: true });
        return;
      }

      const openBtn = event.target.closest('[data-gallery-open]');
      if (openBtn) {
        const poolName = openBtn.dataset.galleryOpen;
        const idx = Number(openBtn.dataset.galleryIndex) || 0;
        const pool = poolName === 'previews' ? FEATURED_PREVIEWS : getFilteredSlots();
        openLightbox(pool, idx, openBtn);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Google Business Profile & Verified Reviews
  // ---------------------------------------------------------------------------

  function normalizeApiReviews(payload) {
    if (!payload || typeof payload !== 'object') return null;
    const rawList = Array.isArray(payload.reviews)
      ? payload.reviews
      : Array.isArray(payload.result?.reviews)
      ? payload.result.reviews
      : null;

    if (!rawList || rawList.length === 0) return null;

    const normalized = rawList
      .filter((r) => r && (r.text || r.quote))
      .slice(0, 6)
      .map((r, i) => ({
        id: r.id || `api-rev-${i}`,
        source: r.source === 'Airbnb' ? 'Airbnb' : 'Google',
        rating: Number(r.rating) || 5,
        author: r.author_name || r.author || 'Guest',
        origin: r.origin || r.location || 'Verified Guest',
        date: r.relative_time_description || r.date || '',
        quote: r.text || r.quote || '',
      }));

    if (!normalized.length) return null;
    return {
      rating: Number(payload.rating ?? payload.result?.rating) || 5.0,
      reviewCount:
        Number(payload.reviewCount ?? payload.user_ratings_total ?? payload.result?.user_ratings_total) ||
        normalized.length,
      reviews: normalized,
    };
  }

  async function loadGoogleReviews() {
    if (!googleEl) return;
    const { reviewsEndpoint } = getGoogleLinks();
    if (!reviewsEndpoint) return;

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 3500) : null;

    try {
      const response = await fetch(reviewsEndpoint, {
        headers: { Accept: 'application/json' },
        signal: controller?.signal,
      });
      if (!response.ok) return;
      const data = await response.json();
      const parsed = normalizeApiReviews(data);
      if (parsed) {
        liveReviewsState = parsed;
        renderGoogle();
      }
    } catch {
      // Fallback gracefully to curated authentic 5-star reviews
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function renderGoogle() {
    if (!googleEl) return;
    const text = t().google;
    const links = getGoogleLinks();
    const locationLine = SITE_CONFIG?.property?.location || 'Via Dante Alighieri · Longone al Segrino, CO';
    const ratingDisplay = Number(liveReviewsState.rating || 5.0).toFixed(1);
    const countDisplay = liveReviewsState.reviewCount || 6;
    const airbnbRating = Number(SITE_CONFIG?.property?.airbnbRating || 4.85).toFixed(2);
    const airbnbCount = SITE_CONFIG?.property?.airbnbReviewCount || 84;

    const cardsHtml = liveReviewsState.reviews
      .map((rev) => {
        const quote = pickLocalized(rev.quote, locale);
        const origin = pickLocalized(rev.origin, locale);
        const date = pickLocalized(rev.date, locale) || text.verifiedStay;
        const stars = renderStars(rev.rating);
        const source = rev.source === 'Airbnb' ? 'Airbnb' : 'Google';
        return `
          <article class="review-card">
            <div>
              <div class="review-top">
                <span class="review-source">${escapeHtml(source)}</span>
                <span class="google-stars" aria-label="${escapeHtml(text.starsLabel)}">${stars}</span>
              </div>
              <blockquote style="margin-top:12px;">“${escapeHtml(quote)}”</blockquote>
            </div>
            <footer class="review-author">
              <strong>${escapeHtml(rev.author)}</strong>
              <span>${escapeHtml(origin)} · ${escapeHtml(date)}</span>
            </footer>
          </article>`;
      })
      .join('');

    googleEl.innerHTML = `
      <div class="google-profile-card">
        <div class="google-brand">
          <div class="google-g">${renderGoogleMarkSvg()}</div>
          <div>
            <div class="google-score-line">
              <strong>${escapeHtml(ratingDisplay)}</strong>
              <span>${escapeHtml(text.ratingSuffix)}</span>
              <span class="google-stars" aria-label="${escapeHtml(text.starsLabel)}">★★★★★</span>
            </div>
            <p class="lead" style="font-size:0.88rem;">
              ${escapeHtml(countDisplay)} ${escapeHtml(text.reviewsLabel)} · ★ ${escapeHtml(airbnbRating)} Airbnb (${escapeHtml(airbnbCount)}) · ${escapeHtml(locationLine)}
            </p>
          </div>
        </div>
        <div class="google-actions">
          <a class="filter-pill" href="${escapeHtml(links.businessProfileUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text.viewGoogle)}</a>
          <a class="filter-pill" href="${escapeHtml(links.directionsUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text.directions)}</a>
          <a class="button mini" href="${escapeHtml(links.writeReviewUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text.writeReview)}</a>
        </div>
      </div>
      <div class="reviews-grid">
        ${cardsHtml}
      </div>`;
  }

  // ---------------------------------------------------------------------------
  // 3. Instagram & "What's On Around the Lakes" Seasonal Events Board
  // ---------------------------------------------------------------------------

  async function loadInstagramFeed() {
    if (!instagramEl) return;
    const endpoint = (SITE_CONFIG?.instagram?.feedEndpoint || '').trim();
    if (!endpoint) return;

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 3500) : null;

    try {
      const response = await fetch(endpoint, {
        headers: { Accept: 'application/json' },
        signal: controller?.signal,
      });
      if (!response.ok) return;
      const data = await response.json();
      const raw = Array.isArray(data) ? data : Array.isArray(data?.posts) ? data.posts : data?.data;
      if (!Array.isArray(raw) || !raw.length) return;

      const parsed = raw.slice(0, 6).map((post, idx) => ({
        id: post.id || `ig-live-${idx}`,
        image: post.mediaUrl || post.media_url || post.thumbnailUrl || FALLBACK_INSTAGRAM_POSTS[idx % 6].image,
        permalink: post.permalink || SITE_CONFIG?.contact?.instagramUrl || 'https://www.instagram.com/villa_with_a_view/',
        likes: Number(post.like_count ?? post.likes) || 120 + idx * 14,
        date: post.timestamp
          ? new Date(post.timestamp).toLocaleDateString(locale, { month: 'short', day: 'numeric' })
          : '',
        caption: post.caption || FALLBACK_INSTAGRAM_POSTS[idx % 6].caption,
        tone: FALLBACK_INSTAGRAM_POSTS[idx % 6].tone,
      }));
      if (parsed.length) {
        liveInstagramPosts = parsed;
        renderInstagramSection();
      }
    } catch {
      // Keep curated 6-tile fallback grid
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function getFilteredEvents() {
    if (activeSeason === 'all') return SEASONAL_EVENTS;
    return SEASONAL_EVENTS.filter((evt) => evt.seasons.includes(activeSeason));
  }

  function renderInstagramSection() {
    if (!instagramEl) return;
    const text = t().instagram;
    const igUrl = safeHref(SITE_CONFIG?.contact?.instagramUrl, 'https://www.instagram.com/villa_with_a_view/');
    const igHandle = SITE_CONFIG?.contact?.instagramHandle || '@villa_with_a_view';

    const tilesHtml = liveInstagramPosts
      .map((post) => {
        const caption = pickLocalized(post.caption, locale);
        const date = pickLocalized(post.date, locale);
        const postHref = safeHref(post.permalink || igUrl, igUrl);
        const failed = failedIgIds.has(post.id);
        const tone = PALETTE_TONES[post.tone] || PALETTE_TONES.forest;

        const mediaHtml = failed
          ? `<div class="photo-placeholder" style="--ph-bg:${tone.bg};--ph-ink:${tone.ink};padding:14px;">
               <div class="photo-placeholder-top">
                 <span class="photo-slot-badge" style="background:${tone.badgeBg};">${escapeHtml(igHandle)}</span>
               </div>
               ${renderArchitecturalSvg('horizon', tone.ink, tone.accent)}
             </div>`
          : `<img src="${escapeHtml(safeHref(post.image))}" alt="${escapeHtml(caption)}" loading="lazy" decoding="async">`;

        return `
          <a class="ig-tile" href="${escapeHtml(postHref)}" target="_blank" rel="noopener noreferrer" data-ig-id="${escapeHtml(post.id)}">
            ${mediaHtml}
            <div class="ig-tile-overlay">
              <span class="ig-tag">${escapeHtml(date || igHandle)}</span>
              <div>
                <p class="ig-caption">${escapeHtml(caption)}</p>
                <div class="vwv-ig-likes">
                  <span>♥ ${escapeHtml(post.likes)}</span>
                  <span>${escapeHtml(igHandle)}</span>
                </div>
              </div>
            </div>
          </a>`;
      })
      .join('');

    const seasonKeys = ['all', 'spring', 'summer', 'autumn', 'winter'];
    const seasonPillsHtml = seasonKeys
      .map((key) => {
        const pressed = activeSeason === key ? 'true' : 'false';
        return `<button type="button" class="filter-pill" data-event-season="${key}" aria-pressed="${pressed}">${escapeHtml(text.seasons[key])}</button>`;
      })
      .join('');

    const filteredEvents = getFilteredEvents();
    const eventsHtml = filteredEvents.length
      ? filteredEvents
          .map((evt) => `
            <article class="event-card">
              <div class="event-meta">
                <span>${escapeHtml(pickLocalized(evt.dateBadge, locale))}</span>
                <span>${escapeHtml(evt.location)}</span>
              </div>
              <h4>${escapeHtml(pickLocalized(evt.title, locale))}</h4>
              <p>${escapeHtml(pickLocalized(evt.description, locale))}</p>
              <a class="map-link" href="#terrain" data-map-place="${escapeHtml(evt.mapPlace)}">${escapeHtml(text.showOnMap)}</a>
            </article>`)
          .join('')
      : `<p class="lead">${escapeHtml(text.noEvents)}</p>`;

    instagramEl.innerHTML = `
      <div class="social-layout">
        <div class="ig-board">
          <div class="ig-header">
            <div class="ig-profile">
              <div class="ig-avatar" aria-hidden="true">VwV</div>
              <div>
                <strong style="display:block;font-size:1.05rem;">${escapeHtml(igHandle)}</strong>
                <span style="font-size:0.86rem;color:var(--ink-soft);">${escapeHtml(text.igSubtitle)}</span>
              </div>
            </div>
            <div class="vwv-ig-actions">
              <button type="button" class="filter-pill" data-copy-hashtag="#VillaWithAView">${escapeHtml(text.tagBtn)}</button>
              <a class="button mini" href="${escapeHtml(igUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text.followBtn)}</a>
            </div>
          </div>
          <div class="ig-grid" style="margin-top:18px;">
            ${tilesHtml}
          </div>
        </div>

        <div class="events-board">
          <div class="events-board-head">
            <h3 style="font-size:clamp(1.6rem,2.6vw,2.4rem);">${escapeHtml(text.eventsHeading)}</h3>
            <div class="filter-pills" role="group" aria-label="${escapeHtml(text.eventsFilterLabel)}">
              ${seasonPillsHtml}
            </div>
          </div>
          <div class="events-grid">
            ${eventsHtml}
          </div>
        </div>
      </div>`;

    instagramEl.querySelectorAll('.ig-tile img').forEach((img) => {
      const tile = img.closest('.ig-tile');
      const id = tile?.dataset.igId;
      if (!id) return;
      const onErr = () => {
        failedIgIds.add(id);
        renderInstagramSection();
      };
      img.addEventListener('error', onErr, { once: true });
      if (img.complete && img.naturalWidth === 0) onErr();
    });
  }

  function bindInstagramEvents() {
    if (!instagramEl) return;
    instagramEl.addEventListener('click', async (event) => {
      const seasonBtn = event.target.closest('[data-event-season]');
      if (seasonBtn) {
        activeSeason = seasonBtn.dataset.eventSeason || 'all';
        renderInstagramSection();
        const activeBtn = instagramEl.querySelector(`[data-event-season="${activeSeason}"]`);
        if (activeBtn) activeBtn.focus({ preventScroll: true });
        return;
      }

      const copyBtn = event.target.closest('[data-copy-hashtag]');
      if (copyBtn) {
        const tag = copyBtn.dataset.copyHashtag || '#VillaWithAView';
        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(tag);
          }
        } catch {
          // Ignore clipboard permission errors in restricted contexts
        }
        copyBtn.textContent = t().instagram.tagCopied;
        setTimeout(() => {
          if (document.body.contains(copyBtn)) {
            copyBtn.textContent = t().instagram.tagBtn;
          }
        }, 2200);
      }
    });
  }

  // Initial mount & async hydration
  bindGalleryEvents();
  bindInstagramEvents();

  renderGallery();
  renderGoogle();
  renderInstagramSection();

  loadGoogleReviews();
  loadInstagramFeed();

  return {
    setLocale(code) {
      const next = normalizeLocale(code);
      if (next === locale) return;
      locale = next;
      renderGallery();
      renderGoogle();
      renderInstagramSection();
    },
  };
}
