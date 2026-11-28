// =========================================================
// BASE DE DATOS ÚNICA DE LOS 13 IEMs (FORO IEM)
// =========================================================
const IEMS_DATA = [
  {
    id: "xenns-mangird-top-pro",
    name: "Xenns Mangird Top Pro",
    brand: "Xenns",
    price: 499,
    rating: 4.9,
    driverGroup: "Hibrido",
    signatureGroup: "Neutral",
    tier: "highend",
    featured: true,
    badge: "Flagship Meta · 10 Drivers",
    shortDesc: "2DD + 8BA (Sonion E50D + Knowles). Escena abierta, extensión de agudos ejemplar y subgrave articulado.",
    tags: ["16 Ω", "103 dB", "Meta Neutral"],
    photo: "img/iems/xenns-mangird-top-pro.webp",
    fallbackImage: "img/iems/xenns-mangird-top-pro.svg",
    specs: {
      drivers: "2x Dinámico + 8x Balanced Armature (1x Knowles Super Tweeter, 2x Sonion E50D, 2x Custom Knowles)",
      impedance: "16 Ω",
      sensitivity: "103 dB SPL/mW",
      connector: "0.78mm 2-Pin flush",
      cable: "Modular ergonómico con cierre de seguridad (3.5mm, 4.4mm y adaptador 6.35mm)",
      shell: "Resina ligera con faceplate pintado y boquilla metálica integrada"
    },
    signature: "Neutral / Meta-Tuned U-Shaped",
    summary:
      "Referencia del perfil Meta alrededor de $500. Combina subgraves profundos con agudos bien extendidos y una escena amplia.",
    soundDetails: {
      bass: "Subgrave elevado y articulado que baja sin esfuerzo por debajo de 50 Hz, con un medio-grave limpio que evita emborronamiento.",
      mids: "Transparentes y bien separados. Reproducen matices vocales y capas instrumentales complejas con claridad.",
      treble: "Extensión amplia con valle suave en 6 kHz y aire en 8–15 kHz, aportando amplitud sin estridencia."
    },
    pros: [
      "Escena sonora amplia y profunda con separación instrumental de alto nivel",
      "Extensión de agudos y timbre muy limpios",
      "Articulación profunda de subgraves y buena definición vocal",
      "Cable modular ergonómico con bloqueo y 9 pares de puntas incluidos"
    ],
    cons: [
      "Poco impacto en medio-grave (recorte típico del perfil Meta)",
      "Puede sonar algo brillante en grabaciones modernas muy agresivas",
      "Carcasas de resina de tamaño medio-grande"
    ],
    curvePoints: "0,74 45,76 90,96 140,102 200,98 260,74 320,78 370,62 420,76"
  },
  {
    id: "thieaudio-hype-4-mk-ii",
    name: "THIEAudio Hype 4 Mk II",
    brand: "THIEAudio",
    price: 399,
    rating: 4.7,
    driverGroup: "Hibrido",
    signatureGroup: "Neutral",
    tier: "highend",
    featured: false,
    badge: "Híbrido · 2DD + 4BA Knowles",
    shortDesc: "Carcasa de aluminio anodizado, agudos muy detallados, gran escena espacial y precisión en FPS.",
    tags: ["18 Ω", "101 dB", "Neutral Brillante"],
    photo: "img/iems/thieaudio-hype-4-mk-ii.webp",
    fallbackImage: "img/iems/thieaudio-hype-4-mk-ii.svg",
    specs: {
      drivers: "2x Dinámico (8mm) + 4x Knowles BA (2x RAB, 1x ED-33465, 1x RAD-33518)",
      impedance: "18 Ω",
      sensitivity: "101 dB SPL/mW",
      connector: "0.78mm 2-Pin",
      cable: "Trenzado modular (3.5mm y 4.4mm)",
      shell: "Aluminio anodizado mecanizado CNC"
    },
    signature: "Neutral Brillante / Analítico Espacial",
    summary:
      "A diferencia del Hype 4 original, la revisión Mk II apuesta por el detalle técnico, el aire y el posicionamiento espacial en chasis de aluminio.",
    soundDetails: {
      bass: "Subgrave limpio y veloz, con un medio-grave seco que prioriza textura sobre peso.",
      mids: "Neutros, ligeramente frescos y rápidos, con buena separación en mezclas densas.",
      treble: "Protagonizado por el tweeter Knowles RAD-33518: gran aire, microdetalle y precisión direccional en juegos FPS."
    },
    pros: [
      "Recuperación de microdetalles muy alta en el registro superior",
      "Escena amplia con buen posicionamiento direccional en FPS",
      "Construcción sólida en aluminio anodizado y cable robusto",
      "Buena extensión de subgraves con ataque rápido"
    ],
    cons: [
      "Tonalidad más seca y fría que el Hype 4 original",
      "Menor pegada en medio-grave para rock o electrónica pesada",
      "Puede resultar brillante en pistas con mucha energía en agudos"
    ],
    curvePoints: "0,82 45,84 90,98 140,104 200,98 260,72 320,64 370,56 420,78"
  },
  {
    id: "xenns-mangird-tea-pro",
    name: "Xenns Mangird Tea Pro",
    brand: "Xenns",
    price: 359,
    rating: 4.9,
    driverGroup: "Hibrido",
    signatureGroup: "V-Shaped",
    tier: "highend",
    featured: true,
    badge: "Cult Classic · Híbrido (2DD + 6BA)",
    shortDesc: "2DD + 6BA en aluminio mecanizado. Graves expansivos con impacto, voces claras y cable modular con bloqueo.",
    tags: ["13 Ω", "104 dB", "V-Shaped"],
    photo: "img/iems/xenns-mangird-tea-pro.webp",
    fallbackImage: "img/iems/xenns-mangird-tea-pro.svg",
    specs: {
      drivers: "2x Dinámico (8mm) + 6x Balanced Armature (2x RAD 33518, 2x RAF 32873, 1x RDB 34834 Composite)",
      impedance: "13 Ω",
      sensitivity: "104 ± 1 dB SPL/mW",
      connector: "0.78mm 2-Pin flush",
      cable: "SPC trenzado 4 núcleos con conector modular con bloqueo (3.5mm y 4.4mm)",
      shell: "Aluminio mecanizado con faceplate de resina y boquilla metálica"
    },
    signature: "V-Shaped / Expansivo y Divertido",
    summary:
      "Combina carcasas de aluminio mecanizado con una afinación en V enérgica, subgraves profundos con pegada y agudos definidos.",
    soundDetails: {
      bass: "Elevación notable bajo 200 Hz con subgrave extendido y pegada firme sin invadir los medios inferiores.",
      mids: "Limpios y con realce en medios-superiores que proyecta voces al frente con buena inteligibilidad.",
      treble: "Brillante y detallado en platillos; en mezclas agresivas puede mostrar sibilancia puntual."
    },
    pros: [
      "Agudos detallados y precisos",
      "Graves expansivos y con buena pegada",
      "Perfil versátil para electrónica, rock y pop",
      "Chasis de aluminio bien acabado y paquete completo de accesorios"
    ],
    cons: [
      "Sibilancia ocasional en grabaciones brillantes",
      "Medios-graves ligeramente contenidos en calidez",
      "Boquilla algo ancha para canales auditivos pequeños"
    ],
    curvePoints: "0,75 45,62 90,70 140,102 200,106 260,72 320,66 370,58 420,82"
  },
  {
    id: "kiwi-ears-astral",
    name: "Kiwi Ears Astral",
    brand: "Kiwi Ears",
    price: 299,
    rating: 4.9,
    driverGroup: "Hibrido",
    signatureGroup: "Neutral",
    tier: "midfi",
    featured: true,
    badge: "Meta-Tuned · 1DD + 6BA",
    shortDesc: "Afinación meta equilibrada con subgrave profundo, medios limpios y excelente imagen espacial para gaming.",
    tags: ["23 Ω", "105 dB", "Meta Neutral"],
    photo: "img/iems/kiwi-ears-astral.webp",
    fallbackImage: "img/iems/kiwi-ears-astral.svg",
    specs: {
      drivers: "1x Dinámico (10mm) + 6x Balanced Armature",
      impedance: "23 Ω",
      sensitivity: "105 dB SPL/mW",
      connector: "0.78mm 2-Pin",
      cable: "Modular 0.78mm 2-pin (3.5mm y 4.4mm)",
      shell: "Resina moldeada con boquilla metálica"
    },
    signature: "Neutral / Meta-Tuned",
    summary:
      "Destaca por su rendimiento en gaming competitivo y su afinación cercana al objetivo Meta, con subgrave limpio y alta resolución.",
    soundDetails: {
      bass: "Subgrave extendido y firme que cae limpiamente hacia el medio-grave sin coloración.",
      mids: "Neutros, claros y articulados, con buena separación vocal e instrumental.",
      treble: "Enérgico y resolutivo en agudos superiores, destacando microdetalles y pistas direccionales."
    },
    pros: [
      "Imagen espacial y separación muy precisas para gaming competitivo",
      "Subgrave profundo y limpio sin contaminar los medios",
      "Buen nivel de detalle técnico"
    ],
    cons: [
      "Medio-grave delgado que resta algo de cuerpo a guitarras",
      "Energía alrededor de 10 kHz puede cansar a oídos sensibles",
      "Puntas de silicona de serie sencillas"
    ],
    curvePoints: "0,72 45,76 90,98 140,104 200,100 260,74 320,72 370,54 420,78"
  },
  {
    id: "ziigaat-arete-2",
    name: "ZiiGaat Arete 2",
    brand: "ZiiGaat",
    price: 279,
    rating: 4.8,
    driverGroup: "Hibrido",
    signatureGroup: "V-Shaped",
    tier: "midfi",
    featured: false,
    badge: "Dual-Purpose · Switch",
    shortDesc: "Carcasa metálica con switch de graves real: modo cálido con pegada para música y modo limpio para FPS.",
    tags: ["24 Ω", "104 dB", "V-Shaped Dual"],
    photo: "img/iems/ziigaat-arete-2.webp",
    fallbackImage: "img/iems/ziigaat-arete-2.svg",
    specs: {
      drivers: "1x Dinámico (10mm) + 4x Balanced Armature (2x Knowles 29689 + 2x Knowles 31736)",
      impedance: "24 Ω",
      sensitivity: "104 dB SPL/mW",
      connector: "0.78mm 2-Pin",
      cable: "Modular 0.78mm 2-pin con puntas intercambiables de 3.5mm y 4.4mm",
      shell: "Carcasa metálica anodizada con switch DIP de graves"
    },
    signature: "V-Shaped Cálido (Switch ON) / Analítico FPS (Switch OFF)",
    summary:
      "Pensado para alternar entre música y shooters competitivos mediante un switch físico que modifica la respuesta en graves.",
    soundDetails: {
      bass: "Con switch ON ofrece cuerpo y pegada en baterías y bajos; en OFF reduce la calidez manteniendo extensión limpia.",
      mids: "Voces naturales; en modo OFF limpia los medios-bajos para resaltar pasos y efectos sutiles en juegos.",
      treble: "Drivers Knowles que aportan aire y definición en platillos sin picos estridentes."
    },
    pros: [
      "Switch de graves funcional con dos perfiles bien diferenciados",
      "Graves con buen control y textura",
      "Carcasas metálicas sólidas y puntas de silicona líquida incluidas",
      "Agudos aireados sin sibilancia"
    ],
    cons: [
      "Cable de serie delgado",
      "Conector modular sin seguro roscado",
      "Switch DIP pequeño que requiere herramienta para accionarse"
    ],
    curvePoints: "0,72 45,60 90,68 140,96 200,98 260,74 320,70 370,66 420,86"
  },
  {
    id: "ziigaat-odyssey-2",
    name: "ZiiGaat Odyssey 2",
    brand: "ZiiGaat",
    price: 249,
    rating: 4.8,
    driverGroup: "Hibrido",
    signatureGroup: "Neutral",
    tier: "midfi",
    featured: false,
    badge: "All-Rounder · Híbrido",
    shortDesc: "1DD + 3BA Knowles en carcasa metálica. Timbre transparente, aire natural y agudos sin fatiga.",
    tags: ["20 Ω", "105 dB", "Balanceado"],
    photo: "img/iems/ziigaat-odyssey-2.webp",
    fallbackImage: "img/iems/ziigaat-odyssey-2.svg",
    specs: {
      drivers: "1x Dinámico (10mm) + 3x Balanced Armature (Knowles)",
      impedance: "20 Ω",
      sensitivity: "105 dB SPL/mW",
      connector: "0.78mm 2-Pin",
      cable: "Trenzado bicolor modular (3.5mm y 4.4mm)",
      shell: "Carcasa metálica con faceplate de resina y boquilla metálica"
    },
    signature: "Neutral Balanceado / V-Shaped Sutil",
    summary:
      "Un todoterreno en carcasa metálica que prioriza coherencia, aire y naturalidad tímbrica para sesiones largas sin fatiga.",
    soundDetails: {
      bass: "Tenso, rápido y controlado. Extiende bien en subgrave sin invadir el rango medio.",
      mids: "Transparentes y limpios, con buena naturalidad en voces e instrumentos acústicos.",
      treble: "Articulado y suave hacia los 15 kHz para evitar fatiga auditiva."
    },
    pros: [
      "Balance tonal versátil para casi cualquier género",
      "Timbre natural con buena sensación de aire",
      "Carcasas metálicas ligeras y cómodas",
      "Agudos suaves y libres de estridencia"
    ],
    cons: [
      "Cable de trenzado suelto",
      "Conector modular sin bloqueo mecánico",
      "Medio-grave contenido para quienes buscan un perfil muy cálido"
    ],
    curvePoints: "0,84 45,80 90,88 140,100 200,98 260,76 320,75 370,74 420,94"
  },
  {
    id: "kiwi-ears-orchestra-lite",
    name: "Kiwi Ears Orchestra Lite",
    brand: "Kiwi Ears",
    price: 249,
    rating: 4.8,
    driverGroup: "BA",
    signatureGroup: "Neutral",
    tier: "midfi",
    featured: false,
    badge: "All-BA · 8 Drivers",
    shortDesc: "8 Balanced Armatures con aislamiento pasivo extremo, medios expresivos, gran claridad y cable trenzado SPC.",
    tags: ["18 Ω", "112 dB", "Analítico"],
    photo: "img/iems/kiwi-ears-orchestra-lite.webp",
    fallbackImage: "img/iems/kiwi-ears-orchestra-lite.svg",
    specs: {
      drivers: "8x Balanced Armature (2 agudos, 4 medios, 2 graves)",
      impedance: "18 Ω",
      sensitivity: "112 dB SPL/mW",
      connector: "0.78mm 2-Pin flush",
      cable: "Trenzado 4 núcleos de cobre plateado (SPC) con conector 3.5mm",
      shell: "Resina sólida transparente sin ventilación con boquilla de 3 canales"
    },
    signature: "Neutral Analítico / W-Shaped Suave",
    summary:
      "Monitor puro de 8 armaduras balanceadas que combina aislamiento pasivo muy alto, transparencia en medios y un cable trenzado destacado.",
    soundDetails: {
      bass: "Rápido y articulado. Menor impacto físico que un driver dinámico, pero muy limpio en pasajes rápidos.",
      mids: "Su punto más fuerte: neutrales, transparentes y con gran claridad en voces y cuerdas.",
      treble: "Ligero y nítido, con buen brillo sin timbre metálico."
    },
    pros: [
      "Medios expresivos y agudos limpios",
      "Alta velocidad y separación instrumental",
      "Excelente aislamiento pasivo gracias a su carcasa sellada",
      "Cable trenzado SPC de muy buena calidad"
    ],
    cons: [
      "Estuche de transporte muy ajustado",
      "Al no tener ventilación puede generar presión en sesiones largas"
    ],
    curvePoints: "0,92 45,88 90,94 140,96 200,90 260,74 320,76 370,68 420,88"
  },
  {
    id: "dunu-prs6",
    name: "DUNU PRS6",
    brand: "DUNU",
    price: 249,
    rating: 4.6,
    driverGroup: "Multi-Tech",
    signatureGroup: "Neutral",
    tier: "midfi",
    featured: false,
    badge: "Tribrid MEMS · Gaming",
    shortDesc: "1DD + 4BA + tweeter MEMS con faceplate de titanio puro. Posicionamiento FPS quirúrgico y accesorios Q-Lock.",
    tags: ["43 Ω", "113 dB", "Referencia FPS"],
    photo: "img/iems/dunu-prs6.webp",
    fallbackImage: "img/iems/dunu-prs6.svg",
    specs: {
      drivers: "1x Dinámico + 4x Balanced Armature + 1x Tweeter MEMS (crossover 4 vías)",
      impedance: "43 Ω",
      sensitivity: "113 dB SPL/mW",
      connector: "0.78mm 2-Pin semi-recessed",
      cable: "Modular Q-Lock con bloqueo roscado (3.5mm, 4.4mm y adaptador 6.35mm)",
      shell: "Resina ergonómica con faceplate de titanio puro"
    },
    signature: "Mild Reference / Especialista Gaming FPS",
    summary:
      "Primer tribrid con tweeter MEMS de DUNU. Afinación limpia, orgánica y sin fatiga, optimizada para shooters competitivos.",
    soundDetails: {
      bass: "Medio-grave lineal y contenido para no enmascarar detalles sutiles como pasos o recargas.",
      mids: "Realce saludable en 2–3 kHz con timbre natural para separar capas de audio simultáneas.",
      treble: "Buena extensión hasta 10 kHz con caída controlada posterior: detalle nítido sin fatiga."
    },
    pros: [
      "Posicionamiento espacial muy preciso en juegos FPS",
      "Implementación MEMS limpia y libre de fatiga",
      "Faceplate de titanio puro y buena ergonomía",
      "Accesorios completos con puntas DUNU S&S y cable Q-Lock roscado"
    ],
    cons: [
      "Graves contenidos con poca pegada para electrónica o hip-hop",
      "Menor dinamismo musical frente a opciones todoterreno"
    ],
    curvePoints: "0,90 45,88 90,92 140,94 200,90 260,74 320,76 370,82 420,104"
  },
  {
    id: "simgot-supermix-4",
    name: "Simgot SuperMix 4",
    brand: "Simgot",
    price: 149,
    rating: 4.7,
    driverGroup: "Multi-Tech",
    signatureGroup: "V-Shaped",
    tier: "midfi",
    featured: false,
    badge: "Quadbrid · 4 Tecnologías",
    shortDesc: "1DD + 1BA + 1 Micro-Planar + 1 PZT bajo objetivo Harman 2019 con gran extensión y separación.",
    tags: ["7.2 Ω", "120 dB/Vrms", "Harman V-Shape"],
    photo: "img/iems/simgot-supermix-4.webp",
    fallbackImage: "img/iems/simgot-supermix-4.svg",
    specs: {
      drivers: "1x Dinámico + 1x Balanced Armature + 1x Micro-Planar + 1x Piezoeléctrico (PZT)",
      impedance: "7.2 Ω",
      sensitivity: "120 dB/Vrms (~98.6 dB/mW)",
      connector: "0.78mm 2-Pin",
      cable: "Cobre libre de oxígeno plateado Litz (3.5mm)",
      shell: "Resina negra mate con faceplate metálico cepillado"
    },
    signature: "Harman 2019 / V-Shaped Técnico",
    summary:
      "Integra cuatro tecnologías de transductor distintas por $149 siguiendo la curva Harman 2019 con gran extensión en extremos.",
    soundDetails: {
      bass: "Subgrave profundo y limpio con transición controlada hacia los medios.",
      mids: "Claros y adelantados en la zona vocal superior siguiendo el objetivo Harman.",
      treble: "Aireado y rápido gracias al conjunto micro-planar y piezoeléctrico."
    },
    pros: [
      "Arquitectura Quadbrid inusual en su rango de precio",
      "Buena extensión en subgraves y agudos con alto detalle",
      "Muy fácil de mover en volumen"
    ],
    cons: [
      "Impedancia muy baja (7.2 Ω): exige fuente con impedancia de salida < 1 Ω",
      "Puede sonar intenso en agudos a volúmenes altos"
    ],
    curvePoints: "0,70 45,74 90,96 140,104 200,98 260,68 320,66 370,60 420,80"
  },
  {
    id: "ziigaat-thunder",
    name: "ZiiGaat Thunder",
    brand: "ZiiGaat",
    price: 139,
    rating: 4.5,
    driverGroup: "1DD",
    signatureGroup: "Basshead",
    tier: "midfi",
    featured: false,
    badge: "Basshead · 1DD 10mm",
    shortDesc: "Driver dinámico de 10mm diseñado para amantes de graves masivos con medios cálidos y voces naturales.",
    tags: ["20 Ω", "102 dB", "Basshead"],
    photo: "img/iems/ziigaat-thunder.webp",
    fallbackImage: "img/iems/ziigaat-thunder.svg",
    specs: {
      drivers: "1x Driver Dinámico de 10mm",
      impedance: "20 Ω (@ 1kHz)",
      sensitivity: "102 dB SPL/mW (@ 1kHz)",
      connector: "0.78mm 2-Pin flush",
      cable: "Modular 0.78mm 2-pin con terminaciones de 3.5mm y 4.4mm",
      shell: "Resina compacta y ligera con boquilla metálica"
    },
    signature: "Basshead / V-Shaped Cálido",
    summary:
      "Single-DD enfocado en graves profundos y cálidos por debajo de $150, manteniendo voces orgánicas y agudos suaves.",
    soundDetails: {
      bass: "Plataforma elevada de subgraves y medio-grave con mucho cuerpo para bombos y bajos.",
      mids: "Cálidos y orgánicos, aportando peso a guitarras y voces sin sonar huecos.",
      treble: "Suave y con caída progresiva pasado los 8 kHz; cero fatiga."
    },
    pros: [
      "Respuesta de graves contundente con buena extensión",
      "Tonalidad cálida y agradable en medios",
      "Carcasas ligeras, compactas y estuche espacioso"
    ],
    cons: [
      "Cable fino propenso a enredarse",
      "Menor sensación de aire en agudos superiores",
      "Puede sonar demasiado grueso en grabaciones ya cálidas"
    ],
    curvePoints: "0,55 45,52 90,62 140,94 200,98 260,78 320,82 370,92 420,115"
  },
  {
    id: "juzear-defiant",
    name: "Juzear Defiant",
    brand: "Juzear",
    price: 99,
    rating: 4.8,
    driverGroup: "Hibrido",
    signatureGroup: "V-Shaped",
    tier: "budget",
    featured: true,
    badge: "Rey Sub-$100 · Híbrido",
    shortDesc: "1DD + 3BA con afinación musical en V suave, graves texturizados y cable modular intercambiable.",
    tags: ["32 Ω", "109 dB", "V-Shaped"],
    photo: "img/iems/juzear-defiant.webp",
    fallbackImage: "img/iems/juzear-defiant.svg",
    specs: {
      drivers: "1x Dinámico (10mm compuesto) + 3x Balanced Armature custom",
      impedance: "32 Ω",
      sensitivity: "109 dB SPL/mW",
      connector: "0.78mm 2-Pin",
      cable: "Modular cobre libre de oxígeno plateado (3.5mm y 4.4mm)",
      shell: "Resina impresa en 3D con faceplate artesanal"
    },
    signature: "V-Shaped Musical / Envolvente",
    summary:
      "Uno de los híbridos más equilibrados por debajo de $100: graves dinámicos con cuerpo, voces presentes y cable modular de serie.",
    soundDetails: {
      bass: "Subgrave profundo y medio-grave con pegada elástica, manteniendo limpieza hacia los medios.",
      mids: "Ligeramente cálidos con buena proyección vocal para rock, pop y bandas sonoras.",
      treble: "Suaves pero con brillo suficiente para dar aire sin sibilancia."
    },
    pros: [
      "Relación calidad-precio destacada por $99 USD",
      "Cable modular con puntas de 3.5mm y 4.4mm incluido",
      "Firma musical fácil de disfrutar en todo tipo de géneros",
      "Carcasa ergonómica y ligera"
    ],
    cons: [
      "Resolución menor frente a híbridos de $250+",
      "Escena sonora de amplitud moderada"
    ],
    curvePoints: "0,68 45,62 90,72 140,96 200,96 260,72 320,74 370,70 420,88"
  },
  {
    id: "kiwi-ears-cadenza-ii",
    name: "Kiwi Ears Cadenza II",
    brand: "Kiwi Ears",
    price: 50,
    rating: 4.5,
    driverGroup: "1DD",
    signatureGroup: "Neutral",
    tier: "budget",
    featured: false,
    badge: "Budget Ref · 1DD",
    shortDesc: "Evolución madura y equilibrada tipo referencia con subgrave extendido, gran ergonomía y faceplate de aluminio.",
    tags: ["18 Ω", "106 dB", "North-of-Neutral"],
    photo: "img/iems/kiwi-ears-cadenza-ii.webp",
    fallbackImage: "img/iems/kiwi-ears-cadenza-ii.svg",
    specs: {
      drivers: "1x Driver Dinámico de 10mm",
      impedance: "18 Ω",
      sensitivity: "106 dB SPL/mW",
      connector: "0.78mm 2-Pin flush",
      cable: "Trenzado ligero con conector de 3.5mm",
      shell: "Polímero moldeado ultraligero con faceplate de aluminio"
    },
    signature: "North-of-Neutral / Referencia Madura",
    summary:
      "Reinterpretación más lineal y controlada del clásico Cadenza, con buen subgrave y ergonomía sobresaliente por $50.",
    soundDetails: {
      bass: "Subgrave ligeramente elevado que transiciona hacia un medio-grave lineal y rápido.",
      mids: "Limpios y naturales para voces e instrumentos acústicos.",
      treble: "Refinado y sin estridencias, priorizando comodidad auditiva."
    },
    pros: [
      "Carcasa ultraligera y muy cómoda",
      "Afinación equilibrada cercana a referencia por $50",
      "Buena extensión de subgrave",
      "Cable trenzado suave y manejable"
    ],
    cons: [
      "No incluye estuche de transporte",
      "Almohadillas de silicona básicas"
    ],
    curvePoints: "0,82 45,80 90,88 140,94 200,92 260,78 320,82 370,80 420,98"
  },
  {
    id: "dunu-titan-x",
    name: "DUNU Titan X",
    brand: "DUNU",
    price: 35,
    rating: 4.6,
    driverGroup: "1DD",
    signatureGroup: "Basshead",
    tier: "budget",
    featured: false,
    badge: "Metal Budget · 1DD",
    shortDesc: "Construcción 100% metálica por $35 con cable USB-C DSP opcional, bajos contundentes y 10 pares de puntas.",
    tags: ["16 Ω", "105 dB", "Basshead Cálido"],
    photo: "img/iems/dunu-titan-x.webp",
    fallbackImage: "img/iems/dunu-titan-x.svg",
    specs: {
      drivers: "1x Driver Dinámico de 10mm",
      impedance: "16 Ω",
      sensitivity: "105 dB SPL/mW",
      connector: "0.78mm 2-Pin",
      cable: "USB-C con DSP y micrófono integrado (o versión 3.5mm estándar)",
      shell: "Aleación de zinc de 3 piezas con boquilla alargada"
    },
    signature: "Basshead Cálido / Divertido (DSP)",
    summary:
      "Carcasa metálica por ~$35 con 10 pares de puntas y cable USB-C DSP que potencia el subgrave para música urbana y gaming casual.",
    soundDetails: {
      bass: "Con el cable USB-C DSP ofrece subgrave profundo y pegada contundente; con cable 3.5mm estándar es más moderado.",
      mids: "Cálidos en la zona baja con realce en medios-superiores.",
      treble: "Suaves en agudos bajos con un toque de brillo superior."
    },
    pros: [
      "Construcción metálica sólida por $35",
      "Graves potentes con el cable USB-C DSP",
      "Incluye 10 pares de puntas de silicona",
      "Buen sellado gracias a sus boquillas alargadas"
    ],
    cons: [
      "Ligera coloración en voces masculinas graves",
      "Funda blanda sin protección rígida",
      "El cable USB-C no tiene botones de volumen"
    ],
    curvePoints: "0,58 45,54 90,64 140,86 200,92 260,68 320,82 370,74 420,96"
  }
];

