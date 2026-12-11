// ============================================================================
// Villa with a View — Illustrated 3D Lake Como Cartography (Monteverdi Edition)
// Pure ES module · Zero external dependencies · High-DPI Canvas 2D 3D relief
// ============================================================================

export const MAP_CATALOG = {
  villa: {
    name: "Villa with a View",
    lat: 45.8134575,
    lon: 9.2512265,
    area: "Via Giuseppe Parini 23 · Longone al Segrino",
    kind: "villa",
    distanceFromVilla: { en: "Home base", it: "La villa", fr: "Votre villa", de: "Ihre Villa" },
    summary: {
      en: "Your sun-drenched Lombard hillside retreat overlooking Lago del Segrino, Lago di Pusiano, and the Prealps — perfectly poised between Como, Lecco, and Bellagio.",
      it: "La vostra dimora lombarda soleggiata affacciata sul Lago del Segrino, sul Lago di Pusiano e sulle Prealpi — in posizione ideale tra Como, Lecco e Bellagio.",
      fr: "Votre retraite lombarde ensoleillée surplombant les lacs de Segrino et de Pusiano et les Préalpes — idéalement située entre Côme, Lecco et Bellagio.",
      de: "Ihr sonniges lombardisches Domizil mit Blick auf den Lago del Segrino, den Lago di Pusiano und die Voralpen — ideal zwischen Como, Lecco und Bellagio.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Longone+al+Segrino%2C+Italy",
    website: "https://www.airbnb.com/rooms/31345194",
  },
  segrino: {
    name: "Lago del Segrino",
    lat: 45.8288,
    lon: 9.2629,
    area: "Parco del Segrino",
    kind: "lake",
    distanceFromVilla: { en: "4 min drive", it: "4 min in auto", fr: "4 min en voiture", de: "4 Min. Fahrt" },
    summary: {
      en: "A crystalline glacial ribbon lake encircled by a tranquil 5 km flat walking and cycling path — beloved by Stendhal and ideal for morning swims or sunset strolls.",
      it: "Un lago glaciale cristallino circondato da un percorso pianeggiante di 5 km tra i boschi — amato da Stendhal e perfetto per passeggiate al tramonto.",
      fr: "Un lac glaciaire cristallin bordé d'un paisible sentier plat de 5 km — cher à Stendhal et parfait pour une promenade matinale ou une baignade.",
      de: "Ein kristallklarer Gletschersee mit einem ruhigen 5 km langen Rundweg — von Stendhal gerühmt, ideal zum Joggen, Radfahren oder Baden.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Lago+del+Segrino%2C+Italy",
  },
  "pusiano-lake": {
    name: "Lago di Pusiano",
    lat: 45.80296,
    lon: 9.27246,
    area: "Brianza",
    kind: "lake",
    distanceFromVilla: { en: "6 min drive", it: "6 min in auto", fr: "6 min en voiture", de: "6 Min. Fahrt" },
    summary: {
      en: "Wide, mirror-calm lakeside waters framed by Cypress Island (Isola dei Cipressi), rowing clubs, and golden evening reflections visible from the villa terrace.",
      it: "Acque calme e luminose incorniciate dall'Isola dei Cipressi, circoli remieri e riflessi dorati al tramonto visibili dalla terrazza della villa.",
      fr: "Eaux calmes encadrées par l'Isola dei Cipressi, les clubs d'aviron et de superbes reflets dorés visibles depuis la terrasse de la villa.",
      de: "Spiegelglattes Wasser rund um die Zypresseninsel (Isola dei Cipressi), Ruderclubs und goldene Abendreflexe im Blickfeld der Villa.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Lago+di+Pusiano%2C+Italy",
  },
  "villa-carlotta": {
    name: "Villa Carlotta",
    lat: 45.9859,
    lon: 9.2308,
    area: "Tremezzo",
    kind: "estate",
    distanceFromVilla: { en: "38 min + ferry", it: "38 min + traghetto", fr: "38 min + ferry", de: "38 Min. + Fähre" },
    summary: {
      en: "Seventeenth-century lakeside palace celebrated for Canova sculptures and eight hectares of terraced botanical gardens bursting with azaleas, rhododendrons, and bamboo.",
      it: "Dimora seicentesca celebre per le sculture di Canova e otto ettari di giardini botanici terrazzati con azalee, rododendri e bambù.",
      fr: "Palais du XVIIe siècle célèbre pour ses sculptures de Canova et ses huit hectares de jardins botaniques en terrasses riches en azalées et bambous.",
      de: "Prachtvolle Villa aus dem 17. Jh. mit Canova-Skulpturen und acht Hektar terrassierten botanischen Gärten voller Azaleen und Rhododendren.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Villa+Carlotta%2C+Tremezzo%2C+Italy",
    website: "https://www.villacarlotta.it/",
  },
  "villa-balbianello": {
    name: "Villa del Balbianello",
    lat: 45.9652,
    lon: 9.2025,
    area: "Lenno · Punta Balbianello",
    kind: "estate",
    distanceFromVilla: { en: "42 min + boat", it: "42 min + barca", fr: "42 min + bateau", de: "42 Min. + Boot" },
    summary: {
      en: "Dramatic loggia-crowned villa perched on a wooded peninsula — famed for its manicured cypresses, panoramic lake terraces, and iconic cinema scenes.",
      it: "Iconica villa con loggia sospesa su un promontorio boscoso — celebre per i cipressi potati ad arte, le terrazze sul lago e celebri film.",
      fr: "Villa emblématique coiffée d'une loggia sur une péninsule boisée — réputée pour ses cyprès sculptés, ses terrasses panoramiques et le cinéma.",
      de: "Berühmte Loggia-Villa auf einer bewaldeten Halbinsel — bekannt für kunstvoll geschnittene Zypressen, Panoramaterrassen und legendäre Filmszenen.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Villa+del+Balbianello%2C+Lenno%2C+Italy",
    website: "https://fondoambiente.it/luoghi/villa-del-balbianello",
  },
  "villa-melzi": {
    name: "Villa Melzi",
    lat: 45.9806,
    lon: 9.2554,
    area: "Bellagio",
    kind: "estate",
    distanceFromVilla: { en: "30 min drive", it: "30 min in auto", fr: "30 min en voiture", de: "30 Min. Fahrt" },
    summary: {
      en: "Neoclassical lakeside estate in Bellagio with tranquil English-style gardens, water-lily ponds, a Moorish pavilion, and shaded plane-tree promenades.",
      it: "Dimora neoclassica a Bellagio con giardini all'inglese lungo riva, stagni di ninfee, chiosco moresco e viali ombreggiati di platani.",
      fr: "Domaine néoclassique à Bellagio doté de jardins à l'anglaise au bord de l'eau, d'étangs de nénuphars et d'allées de platanes ombragées.",
      de: "Klassizistische Villa in Bellagio mit weitläufigem englischem Landschaftsgarten, Seerosenteichen und schattiger Platanenallee am Ufer.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Giardini+di+Villa+Melzi%2C+Bellagio%2C+Italy",
    website: "https://giardinidivillamelzi.it/",
  },
  "villa-monastero": {
    name: "Villa Monastero",
    lat: 46.0082,
    lon: 9.2869,
    area: "Varenna",
    kind: "estate",
    distanceFromVilla: { en: "36 min drive", it: "36 min in auto", fr: "36 min en voiture", de: "36 Min. Fahrt" },
    summary: {
      en: "Former Cistercian monastery turned eclectic lakeside villa in Varenna, stretching nearly 2 km along the shore with botanical terraces and sculpted balustrades.",
      it: "Antico monastero cistercense trasformato in villa eclettica a Varenna, con quasi 2 km di giardini botanici terrazzati affacciati sul lago.",
      fr: "Ancien monastère cistercien devenu villa éclectique à Varenna, étirant près de 2 km de jardins botaniques en terrasses au bord du lac.",
      de: "Ehemaliges Zisterzienserkloster in Varenna mit fast 2 km langen botanischen Uferterrassen, historischen Salons und kunstvollen Balustraden.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Villa+Monastero%2C+Varenna%2C+Italy",
    website: "https://www.villamonastero.eu/",
  },
  "castello-vezio": {
    name: "Castello di Vezio",
    lat: 46.0137,
    lon: 9.2877,
    area: "Varenna · Perledo",
    kind: "heritage",
    distanceFromVilla: { en: "40 min drive", it: "40 min in auto", fr: "40 min en voiture", de: "40 Min. Fahrt" },
    summary: {
      en: "Medieval watchtower crowning the olive-clad ridge above Varenna, offering sweeping views of the Bellagio promontory and daily falconry demonstrations.",
      it: "Torre medievale tra gli uliveti sopra Varenna, con vista spettacolare sul promontorio di Bellagio e spettacoli di falconeria.",
      fr: "Tour de guet médiévale dominant les oliveraies au-dessus de Varenna, offrant une vue splendide sur Bellagio et des démonstrations de fauconnerie.",
      de: "Mittelalterlicher Wehrturm über den Olivenhainen von Varenna mit herrlichem Blick auf Bellagio und Greifvogel-Vorführungen.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Castello+di+Vezio%2C+Perledo%2C+Italy",
    website: "https://www.castellodivezio.it/",
  },
  "abbazia-piona": {
    name: "Abbazia di Piona",
    lat: 46.1239,
    lon: 9.3304,
    area: "Colico · Olgiasca",
    kind: "heritage",
    distanceFromVilla: { en: "50 min drive", it: "50 min in auto", fr: "50 min en voiture", de: "50 Min. Fahrt" },
    summary: {
      en: "Serene 12th-century Cistercian abbey on the Olgiasca peninsula with a Romanesque cloister, lake reflections, and herbal liqueurs crafted by the monks.",
      it: "Quieta abbazia cistercense del XII secolo sulla penisola di Olgiasca, con chiostro romanico e liquori d'erbe preparati dai monaci.",
      fr: "Paisible abbaye cistercienne du XIIe siècle sur la presqu'île d'Olgiasca, célèbre pour son cloître roman et les liqueurs des moines.",
      de: "Stille Zisterzienserabtei aus dem 12. Jh. auf der Halbinsel Olgiasca mit romanischem Kreuzgang und klösterlichen Kräuterlikören.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Abbazia+di+Piona%2C+Colico%2C+Italy",
    website: "https://www.abbaziadipiona.it/",
  },
  "isola-comacina": {
    name: "Isola Comacina",
    lat: 45.9547,
    lon: 9.1669,
    area: "Ossuccio",
    kind: "heritage",
    distanceFromVilla: { en: "40 min + boat", it: "40 min + barca", fr: "40 min + bateau", de: "40 Min. + Boot" },
    summary: {
      en: "Lake Como's only island — a lush, wooded sanctuary of Romanesque ruins, olive groves, artists' cottages, and a storied lakeside locanda.",
      it: "L'unica isola del Lago di Como: un santuario verde di rovine romaniche, uliveti, case d'artista e una celebre locanda sul lago.",
      fr: "L'unique île du lac de Côme : un havre verdoyant mêlant vestiges romans, oliveraies, maisons d'artistes et une table mythique.",
      de: "Die einzige Insel im Comer See — eine grüne Oase mit romanischen Ruinen, Olivenhainen, Künstlerhäusern und legendärer Locanda.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Isola+Comacina%2C+Italy",
  },
  bellagio: {
    name: "Bellagio",
    lat: 45.988,
    lon: 9.262,
    area: "Centro Lago",
    kind: "town",
    distanceFromVilla: { en: "30 min drive", it: "30 min in auto", fr: "30 min en voiture", de: "30 Min. Fahrt" },
    summary: {
      en: "The 'Pearl of Lake Como' perched where the lake splits into two branches — stepped cobbled lanes, silk boutiques, waterfront cafés, and mid-lake ferries.",
      it: "La 'Perla del Lario' sulla punta dove il lago si divide in due rami — vicoli a gradoni, botteghe, caffè sul lungolago e battelli.",
      fr: "La « Perle du lac de Côme » à la pointe séparant les deux bras — ruelles en escalier, boutiques de soie, cafés et embarcadère central.",
      de: "Die „Perle des Comer Sees“ an der Landspitze zwischen den Seearmen — Treppengassen, Boutiquen, Ufercafés und zentrale Fährverbindungen.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Bellagio%2C+Italy",
  },
  varenna: {
    name: "Varenna",
    lat: 46.01,
    lon: 9.285,
    area: "Riviera Orientale",
    kind: "town",
    distanceFromVilla: { en: "35 min drive", it: "35 min in auto", fr: "35 min en voiture", de: "35 Min. Fahrt" },
    summary: {
      en: "Pastel fishing village linked by the cliffside Passeggiata degli Innamorati, lively piazza cafés, historic villas, and direct ferries to Bellagio and Menaggio.",
      it: "Borgo pastello unito dalla Passeggiata degli Innamorati a picco sull'acqua, piazzette vivaci, ville storiche e traghetti per Bellagio e Menaggio.",
      fr: "Village de pêcheurs pastel relié par la Passeggiata degli Innamorati, avec ses cafés en terrasse, ses villas et ses ferries vers Bellagio.",
      de: "Pastellfarbenes Fischerdorf mit der Uferpromenade Passeggiata degli Innamorati, lebendiger Piazza, Villen und Fähren nach Bellagio.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Varenna%2C+Italy",
  },
  menaggio: {
    name: "Menaggio",
    lat: 46.02,
    lon: 9.238,
    area: "Sponda Occidentale",
    kind: "town",
    distanceFromVilla: { en: "35 min + ferry", it: "35 min + traghetto", fr: "35 min + ferry", de: "35 Min. + Fähre" },
    summary: {
      en: "Sunlit western-shore resort town with a wide lakeside promenade, historic golf club, Piazza Garibaldi cafés, and gateway trails toward Lake Lugano.",
      it: "Elegante cittadina sulla sponda occidentale con ampio lungolago, storico golf club, Piazza Garibaldi e sentieri verso il Lago di Lugano.",
      fr: "Élégante station de la rive ouest avec sa promenade au bord de l'eau, son golf historique, la Piazza Garibaldi et l'accès vers Lugano.",
      de: "Sonniges Städtchen am Westufer mit weiter Seepromenade, historischem Golfclub, Piazza Garibaldi und Wegen Richtung Luganer See.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Menaggio%2C+Italy",
  },
  como: {
    name: "Como",
    lat: 45.81,
    lon: 9.082,
    area: "Capoluogo Lariano",
    kind: "town",
    distanceFromVilla: { en: "25 min drive", it: "25 min in auto", fr: "25 min en voiture", de: "25 Min. Fahrt" },
    summary: {
      en: "Historic silk capital anchored by its Gothic-Renaissance Duomo, rationalist architecture, lively walled old town, hydrofoils, and the Brunate funicular.",
      it: "Storica capitale della seta con il Duomo gotico-rinascimentale, centro murato vivace, aliscafi per tutto il lago e funicolare per Brunate.",
      fr: "Capitale historique de la soie autour de son Duomo gothique-Renaissance, de sa vieille ville fortifiée, des hydroglisseurs et du funiculaire.",
      de: "Historische Seidenstadt mit gotischem Dom, lebhafter Altstadt innerhalb der Stadtmauern, Schnellbooten und der Standseilbahn nach Brunate.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Como%2C+Italy",
  },
  lecco: {
    name: "Lecco",
    lat: 45.855,
    lon: 9.393,
    area: "Ramo di Lecco",
    kind: "town",
    distanceFromVilla: { en: "18 min drive", it: "18 min in auto", fr: "18 min en voiture", de: "18 Min. Fahrt" },
    summary: {
      en: "Dramatically framed by the jagged Resegone peaks — Alessandro Manzoni's literary city with an airy lakefront, piazzas, and rail links to Milan.",
      it: "Incorniciata dalle guglie del Resegone — la città manzoniana con un ampio lungolago, piazze eleganti e treni diretti per Milano.",
      fr: "Encadrée par les crêtes du Resegone — la cité littéraire de Manzoni avec sa promenade lacustre, ses places et ses trains vers Milan.",
      de: "Eindrucksvoll eingerahmt vom Resegone — Manzonis Literaturstadt mit luftiger Seepromenade, lebendigen Plätzen und Bahnanschluss nach Mailand.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Lecco%2C+Italy",
  },
  gravedona: {
    name: "Gravedona",
    lat: 46.1462,
    lon: 9.3025,
    area: "Alto Lario",
    kind: "town",
    distanceFromVilla: { en: "58 min drive", it: "58 min in auto", fr: "58 min en voiture", de: "58 Min. Fahrt" },
    summary: {
      en: "Jewel of the northern lake prized for the lakeside Romanesque church of Santa Maria del Tiglio, Palazzo Gallio, and steady afternoon sailing breezes.",
      it: "Gioiello dell'Alto Lario celebre per Santa Maria del Tiglio sul lago, Palazzo Gallio e le brezze pomeridiane per la vela.",
      fr: "Joyau du haut lac réputé pour l'église romane Santa Maria del Tiglio, le Palazzo Gallio et les brises idéales pour la voile.",
      de: "Perle am Nordufer mit der romanischen Kirche Santa Maria del Tiglio, dem Palazzo Gallio und verlässlichem Nachmittags-Segelwind.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Gravedona%2C+Italy",
  },
  colico: {
    name: "Colico",
    lat: 46.1355,
    lon: 9.3712,
    area: "Alto Lario · Valtellina",
    kind: "town",
    distanceFromVilla: { en: "46 min drive", it: "46 min in auto", fr: "46 min en voiture", de: "46 Min. Fahrt" },
    summary: {
      en: "Breezy northern hub where Lake Como meets the Valtellina Alps — renowned for kitesurfing, beaches, Pian di Spagna reserve, and alpine wine valleys.",
      it: "Vivace località dell'Alto Lario alle porte della Valtellina — meta d'elezione per kitesurf, spiagge, Pian di Spagna e vini alpini.",
      fr: "Station ventée au nord du lac, porte de la Valteline — prisée pour le kitesurf, ses plages, la réserve de Pian di Spagna et ses vignobles.",
      de: "Windiges Nordufer am Tor zum Veltlin — beliebt bei Kitesurfern, mit Stränden, dem Naturschutzgebiet Pian di Spagna und Weinbergen.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Colico%2C+Italy",
  },
  bellano: {
    name: "Bellano",
    lat: 46.0428,
    lon: 9.3046,
    area: "Riviera Orientale",
    kind: "town",
    distanceFromVilla: { en: "38 min drive", it: "38 min in auto", fr: "38 min en voiture", de: "38 Min. Fahrt" },
    summary: {
      en: "Authentic eastern-shore town famous for the Orrido di Bellano — a dramatic 15-million-year-old waterfall gorge spanned by suspended walkways.",
      it: "Autentico borgo sulla sponda orientale celebre per l'Orrido di Bellano — una spettacolare gola naturale con passerelle sospese sulle cascate.",
      fr: "Bourg authentique de la rive est célèbre pour l'Orrido di Bellano — une gorge spectaculaire parcourue par des passerelles suspendues.",
      de: "Authentischer Ort am Ostufer, berühmt für die Schlucht Orrido di Bellano mit hängenden Stegen über tosenden Wasserfällen.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Bellano%2C+Italy",
  },
  longone: {
    name: "Longone al Segrino",
    lat: 45.81588,
    lon: 9.25036,
    area: "Triangolo Lariano",
    kind: "town",
    distanceFromVilla: { en: "2 min walk", it: "2 min a piedi", fr: "2 min à pied", de: "2 Min. zu Fuß" },
    summary: {
      en: "Our quiet hillside village above Lago del Segrino, home to artisan bakeries, morning espresso bars, and leafy footpaths into the Brianza hills.",
      it: "Il nostro tranquillo borgo collinare sopra il Lago del Segrino, con pasticcerie artigianali, caffè del mattino e sentieri nel verde.",
      fr: "Notre paisible village perché au-dessus du lac de Segrino, avec ses boulangeries artisanales, ses cafés matinaux et ses sentiers boisés.",
      de: "Unser ruhiges Hügeldorf über dem Lago del Segrino mit traditionellen Bäckereien, Espressobars und grünen Wanderwegen.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Longone+al+Segrino%2C+Italy",
  },
  erba: {
    name: "Erba",
    lat: 45.8088,
    lon: 9.22609,
    area: "Alta Brianza",
    kind: "town",
    distanceFromVilla: { en: "6 min drive", it: "6 min in auto", fr: "6 min en voiture", de: "6 Min. Fahrt" },
    summary: {
      en: "Convenient market town minutes from the villa with Thursday open-air markets, gelaterias, groceries, wine shops, and direct trains to Milan Cadorna.",
      it: "Comoda cittadina a pochi minuti dalla villa con mercato settimanale, gelaterie, supermercati, enoteche e treni diretti per Milano Cadorna.",
      fr: "Petite ville pratique à quelques minutes de la villa : marchés, glaciers, commerces, cavistes et trains directs pour Milan Cadorna.",
      de: "Lebhafte Marktstadt wenige Minuten von der Villa entfernt mit Wochenmarkt, Gelaterien, Supermärkten und Direktzug nach Mailand.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Erba%2C+Italy",
  },
  pusiano: {
    name: "Pusiano",
    lat: 45.81388,
    lon: 9.28184,
    area: "Lago di Pusiano",
    kind: "town",
    distanceFromVilla: { en: "6 min drive", it: "6 min in auto", fr: "6 min en voiture", de: "6 Min. Fahrt" },
    summary: {
      en: "Charming waterfront village on Lago di Pusiano featuring Palazzo Beauharnais, lakeside promenades, and two of our favorite local trattorias.",
      it: "Grazioso borgo sul Lago di Pusiano con Palazzo Beauharnais, passeggiata a lago e due tra le nostre trattorie preferite.",
      fr: "Charmant village au bord du lac de Pusiano avec le Palazzo Beauharnais, sa promenade et deux de nos trattorias préférées.",
      de: "Malerisches Uferdorf am Lago di Pusiano mit dem Palazzo Beauharnais, Seepromenade und zwei unserer liebsten Trattorien.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Pusiano%2C+Italy",
  },
  eupilio: {
    name: "Eupilio",
    lat: 45.81808,
    lon: 9.26984,
    area: "Lago del Segrino",
    kind: "town",
    distanceFromVilla: { en: "4 min drive", it: "4 min in auto", fr: "4 min en voiture", de: "4 Min. Fahrt" },
    summary: {
      en: "Peaceful lakeside hamlet nestled between Lago del Segrino and Lago di Pusiano, ideal for cycling loops and quiet country lanes.",
      it: "Tranquillo borgo incastonato tra il Lago del Segrino e il Lago di Pusiano, perfetto per giri in bici e passeggiate tra le ville.",
      fr: "Hameau paisible niché entre les lacs de Segrino et de Pusiano, idéal pour le vélo et les promenades champêtres.",
      de: "Ruhiger Ort zwischen Lago del Segrino und Lago di Pusiano — ideal für Radtouren und entspannte Spaziergänge.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Eupilio%2C+Italy",
  },
  canzo: {
    name: "Canzo",
    lat: 45.85,
    lon: 9.275,
    area: "Valassina",
    kind: "town",
    distanceFromVilla: { en: "10 min drive", it: "10 min in auto", fr: "10 min en voiture", de: "10 Min. Fahrt" },
    summary: {
      en: "Historic gateway to the Valassina forests and the dramatic limestone spires of Corni di Canzo, with Art Nouveau villas and chestnut trails.",
      it: "Storica porta della Valassina e dei Corni di Canzo, tra ville Liberty, boschi di castagni e sentieri panoramici.",
      fr: "Porte historique de la Valassina et des Corni di Canzo, entre villas Liberty, forêts de châtaigniers et sentiers de montagne.",
      de: "Historisches Tor zur Valassina und den Kalkgipfeln der Corni di Canzo mit Jugendstilvillen und Kastanienwäldern.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Canzo%2C+Italy",
  },
  civenna: {
    name: "Civenna",
    lat: 45.941,
    lon: 9.271,
    area: "Bellagio · Ghisallo",
    kind: "town",
    distanceFromVilla: { en: "22 min drive", it: "22 min in auto", fr: "22 min en voiture", de: "22 Min. Fahrt" },
    summary: {
      en: "High-perched balcony hamlet just above Bellagio near the famed Madonna del Ghisallo cycling chapel, offering sweeping views over the Lecco branch.",
      it: "Balcone panoramico poco sopra Bellagio, vicino al santuario del Ghisallo, con vista grandiosa sul ramo di Lecco e sulle Grigne.",
      fr: "Balcon panoramique au-dessus de Bellagio près du sanctuaire cycliste du Ghisallo, offrant une vue imprenable sur le bras de Lecco.",
      de: "Aussichtsdorf hoch über Bellagio nahe der berühmten Radfahrer-Kapelle Madonna del Ghisallo mit weitem Blick über den Lecco-Arm.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Civenna%2C+Italy",
  },
  oliveto: {
    name: "Oliveto Lario",
    lat: 45.93,
    lon: 9.284,
    area: "Ramo di Lecco",
    kind: "town",
    distanceFromVilla: { en: "20 min drive", it: "20 min in auto", fr: "20 min en voiture", de: "20 Min. Fahrt" },
    summary: {
      en: "Quiet eastern-facing lakeside shoreline of Onno, Vassena, and Limonta with pebble beaches, kayak launches, and dramatic views of the Grigne cliffs.",
      it: "Riva tranquilla tra Onno, Vassena e Limonta con spiaggette di ciottoli, noleggio kayak e vista scenografica sulle pareti delle Grigne.",
      fr: "Rivage paisible d'Onno, Vassena et Limonta avec plages de galets, départs en kayak et vue saisissante sur les falaises des Grigne.",
      de: "Ruhiger Uferabschnitt mit Kiesstränden, Kajakverleih und dramatischem Blick hinüber zu den Felswänden der Grigne.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Oliveto+Lario%2C+Italy",
  },
  albavilla: {
    name: "Albavilla",
    lat: 45.8,
    lon: 9.187,
    area: "Alta Brianza",
    kind: "town",
    distanceFromVilla: { en: "10 min drive", it: "10 min in auto", fr: "10 min en voiture", de: "10 Min. Fahrt" },
    summary: {
      en: "Leafy pre-alpine village at the foot of Monte Bolettone, known for historic stone villas, chestnut groves, and panoramic ridge hikes.",
      it: "Borgo prealpino ai piedi del Monte Bolettone, noto per le ville storiche in pietra, i castagneti e i sentieri verso l'Alpe del Viceré.",
      fr: "Village préalpin au pied du Monte Bolettone, apprécié pour ses villas historiques en pierre, ses châtaigneraies et ses randonnées.",
      de: "Grünes Voralpendorf am Fuße des Monte Bolettone, bekannt für historische Steinvillen, Kastanienwälder und Höhenwanderungen.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Albavilla%2C+Italy",
  },
  grigna: {
    name: "Grigna Settentrionale",
    lat: 45.954,
    lon: 9.3875,
    area: "Valsassina · 2,410 m",
    kind: "mountain",
    distanceFromVilla: { en: "42 min to trailhead", it: "42 min ai sentieri", fr: "42 min des sentiers", de: "42 Min. zum Einstieg" },
    summary: {
      en: "The iconic 2,410 m limestone massif rising dramatically above the Lecco branch — celebrated for alpine ridges, mountain rifugi, and 360° Lombard panoramas.",
      it: "L'iconico massiccio calcareo di 2.410 m sopra il ramo di Lecco — celebre per le creste alpine, i rifugi e i panorami a 360°.",
      fr: "Massif calcaire emblématique culminant à 2 410 m au-dessus du bras de Lecco — prisé pour ses crêtes alpines et ses refuges.",
      de: "Das markante 2.410 m hohe Kalkmassiv über dem Lecco-Arm — berühmt für alpine Grate, Berghütten und 360°-Panoramablicke.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Grigna+Settentrionale%2C+Italy",
  },
  "monte-legnone": {
    name: "Monte Legnone",
    lat: 46.095,
    lon: 9.415,
    area: "Alto Lario · 2,609 m",
    kind: "mountain",
    distanceFromVilla: { en: "55 min to trailhead", it: "55 min ai sentieri", fr: "55 min des sentiers", de: "55 Min. zum Einstieg" },
    summary: {
      en: "The highest summit overlooking Lake Como (2,609 m) — a sharp pyramidal peak rewarded with views from Monte Rosa to the Bernina glaciers.",
      it: "La vetta più alta affacciata sul Lago di Como (2.609 m) — una piramide spettacolare con vista dal Monte Rosa ai ghiacciai del Bernina.",
      fr: "Le plus haut sommet dominant le lac de Côme (2 609 m) — une pyramide majestueuse offrant une vue du Mont Rose au massif de la Bernina.",
      de: "Der höchste Gipfel über dem Comer See (2.609 m) — eine eindrucksvolle Pyramide mit Fernsicht vom Monte Rosa bis zum Bernina.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Monte+Legnone%2C+Italy",
  },
  bobbio: {
    name: "Piani di Bobbio",
    lat: 45.96447,
    lon: 9.49237,
    area: "Valsassina · 1,700 m",
    kind: "mountain",
    distanceFromVilla: { en: "40 min + cableway", it: "40 min + cabinovia", fr: "40 min + télécabine", de: "40 Min. + Seilbahn" },
    summary: {
      en: "High alpine plateau reached by cableway from Barzio — gentle ski slopes and snowshoeing in winter, wildflower pastures and polenta rifugi in summer.",
      it: "Altopiano alpino raggiungibile in cabinovia da Barzio — piste da sci e ciaspole in inverno, pascoli fioriti e rifugi in estate.",
      fr: "Plateau alpin accessible en télécabine depuis Barzio — ski et raquettes en hiver, alpages fleuris et refuges gourmands en été.",
      de: "Hochplateau per Seilbahn ab Barzio erreichbar — Skifahren im Winter, Blumenwiesen und gemütliche Berghütten im Sommer.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Piani+di+Bobbio%2C+Italy",
    website: "https://www.pianidibobbio.com/",
  },
  "piani-erna": {
    name: "Piani d'Erna",
    lat: 45.8622,
    lon: 9.442,
    area: "Lecco · Resegone",
    kind: "mountain",
    distanceFromVilla: { en: "24 min + cable car", it: "24 min + funivia", fr: "24 min + téléphérique", de: "24 Min. + Seilbahn" },
    summary: {
      en: "A 5-minute cable car ride above Lecco to a sweeping natural belvedere at the foot of Mount Resegone, with treetop trails, mountain huts, and lake vistas.",
      it: "A soli 5 minuti di funivia sopra Lecco, un balcone naturale ai piedi del Resegone con sentieri, rifugi e viste spettacolari sul lago.",
      fr: "À 5 minutes en téléphérique au-dessus de Lecco, un belvédère naturel au pied du Resegone avec sentiers, refuges et panoramas sur le lac.",
      de: "In nur 5 Minuten per Seilbahn über Lecco zu einem grandiosen Naturbalkon am Fuß des Resegone mit Wanderwegen und Berghütten.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Piani+d%27Erna%2C+Lecco%2C+Italy",
    website: "https://www.pianidibobbio.com/it/piani-d-erna",
  },
  brunate: {
    name: "Brunate",
    lat: 45.818,
    lon: 9.0955,
    area: "Como · 715 m",
    kind: "mountain",
    distanceFromVilla: { en: "25 min + funicular", it: "25 min + funicolare", fr: "25 min + funiculaire", de: "25 Min. + Standseilbahn" },
    summary: {
      en: "The historic 'Balcony of the Alps' linked to Como by a 7-minute vintage funicular — Art Nouveau villas, the Volta Lighthouse, and sunset views over the lake.",
      it: "Lo storico 'Balcone delle Alpi' collegato a Como da una funicolare di 7 minuti — ville Liberty, Faro Voltiano e tramonti sul lago.",
      fr: "Le « Balcon des Alpes » relié à Côme en 7 minutes par un funiculaire historique — villas Liberty, phare de Volta et couchers de soleil.",
      de: "Der „Balkon der Alpen“, in 7 Minuten per historischer Standseilbahn ab Como erreichbar — Jugendstilvillen, Volta-Leuchtturm und Weitblick.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Brunate%2C+Italy",
    website: "https://www.funicolarecomo.it/",
  },
  "food-17": {
    name: "Trattoria Alla Pergola",
    lat: 45.8142,
    lon: 9.2835,
    area: "Pusiano",
    kind: "food",
    distanceFromVilla: { en: "6 min drive", it: "6 min in auto", fr: "6 min en voiture", de: "6 Min. Fahrt" },
    summary: {
      en: "Beloved lakeside trattoria in Pusiano serving handmade Lombard pasta, freshwater lake fish, and seasonal dishes beneath a leafy terrace pergola.",
      it: "Amata trattoria sul lago a Pusiano con pasta fresca fatta in casa, pesce di lago e cucina stagionale sotto il pergolato.",
      fr: "Trattoria appréciée au bord du lac à Pusiano : pâtes fraîches lombardes, poissons du lac et cuisine de saison sous la pergola.",
      de: "Beliebte Trattoria am See in Pusiano mit hausgemachter lombardischer Pasta, Seefisch und saisonaler Küche unter der Pergola.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Trattoria+Alla+Pergola%2C+Pusiano%2C+Italy",
    website: "https://trattoriaallapergolapusiano.com/",
  },
  "food-18": {
    name: "Ristorante Negri",
    lat: 45.8118,
    lon: 9.2795,
    area: "Pusiano",
    kind: "food",
    distanceFromVilla: { en: "6 min drive", it: "6 min in auto", fr: "6 min en voiture", de: "6 Min. Fahrt" },
    summary: {
      en: "Refined family-run dining right on the shore of Lago di Pusiano, pairing classic Brianza recipes with an intimate waterfront terrace.",
      it: "Ristorante storico a conduzione familiare in riva al Lago di Pusiano, con ricette classiche brianzole e terrazza sull'acqua.",
      fr: "Table familiale raffinée directement au bord du lac de Pusiano, mariant recettes traditionnelles de Brianza et terrasse sur l'eau.",
      de: "Familiengeführtes Restaurant direkt am Ufer des Lago di Pusiano mit klassischer Brianza-Küche und herrlicher Seeterrasse.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Ristorante+Negri%2C+Pusiano%2C+Italy",
    website: "https://www.lagodipusiano.com/listings/ristorante-negri/",
  },
  "food-19": {
    name: "Mercato 38",
    lat: 45.8105,
    lon: 9.224,
    area: "Erba",
    kind: "food",
    distanceFromVilla: { en: "6 min drive", it: "6 min in auto", fr: "6 min en voiture", de: "6 Min. Fahrt" },
    summary: {
      en: "Contemporary bistro and wine bar in Erba known for curated Italian vintages, seasonal small plates, and vibrant evening aperitivi.",
      it: "Bistrot contemporaneo ed enoteca a Erba, ideale per vini italiani selezionati, piatti stagionali e aperitivi serali.",
      fr: "Bistrot contemporain et bar à vins à Erba, réputé pour sa cave italienne, ses assiettes de saison et ses apéritifs animés.",
      de: "Modernes Bistro und Weinbar in Erba mit erlesenen italienischen Weinen, saisonaler Küche und entspanntem Aperitivo.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Mercato+38%2C+Erba%2C+Italy",
  },
  "food-20": {
    name: "La Fornace",
    lat: 45.9315,
    lon: 9.286,
    area: "Oliveto Lario",
    kind: "food",
    distanceFromVilla: { en: "20 min drive", it: "20 min in auto", fr: "20 min en voiture", de: "20 Min. Fahrt" },
    summary: {
      en: "Atmospheric lakeside restaurant in Oliveto Lario on the road toward Bellagio — wood-fired specialties and relaxed sunset dinners overlooking the water.",
      it: "Ristorante suggestivo a Oliveto Lario lungo la strada per Bellagio — specialità al forno a legna e cene al tramonto sul lago.",
      fr: "Restaurant chaleureux à Oliveto Lario sur la route de Bellagio — spécialités au feu de bois et dîners face au lac.",
      de: "Stimmungsvolles Seerestaurant in Oliveto Lario auf dem Weg nach Bellagio — Holzofenspezialitäten und Abendessen am Wasser.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=La+Fornace%2C+Oliveto+Lario%2C+Italy",
  },
  "food-21": {
    name: "Pasticceria Roda",
    lat: 45.8178,
    lon: 9.2478,
    area: "Longone al Segrino",
    kind: "food",
    distanceFromVilla: { en: "3 min walk", it: "3 min a piedi", fr: "3 min à pied", de: "3 Min. zu Fuß" },
    summary: {
      en: "Our neighborhood artisan pasticceria in Longone — flaky warm brioche, mignon pastries, and velvety morning cappuccinos steps from the villa.",
      it: "La nostra pasticceria artigianale di fiducia a Longone — brioche calde, mignon e cappuccini perfetti a pochi passi dalla villa.",
      fr: "Notre pâtisserie artisanale de quartier à Longone — brioches chaudes, mignardises et cappuccinos du matin à deux pas de la villa.",
      de: "Unsere lokale Lieblings-Pasticceria in Longone — warme Brioches, feines Gebäck und Cappuccino nur wenige Schritte von der Villa.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Pasticceria+Roda%2C+Longone+al+Segrino%2C+Italy",
  },
  "food-22": {
    name: "Panificio Risorgimento",
    lat: 45.8142,
    lon: 9.2535,
    area: "Longone al Segrino",
    kind: "food",
    distanceFromVilla: { en: "3 min walk", it: "3 min a piedi", fr: "3 min à pied", de: "3 Min. zu Fuß" },
    summary: {
      en: "Traditional village bakery turning out crusty sourdough loaves, golden focaccia, and fresh pastries for effortless villa breakfasts and picnics.",
      it: "Forno tradizionale del paese con pane croccante, focaccia fragrante e dolci da forno perfetti per colazioni e picnic sul lago.",
      fr: "Boulangerie traditionnelle du village proposant pain croustillant, focaccia dorée et viennoiseries pour vos petits-déjeuners à la villa.",
      de: "Traditionelle Dorfbäckerei mit knusprigem Brot, goldener Focaccia und frischem Gebäck für Frühstück und Ausflüge.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Panificio+Risorgimento%2C+Longone+al+Segrino%2C+Italy",
  },
  "food-23": {
    name: "Pasticceria Sartori",
    lat: 45.8072,
    lon: 9.2295,
    area: "Erba",
    kind: "food",
    distanceFromVilla: { en: "6 min drive", it: "6 min in auto", fr: "6 min en voiture", de: "6 Min. Fahrt" },
    summary: {
      en: "Historic Erba pastry house famed for classic Lombard cakes, artisanal chocolates, and celebratory Sunday trays.",
      it: "Storica pasticceria di Erba rinomata per le torte classiche lombarde, i cioccolatini artigianali e i vassoi della domenica.",
      fr: "Pâtisserie historique d'Erba réputée pour ses gâteaux lombards classiques, ses chocolats artisanaux et ses plateaux du dimanche.",
      de: "Traditionsreiche Konditorei in Erba, berühmt für klassische lombardische Torten, feine Pralinen und Sonntagsgebäck.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Pasticceria+Sartori%2C+Erba%2C+Italy",
  },
  "food-24": {
    name: "I Dü Gelatee",
    lat: 45.8065,
    lon: 9.2235,
    area: "Erba",
    kind: "food",
    distanceFromVilla: { en: "6 min drive", it: "6 min in auto", fr: "6 min en voiture", de: "6 Min. Fahrt" },
    summary: {
      en: "Small-batch artisanal gelateria in Erba crafting velvety pistachio, Piedmont hazelnut, and seasonal fruit sorbets.",
      it: "Gelateria artigianale a Erba celebre per pistacchio, nocciola del Piemonte e sorbetti cremosi di frutta di stagione.",
      fr: "Glacier artisanal à Erba proposant pistache veloutée, noisette du Piémont et sorbets aux fruits de saison.",
      de: "Handwerkliche Gelateria in Erba mit cremigem Pistazien-, Piemont-Haselnuss-Eis und saisonalen Fruchtsorbets.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=I+D%C3%BC+Gelatee%2C+Erba%2C+Italy",
  },
  "food-25": {
    name: "Ramses",
    lat: 45.8185,
    lon: 9.2528,
    area: "Longone al Segrino",
    kind: "food",
    distanceFromVilla: { en: "3 min drive", it: "3 min in auto", fr: "3 min en voiture", de: "3 Min. Fahrt" },
    summary: {
      en: "Casual neighborhood favorite in Longone for crispy wood-fired pizzas and easy takeaway dinners to enjoy on the villa terrace.",
      it: "Locale informale a Longone ideale per pizze croccanti e cene d'asporto da gustare comodamente sulla terrazza della villa.",
      fr: "Adresse conviviale à Longone pour des pizzas croustillantes et des dîners à emporter sur la terrasse de la villa.",
      de: "Beliebtes Lokal in Longone für knusprige Pizza und unkompliziertes Abendessen zum Mitnehmen auf die Villenterrasse.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Ramses%2C+Longone+al+Segrino%2C+Italy",
  },
  "food-26": {
    name: "C’era una volta",
    lat: 45.8112,
    lon: 9.2285,
    area: "Erba",
    kind: "food",
    distanceFromVilla: { en: "6 min drive", it: "6 min in auto", fr: "6 min en voiture", de: "6 Min. Fahrt" },
    summary: {
      en: "Warm, rustic osteria in Erba celebrating slow-cooked Lombard comfort dishes, polenta, and local cheeses.",
      it: "Osteria calda e rustica a Erba dedicata ai piatti della tradizione lombarda, polenta e formaggi delle valli.",
      fr: "Osteria chaleureuse à Erba mettant à l'honneur la cuisine lombarde mijotée, la polenta et les fromages locaux.",
      de: "Gemütliche, rustikale Osteria in Erba mit traditionellen lombardischen Gerichten, Polenta und Alpkäse.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=C%E2%80%99era+una+volta%2C+Erba%2C+Italy",
  },
  "food-27": {
    name: "Mozzarella e Basilico",
    lat: 45.8094,
    lon: 9.2218,
    area: "Erba",
    kind: "food",
    distanceFromVilla: { en: "6 min drive", it: "6 min in auto", fr: "6 min en voiture", de: "6 Min. Fahrt" },
    summary: {
      en: "Lively Neapolitan-style pizzeria in Erba serving blistered sourdough pizzas topped with buffalo mozzarella and San Marzano tomatoes.",
      it: "Vivace pizzeria in stile napoletano a Erba con impasti lievitati, mozzarella di bufala e pomodori San Marzano.",
      fr: "Pizzeria napolitaine animée à Erba proposant des pizzas aériennes à la mozzarella di bufala et tomates San Marzano.",
      de: "Lebhafte neapolitanische Pizzeria in Erba mit luftigem Teig, Büffelmozzarella und San-Marzano-Tomaten.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Mozzarella+e+Basilico%2C+Erba%2C+Italy",
  },
  "food-28": {
    name: "Iperal",
    lat: 45.8058,
    lon: 9.2272,
    area: "Erba",
    kind: "food",
    distanceFromVilla: { en: "6 min drive", it: "6 min in auto", fr: "6 min en voiture", de: "6 Min. Fahrt" },
    summary: {
      en: "Well-stocked regional supermarket in Erba with a superb Valtellina cheese counter, fresh produce, cured meats, and Italian wines.",
      it: "Supermercato regionale fornitissimo a Erba con banco formaggi della Valtellina, prodotti freschi, salumi e vini italiani.",
      fr: "Supermarché régional très bien achalandé à Erba : fromages de Valteline, produits frais, charcuterie et vins italiens.",
      de: "Bestens sortierter regionaler Supermarkt in Erba mit Veltliner Käsetheke, frischem Obst, Feinkost und italienischen Weinen.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=Iperal%2C+Erba%2C+Italy",
  },
  "the-plate": {
    name: "The Plate · Pizzeria & Mini-Golf",
    lat: 45.8147,
    lon: 9.2508,
    area: "Longone al Segrino",
    kind: "food",
    distanceFromVilla: { en: "2 min walk / 1 min drive", it: "2 min a piedi", fr: "2 min à pied", de: "2 Min. zu Fuß" },
    summary: {
      en: "Friendly local pizzeria and outdoor mini-golf course right in Longone al Segrino — ideal for relaxed family dinners and an evening round.",
      it: "Pizzeria locale con mini-golf all’aperto proprio a Longone al Segrino, ideale per cene in famiglia e serate informali.",
      fr: "Pizzeria conviviale avec mini-golf en plein air à Longone al Segrino — idéale pour les dîners en famille.",
      de: "Gemütliche Pizzeria mit Minigolfplatz direkt in Longone al Segrino — ideal für Familienabende.",
    },
    directions: "https://www.google.com/maps/search/?api=1&query=The+Plate+Longone+al+Segrino%2C+Italy",
  },
};

// ============================================================================
// Localized UI Copy (EN / IT / FR / DE)
// ============================================================================

const UI_COPY = {
  en: {
    overview: "Lake Como & Prealps Overview",
    selectPlace: "Select a landmark or drag to explore",
    approx: "Illustrated cartography",
    sourceDem: "Terrarium DEM",
    sourceIllustrated: "Illustrated Relief",
    directions: "Directions",
    website: "Website",
    centerVilla: "Villa",
    resetView: "Reset view",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    orbit: "Rotate view",
    compassReset: "Reset orientation",
    hint: "Drag to pan · Scroll to zoom · Click a ribbon to explore",
    filters: {
      all: "All",
      "home-lakes": "Villa & Lakes",
      "estates-heritage": "Villas & Heritage",
      towns: "Towns",
      peaks: "Peaks & Trails",
      food: "Local Food",
    },
    groups: {
      "home-lakes": "Villa & Nearby Lakes",
      "estates-heritage": "Historic Villas & Heritage",
      towns: "Lake Towns & Villages",
      peaks: "Alpine Peaks & Viewpoints",
      food: "Local Dining & Pasticcerie",
    },
    kinds: {
      villa: "Villa",
      lake: "Lake",
      estate: "Historic Villa",
      heritage: "Heritage",
      town: "Town",
      mountain: "Peak & Trail",
      food: "Local Food",
    },
  },
  it: {
    overview: "Panoramica Lago di Como e Prealpi",
    selectPlace: "Seleziona un luogo o trascina per esplorare",
    approx: "Cartografia illustrata",
    sourceDem: "Rilievo Terrarium",
    sourceIllustrated: "Rilievo Illustrato",
    directions: "Indicazioni",
    website: "Sito web",
    centerVilla: "Villa",
    resetView: "Ripristina vista",
    zoomIn: "Ingrandisci",
    zoomOut: "Riduci",
    orbit: "Ruota vista",
    compassReset: "Ripristina orientamento",
    hint: "Trascina per spostarti · Scorri per zoomare · Clicca un luogo",
    filters: {
      all: "Tutti",
      "home-lakes": "Villa e Laghi",
      "estates-heritage": "Ville e Storia",
      towns: "Borghi",
      peaks: "Vette e Sentieri",
      food: "Sapori Locali",
    },
    groups: {
      "home-lakes": "La Villa e i Laghi Vicini",
      "estates-heritage": "Ville Storiche e Patrimonio",
      towns: "Borghi e Città sul Lago",
      peaks: "Vette Alpine e Belvedere",
      food: "Ristoranti e Pasticcerie",
    },
    kinds: {
      villa: "Villa",
      lake: "Lago",
      estate: "Villa Storica",
      heritage: "Patrimonio",
      town: "Borgo",
      mountain: "Vetta",
      food: "Sapori Locali",
    },
  },
  fr: {
    overview: "Vue d'ensemble · Lac de Côme",
    selectPlace: "Choisissez un lieu ou faites glisser la carte",
    approx: "Cartographie illustrée",
    sourceDem: "Relief Terrarium",
    sourceIllustrated: "Relief Illustré",
    directions: "Itinéraire",
    website: "Site web",
    centerVilla: "Villa",
    resetView: "Réinitialiser",
    zoomIn: "Zoom avant",
    zoomOut: "Zoom arrière",
    orbit: "Pivoter la vue",
    compassReset: "Réinitialiser le nord",
    hint: "Glissez pour explorer · Molette pour zoomer · Cliquez un lieu",
    filters: {
      all: "Tous",
      "home-lakes": "Villa & Lacs",
      "estates-heritage": "Villas & Patrimoine",
      towns: "Villages",
      peaks: "Sommets",
      food: "Gastronomie",
    },
    groups: {
      "home-lakes": "La Villa & Lacs Voisins",
      "estates-heritage": "Villas Historiques & Patrimoine",
      towns: "Villes & Villages du Lac",
      peaks: "Sommets & Belvédères",
      food: "Tables & Pâtisseries Locales",
    },
    kinds: {
      villa: "Villa",
      lake: "Lac",
      estate: "Villa Historique",
      heritage: "Patrimoine",
      town: "Village",
      mountain: "Sommet",
      food: "Gastronomie",
    },
  },
  de: {
    overview: "Überblick · Comer See & Voralpen",
    selectPlace: "Ort auswählen oder Karte ziehen",
    approx: "Illustrierte Kartografie",
    sourceDem: "Terrarium-Relief",
    sourceIllustrated: "Illustriertes Relief",
    directions: "Route",
    website: "Website",
    centerVilla: "Villa",
    resetView: "Ansicht zurücksetzen",
    zoomIn: "Vergrößern",
    zoomOut: "Verkleinern",
    orbit: "Ansicht drehen",
    compassReset: "Nordausrichtung",
    hint: "Ziehen zum Bewegen · Scrollen zum Zoomen · Ort anklicken",
    filters: {
      all: "Alle",
      "home-lakes": "Villa & Seen",
      "estates-heritage": "Villen & Kultur",
      towns: "Orte",
      peaks: "Gipfel & Wege",
      food: "Kulinarik",
    },
    groups: {
      "home-lakes": "Villa & Nahe Seen",
      "estates-heritage": "Historische Villen & Kultur",
      towns: "Städte & Dörfer am See",
      peaks: "Alpengipfel & Aussichtspunkte",
      food: "Restaurants & Pasticcerien",
    },
    kinds: {
      villa: "Villa",
      lake: "See",
      estate: "Historische Villa",
      heritage: "Kulturerbe",
      town: "Ort",
      mountain: "Gipfel",
      food: "Kulinarik",
    },
  },
};

const FILTER_ORDER = ["all", "home-lakes", "estates-heritage", "towns", "peaks", "food"];

function categoryOf(place) {
  if (place.kind === "villa" || place.kind === "lake") return "home-lakes";
  if (place.kind === "estate" || place.kind === "heritage") return "estates-heritage";
  if (place.kind === "town") return "towns";
  if (place.kind === "mountain") return "peaks";
  return "food";
}

// ============================================================================
// Geographic Constants & Water Bodies (Expanded Alpine Apron + Lake Como Core)
// ============================================================================

// Wide alpine & Lombardy apron so the terrain fills the entire canvas edge-to-edge
const BOUNDS = { west: 8.62, east: 9.96, south: 45.44, north: 46.52 };
// Pan clamp keeps focus on the Lake Como / Longone al Segrino core region
const PAN_LIMITS = { uMin: 0.34, uMax: 0.65, vMin: 0.34, vMax: 0.67 };
const ZOOM_LIMITS = { min: 1.65, max: 5.2 };
const GRID_SIZE = 104;
const DEFAULT_CAMERA = { u: 0.485, v: 0.535, zoom: 2.25, angle: -0.20 };

// Illustrated directional route arrows around the outer perimeter
const REGIONAL_ROUTES = [
  {
    id: "switzerland",
    lon: 9.18,
    lat: 46.48,
    labels: {
      en: "Switzerland · Lugano / St. Moritz",
      it: "Svizzera · Lugano / St. Moritz",
      fr: "Suisse · Lugano / St-Moritz",
      de: "Schweiz · Lugano / St. Moritz",
    },
    shortLabels: {
      en: "Switzerland",
      it: "Svizzera",
      fr: "Suisse",
      de: "Schweiz",
    },
  },
  {
    id: "valtellina",
    lon: 9.72,
    lat: 46.36,
    labels: {
      en: "Valtellina · Chiavenna",
      it: "Valtellina · Chiavenna",
      fr: "Valteline · Chiavenna",
      de: "Veltlin · Chiavenna",
    },
    shortLabels: {
      en: "Valtellina",
      it: "Valtellina",
      fr: "Valteline",
      de: "Veltlin",
    },
  },
  {
    id: "milan",
    lon: 9.19,
    lat: 45.47,
    labels: {
      en: "Milan · MXP / LIN (50–55 min)",
      it: "Milano · MXP / LIN (50–55 min)",
      fr: "Milan · MXP / LIN (50–55 min)",
      de: "Mailand · MXP / LIN (50–55 Min.)",
    },
    shortLabels: {
      en: "Milan",
      it: "Milano",
      fr: "Milan",
      de: "Mailand",
    },
  },
  {
    id: "bergamo",
    lon: 9.72,
    lat: 45.67,
    labels: {
      en: "Bergamo · BGY (50 min)",
      it: "Bergamo · BGY (50 min)",
      fr: "Bergame · BGY (50 min)",
      de: "Bergamo · BGY (50 Min.)",
    },
    shortLabels: {
      en: "Bergamo",
      it: "Bergamo",
      fr: "Bergame",
      de: "Bergamo",
    },
  },
  {
    id: "varese",
    lon: 8.70,
    lat: 45.88,
    labels: {
      en: "Varese · Lake Maggiore",
      it: "Varese · Lago Maggiore",
      fr: "Varèse · Lac Majeur",
      de: "Varese · Lago Maggiore",
    },
    shortLabels: {
      en: "L. Maggiore",
      it: "L. Maggiore",
      fr: "Lac Majeur",
      de: "L. Maggiore",
    },
  },
];

// Each water polyline has a surface elevation (m) and half-width in degrees
const WATER_BODIES = [
  // Lake Como — Western & Northern Main Arm (Como -> Bellagio -> Colico)
  {
    name: "como-west",
    depth: 198,
    width: 0.0085,
    path: [
      [9.080, 45.811],
      [9.076, 45.838],
      [9.106, 45.869],
      [9.132, 45.908],
      [9.168, 45.959],
      [9.205, 45.969],
      [9.234, 45.987],
      [9.257, 46.000],
      [9.269, 46.024],
      [9.277, 46.060],
      [9.298, 46.098],
      [9.321, 46.133],
      [9.354, 46.150],
    ],
  },
  // Centro Lago basin broadening between Bellagio, Varenna, Menaggio & Tremezzo
  {
    name: "como-centro",
    depth: 198,
    width: 0.0155,
    path: [
      [9.247, 45.994],
      [9.264, 46.007],
      [9.267, 46.022],
    ],
  },
  // Upper Lake Como broadening between Gravedona, Domaso & Colico
  {
    name: "como-north",
    depth: 198,
    width: 0.0145,
    path: [
      [9.318, 46.132],
      [9.342, 46.143],
      [9.360, 46.148],
    ],
  },
  // Piona Bay (Laghetto di Piona)
  {
    name: "piona-bay",
    depth: 198,
    width: 0.006,
    path: [
      [9.333, 46.125],
      [9.344, 46.122],
    ],
  },
  // Lake Como — Eastern (Lecco) Arm (Bellagio -> Varenna -> Lecco -> Garlate)
  {
    name: "como-lecco",
    depth: 198,
    width: 0.0085,
    path: [
      [9.260, 45.997],
      [9.286, 45.973],
      [9.310, 45.944],
      [9.333, 45.915],
      [9.364, 45.882],
      [9.389, 45.855],
      [9.402, 45.815],
      [9.415, 45.785],
    ],
  },
  // Lago di Mezzola (north-east above Pian di Spagna)
  {
    name: "mezzola",
    depth: 199,
    width: 0.0075,
    path: [
      [9.418, 46.178],
      [9.435, 46.197],
      [9.442, 46.212],
    ],
  },
  // Lago del Segrino (slender glacial ribbon right beside Villa with a View)
  {
    name: "segrino",
    depth: 374,
    width: 0.0024,
    path: [
      [9.260, 45.821],
      [9.263, 45.829],
      [9.267, 45.836],
    ],
  },
  // Lago di Pusiano (south of Longone/Eupilio/Pusiano)
  {
    name: "pusiano",
    depth: 257,
    width: 0.0068,
    path: [
      [9.257, 45.802],
      [9.272, 45.803],
      [9.287, 45.806],
    ],
  },
  // Lago di Annone (east of Pusiano toward Lecco)
  {
    name: "annone",
    depth: 224,
    width: 0.0065,
    path: [
      [9.327, 45.814],
      [9.347, 45.815],
      [9.365, 45.818],
    ],
  },
  // Lago di Lugano (western apron glimpse across the Swiss border)
  {
    name: "lugano",
    depth: 271,
    width: 0.009,
    path: [
      [8.950, 46.000],
      [9.015, 46.012],
      [9.085, 46.028],
      [9.120, 46.034],
    ],
  },
];

// Iconic Mid-Lake Ferry Routes (Monteverdi-style dashed nautical lines)
const FERRY_ROUTES = [
  [[9.260, 45.991], [9.271, 46.001], [9.282, 46.010]], // Bellagio <-> Varenna
  [[9.259, 45.993], [9.251, 46.008], [9.242, 46.019]], // Bellagio <-> Menaggio
  [[9.257, 45.989], [9.246, 45.988], [9.235, 45.987]], // Bellagio <-> Tremezzo / Villa Carlotta
  [[9.282, 46.011], [9.263, 46.016], [9.243, 46.019]], // Varenna <-> Menaggio
];

// Animated sailboats strictly constrained to open-water channel centerlines
const SAILBOATS = [
  {
    path: [[9.249, 45.994], [9.261, 46.006], [9.268, 46.021]], // Centro Lago open basin
    speed: 0.000075,
    phase: 0.12,
    scale: 0.96,
  },
  {
    path: [[9.284, 46.071], [9.300, 46.101], [9.322, 46.133]], // Upper Lake (Dervio -> Gravedona)
    speed: 0.000058,
    phase: 0.45,
    scale: 0.92,
  },
  {
    path: [[9.214, 45.974], [9.232, 45.986], [9.249, 45.994]], // Tremezzina open channel
    speed: 0.000068,
    phase: 0.72,
    scale: 0.88,
  },
  {
    path: [[9.306, 45.948], [9.325, 45.925], [9.349, 45.898]], // Lecco arm open channel
    speed: 0.000062,
    phase: 0.30,
    scale: 0.86,
  },
];

const CABLEWAY_KEYS = new Set(["bobbio", "piani-erna", "brunate"]);
const MAJOR_TOWNS = new Set(["bellagio", "varenna", "menaggio", "como", "lecco", "gravedona", "colico"]);
const DEFAULT_FEATURED = new Set([
  "villa",
  "segrino",
  "pusiano-lake",
  "bellagio",
  "varenna",
  "menaggio",
  "como",
  "lecco",
  "villa-carlotta",
  "villa-balbianello",
  "villa-melzi",
  "villa-monastero",
  "castello-vezio",
  "abbazia-piona",
  "isola-comacina",
  "gravedona",
  "colico",
  "bellano",
  "grigna",
  "monte-legnone",
  "bobbio",
  "piani-erna",
  "brunate",
  "erba",
  "pusiano",
  "canzo",
]);

// ============================================================================
// Pure Math & Geographic Helpers
// ============================================================================

const clamp = (val, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, val));
const lerp = (a, b, t) => a + (b - a) * t;
const gaussian = (u, v, x, y, sx, sy) => Math.exp(-(((u - x) ** 2) / sx + ((v - y) ** 2) / sy));

function toUV(lon, lat) {
  return [
    (lon - BOUNDS.west) / (BOUNDS.east - BOUNDS.west),
    (BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south),
  ];
}

function nearestWater(lon, lat) {
  // Carve out Isola Comacina as land inside the western branch
  if (Math.hypot((lon - 9.1669) * 0.7, lat - 45.9547) < 0.0036) {
    return [null, 0.012];
  }
  let bestDist = Infinity;
  let bestLake = null;
  for (const lake of WATER_BODIES) {
    for (let i = 1; i < lake.path.length; i++) {
      const [ax, ay] = lake.path[i - 1];
      const [bx, by] = lake.path[i];
      const dx = (bx - ax) * 0.7;
      const dy = by - ay;
      const px = (lon - ax) * 0.7;
      const py = lat - ay;
      const lenSq = dx * dx + dy * dy || 1e-9;
      const t = clamp((px * dx + py * dy) / lenSq);
      const d = Math.hypot(px - dx * t, py - dy * t);
      if (d < bestDist) {
        bestDist = d;
        bestLake = lake;
      }
    }
  }
  return [bestLake, bestDist];
}

function samplePolyline(path, t) {
  const segCount = path.length - 1;
  const scaled = clamp(t, 0, 1) * segCount;
  const idx = Math.min(segCount - 1, Math.floor(scaled));
  const localT = scaled - idx;
  const [ax, ay] = path[idx];
  const [bx, by] = path[idx + 1];
  return [lerp(ax, bx, localT), lerp(ay, by, localT)];
}

// Geographic peak definitions [lon, lat, heightMeters, spreadLon, spreadLat]
const PROCEDURAL_PEAKS = [
  // Lake Como Core Massifs
  [9.387, 45.954, 2150, 0.0028, 0.0040], // Grigna Settentrionale
  [9.389, 45.921, 1750, 0.0022, 0.0028], // Grigna Meridionale
  [9.415, 46.095, 2380, 0.0042, 0.0045], // Monte Legnone
  [9.468, 45.860, 1620, 0.0040, 0.0036], // Resegone / Piani d'Erna
  [9.492, 45.964, 1520, 0.0048, 0.0052], // Piani di Bobbio
  [9.210, 45.918, 1380, 0.0036, 0.0045], // Monte San Primo (Triangolo Lariano)
  [9.160, 46.095, 1880, 0.0055, 0.0065], // Monte Bregagno
  [9.020, 45.930, 1480, 0.0060, 0.0075], // Monte Generoso / Val d'Intelvi
  [9.245, 45.825, 240, 0.0075, 0.0050],  // Brianza hills around Longone/Erba
  // Wider Alpine & Prealpine Apron (Switzerland, Valtellina, Orobie, Varese)
  [9.320, 46.340, 2450, 0.024, 0.018],   // Val Bregaglia / Chiavenna Alps
  [9.060, 46.310, 2250, 0.022, 0.018],   // Ticino / Swiss Alpine ridge
  [9.720, 46.240, 2300, 0.028, 0.022],   // Valtellina / Bernina foothills
  [9.760, 46.000, 2050, 0.026, 0.025],   // Orobie Bergamasche Alps
  [9.680, 45.820, 1180, 0.022, 0.016],   // Bergamo Prealps
  [8.860, 46.120, 1650, 0.022, 0.020],   // Lugano / Tamaro ridge
  [8.790, 45.890, 920, 0.020, 0.018],    // Campo dei Fiori / Varese hills
];

function proceduralElevation(lon, lat, u, v, lake, dist) {
  let peaks = 0;
  for (let i = 0; i < PROCEDURAL_PEAKS.length; i++) {
    const [pLon, pLat, h, sx, sy] = PROCEDURAL_PEAKS[i];
    const [pu, pv] = toUV(pLon, pLat);
    peaks += h * gaussian(u, v, pu, pv, sx, sy);
  }

  // Gentle southward slope down from the Brianza foothills toward the Po Plain (Milan)
  const poPlainFade = clamp((lat - 45.55) / 0.28);

  // Subtle quilted organic hills inspired by Monteverdi's illustrated topography
  const quilt =
    (52 * Math.sin(u * 64 + 0.4) * Math.cos(v * 54 - 0.3) +
      28 * Math.sin((u + v) * 88) * Math.cos((u - v) * 72)) *
    (0.35 + 0.65 * poPlainFade);

  const rawLand = lerp(145, 255, poPlainFade) + peaks + quilt;

  if (!lake) return Math.max(140, rawLand);
  const blend = clamp((dist - lake.width) / 0.028);
  return lerp(lake.depth, rawLand, blend * blend * (3 - 2 * blend));
}

function buildTerrainMesh(sampleFn) {
  const mesh = new Array(GRID_SIZE * GRID_SIZE);
  for (let row = 0; row < GRID_SIZE; row++) {
    const v = row / (GRID_SIZE - 1);
    const lat = lerp(BOUNDS.north, BOUNDS.south, v);
    for (let col = 0; col < GRID_SIZE; col++) {
      const u = col / (GRID_SIZE - 1);
      const lon = lerp(BOUNDS.west, BOUNDS.east, u);
      const [lake, dist] = nearestWater(lon, lat);
      let z = sampleFn ? sampleFn(lon, lat) : undefined;
      if (z === undefined || Number.isNaN(z)) {
        z = proceduralElevation(lon, lat, u, v, lake, dist);
      }
      const isWater = Boolean(
        lake &&
          dist < lake.width &&
          (sampleFn ? Math.abs(z - lake.depth) < 38 || dist < lake.width * 0.65 : true)
      );
      if (isWater && lake) {
        z = lake.depth;
      }
      mesh[row * GRID_SIZE + col] = { u, v, z, water: isWater, lakeDepth: lake ? lake.depth : 198, shoreDist: dist };
    }
  }
  return mesh;
}

// ============================================================================
// Main Exported Initializer
// ============================================================================

export function initLakeComoMap({
  stageEl,
  pickerEl,
  selectionEl,
  directionsEl,
  websiteEl,
  returnEl,
  sourceEl,
  getLocale,
} = {}) {
  if (!stageEl) {
    throw new Error("initLakeComoMap requires a valid stageEl container.");
  }

  let locale = normalizeLocale(typeof getLocale === "function" ? getLocale() : document.documentElement.lang);
  let activeFilter = "all";
  let selectedKey = null;
  let elevationLoaded = false;
  let destroyed = false;
  let rafId = 0;
  let width = 1;
  let height = 1;
  let mesh = buildTerrainMesh();
  let lastPlaced = [];

  const reducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };

  // Camera state (current + target for smooth glide + drag inertia)
  const camera = { ...DEFAULT_CAMERA };
  const target = { ...DEFAULT_CAMERA };
  const activePointers = new Map();
  let isDragging = false;
  let dragMode = "pan"; // 'pan' or 'orbit'
  let dragStartX = 0;
  let dragStartY = 0;
  let pointerDownX = 0;
  let pointerDownY = 0;
  let dragMoved = false;
  let gestureHadMulti = false;
  let pinchPrevDist = 1;
  let pinchPrevAngle = 0;
  let pinchPrevMidX = 0;
  let pinchPrevMidY = 0;
  let velU = 0;
  let velV = 0;
  let hasInteracted = false;

  // Cached HUD/card exclusion boxes & element dimensions (updated on resize/syncUI, never in render())
  const hudCache = {
    cartouche: null,
    filters: null,
    chromeBR: null,
    card: null,
  };
  const arrowSizes = new Map();
  const nodeSizes = new Map();

  // --------------------------------------------------------------------------
  // Build DOM inside stageEl
  // --------------------------------------------------------------------------
  stageEl.innerHTML = "";
  const root = document.createElement("div");
  root.className = "map3d-root";

  const canvas = document.createElement("canvas");
  canvas.className = "map3d-canvas";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Interactive 3D illustrated map of Lake Como and Villa with a View");
  const ctx = canvas.getContext("2d");

  // Soft warm parchment vignette framing the wider alpine topography
  const vignetteEl = document.createElement("div");
  vignetteEl.className = "map3d-vignette";
  vignetteEl.setAttribute("aria-hidden", "true");

  // Perimeter directional route arrows to wider destinations
  const routesLayer = document.createElement("div");
  routesLayer.className = "map3d-routes";
  routesLayer.setAttribute("aria-hidden", "true");
  const routeEls = new Map();
  for (const route of REGIONAL_ROUTES) {
    const el = document.createElement("div");
    el.className = "map3d-route-arrow";
    el.innerHTML = `
      <span class="map3d-route-chevron" data-role="chevron">
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M8 2.2L12.6 12.6L8 10.1L3.4 12.6L8 2.2Z" fill="currentColor"/>
        </svg>
      </span>
      <span data-role="label"></span>
    `;
    routesLayer.appendChild(el);
    routeEls.set(route.id, {
      el,
      chevron: el.querySelector('[data-role="chevron"]'),
      label: el.querySelector('[data-role="label"]'),
      route,
    });
  }

  // Accessible ribbon nameplates layer
  const nodesLayer = document.createElement("div");
  nodesLayer.className = "map3d-nodes";

  // Top-left Monteverdi-inspired Cartouche
  const cartouche = document.createElement("div");
  cartouche.className = "map3d-cartouche";
  cartouche.innerHTML = `
    <p class="map3d-cartouche-title">Lago di Como</p>
    <div class="map3d-cartouche-sub">
      <span>Lario</span>
      <span class="map3d-cartouche-dot" aria-hidden="true"></span>
      <span class="map3d-cartouche-source" data-role="source"></span>
    </div>
  `;
  const cartoucheSourceEl = cartouche.querySelector('[data-role="source"]');

  // Category Filter Bar
  const filtersBar = document.createElement("div");
  filtersBar.className = "map3d-filters";
  filtersBar.setAttribute("role", "group");
  filtersBar.setAttribute("aria-label", "Map categories");
  const filterButtons = new Map();
  for (const id of FILTER_ORDER) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "map3d-filter-btn";
    btn.dataset.filter = id;
    btn.setAttribute("aria-pressed", String(id === activeFilter));
    btn.addEventListener("click", () => {
      activeFilter = id;
      for (const [fId, fBtn] of filterButtons) {
        fBtn.setAttribute("aria-pressed", String(fId === activeFilter));
      }
      if (id === "food") {
        // Focus nicely on the local Longone / Erba / Pusiano dining area
        const [fu, fv] = toUV(9.252, 45.812);
        target.u = clamp(fu, PAN_LIMITS.uMin, PAN_LIMITS.uMax);
        target.v = clamp(fv, PAN_LIMITS.vMin, PAN_LIMITS.vMax);
        target.zoom = 3.65;
      } else if (id === "home-lakes") {
        const [hu, hv] = toUV(9.260, 45.816);
        target.u = clamp(hu, PAN_LIMITS.uMin, PAN_LIMITS.uMax);
        target.v = clamp(hv, PAN_LIMITS.vMin, PAN_LIMITS.vMax);
        target.zoom = 3.45;
      } else if (id === "all" && !selectedKey) {
        Object.assign(target, DEFAULT_CAMERA);
      }
      requestRender();
    });
    filtersBar.appendChild(btn);
    filterButtons.set(id, btn);
  }

  // Bottom-Right Chrome: Minimalist Compass Rose + Controls
  const chromeBR = document.createElement("div");
  chromeBR.className = "map3d-chrome-br";

  const compassBtn = document.createElement("button");
  compassBtn.type = "button";
  compassBtn.className = "map3d-compass";
  compassBtn.innerHTML = `
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="16" fill="none" stroke="#142e2a" stroke-opacity="0.22" stroke-width="1"/>
      <polygon points="20,5 23.5,20 20,17.5 16.5,20" fill="#a0432b"/>
      <polygon points="20,35 23.5,20 20,22.5 16.5,20" fill="#142e2a" fill-opacity="0.45"/>
      <circle cx="20" cy="20" r="2" fill="#faf6ea" stroke="#142e2a" stroke-width="1"/>
      <text x="20" y="13.5" text-anchor="middle" font-size="6.2" font-weight="700" fill="#a0432b" dy="-9">N</text>
    </svg>
  `;
  const compassSvg = compassBtn.querySelector("svg");
  compassBtn.addEventListener("click", () => {
    target.angle = DEFAULT_CAMERA.angle;
    requestRender();
  });

  const controlsBox = document.createElement("div");
  controlsBox.className = "map3d-controls";

  const zoomInBtn = makeControlBtn("+", () => {
    target.zoom = clamp(target.zoom * 1.24, ZOOM_LIMITS.min, ZOOM_LIMITS.max);
    markInteracted();
    requestRender();
  });
  const zoomOutBtn = makeControlBtn("−", () => {
    target.zoom = clamp(target.zoom / 1.24, ZOOM_LIMITS.min, ZOOM_LIMITS.max);
    markInteracted();
    requestRender();
  });
  const orbitBtn = makeControlBtn("↻", () => {
    target.angle = target.angle > 0.15 ? -0.38 : target.angle + 0.24;
    markInteracted();
    requestRender();
  });
  const resetBtn = makeControlBtn("⌖", () => resetView());

  controlsBox.append(zoomInBtn, zoomOutBtn, orbitBtn, resetBtn);
  chromeBR.append(compassBtn, controlsBox);

  // Floating Editorial Detail Card (Bottom-Left)
  const card = document.createElement("aside");
  card.className = "map3d-card";
  card.hidden = true;
  card.setAttribute("aria-live", "polite");
  card.innerHTML = `
    <div class="map3d-card-head">
      <div>
        <div class="map3d-card-meta">
          <span class="map3d-badge" data-card="badge"></span>
          <span class="map3d-distance" data-card="distance"></span>
        </div>
        <h4 class="map3d-card-title" data-card="title"></h4>
        <p class="map3d-card-area" data-card="area"></p>
      </div>
      <button type="button" class="map3d-card-close" data-card="close" aria-label="Close">×</button>
    </div>
    <p class="map3d-card-desc" data-card="desc"></p>
    <div class="map3d-card-actions">
      <a class="map3d-card-link is-primary" data-card="directions" target="_blank" rel="noopener noreferrer"></a>
      <a class="map3d-card-link" data-card="website" target="_blank" rel="noopener noreferrer"></a>
      <button type="button" class="map3d-card-btn" data-card="villa"></button>
    </div>
  `;
  const cardBadge = card.querySelector('[data-card="badge"]');
  const cardDistance = card.querySelector('[data-card="distance"]');
  const cardTitle = card.querySelector('[data-card="title"]');
  const cardArea = card.querySelector('[data-card="area"]');
  const cardDesc = card.querySelector('[data-card="desc"]');
  const cardDirections = card.querySelector('[data-card="directions"]');
  const cardWebsite = card.querySelector('[data-card="website"]');
  const cardVillaBtn = card.querySelector('[data-card="villa"]');
  const cardCloseBtn = card.querySelector('[data-card="close"]');

  cardCloseBtn.addEventListener("click", () => {
    selectPlace(null);
  });
  cardVillaBtn.addEventListener("click", () => {
    selectPlace("villa");
  });

  // Interaction hint pill
  const hintEl = document.createElement("div");
  hintEl.className = "map3d-hint";

  root.append(canvas, vignetteEl, nodesLayer, routesLayer, cartouche, filtersBar, chromeBR, card, hintEl);
  stageEl.appendChild(root);

  // Create accessible ribbon buttons for every landmark in MAP_CATALOG
  const nodeButtons = new Map();
  for (const [key, place] of Object.entries(MAP_CATALOG)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `map3d-node kind-${place.kind}${key === "villa" ? " is-home" : ""}`;
    btn.dataset.mapNode = key;
    btn.textContent = place.name;
    btn.hidden = true;
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      selectPlace(key);
    });
    nodesLayer.appendChild(btn);
    nodeButtons.set(key, btn);
  }

  function makeControlBtn(symbol, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "map3d-ctrl-btn";
    btn.textContent = symbol;
    btn.addEventListener("click", onClick);
    return btn;
  }

  function markInteracted() {
    if (!hasInteracted) {
      hasInteracted = true;
      hintEl.classList.add("is-hidden");
    }
  }

  function normalizeLocale(code) {
    const short = String(code || "en").toLowerCase().slice(0, 2);
    return Object.hasOwn(UI_COPY, short) ? short : "en";
  }

  // --------------------------------------------------------------------------
  // Populate External <select> Picker with <optgroup> Categories
  // --------------------------------------------------------------------------
  function populatePicker() {
    if (!pickerEl) return;
    const copy = UI_COPY[locale];
    const previousValue = selectedKey || "";
    pickerEl.innerHTML = "";

    const overviewOpt = document.createElement("option");
    overviewOpt.value = "";
    overviewOpt.textContent = copy.overview;
    pickerEl.appendChild(overviewOpt);

    const groupKeys = ["home-lakes", "estates-heritage", "towns", "peaks", "food"];
    for (const groupId of groupKeys) {
      const optgroup = document.createElement("optgroup");
      optgroup.label = copy.groups[groupId];
      for (const [key, place] of Object.entries(MAP_CATALOG)) {
        if (categoryOf(place) !== groupId) continue;
        const opt = document.createElement("option");
        opt.value = key;
        opt.textContent = place.area ? `${place.name} — ${place.area}` : place.name;
        optgroup.appendChild(opt);
      }
      if (optgroup.children.length) pickerEl.appendChild(optgroup);
    }

    pickerEl.value = previousValue;
  }

  const onPickerChange = () => {
    selectPlace(pickerEl.value || null);
  };
  if (pickerEl) {
    pickerEl.addEventListener("change", onPickerChange);
  }

  // --------------------------------------------------------------------------
  // Sync Localized Copy, Floating Detail Card & External Host Elements
  // --------------------------------------------------------------------------
  function localBox(el) {
    if (!el || el.hidden) return null;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    if (!w || !h) return null;
    const left = el.offsetLeft;
    const top = el.offsetTop;
    return { left, top, right: left + w, bottom: top + h, width: w, height: h };
  }

  function syncRouteArrowLabels() {
    if (width < 2 || height < 2) return;
    const useShort = width < 760 || height < 520;
    for (const item of routeEls.values()) {
      const dict = useShort ? item.route.shortLabels : item.route.labels;
      const nextText = dict[locale] || dict.en;
      if (item.label.textContent !== nextText) {
        item.label.textContent = nextText;
      }
    }
  }

  function measureHudCache(remeasureNodes = false) {
    if (width < 2 || height < 2) return;
    hudCache.cartouche = localBox(cartouche);
    hudCache.filters = localBox(filtersBar);
    hudCache.chromeBR = localBox(chromeBR);

    if (hudCache.cartouche && hudCache.filters && hudCache.filters.top > hudCache.cartouche.bottom + 40) {
      const safeMaxH = Math.max(120, Math.floor(hudCache.filters.top - hudCache.cartouche.bottom - 20));
      card.style.setProperty("--m3d-card-max-h", `${safeMaxH}px`);
    } else {
      card.style.removeProperty("--m3d-card-max-h");
    }

    hudCache.card = localBox(card);

    for (const [id, item] of routeEls) {
      const w = item.el.offsetWidth || 96;
      const h = item.el.offsetHeight || 24;
      arrowSizes.set(id, { w, h });
    }

    if (remeasureNodes || !nodeSizes.size) {
      const prevVis = nodesLayer.style.visibility;
      nodesLayer.style.visibility = "hidden";
      for (const [key, btn] of nodeButtons) {
        const wasHidden = btn.hidden;
        if (wasHidden) btn.hidden = false;
        const w = btn.offsetWidth;
        const h = btn.offsetHeight;
        if (w && h) nodeSizes.set(key, { w, h });
        if (wasHidden) btn.hidden = true;
      }
      nodesLayer.style.visibility = prevVis;
    }
  }

  function syncUI() {
    const copy = UI_COPY[locale];

    // Filter labels
    for (const [id, btn] of filterButtons) {
      btn.textContent = copy.filters[id];
    }

    // Perimeter route arrow labels (compact on narrow/landscape viewports)
    syncRouteArrowLabels();

    // Button titles / aria-labels
    zoomInBtn.setAttribute("aria-label", copy.zoomIn);
    zoomInBtn.title = copy.zoomIn;
    zoomOutBtn.setAttribute("aria-label", copy.zoomOut);
    zoomOutBtn.title = copy.zoomOut;
    orbitBtn.setAttribute("aria-label", copy.orbit);
    orbitBtn.title = copy.orbit;
    resetBtn.setAttribute("aria-label", copy.resetView);
    resetBtn.title = copy.resetView;
    compassBtn.setAttribute("aria-label", copy.compassReset);
    compassBtn.title = copy.compassReset;
    hintEl.textContent = copy.hint;

    const sourceLabel = elevationLoaded ? copy.sourceDem : copy.sourceIllustrated;
    cartoucheSourceEl.textContent = sourceLabel;
    if (sourceEl) sourceEl.textContent = sourceLabel;

    const place = selectedKey ? MAP_CATALOG[selectedKey] : null;

    // External selectionEl
    if (selectionEl) {
      const titleEl = document.createElement("strong");
      const noteEl = document.createElement("small");
      titleEl.textContent = place ? place.name : copy.overview;
      if (place) {
        const dist = place.distanceFromVilla?.[locale] || place.distanceFromVilla?.en || "";
        const bits = [place.area, dist].filter(Boolean);
        noteEl.textContent = bits.length ? bits.join(" · ") : copy.approx;
      } else {
        noteEl.textContent = copy.selectPlace;
      }
      selectionEl.replaceChildren(titleEl, noteEl);
    }

    // External directionsEl & websiteEl
    if (directionsEl) {
      if (place?.directions) {
        directionsEl.href = place.directions;
        directionsEl.hidden = false;
      } else {
        directionsEl.hidden = true;
      }
    }
    if (websiteEl) {
      if (place?.website) {
        websiteEl.href = place.website;
        websiteEl.hidden = false;
      } else {
        websiteEl.hidden = true;
      }
    }
    if (returnEl) {
      returnEl.hidden = !place;
    }

    // Floating Detail Card
    if (place) {
      card.hidden = false;
      cardBadge.className = `map3d-badge kind-${place.kind}`;
      cardBadge.textContent = copy.kinds[place.kind] || place.kind;
      cardDistance.textContent = place.distanceFromVilla?.[locale] || place.distanceFromVilla?.en || "";
      cardTitle.textContent = place.name;
      cardArea.textContent = place.area || "";
      cardArea.hidden = !place.area;
      cardDesc.textContent = place.summary?.[locale] || place.summary?.en || "";

      if (place.directions) {
        cardDirections.href = place.directions;
        cardDirections.textContent = `${copy.directions} ↗`;
        cardDirections.hidden = false;
      } else {
        cardDirections.hidden = true;
      }

      if (place.website) {
        cardWebsite.href = place.website;
        cardWebsite.textContent = `${copy.website} ↗`;
        cardWebsite.hidden = false;
      } else {
        cardWebsite.hidden = true;
      }

      cardVillaBtn.textContent = `⌂ ${copy.centerVilla}`;
      cardVillaBtn.hidden = selectedKey === "villa";
    } else {
      card.hidden = true;
    }

    if (pickerEl) {
      pickerEl.value = selectedKey || "";
    }

    measureHudCache(false);
  }

  // --------------------------------------------------------------------------
  // Terrain Elevation Lookup & Projection
  // --------------------------------------------------------------------------
  function terrainHeight(u, v) {
    const x = clamp(u) * (GRID_SIZE - 1);
    const y = clamp(v) * (GRID_SIZE - 1);
    const col = Math.min(GRID_SIZE - 2, Math.floor(x));
    const row = Math.min(GRID_SIZE - 2, Math.floor(y));
    const fx = x - col;
    const fy = y - row;
    const i = row * GRID_SIZE + col;
    return lerp(
      lerp(mesh[i].z, mesh[i + 1].z, fx),
      lerp(mesh[i + GRID_SIZE].z, mesh[i + GRID_SIZE + 1].z, fx),
      fy
    );
  }

  function makeProjector() {
    const { u, v, zoom, angle } = camera;
    const sin = Math.sin(angle);
    const cos = Math.cos(angle);
    const scale = Math.min(width * 0.94, height * 1.38) * zoom;
    return {
      scale,
      project(px, py, pz) {
        const dx = (px - u) * 1.04;
        const dy = (py - v) * 1.0;
        const depth = dx * sin + dy * cos;
        const sx = width * 0.5 + (dx * cos - dy * sin) * scale;
        const sy = height * 0.52 + (depth * 0.62 - (pz - 198) / 26500) * scale;
        return [sx, sy, depth];
      },
    };
  }

  // --------------------------------------------------------------------------
  // Monteverdi Illustrated Color Ramp for Terrain Quads
  // --------------------------------------------------------------------------
  function terrainQuadColor(p, q, r, s, timeMs) {
    const waterCount = Number(p.water) + Number(q.water) + Number(r.water) + Number(s.water);
    const avgZ = (p.z + q.z + r.z + s.z) * 0.25;

    if (waterCount >= 2) {
      // Cerulean-azure Lake Como water with shallow turquoise edge & gentle shimmer
      const isEdge = waterCount < 4;
      const shimmer = reducedMotion.matches
        ? 0
        : Math.sin(timeMs * 0.0014 + p.u * 42 + p.v * 34) * 5;
      const depthMix = clamp((p.shoreDist || 0) / 0.009);
      const rCol = lerp(74, 118, isEdge ? 0.72 : depthMix * 0.45) + shimmer;
      const gCol = lerp(136, 174, isEdge ? 0.75 : depthMix * 0.48) + shimmer;
      const bCol = lerp(174, 202, isEdge ? 0.75 : depthMix * 0.45) + shimmer * 0.7;
      return {
        fill: `rgb(${clamp(rCol, 0, 255) | 0},${clamp(gCol, 0, 255) | 0},${clamp(bCol, 0, 255) | 0})`,
        stroke: isEdge ? "rgba(226, 240, 246, 0.75)" : null,
        isWater: true,
      };
    }

    // Directional hillshade (warm sunlit west-northwest light)
    const slopeX = (p.z - q.z + (s.z - r.z)) * 0.5;
    const slopeY = (p.z - s.z + (q.z - r.z)) * 0.5;
    const shade = clamp(1.0 + (slopeX * 0.85 + slopeY * 0.45) / 480, 0.72, 1.15);

    // Elevation ramp:
    // 200m–480m: sage-olive lakeside slopes blended into warm parchment valleys (#c2c89b -> #e8d8a8)
    // 480m–1300m: iconic Monteverdi golden-honey ochre hills (#e8d8a8 -> #d9b578)
    // 1300m–2500m: warm sandstone/limestone alpine ridges to pale summits (#d9b578 -> #ede6d4)
    let baseR, baseG, baseB;
    if (avgZ < 480) {
      const t = clamp((avgZ - 198) / 282);
      // Slight olive-sage lushness right near lakeside & Brianza hills
      baseR = lerp(194, 232, t);
      baseG = lerp(200, 216, t);
      baseB = lerp(155, 168, t);
    } else if (avgZ < 1350) {
      const t = clamp((avgZ - 480) / 870);
      baseR = lerp(232, 217, t);
      baseG = lerp(216, 181, t);
      baseB = lerp(168, 120, t);
    } else {
      const t = clamp((avgZ - 1350) / 1050);
      baseR = lerp(217, 237, t);
      baseG = lerp(181, 230, t);
      baseB = lerp(120, 212, t);
    }

    // Warm sunlit ochre tint on sunny slopes, cool olive-umber on shaded slopes
    const rOut = clamp(baseR * shade, 0, 255) | 0;
    const gOut = clamp(baseG * (shade * 0.99), 0, 255) | 0;
    const bOut = clamp(baseB * (shade * 0.96), 0, 255) | 0;
    return {
      fill: `rgb(${rOut},${gOut},${bOut})`,
      stroke: null,
      isWater: false,
    };
  }

  // --------------------------------------------------------------------------
  // Depth-Embedded Lake Elements (Ferry Segments & Open-Water Sailboats)
  // --------------------------------------------------------------------------
  function drawFerrySegment(ax, ay, bx, by) {
    ctx.save();
    ctx.setLineDash([3.5, 4]);
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = "rgba(250, 246, 234, 0.72)";
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
    ctx.restore();
  }

  function drawSingleSailboat(sx, sy, dir, boatScale) {
    const zoomNorm = camera.zoom / DEFAULT_CAMERA.zoom;
    const s = boatScale * clamp(Math.sqrt(zoomNorm), 0.78, 1.38);

    ctx.save();
    ctx.translate(sx, sy);

    // Subtle water wake & reflection ellipse grounded at lake surface elevation
    ctx.beginPath();
    ctx.ellipse(-dir * 2.2 * s, 1.3 * s, 5.2 * s, 1.5 * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(232, 245, 250, 0.34)";
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(0, 1.7 * s, 3.6 * s, 1.0 * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(27, 68, 92, 0.24)";
    ctx.fill();

    // Tiny hull sitting in the water
    ctx.beginPath();
    ctx.moveTo(-4.0 * s, -0.2 * s);
    ctx.lineTo(4.0 * s, -0.2 * s);
    ctx.lineTo(2.5 * s, 1.7 * s);
    ctx.lineTo(-2.5 * s, 1.7 * s);
    ctx.closePath();
    ctx.fillStyle = "#2b5268";
    ctx.fill();

    // Crisp white mainsail
    ctx.beginPath();
    ctx.moveTo(0, -0.5 * s);
    ctx.lineTo(0, -8.2 * s);
    ctx.lineTo(4.2 * s * dir, -0.8 * s);
    ctx.closePath();
    ctx.fillStyle = "#fffdf7";
    ctx.fill();
    ctx.strokeStyle = "rgba(20, 46, 42, 0.25)";
    ctx.lineWidth = 0.55;
    ctx.stroke();

    // Foresail
    ctx.beginPath();
    ctx.moveTo(-0.7 * s * dir, -0.6 * s);
    ctx.lineTo(-0.7 * s * dir, -5.9 * s);
    ctx.lineTo(-3.0 * s * dir, -0.8 * s);
    ctx.closePath();
    ctx.fillStyle = "#efe9d8";
    ctx.fill();

    ctx.restore();
  }

  function pushWaterItems(renderList, project, timeMs) {
    // 1. Subdivided dotted ferry route segments embedded at water elevation (z = 198)
    for (const route of FERRY_ROUTES) {
      const steps = 6;
      for (let i = 0; i < steps; i++) {
        const [lonA, latA] = samplePolyline(route, i / steps);
        const [lonB, latB] = samplePolyline(route, (i + 1) / steps);
        const [uA, vA] = toUV(lonA, latA);
        const [uB, vB] = toUV(lonB, latB);
        const [ax, ay, dA] = project(uA, vA, 198);
        const [bx, by, dB] = project(uB, vB, 198);
        if (
          Math.max(ax, bx) < -10 ||
          Math.min(ax, bx) > width + 10 ||
          Math.max(ay, by) < -10 ||
          Math.min(ay, by) > height + 10
        ) {
          continue;
        }
        // Tiny +0.0025 bias keeps it above the flat water quad beneath it while foreground mountains occlude it
        renderList.push({
          type: "ferry",
          depth: (dA + dB) * 0.5 + 0.0025,
          ax,
          ay,
          bx,
          by,
        });
      }
    }

    // 2. Open-water sailboats strictly constrained to curved Lake Como channel centerlines
    const tBase = reducedMotion.matches ? 0 : timeMs;
    for (const boat of SAILBOATS) {
      const cycle = (boat.phase + tBase * boat.speed) % 2;
      const forward = cycle <= 1;
      const t = forward ? cycle : 2 - cycle;
      const [lon, lat] = samplePolyline(boat.path, t);
      const [lonAhead, latAhead] = samplePolyline(
        boat.path,
        clamp(t + (forward ? 0.03 : -0.03), 0, 1)
      );
      const [u, v] = toUV(lon, lat);
      const [uAhead, vAhead] = toUV(lonAhead, latAhead);
      const [sx, sy, depth] = project(u, v, 198);
      if (sx < -16 || sy < -16 || sx > width + 16 || sy > height + 16) continue;
      const [ax] = project(uAhead, vAhead, 198);
      const dir = ax >= sx ? 1 : -1;

      renderList.push({
        type: "boat",
        depth: depth + 0.004,
        sx,
        sy,
        dir,
        scale: boat.scale,
      });
    }
  }

  // --------------------------------------------------------------------------
  // Perimeter Directional Route Arrows to Wider Destinations
  // --------------------------------------------------------------------------
  function rectsOverlap(left, top, right, bottom, obs, padX = 0, padY = padX) {
    return (
      left < obs.right + padX &&
      right > obs.left - padX &&
      top < obs.bottom + padY &&
      bottom > obs.top - padY
    );
  }

  function updateRouteArrows(project) {
    if (width < 2 || height < 2) return;
    const cx = width * 0.5;
    const cy = height * 0.52;

    const hudObstacles = [];
    if (hudCache.cartouche) hudObstacles.push(hudCache.cartouche);
    if (hudCache.filters) hudObstacles.push(hudCache.filters);
    if (hudCache.chromeBR) hudObstacles.push(hudCache.chromeBR);
    if (hudCache.card) hudObstacles.push(hudCache.card);

    const placedArrows = [];

    for (const item of routeEls.values()) {
      const { el, chevron, route } = item;
      const size = arrowSizes.get(route.id) || { w: 96, h: 24 };
      const halfW = size.w * 0.5;
      const halfH = size.h * 0.5;

      const minX = halfW + 8;
      const maxX = Math.max(minX, width - halfW - 8);
      const minY = halfH + 8;
      const maxY = Math.max(minY, height - halfH - 8);

      const [u, v] = toUV(route.lon, route.lat);
      const [px, py] = project(u, v, 240);
      const dx = px - cx;
      const dy = py - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;

      // Intersect ray from center with clamped safe perimeter rectangle
      const tx = ux > 1e-6 ? (maxX - cx) / ux : ux < -1e-6 ? (minX - cx) / ux : Infinity;
      const ty = uy > 1e-6 ? (maxY - cy) / uy : uy < -1e-6 ? (minY - cy) / uy : Infinity;
      const tHit = Math.min(tx, ty);

      const hitX = clamp(cx + ux * tHit, minX, maxX);
      const hitY = clamp(cy + uy * tHit, minY, maxY);

      const isClear = (x, y) => {
        if (x < minX - 0.5 || x > maxX + 0.5 || y < minY - 0.5 || y > maxY + 0.5) return false;
        const left = x - halfW;
        const right = x + halfW;
        const top = y - halfH;
        const bottom = y + halfH;
        for (let i = 0; i < hudObstacles.length; i++) {
          if (rectsOverlap(left, top, right, bottom, hudObstacles[i], 6)) return false;
        }
        for (let i = 0; i < placedArrows.length; i++) {
          if (rectsOverlap(left, top, right, bottom, placedArrows[i], 6)) return false;
        }
        return true;
      };

      let finalX = hitX;
      let finalY = hitY;
      let visible = isClear(hitX, hitY);

      if (!visible) {
        const candidates = [];
        const allObs = hudObstacles.concat(placedArrows);
        const xAnchors = [minX, hitX, maxX];
        const yAnchors = [minY, hitY, maxY];

        for (let i = 0; i < allObs.length; i++) {
          const obs = allObs[i];
          xAnchors.push(obs.left - 6 - halfW, obs.right + 6 + halfW);
          yAnchors.push(obs.top - 6 - halfH, obs.bottom + 6 + halfH);
        }

        for (const yEdge of [minY, maxY]) {
          for (let i = 0; i < xAnchors.length; i++) {
            const xCand = xAnchors[i];
            if (xCand >= minX && xCand <= maxX) candidates.push([xCand, yEdge]);
          }
        }
        for (const xEdge of [minX, maxX]) {
          for (let i = 0; i < yAnchors.length; i++) {
            const yCand = yAnchors[i];
            if (yCand >= minY && yCand <= maxY) candidates.push([xEdge, yCand]);
          }
        }

        let bestDist = Infinity;
        const maxSlideDist = Math.max(width, height) * 0.45;
        for (let i = 0; i < candidates.length; i++) {
          const [cxCand, cyCand] = candidates[i];
          const vx = cxCand - cx;
          const vy = cyCand - cy;
          const vLen = Math.hypot(vx, vy) || 1;
          if ((vx * ux + vy * uy) / vLen < 0.25) continue;
          const slideDist = Math.hypot(cxCand - hitX, cyCand - hitY);
          if (slideDist > maxSlideDist || slideDist >= bestDist) continue;
          if (isClear(cxCand, cyCand)) {
            bestDist = slideDist;
            finalX = cxCand;
            finalY = cyCand;
            visible = true;
          }
        }
      }

      el.classList.toggle("is-hidden", !visible);
      if (visible) {
        el.style.left = `${finalX.toFixed(1)}px`;
        el.style.top = `${finalY.toFixed(1)}px`;
        placedArrows.push({
          left: finalX - halfW,
          right: finalX + halfW,
          top: finalY - halfH,
          bottom: finalY + halfH,
        });
      }

      // Rotate chevron SVG to point along true projected geographic bearing
      const deg = (Math.atan2(uy, ux) * 180) / Math.PI + 90;
      chevron.style.transform = `rotate(${deg.toFixed(1)}deg)`;
    }
  }

  // --------------------------------------------------------------------------
  // Proportionally Scaled 3D Illustrated Landmark Miniatures
  // --------------------------------------------------------------------------
  function drawLandmarkMiniature(key, place, project, x, y, u, v, z, active, timeMs) {
    const zoomNorm = camera.zoom / DEFAULT_CAMERA.zoom;
    const s = clamp(Math.sqrt(zoomNorm), 0.84, 1.44) * (active ? 1.12 : 1.0);
    ctx.save();
    ctx.translate(x, y);

    // Subtle ground contact shadow
    ctx.beginPath();
    ctx.ellipse(0, 1.5 * s, (key === "villa" ? 10.5 : 8.5) * s, 3.6 * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = place.kind === "lake" ? "rgba(31, 86, 114, 0.26)" : "rgba(20, 46, 42, 0.22)";
    ctx.fill();

    // Soft terracotta halo ring when selected
    if (active) {
      ctx.beginPath();
      ctx.ellipse(0, 1.5 * s, 13.5 * s, 5.2 * s, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(160, 67, 43, 0.72)";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    if (place.kind === "villa") {
      // REFINED, PROPORTIONAL Lombard hillside villa (NOT oversized!)
      // Stone garden terrace + tiny turquoise pool shimmer
      ctx.beginPath();
      ctx.ellipse(0, 1 * s, 9.2 * s, 3.8 * s, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#d9cfa9";
      ctx.fill();

      // Tiny turquoise swimming pool glint on front terrace
      const poolGlow = reducedMotion.matches ? 0 : Math.sin(timeMs * 0.003) * 0.14;
      ctx.fillStyle = `rgba(62, 186, 198, ${0.9 + poolGlow})`;
      ctx.beginPath();
      ctx.roundRect(-3.6 * s, 0.1 * s, 6.2 * s, 2.3 * s, 0.9 * s);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.fillRect(-2.4 * s, 0.6 * s, 2.2 * s, 0.6 * s);

      // Left slender cypress
      drawCypress(-7.8 * s, 0.8 * s, 7.6 * s);
      // Right slender cypress
      drawCypress(7.6 * s, 0.5 * s, 8.2 * s);

      // Villa main body (warm Lombard stucco — proportional ~10.5px wide x 6.5px wall)
      // Left sunlit wall
      ctx.fillStyle = "#f4e1bc";
      ctx.beginPath();
      ctx.moveTo(-5.2 * s, -0.5 * s);
      ctx.lineTo(0.8 * s, 0.5 * s);
      ctx.lineTo(0.8 * s, -5.6 * s);
      ctx.lineTo(-5.2 * s, -6.5 * s);
      ctx.closePath();
      ctx.fill();

      // Right shaded wall
      ctx.fillStyle = "#d4b78c";
      ctx.beginPath();
      ctx.moveTo(0.8 * s, 0.5 * s);
      ctx.lineTo(5.4 * s, -1.0 * s);
      ctx.lineTo(5.4 * s, -6.8 * s);
      ctx.lineTo(0.8 * s, -5.6 * s);
      ctx.closePath();
      ctx.fill();

      // Tiny dark shuttered windows
      ctx.fillStyle = "#4b382c";
      ctx.fillRect(-3.8 * s, -4.6 * s, 1.2 * s, 1.8 * s);
      ctx.fillRect(-1.4 * s, -4.2 * s, 1.2 * s, 1.8 * s);
      ctx.fillRect(2.4 * s, -4.5 * s, 1.2 * s, 1.8 * s);

      // Terracotta hipped roof (sunlit front + shaded side)
      ctx.fillStyle = "#b84f34";
      ctx.beginPath();
      ctx.moveTo(-6.0 * s, -6.4 * s);
      ctx.lineTo(0.9 * s, -5.3 * s);
      ctx.lineTo(1.1 * s, -9.3 * s);
      ctx.lineTo(-3.2 * s, -9.8 * s);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#8a341e";
      ctx.beginPath();
      ctx.moveTo(0.9 * s, -5.3 * s);
      ctx.lineTo(6.1 * s, -6.7 * s);
      ctx.lineTo(3.4 * s, -9.9 * s);
      ctx.lineTo(1.1 * s, -9.3 * s);
      ctx.closePath();
      ctx.fill();

      // Crisp architectural outline
      ctx.strokeStyle = "rgba(44, 28, 20, 0.35)";
      ctx.lineWidth = 0.65;
      ctx.stroke();
    } else if (place.kind === "estate") {
      // Historic lakeside neoclassical villa + emerald cypress garden
      ctx.beginPath();
      ctx.ellipse(0, 0.8 * s, 8.8 * s, 3.2 * s, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#6e9162";
      ctx.fill();

      drawCypress(-7.0 * s, 0.5 * s, 6.2 * s);
      drawCypress(7.0 * s, 0.5 * s, 5.8 * s);

      // Neoclassical ivory facade
      ctx.fillStyle = "#faf5e8";
      ctx.fillRect(-5.6 * s, -6.4 * s, 11.2 * s, 6.4 * s);
      ctx.strokeStyle = "rgba(20, 46, 42, 0.35)";
      ctx.lineWidth = 0.6;
      ctx.strokeRect(-5.6 * s, -6.4 * s, 11.2 * s, 6.4 * s);

      // Pediment / cornice roof
      ctx.fillStyle = "#7c5c4b";
      ctx.beginPath();
      ctx.moveTo(-6.2 * s, -6.4 * s);
      ctx.lineTo(0, -9.0 * s);
      ctx.lineTo(6.2 * s, -6.4 * s);
      ctx.closePath();
      ctx.fill();

      // Arched window rhythm
      ctx.fillStyle = "#3f5954";
      for (let i = -3.8; i <= 3.8; i += 2.5) {
        ctx.fillRect(i * s - 0.55 * s, -4.8 * s, 1.1 * s, 1.8 * s);
      }
    } else if (place.kind === "heritage") {
      if (key === "castello-vezio") {
        // Crenellated medieval stone watchtower
        ctx.fillStyle = "#b8b09c";
        ctx.fillRect(-3.4 * s, -10.5 * s, 6.8 * s, 10.5 * s);
        ctx.fillStyle = "#918976";
        ctx.fillRect(0.6 * s, -10.5 * s, 2.8 * s, 10.5 * s);
        // Battlements
        ctx.fillStyle = "#a59d8a";
        ctx.fillRect(-3.8 * s, -12.3 * s, 1.8 * s, 2.0 * s);
        ctx.fillRect(-0.9 * s, -12.3 * s, 1.8 * s, 2.0 * s);
        ctx.fillRect(2.0 * s, -12.3 * s, 1.8 * s, 2.0 * s);
        ctx.strokeStyle = "rgba(20, 46, 42, 0.35)";
        ctx.lineWidth = 0.6;
        ctx.strokeRect(-3.4 * s, -10.5 * s, 6.8 * s, 10.5 * s);
      } else if (key === "abbazia-piona") {
        // Romanesque church nave + slender stone campanile
        ctx.fillStyle = "#ebe2ce";
        ctx.fillRect(-5.0 * s, -5.6 * s, 7.6 * s, 5.6 * s);
        ctx.fillStyle = "#b55a3c";
        ctx.beginPath();
        ctx.moveTo(-5.5 * s, -5.6 * s);
        ctx.lineTo(-1.2 * s, -8.5 * s);
        ctx.lineTo(3.1 * s, -5.6 * s);
        ctx.closePath();
        ctx.fill();
        // Campanile
        ctx.fillStyle = "#ddd3bc";
        ctx.fillRect(2.2 * s, -11.4 * s, 2.8 * s, 11.4 * s);
        ctx.fillStyle = "#a0432b";
        ctx.beginPath();
        ctx.moveTo(1.8 * s, -11.4 * s);
        ctx.lineTo(3.6 * s, -13.6 * s);
        ctx.lineTo(5.4 * s, -11.4 * s);
        ctx.closePath();
        ctx.fill();
      } else {
        // Isola Comacina — lush emerald islet + tiny white chapel
        ctx.beginPath();
        ctx.ellipse(0, 0.4 * s, 8.2 * s, 3.6 * s, -0.15, 0, Math.PI * 2);
        ctx.fillStyle = "#4d7f55";
        ctx.fill();
        ctx.fillStyle = "#faf5e8";
        ctx.fillRect(-2.4 * s, -4.2 * s, 4.8 * s, 3.8 * s);
        ctx.fillStyle = "#b55a3c";
        ctx.beginPath();
        ctx.moveTo(-2.9 * s, -4.2 * s);
        ctx.lineTo(0, -6.6 * s);
        ctx.lineTo(2.9 * s, -4.2 * s);
        ctx.closePath();
        ctx.fill();
        drawCypress(-4.8 * s, -0.2 * s, 4.8 * s);
        drawCypress(4.5 * s, 0.2 * s, 4.4 * s);
      }
    } else if (place.kind === "town") {
      // Clustered Lombard village houses + slim church campanile
      const k = MAJOR_TOWNS.has(key) ? 1.05 : 0.84;
      const ts = s * k;

      // Left little house
      drawTinyHouse(-4.4 * ts, 0, 4.0 * ts, 4.2 * ts, "#f6ebd4", "#b8553b");
      // Right little house
      drawTinyHouse(2.6 * ts, 0.6 * ts, 3.8 * ts, 3.8 * ts, "#efe0c0", "#9e442c");
      // Center slender campanile
      ctx.fillStyle = "#faf4e6";
      ctx.fillRect(-1.0 * ts, -9.8 * ts, 2.4 * ts, 9.8 * ts);
      ctx.strokeStyle = "rgba(20, 46, 42, 0.3)";
      ctx.lineWidth = 0.55;
      ctx.strokeRect(-1.0 * ts, -9.8 * ts, 2.4 * ts, 9.8 * ts);
      ctx.fillStyle = "#a0432b";
      ctx.beginPath();
      ctx.moveTo(-1.4 * ts, -9.8 * ts);
      ctx.lineTo(0.2 * ts, -12.2 * ts);
      ctx.lineTo(1.8 * ts, -9.8 * ts);
      ctx.closePath();
      ctx.fill();
    } else if (place.kind === "mountain") {
      // Sculpted rocky alpine crag with pale limestone/snow facets
      ctx.beginPath();
      ctx.moveTo(-8.5 * s, 0.5 * s);
      ctx.lineTo(-1.0 * s, -12.2 * s);
      ctx.lineTo(2.2 * s, -5.8 * s);
      ctx.lineTo(4.6 * s, -9.2 * s);
      ctx.lineTo(9.0 * s, 0.5 * s);
      ctx.closePath();
      ctx.fillStyle = "#8a7e6e";
      ctx.fill();

      // Sunlit west limestone face
      ctx.beginPath();
      ctx.moveTo(-8.5 * s, 0.5 * s);
      ctx.lineTo(-1.0 * s, -12.2 * s);
      ctx.lineTo(-0.2 * s, 0.5 * s);
      ctx.closePath();
      ctx.fillStyle = "#dfd7c5";
      ctx.fill();

      // Alpine limestone / snow summit cap
      ctx.beginPath();
      ctx.moveTo(-3.4 * s, -8.3 * s);
      ctx.lineTo(-1.0 * s, -12.2 * s);
      ctx.lineTo(1.1 * s, -8.2 * s);
      ctx.lineTo(-0.8 * s, -7.2 * s);
      ctx.closePath();
      ctx.fillStyle = "#f7f4ec";
      ctx.fill();

      // Subtle cableway icon for Piani d'Erna, Brunate, Piani di Bobbio
      if (CABLEWAY_KEYS.has(key)) {
        ctx.strokeStyle = "rgba(20, 46, 42, 0.55)";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-9.5 * s, -4.0 * s);
        ctx.lineTo(3.5 * s, -11.5 * s);
        ctx.stroke();
        // Tiny red cable car cabin
        ctx.fillStyle = "#a0432b";
        ctx.fillRect(-4.6 * s, -7.4 * s, 2.8 * s, 2.4 * s);
      }
    } else if (place.kind === "lake") {
      // Lakeside cove & white sailboat marker
      ctx.beginPath();
      ctx.moveTo(-4.8 * s, 0);
      ctx.lineTo(4.8 * s, 0);
      ctx.lineTo(3.2 * s, 2.2 * s);
      ctx.lineTo(-3.2 * s, 2.2 * s);
      ctx.closePath();
      ctx.fillStyle = "#2b5e7a";
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, -0.4 * s);
      ctx.lineTo(0, -9.2 * s);
      ctx.lineTo(4.8 * s, -0.8 * s);
      ctx.closePath();
      ctx.fillStyle = "#fffdf7";
      ctx.fill();
      ctx.strokeStyle = "rgba(20, 46, 42, 0.32)";
      ctx.lineWidth = 0.6;
      ctx.stroke();
    } else if (place.kind === "food") {
      // Tasteful terracotta/olive culinary pin
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -7.5 * s);
      ctx.strokeStyle = "#7d311e";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, -8.8 * s, 3.6 * s, 0, Math.PI * 2);
      ctx.fillStyle = active ? "#a0432b" : "#c65d3d";
      ctx.fill();
      ctx.strokeStyle = "#faf6ea";
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawCypress(cx, cy, h) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - h);
    ctx.quadraticCurveTo(cx + h * 0.22, cy - h * 0.35, cx + h * 0.14, cy);
    ctx.lineTo(cx - h * 0.14, cy);
    ctx.quadraticCurveTo(cx - h * 0.22, cy - h * 0.35, cx, cy - h);
    ctx.closePath();
    ctx.fillStyle = "#2e5b3f";
    ctx.fill();
  }

  function drawTinyHouse(hx, hy, w, h, wallColor, roofColor) {
    ctx.fillStyle = wallColor;
    ctx.fillRect(hx, hy - h, w, h);
    ctx.strokeStyle = "rgba(20, 46, 42, 0.28)";
    ctx.lineWidth = 0.5;
    ctx.strokeRect(hx, hy - h, w, h);
    ctx.fillStyle = roofColor;
    ctx.beginPath();
    ctx.moveTo(hx - 0.6, hy - h);
    ctx.lineTo(hx + w * 0.5, hy - h - h * 0.55);
    ctx.lineTo(hx + w + 0.6, hy - h);
    ctx.closePath();
    ctx.fill();
  }

  // --------------------------------------------------------------------------
  // Place Visibility, Collision Avoidance & Ribbon Positioning
  // --------------------------------------------------------------------------
  function drawLandmarks(project, timeMs) {
    const entries = Object.entries(MAP_CATALOG);
    const filtered = entries.filter(([key, place]) => {
      if (key === selectedKey || key === "villa") return true;
      if (activeFilter === "all") {
        // Keep default overview uncluttered: hide food pins unless Local Food filter or selected
        return place.kind !== "food";
      }
      return categoryOf(place) === activeFilter;
    });

    // Sort by display priority so Villa, Active, and Featured landmarks win label slots
    filtered.sort(([aKey, aPlace], [bKey, bPlace]) => {
      const rank = (k, p) => {
        if (k === selectedKey) return -3;
        if (k === "villa") return -2;
        if (activeFilter !== "all" && categoryOf(p) === activeFilter) return -1;
        if (DEFAULT_FEATURED.has(k)) return 0;
        return 1;
      };
      return rank(aKey, aPlace) - rank(bKey, bPlace);
    });

    for (const btn of nodeButtons.values()) {
      btn.hidden = true;
      btn.setAttribute("aria-pressed", "false");
    }

    const placed = [];
    const occupiedBoxes = [];
    const hudObstacles = [];
    if (hudCache.cartouche) hudObstacles.push(hudCache.cartouche);
    if (hudCache.filters) hudObstacles.push(hudCache.filters);
    if (hudCache.chromeBR) hudObstacles.push(hudCache.chromeBR);
    if (hudCache.card) hudObstacles.push(hudCache.card);

    for (const [key, place] of filtered) {
      const [u, v] = toUV(place.lon, place.lat);
      const z = terrainHeight(u, v);
      const [x, y, depth] = project(u, v, z);

      // Clip to visible viewport margins
      if (x < 16 || x > width - 16 || y < 24 || y > height - 12) continue;

      const active = key === selectedKey;
      const isHome = key === "villa";
      const labelY = y - (isHome ? 14 : 13);

      const size = nodeSizes.get(key) || { w: 84, h: 22 };
      const alignLeft = x < 78;
      const alignRight = !alignLeft && x > width - 78;
      const left = alignLeft ? x - size.w * 0.18 : alignRight ? x - size.w * 0.82 : x - size.w * 0.5;
      const right = left + size.w;
      const top = labelY - size.h;
      const bottom = labelY + 4;

      const fitsViewport = left >= 6 && right <= width - 6 && top >= 6 && bottom <= height - 6;
      const hitsHud = hudObstacles.some((obs) => rectsOverlap(left, top, right, bottom, obs, 6));
      const hitsSibling = occupiedBoxes.some((occ) => rectsOverlap(left, top, right, bottom, occ, 6, 5));

      const showLabel = fitsViewport && !hitsHud && !hitsSibling;
      if (showLabel) {
        occupiedBoxes.push({ left, top, right, bottom });
      }

      placed.push({ key, place, u, v, z, x, y, depth, active, isHome, showLabel, labelY, alignLeft, alignRight });
    }

    // Painter's order back-to-front for 3D miniatures
    placed.sort((a, b) => a.depth - b.depth);
    lastPlaced = placed;

    for (const item of placed) {
      drawLandmarkMiniature(
        item.key,
        item.place,
        project,
        item.x,
        item.y,
        item.u,
        item.v,
        item.z,
        item.active,
        timeMs
      );

      if (item.showLabel) {
        const btn = nodeButtons.get(item.key);
        if (btn) {
          btn.style.left = `${item.x.toFixed(1)}px`;
          btn.style.top = `${item.labelY.toFixed(1)}px`;
          btn.classList.toggle("align-left", item.alignLeft);
          btn.classList.toggle("align-right", item.alignRight);
          btn.setAttribute("aria-pressed", String(item.active));
          btn.hidden = false;
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // Main Frame Render Loop (Depth-Sorted Terrain + Embedded Boats & Ferries)
  // --------------------------------------------------------------------------
  function render(timeMs = 0) {
    if (!ctx || destroyed || width < 2 || height < 2) return;
    ctx.clearRect(0, 0, width, height);

    const { project } = makeProjector();
    const projected = mesh.map((pt) => project(pt.u, pt.v, pt.z));

    // Collect visible terrain quads + depth-embedded ferry segments & sailboats
    const renderList = [];
    const pad = 42;
    for (let row = 0; row < GRID_SIZE - 1; row++) {
      for (let col = 0; col < GRID_SIZE - 1; col++) {
        const a = row * GRID_SIZE + col;
        const b = a + 1;
        const c = a + GRID_SIZE;
        const d = c + 1;

        const pa = projected[a];
        const pb = projected[b];
        const pd = projected[d];
        const pc = projected[c];

        // Viewport frustum culling for 60fps across the wide alpine apron
        const minX = Math.min(pa[0], pb[0], pd[0], pc[0]);
        const maxX = Math.max(pa[0], pb[0], pd[0], pc[0]);
        if (maxX < -pad || minX > width + pad) continue;
        const minY = Math.min(pa[1], pb[1], pd[1], pc[1]);
        const maxY = Math.max(pa[1], pb[1], pd[1], pc[1]);
        if (maxY < -pad || minY > height + pad) continue;

        const depth = (pa[2] + pb[2] + pd[2] + pc[2]) * 0.25;
        renderList.push({ type: "quad", depth, a, b, d, c });
      }
    }

    // Interleave water-surface ferry segments and open-water sailboats in 3D depth
    pushWaterItems(renderList, project, timeMs);

    // Painter's algorithm back-to-front sort (foreground mountains naturally occlude boats!)
    renderList.sort((item1, item2) => item1.depth - item2.depth);

    for (let i = 0; i < renderList.length; i++) {
      const item = renderList[i];
      if (item.type === "quad") {
        const { a, b, d, c } = item;
        const style = terrainQuadColor(mesh[a], mesh[b], mesh[d], mesh[c], timeMs);
        ctx.beginPath();
        ctx.moveTo(projected[a][0], projected[a][1]);
        ctx.lineTo(projected[b][0], projected[b][1]);
        ctx.lineTo(projected[d][0], projected[d][1]);
        ctx.lineTo(projected[c][0], projected[c][1]);
        ctx.closePath();
        ctx.fillStyle = style.fill;
        ctx.fill();
        ctx.strokeStyle = style.stroke || style.fill;
        ctx.lineWidth = style.stroke ? 0.9 : 0.6;
        ctx.stroke();
      } else if (item.type === "ferry") {
        drawFerrySegment(item.ax, item.ay, item.bx, item.by);
      } else if (item.type === "boat") {
        drawSingleSailboat(item.sx, item.sy, item.dir, item.scale);
      }
    }

    // Draw proportionally scaled 3D landmarks & update ribbon positions
    drawLandmarks(project, timeMs);

    // Update perimeter directional route arrows to wider destinations
    updateRouteArrows(project);

    // Rotate minimalist compass rose to reflect camera azimuth
    const deg = (-camera.angle * 180) / Math.PI;
    compassSvg.style.transform = `rotate(${deg.toFixed(1)}deg)`;
  }

  function tick(timeMs) {
    rafId = 0;
    if (destroyed) return;

    // Apply gentle drag inertia when released (clamped to Lake Como core)
    if (!isDragging && (Math.abs(velU) > 1e-5 || Math.abs(velV) > 1e-5)) {
      target.u = clamp(target.u + velU, PAN_LIMITS.uMin, PAN_LIMITS.uMax);
      target.v = clamp(target.v + velV, PAN_LIMITS.vMin, PAN_LIMITS.vMax);
      velU *= 0.86;
      velV *= 0.86;
    }

    // Smooth camera interpolation toward target
    let moving = false;
    const ease = reducedMotion.matches ? 1 : 0.16;
    for (const prop of ["u", "v", "zoom", "angle"]) {
      const diff = target[prop] - camera[prop];
      if (Math.abs(diff) < 0.0008) {
        camera[prop] = target[prop];
      } else {
        camera[prop] += diff * ease;
        moving = true;
      }
    }

    render(timeMs);

    // Keep animating smoothly for sailboat glide & water shimmer unless reduced motion
    if (moving || !reducedMotion.matches) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function requestRender() {
    if (!rafId && !destroyed) {
      rafId = requestAnimationFrame(tick);
    }
  }

  // --------------------------------------------------------------------------
  // Pointer Drag (Pan / Orbit), Multi-Touch Pinch/Rotate & Canvas Hit-Testing
  // --------------------------------------------------------------------------
  function applyPanDelta(dx, dy, applyInertia) {
    const scale = Math.min(width * 0.94, height * 1.38) * camera.zoom;
    const cos = Math.cos(camera.angle);
    const sin = Math.sin(camera.angle);
    const sx = -dx / scale;
    const sy = -dy / (scale * 0.62);
    const du = sx * cos + sy * sin;
    const dv = -sx * sin + sy * cos;
    target.u = clamp(target.u + du, PAN_LIMITS.uMin, PAN_LIMITS.uMax);
    target.v = clamp(target.v + dv, PAN_LIMITS.vMin, PAN_LIMITS.vMax);
    camera.u = target.u;
    camera.v = target.v;
    if (applyInertia) {
      velU = du * 0.45;
      velV = dv * 0.45;
    } else {
      velU = 0;
      velV = 0;
    }
  }

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0 && e.button !== 2) return;
    activePointers.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
      pointerType: e.pointerType || "mouse",
    });
    try {
      canvas.setPointerCapture?.(e.pointerId);
    } catch {
      // Ignore capture errors on synthetic events
    }

    velU = 0;
    velV = 0;

    if (activePointers.size === 1) {
      isDragging = true;
      dragMoved = false;
      gestureHadMulti = false;
      dragMode = e.pointerType === "mouse" && (e.button === 2 || e.shiftKey) ? "orbit" : "pan";
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      canvas.classList.add("is-dragging");
    } else if (activePointers.size >= 2) {
      isDragging = true;
      dragMoved = true;
      gestureHadMulti = true;
      markInteracted();
      const [p1, p2] = activePointers.values();
      pinchPrevDist = Math.max(1, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      pinchPrevAngle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
      pinchPrevMidX = (p1.x + p2.x) * 0.5;
      pinchPrevMidY = (p1.y + p2.y) * 0.5;
      canvas.classList.add("is-dragging");
    }
  };

  const onPointerMove = (e) => {
    if (!activePointers.has(e.pointerId)) return;
    activePointers.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
      pointerType: e.pointerType || "mouse",
    });

    if (activePointers.size >= 2) {
      const [p1, p2] = activePointers.values();
      const dist = Math.max(1, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
      const midX = (p1.x + p2.x) * 0.5;
      const midY = (p1.y + p2.y) * 0.5;

      // Simultaneous pinch-zoom
      const scaleRatio = dist / (pinchPrevDist || dist);
      target.zoom = clamp(target.zoom * scaleRatio, ZOOM_LIMITS.min, ZOOM_LIMITS.max);
      camera.zoom = target.zoom;

      // Simultaneous two-finger azimuth orbit/rotate
      let dAngle = angle - pinchPrevAngle;
      if (dAngle > Math.PI) dAngle -= Math.PI * 2;
      if (dAngle < -Math.PI) dAngle += Math.PI * 2;
      target.angle = clamp(target.angle + dAngle, -0.78, 0.58);
      camera.angle = target.angle;

      // Simultaneous midpoint pan
      applyPanDelta(midX - pinchPrevMidX, midY - pinchPrevMidY, false);

      pinchPrevDist = dist;
      pinchPrevAngle = angle;
      pinchPrevMidX = midX;
      pinchPrevMidY = midY;
      markInteracted();
      requestRender();
      return;
    }

    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    dragStartX = e.clientX;
    dragStartY = e.clientY;

    const totalDist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
    const moveThreshold = e.pointerType === "touch" ? 6 : 3;
    if (totalDist > moveThreshold) {
      dragMoved = true;
      markInteracted();
    }

    if (dragMode === "orbit") {
      target.angle = clamp(target.angle + dx * 0.0045, -0.78, 0.58);
      camera.angle = target.angle;
    } else {
      applyPanDelta(dx, dy, dragMoved);
    }
    requestRender();
  };

  const onPointerUp = (e) => {
    const wasActive = activePointers.has(e.pointerId);
    const hadMulti = gestureHadMulti || activePointers.size >= 2;
    activePointers.delete(e.pointerId);
    try {
      if (canvas.hasPointerCapture?.(e.pointerId)) {
        canvas.releasePointerCapture?.(e.pointerId);
      }
    } catch {
      // Ignore capture errors on synthetic events
    }
    if (!wasActive) return;

    // Explicit 2 -> 1 pointer re-anchoring so camera never jumps when lifting one finger
    if (activePointers.size === 1) {
      const rem = activePointers.values().next().value;
      dragStartX = rem.x;
      dragStartY = rem.y;
      pointerDownX = rem.x;
      pointerDownY = rem.y;
      dragMode = "pan";
      dragMoved = true;
      velU = 0;
      velV = 0;
      isDragging = true;
      return;
    }

    isDragging = false;
    canvas.classList.remove("is-dragging");

    // If it was a clean tap/click (not a drag or multi-touch gesture), hit-test nearby 3D landmarks
    if (
      e.type === "pointerup" &&
      !dragMoved &&
      !hadMulti &&
      (e.pointerType !== "mouse" || e.button === 0)
    ) {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      let hit = null;
      let bestDist = e.pointerType === "touch" ? 30 : 20;
      for (const item of lastPlaced) {
        const d = Math.hypot(item.x - cx, item.y - 4 - cy);
        if (d < bestDist) {
          bestDist = d;
          hit = item.key;
        }
      }
      if (hit) {
        selectPlace(hit);
      }
    }

    gestureHadMulti = false;
  };

  const onWheel = (e) => {
    e.preventDefault();
    markInteracted();
    const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
    target.zoom = clamp(target.zoom * factor, ZOOM_LIMITS.min, ZOOM_LIMITS.max);
    requestRender();
  };

  const onContextMenu = (e) => e.preventDefault();

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("contextmenu", onContextMenu);

  // --------------------------------------------------------------------------
  // Responsive High-DPI Sizing
  // --------------------------------------------------------------------------
  function resize() {
    if (destroyed) return;
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    width = root.clientWidth || rect.width;
    height = root.clientHeight || rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncRouteArrowLabels();
    measureHudCache(true);
    render(performance.now());
    requestRender();
  }

  let resizeObserver = null;
  if ("ResizeObserver" in window) {
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
  } else {
    window.addEventListener("resize", resize);
  }

  // --------------------------------------------------------------------------
  // Live Mapzen Terrarium Elevation Tile Loading (Seamless Offline Fallback)
  // --------------------------------------------------------------------------
  async function loadTerrariumElevation() {
    const zoom = 9;
    const n = 2 ** zoom;
    const tiles = new Map();

    const tileCoords = (lon, lat) => [
      ((lon + 180) / 360) * n,
      ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * n,
    ];

    function fetchTile(x, y) {
      return new Promise((resolve, reject) => {
        const img = new Image();
        const timer = setTimeout(() => reject(new Error("Terrarium tile timeout")), 6500);
        img.crossOrigin = "anonymous";
        img.onload = () => {
          clearTimeout(timer);
          try {
            const buf = document.createElement("canvas");
            buf.width = 256;
            buf.height = 256;
            const bctx = buf.getContext("2d", { willReadFrequently: true });
            bctx.drawImage(img, 0, 0);
            tiles.set(`${x}/${y}`, bctx.getImageData(0, 0, 256, 256).data);
            resolve();
          } catch (err) {
            reject(err);
          }
        };
        img.onerror = () => {
          clearTimeout(timer);
          reject(new Error("Terrarium tile error"));
        };
        img.src = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${zoom}/${x}/${y}.png`;
      });
    }

    const [left, top] = tileCoords(BOUNDS.west, BOUNDS.north);
    const [right, bottom] = tileCoords(BOUNDS.east, BOUNDS.south);
    const jobs = [];
    for (let x = Math.floor(left); x <= Math.floor(right); x++) {
      for (let y = Math.floor(top); y <= Math.floor(bottom); y++) {
        jobs.push(fetchTile(x, y));
      }
    }

    try {
      await Promise.all(jobs);
      if (destroyed) return;
      mesh = buildTerrainMesh((lon, lat) => {
        const [tx, ty] = tileCoords(lon, lat);
        const col = Math.floor(tx);
        const row = Math.floor(ty);
        const data = tiles.get(`${col}/${row}`);
        if (!data) return undefined;
        const px = Math.min(255, Math.floor((tx - col) * 256));
        const py = Math.min(255, Math.floor((ty - row) * 256));
        const idx = 4 * (py * 256 + px);
        return data[idx] * 256 + data[idx + 1] + data[idx + 2] / 256 - 32768;
      });
      elevationLoaded = true;
      syncUI();
      requestRender();
    } catch {
      // Offline or CORS-blocked: stay cleanly on high-detail procedural Lake Como relief
    }
  }

  // --------------------------------------------------------------------------
  // Public Controller API
  // --------------------------------------------------------------------------
  function selectPlace(key) {
    if (!key || !Object.hasOwn(MAP_CATALOG, key)) {
      selectedKey = null;
      syncUI();
      requestRender();
      return;
    }

    selectedKey = key;
    const place = MAP_CATALOG[key];
    const [u, v] = toUV(place.lon, place.lat);
    target.u = clamp(u, PAN_LIMITS.uMin, PAN_LIMITS.uMax);
    target.v = clamp(v, PAN_LIMITS.vMin, PAN_LIMITS.vMax);
    target.zoom = place.kind === "food" || key === "villa" ? 3.65 : 3.15;
    target.angle = -0.14;
    markInteracted();
    syncUI();
    requestRender();
  }

  function setLocale(code) {
    locale = normalizeLocale(code);
    populatePicker();
    syncUI();
    render(performance.now());
    requestRender();
  }

  function resetView() {
    selectedKey = null;
    activeFilter = "all";
    for (const [fId, fBtn] of filterButtons) {
      fBtn.setAttribute("aria-pressed", String(fId === activeFilter));
    }
    Object.assign(target, DEFAULT_CAMERA);
    syncUI();
    requestRender();
  }

  function destroy() {
    destroyed = true;
    activePointers.clear();
    if (rafId) cancelAnimationFrame(rafId);
    if (resizeObserver) resizeObserver.disconnect();
    else window.removeEventListener("resize", resize);
    if (pickerEl) pickerEl.removeEventListener("change", onPickerChange);
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerup", onPointerUp);
    canvas.removeEventListener("pointercancel", onPointerUp);
    canvas.removeEventListener("wheel", onWheel);
    canvas.removeEventListener("contextmenu", onContextMenu);
    stageEl.innerHTML = "";
  }

  // Boot
  populatePicker();
  syncUI();
  resize();
  loadTerrariumElevation();

  return {
    selectPlace,
    setLocale,
    resetView,
    destroy,
  };
}