const IEMS_MAP = Object.fromEntries(IEMS_DATA.map((item) => [item.id, item]));

// =========================================================
// INICIALIZACIÓN GLOBAL
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  highlightActiveNav();
  initThemeToggle();
  renderFeaturedFeed();
  renderCatalogGrid();
  initDetailModal();
  initContactForm();
});

// =========================================================
// MARCAR ENLACE ACTIVO EN EL MENÚ AUTOMÁTICAMENTE
// =========================================================
function highlightActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    const isActive = href === currentPage;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

// =========================================================
// CAMBIO DE TEMA CLARO / OSCURO
// =========================================================
function initThemeToggle() {
  const btnTema = document.getElementById("btnTema");
  const root = document.documentElement;
  const storageKey = "resonance_acustico_tema";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem(storageKey, theme);
    if (btnTema) {
      btnTema.textContent = theme === "dark" ? "Modo Claro" : "Modo Oscuro";
    }
  }

  applyTheme(localStorage.getItem(storageKey) || "light");

  if (btnTema) {
    btnTema.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }
}

// =========================================================
// RENDERIZADO DEL FEED DESTACADO EN index.html
// =========================================================
function renderFeaturedFeed() {
  const container = document.getElementById("featuredReviewsContainer");
  if (!container) return;

  const featuredIds = ["xenns-mangird-tea-pro", "juzear-defiant", "kiwi-ears-astral"];
  container.innerHTML = featuredIds
    .map((id) => {
      const iem = IEMS_MAP[id];
      if (!iem) return "";
      return `
        <article class="editorial-feed-item">
          <div class="row g-3 align-items-center">
            <div class="col-sm-4">
              <img src="${iem.photo}" onerror="this.onerror=null;this.src='${iem.fallbackImage}';" alt="${iem.name}" class="feed-thumb rounded border border-subtle">
            </div>
            <div class="col-sm-8">
              <span class="kicker-tag d-block mb-1">${iem.badge} &middot; $${iem.price} USD</span>
              <h3 class="h4 fw-bold mb-2">${iem.name}</h3>
              <p class="small text-secondary-custom mb-2">${iem.summary}</p>
              <div class="d-flex flex-wrap align-items-center gap-2">
                ${iem.tags.map((t) => `<span class="pill-tag">${t}</span>`).join("")}
                <button type="button" class="btn btn-link link-editorial p-0 ms-auto small btn-ver-ficha" data-iem-id="${iem.id}">Leer ficha técnica &rarr;</button>
              </div>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

// =========================================================
// RENDERIZADO Y FILTRADO DINÁMICO DEL CATÁLOGO (13 IEMs)
// =========================================================
function renderCatalogGrid() {
  const catalogGrid = document.getElementById("catalogGrid");
  if (!catalogGrid) return;

  const filterButtons = document.querySelectorAll(".btn-filter");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const resultsCount = document.getElementById("resultsCount");
  const emptyState = document.getElementById("emptyState");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const emptyResetBtn = document.getElementById("emptyResetBtn");

  const activeFilters = { driver: "all", signature: "all", tier: "all" };

  function updateCatalog() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const sortBy = sortSelect ? sortSelect.value : "featured";

    let list = IEMS_DATA.filter((iem) => {
      const matchDriver = activeFilters.driver === "all" || iem.driverGroup === activeFilters.driver;
      const matchSig = activeFilters.signature === "all" || iem.signatureGroup === activeFilters.signature;
      const matchTier = activeFilters.tier === "all" || iem.tier === activeFilters.tier;
      const haystack = `${iem.name} ${iem.brand} ${iem.badge} ${iem.shortDesc} ${iem.specs.drivers} ${iem.signature}`.toLowerCase();
      const matchQuery = !query || haystack.includes(query);
      return matchDriver && matchSig && matchTier && matchQuery;
    });

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating-desc") list.sort((a, b) => b.rating - a.rating);

    catalogGrid.innerHTML = list
      .map(
        (iem) => `
        <div class="col-md-6 col-lg-4">
          <article class="editorial-card h-100 d-flex flex-column overflow-hidden">
            <img src="${iem.photo}" onerror="this.onerror=null;this.src='${iem.fallbackImage}';" class="iem-thumb" alt="${iem.name}">
            <div class="p-4 d-flex flex-column flex-grow-1">
              <div class="d-flex justify-content-between align-items-center mb-1">
                <span class="kicker-tag">${iem.badge}</span>
                <span class="mono-label fw-bold text-accent">$${iem.price} USD</span>
              </div>
              <h2 class="h4 fw-bold mb-2">${iem.name}</h2>
              <p class="small text-secondary-custom mb-3">${iem.shortDesc}</p>
              <div class="d-flex flex-wrap gap-1 mb-3">
                ${iem.tags.map((t) => `<span class="pill-tag">${t}</span>`).join("")}
                <span class="pill-tag">&#9733; ${iem.rating.toFixed(1)}</span>
              </div>
              <button type="button" class="btn btn-editorial w-100 mt-auto btn-ver-ficha" data-iem-id="${iem.id}">Ver ficha técnica</button>
            </div>
          </article>
        </div>`
      )
      .join("");

    if (resultsCount) resultsCount.textContent = `Mostrando ${list.length} de ${IEMS_DATA.length} IEMs`;
    if (emptyState) emptyState.classList.toggle("d-none", list.length > 0);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.dataset.filterGroup;
      if (!group) return;
      activeFilters[group] = btn.dataset.filter;
      document
        .querySelectorAll(`.btn-filter[data-filter-group="${group}"]`)
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      updateCatalog();
    });
  });

  if (searchInput) searchInput.addEventListener("input", updateCatalog);
  if (sortSelect) sortSelect.addEventListener("change", updateCatalog);

  function resetAll() {
    activeFilters.driver = "all";
    activeFilters.signature = "all";
    activeFilters.tier = "all";
    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "featured";
    filterButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.filter === "all"));
    updateCatalog();
  }

  if (resetFiltersBtn) resetFiltersBtn.addEventListener("click", resetAll);
  if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAll);

  updateCatalog();
}

// =========================================================
// MODAL DE FICHA TÉCNICA + COMENTARIOS POR MODELO
// =========================================================
function initDetailModal() {
  const modalEl = document.getElementById("modalDetalleIem");
  if (!modalEl || typeof bootstrap === "undefined") return;

  const bsModal = new bootstrap.Modal(modalEl);
  const badgeEl = document.getElementById("modalDetalleBadge");
  const titleEl = document.getElementById("modalDetalleTitulo");
  const bodyEl = document.getElementById("modalDetalleCuerpo");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-ver-ficha");
    if (!btn) return;

    const iem = IEMS_MAP[btn.dataset.iemId];
    if (!iem) return;

    badgeEl.textContent = `${iem.badge} · $${iem.price} USD`;
    titleEl.textContent = `${iem.name} (★ ${iem.rating.toFixed(1)} / 5.0)`;

    bodyEl.innerHTML = `
      <div class="row g-4 align-items-center mb-4">
        <div class="col-md-5">
          <img src="${iem.photo}" onerror="this.onerror=null;this.src='${iem.fallbackImage}';" alt="${iem.name}" class="img-fluid rounded border border-subtle">
        </div>
        <div class="col-md-7">
          <p class="small text-secondary-custom mb-3">${iem.summary}</p>
          <div class="d-flex flex-wrap gap-2">
            <span class="pill-tag">Firma: ${iem.signature}</span>
            <span class="pill-tag">Impedancia: ${iem.specs.impedance}</span>
            <span class="pill-tag">Sensibilidad: ${iem.specs.sensitivity}</span>
          </div>
        </div>
      </div>

      <h3 class="h5 fw-bold mb-2">Especificaciones Técnicas</h3>
      <div class="table-responsive mb-4">
        <table class="table table-sm custom-table small mb-0">
          <tbody>
            <tr><th class="w-25">Marca</th><td>${iem.brand}</td></tr>
            <tr><th>Configuración</th><td>${iem.specs.drivers}</td></tr>
            <tr><th>Impedancia</th><td>${iem.specs.impedance}</td></tr>
            <tr><th>Sensibilidad</th><td>${iem.specs.sensitivity}</td></tr>
            <tr><th>Conector</th><td>${iem.specs.connector}</td></tr>
            <tr><th>Cable Incluido</th><td>${iem.specs.cable}</td></tr>
            <tr><th>Construcción</th><td>${iem.specs.shell}</td></tr>
          </tbody>
        </table>
      </div>

      <h3 class="h5 fw-bold mb-2">Curva de Respuesta en Frecuencia (Referencia)</h3>
      <div class="stat-box p-3 mb-4">
        <svg viewBox="0 0 440 160" class="w-100">
          <line x1="20" y1="80" x2="420" y2="80" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4 4" />
          <polyline fill="none" stroke="#2d6a4f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" points="${iem.curvePoints}" />
          <text x="20" y="150" fill="currentColor" opacity="0.65" font-size="11">20Hz (Sub)</text>
          <text x="115" y="150" fill="currentColor" opacity="0.65" font-size="11">200Hz (Graves)</text>
          <text x="235" y="150" fill="currentColor" opacity="0.65" font-size="11">1kHz (Medios)</text>
          <text x="345" y="150" fill="currentColor" opacity="0.65" font-size="11">8kHz+ (Agudos)</text>
        </svg>
      </div>

      <h3 class="h5 fw-bold mb-2">Análisis Acústico</h3>
      <div class="row g-3 mb-4 small">
        <div class="col-md-4">
          <div class="stat-box p-3 h-100">
            <strong class="d-block text-accent mb-1">Graves y Subgraves</strong>
            <span class="text-secondary-custom">${iem.soundDetails.bass}</span>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-box p-3 h-100">
            <strong class="d-block text-accent mb-1">Rango Medio</strong>
            <span class="text-secondary-custom">${iem.soundDetails.mids}</span>
          </div>
        </div>
        <div class="col-md-4">
          <div class="stat-box p-3 h-100">
            <strong class="d-block text-accent mb-1">Agudos y Escena</strong>
            <span class="text-secondary-custom">${iem.soundDetails.treble}</span>
          </div>
        </div>
      </div>

      <div class="row g-3 mb-4 small">
        <div class="col-md-6">
          <div class="stat-box p-3 h-100">
            <strong class="d-block text-accent mb-2">Puntos Fuertes (Pros)</strong>
            <ul class="mb-0 ps-3 text-secondary-custom">
              ${iem.pros.map((p) => `<li class="mb-1">${p}</li>`).join("")}
            </ul>
          </div>
        </div>
        <div class="col-md-6">
          <div class="stat-box p-3 h-100">
            <strong class="d-block mb-2">Aspectos a Mejorar (Contras)</strong>
            <ul class="mb-0 ps-3 text-secondary-custom">
              ${iem.cons.map((c) => `<li class="mb-1">${c}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>

      <hr class="border-subtle">
      <h3 class="h5 fw-bold mb-2">Opiniones de la Comunidad</h3>
      <form id="modalCommentForm" class="mb-3">
        <div class="row g-2">
          <div class="col-sm-4">
            <input type="text" id="modalCommentAuthor" class="form-control form-control-sm custom-input" placeholder="Tu alias" required>
          </div>
          <div class="col-sm-6">
            <input type="text" id="modalCommentText" class="form-control form-control-sm custom-input" placeholder="Tu experiencia con DAC / tips..." required>
          </div>
          <div class="col-sm-2">
            <button type="submit" class="btn btn-editorial btn-sm w-100">Enviar</button>
          </div>
        </div>
      </form>
      <div id="modalCommentsList" class="d-flex flex-column gap-2"></div>
    `;

    bindModalComments(iem.id);
    bsModal.show();
  });
}

function bindModalComments(iemId) {
  const form = document.getElementById("modalCommentForm");
  const list = document.getElementById("modalCommentsList");
  if (!form || !list) return;

  const key = `foro_iem_comments_${iemId}`;

  function render() {
    const items = JSON.parse(localStorage.getItem(key) || "[]");
    if (items.length === 0) {
      list.innerHTML = `<p class="small text-secondary-custom mb-0">Aún no hay comentarios para este modelo.</p>`;
      return;
    }
    list.innerHTML = items
      .map(
        (c) => `
        <div class="reply-item p-2 px-3 small">
          <div class="d-flex justify-content-between">
            <strong>${c.author}</strong>
            <span class="mono-label">${c.date}</span>
          </div>
          <p class="text-secondary-custom mb-0 mt-1">${c.text}</p>
        </div>`
      )
      .join("");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = document.getElementById("modalCommentAuthor").value.trim() || "Audiófilo";
    const text = document.getElementById("modalCommentText").value.trim();
    if (!text) return;

    const items = JSON.parse(localStorage.getItem(key) || "[]");
    items.unshift({ author, text, date: new Date().toLocaleDateString("es-ES") });
    localStorage.setItem(key, JSON.stringify(items));
    document.getElementById("modalCommentText").value = "";
    render();
  });

  render();
}

// =========================================================
// VALIDACIÓN DEL FORMULARIO DE CONTACTO (contacto.html)
// =========================================================
function initContactForm() {
  const form = document.getElementById("formContacto");
  const alerta = document.getElementById("alertaFormulario");
  const btnLimpiar = document.getElementById("btnLimpiarForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombreUsuario");
    const correo = document.getElementById("correoUsuario");
    const tipo = document.getElementById("tipoAporte");
    const modelo = document.getElementById("modeloIem");
    const mensaje = document.getElementById("mensajeDetalle");
    const acepto = document.getElementById("aceptoNormas");

    let valid = true;

    [
      [nombre, nombre.value.trim().length >= 3],
      [correo, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value.trim())],
      [tipo, tipo.value !== ""],
      [modelo, modelo.value.trim().length >= 2],
      [mensaje, mensaje.value.trim().length >= 25],
      [acepto, acepto.checked]
    ].forEach(([el, ok]) => {
      el.classList.toggle("is-invalid", !ok);
      el.classList.toggle("is-valid", ok);
      if (!ok) valid = false;
    });

    if (!valid) return;

    if (alerta) {
      alerta.className = "alert alert-success mb-4";
      alerta.textContent = `Gracias, ${nombre.value.trim()}. Tu ${tipo.value.toLowerCase()} sobre "${modelo.value.trim()}" quedó registrada para revisión.`;
    }
    form.reset();
    form.querySelectorAll(".is-valid").forEach((el) => el.classList.remove("is-valid"));
  });

  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", () => {
      form.querySelectorAll(".is-valid, .is-invalid").forEach((el) => el.classList.remove("is-valid", "is-invalid"));
      if (alerta) alerta.className = "d-none";
    });
  }
}