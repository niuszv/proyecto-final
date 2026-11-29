// =========================================================
// 1. BASE DE DATOS DE LOS 13 MONITORES INTRAURALES (FORO IEM)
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
    shortDesc: "2DD + 8BA (Sonion E50D + Knowles). Escena abierta, extensión de agudos muy limpia y subgrave articulado.",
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
      "Uno de los exponentes más sólidos del tuning Meta alrededor de $500. Baja con autoridad en el subgrave sin ensuciar los medios y estira los agudos con mucha naturalidad.",
    soundDetails: {
      bass: "El subgrave tiene presencia real por debajo de 50 Hz y buena textura. El medio-grave está recortado adrede para dejar respirar las voces.",
      mids: "Muy limpios y sin coloración extraña. Las guitarras acústicas y las voces femeninas mantienen su timbre natural incluso en mezclas cargadas.",
      treble: "Sube con soltura hacia la zona de aire (10–15 kHz), pero el valle suave alrededor de 6 kHz evita fatiga en platillos."
    },
    pros: [
      "Escena sonora amplia y separación instrumental muy fácil de seguir",
      "Agudos extendidos con timbre natural y sin brillo metálico",
      "Subgrave profundo, rápido y bien controlado",
      "Cable modular con seguro mecánico y 9 pares de ear tips incluidos"
    ],
    cons: [
      "Falta algo de peso en el medio-grave para rock clásico o baterías secas",
      "En grabaciones modernas muy brillantes puede sentirse algo filoso",
      "Cápsulas de resina de tamaño medio-grande"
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
    shortDesc: "Chasis de aluminio anodizado, microdetalle marcado en agudos, gran escena y precisión direccional en FPS.",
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
      "Frente al Hype 4 original más cálido, este Mk II cambia a carcasa de aluminio y prioriza nitidez, aire superior y posicionamiento espacial.",
    soundDetails: {
      bass: "Subgrave rápido y seco. No busca retumbar de más, sino marcar la textura del bajo con ataque limpio.",
      mids: "Neutros y ligeramente frescos. Separan bien capas instrumentales sin añadir gordura artificial.",
      treble: "El tweeter Knowles RAD-33518 saca a relucir microdetalles y colas de reverberación, además de dar pistas muy claras en shooters."
    },
    pros: [
      "Recuperación de microdetalle muy alta en la zona superior",
      "Imagen estéreo precisa para ubicar pasos y disparos en FPS",
      "Carcasa de aluminio anodizado bien construida y cable firme",
      "Subgrave veloz que nunca tapa los medios"
    ],
    cons: [
      "Perfil más frío y analítico que el Hype 4 de primera generación",
      "Poca pegada en medio-grave para electrónica pesada",
      "Puede cansar en pistas mal masterizadas o con mucha carga de platillos"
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
    shortDesc: "2DD + 6BA en aluminio mecanizado. Graves con pegada física, voces claras y cable modular con bloqueo.",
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
      "Un híbrido con carácter enérgico en chasis de aluminio mecanizado: pega duro abajo, mantiene las voces al frente y no pierde detalle arriba.",
    soundDetails: {
      bass: "Refuerzo claro bajo 200 Hz. El doble dinámico da cuerpo al bombo y baja profundo sin emborronar la zona vocal.",
      mids: "Medios limpios con un empujón bien medido en medios superiores que da presencia a voces y guitarras eléctricas.",
      treble: "Definido y con buen brillo; en grabaciones muy agresivas puede asomar algo de sibilancia en las eses."
    },
    pros: [
      "Graves con pegada física y buena extensión en subgrave",
      "Agudos nítidos que mantienen vivo el detalle",
      "Muy disfrutable con electrónica, rock, pop y bandas sonoras",
      "Construcción metálica sólida y cable modular con seguro"
    ],
    cons: [
      "Puede mostrar sibilancia puntual en pistas brillantes",
      "Medios bajos algo contenidos en calidez",
      "Boquilla un poco ancha si tienes canales auditivos estrechos"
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
    shortDesc: "Tuning cercano al objetivo Meta con subgrave limpio, medios claros e imagen espacial precisa para gaming.",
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
      "Sigue de cerca la curva Meta moderna: subgrave firme sin barro, voces transparentes y una escena muy ordenada tanto para música como para FPS.",
    soundDetails: {
      bass: "El subgrave baja con autoridad y cae rápido hacia los 200 Hz, dejando el medio-grave muy despejado.",
      mids: "Neutros y bien articulados. Las voces no suenan hundidas ni congestionadas.",
      treble: "Con bastante chispa alrededor de 10 kHz, lo que resalta microdetalles y efectos espaciales en juegos."
    },
    pros: [
      "Separación e imagen espacial sobresalientes en gaming competitivo",
      "Subgrave profundo que no invade el rango medio",
      "Buen nivel de resolución para su rango de precio"
    ],
    cons: [
      "El recorte en medio-grave resta algo de cuerpo a guitarras rítmicas",
      "El pico en 10 kHz puede resultar intenso para oídos sensibles",
      "Las ear tips de silicona incluidas son bastante básicas"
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
    shortDesc: "Carcasa metálica con switch de graves real: perfil cálido con pegada para música y modo limpio para FPS.",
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
      "Un IEM pensado para quienes alternan entre sesiones de música y shooters competitivos gracias a un switch físico que sí cambia el carácter del grave.",
    soundDetails: {
      bass: "Con el switch activo suma cuerpo y golpe en baterías; al apagarlo limpia la zona baja y deja un subgrave más contenido.",
      mids: "Voces naturales y sin velos. En modo OFF despeja los medios bajos para que los pasos no se mezclen con explosiones.",
      treble: "Drivers Knowles bien domados: buen aire y definición en platillos sin llegar a ser estridentes."
    },
    pros: [
      "Switch de graves que realmente entrega dos perfiles útiles",
      "Buen control y textura en el extremo grave",
      "Chasis metálico resistente con ear tips de silicona líquida",
      "Agudos aireados y libres de sibilancia"
    ],
    cons: [
      "Cable de serie algo fino para el precio",
      "El conector modular no tiene rosca de seguridad",
      "El switch DIP es diminuto y requiere herramienta para moverlo"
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
    shortDesc: "1DD + 3BA Knowles en carcasa metálica. Timbre natural, buen aire y agudos suaves para escuchar horas.",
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
      "Un todoterreno muy agradecido en chasis metálico: no busca impresionar con picos artificiales, sino sonar coherente y cómodo durante horas.",
    soundDetails: {
      bass: "Rápido, tenso y sin exceso de grasa. Cumple en subgrave sin invadir el resto de la mezcla.",
      mids: "Transparentes y bien integrados con los drivers BA, logrando voces creíbles e instrumentos acústicos limpios.",
      treble: "Suave y bien medido hacia los 15 kHz, ideal si te fatigan los audífonos demasiado brillantes."
    },
    pros: [
      "Perfil equilibrado que funciona bien con casi cualquier género",
      "Timbre natural y sensación de aire sin picos agresivos",
      "Cápsulas metálicas ligeras y muy cómodas",
      "Cero fatiga auditiva en sesiones largas"
    ],
    cons: [
      "El trenzado del cable de serie es algo suelto",
      "Conector modular sin seguro de bloqueo",
      "Puede sentirse algo ligero de graves si vienes de firmas cálidas"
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
    shortDesc: "8 Balanced Armatures con aislamiento pasivo muy alto, medios expresivos, gran claridad y cable SPC.",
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
      "Un clásico 100 % Balanced Armature que brilla por sus medios abiertos, su velocidad en pasajes complejos y un aislamiento pasivo sobresaliente.",
    soundDetails: {
      bass: "Ágil y articulado. No mueve tanto aire como un driver dinámico, pero sigue líneas rápidas de bajo sin despeinarse.",
      mids: "La joya del conjunto: voces, pianos y cuerdas tienen presencia, textura y separación ejemplar.",
      treble: "Nítido y ligero, con buen brillo y sin el timbre metálico típico de configuraciones BA antiguas."
    },
    pros: [
      "Medios expresivos y muy limpios para música vocal e instrumental",
      "Velocidad de transitorios y separación de capas destacables",
      "Aislamiento pasivo excelente al tener carcasa completamente sellada",
      "Cable trenzado SPC grueso y sin efecto memoria"
    ],
    cons: [
      "El estuche incluido queda bastante justo",
      "La falta de ventilación puede generar sensación de presión tras un par de horas"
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
    shortDesc: "1DD + 4BA + tweeter MEMS con faceplate de titanio. Posicionamiento quirúrgico en FPS y cable Q-Lock.",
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
      "Primer tribrid de DUNU con tweeter MEMS. Apuesta por una respuesta limpia y contenida abajo para que ningún efecto tape los detalles finos.",
    soundDetails: {
      bass: "Medio-grave lineal y muy contenido: evita que explosiones o bombos enmascaren pasos y recargas.",
      mids: "Realce limpio entre 2 y 3 kHz que ayuda a distinguir varias fuentes sonoras al mismo tiempo.",
      treble: "El tweeter MEMS entrega definición clara hasta 10 kHz y luego cae con suavidad para no cansar."
    },
    pros: [
      "Posicionamiento direccional muy preciso en shooters competitivos",
      "Tweeter MEMS bien integrado, sin estridencia ni fatiga",
      "Faceplate de titanio puro y ajuste ergonómico",
      "Incluye puntas DUNU S&S y cable modular Q-Lock con rosca"
    ],
    cons: [
      "Graves demasiado contenidos para hip-hop o electrónica",
      "Menos divertido para escucha casual frente a híbridos en V"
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
    shortDesc: "1DD + 1BA + 1 Micro-Planar + 1 PZT bajo curva Harman 2019 con gran extensión y separación.",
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
      "Combina cuatro tipos distintos de driver por $149 siguiendo la curva Harman 2019: subgrave limpio, voces adelantadas y agudos muy rápidos.",
    soundDetails: {
      bass: "Subgrave profundo y controlado que corta limpio antes de entrar en los medios bajos.",
      mids: "Claros y con presencia marcada en el registro vocal superior, muy fiel al objetivo Harman.",
      treble: "El conjunto micro-planar y piezoeléctrico aporta rapidez y detalle fino en platillos."
    },
    pros: [
      "Arquitectura Quadbrid poco habitual en este rango de precio",
      "Buena extensión en ambos extremos y separación limpia",
      "Alcanza buen volumen sin pedir mucha potencia"
    ],
    cons: [
      "Impedancia muy baja (7.2 Ω): requiere dongle con salida < 1 Ω para no alterar el perfil",
      "Puede sonar algo brillante si subes mucho el volumen"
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
    shortDesc: "Driver dinámico de 10mm pensado para amantes de graves contundentes con medios cálidos y cero fatiga.",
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
      "Un single-DD sin complejos para quien prioriza pegada y cuerpo en graves por debajo de $150, acompañado de agudos relajados.",
    soundDetails: {
      bass: "Elevación generosa tanto en subgrave como en medio-grave: da peso real a bombos, sintes y líneas de bajo.",
      mids: "Cálidos y con cuerpo, evitando que las voces queden delgadas frente a semejante base rítmica.",
      treble: "Suave y con caída progresiva pasado los 8 kHz; puedes escucharlo alto sin que lastime."
    },
    pros: [
      "Graves contundentes, profundos y con buena pegada física",
      "Tonalidad cálida y agradable para escuchar música relajado",
      "Cápsulas compactas, ligeras y con estuche amplio"
    ],
    cons: [
      "Cable fino que tiende a enredarse con facilidad",
      "Poca sensación de aire en los agudos más altos",
      "En grabaciones ya cálidas puede sonar algo grueso"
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
    shortDesc: "1DD + 3BA con tuning musical en V suave, graves elásticos y cable modular con puntas de 3.5mm y 4.4mm.",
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
      "Uno de los híbridos más redondos por $99: graves con buen cuerpo, voces bien plantadas y un cable modular que suele verse en gamas más caras.",
    soundDetails: {
      bass: "Subgrave profundo y medio-grave elástico que da ritmo sin tapar las guitarras ni las voces.",
      mids: "Ligeramente cálidos y con buena proyección vocal para pop, rock y bandas sonoras.",
      treble: "Suaves, con el brillo justo para dar claridad sin caer en sibilancias molestas."
    },
    pros: [
      "Excelente relación calidad-precio por $99 USD",
      "Incluye cable modular con conectores de 3.5mm y 4.4mm",
      "Firma musical versátil que se lleva bien con casi toda tu biblioteca",
      "Carcasa cómoda y ligera"
    ],
    cons: [
      "Un paso por detrás en microdetalle frente a híbridos de $250+",
      "Escena sonora de amplitud media"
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
    shortDesc: "Revisión más lineal y controlada con subgrave extendido, carcasa ultraligera y faceplate de aluminio.",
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
      "Evoluciona hacia un perfil más limpio y ordenado que el Cadenza original, manteniendo un subgrave agradable y gran comodidad por $50.",
    soundDetails: {
      bass: "Refuerzo moderado en subgrave que pasa hacia un medio-grave rápido y sin retumbo.",
      mids: "Limpios y naturales para voces e instrumentos acústicos.",
      treble: "Controlado y sin picos ásperos, pensado para escuchar sin cansancio."
    },
    pros: [
      "Carcasa ultraligera que apenas se siente puesta",
      "Tuning equilibrado y maduro por solo $50",
      "Buena extensión en subgrave para un single-DD económico",
      "Cable trenzado suave y fácil de guardar"
    ],
    cons: [
      "No trae estuche de transporte en la caja",
      "Las ear tips de serie son sencillas; mejora mucho con puntas de terceros"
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
    shortDesc: "Chasis 100 % metálico por $35 con cable USB-C DSP opcional, bajos potentes y 10 pares de ear tips.",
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
      "Sorprende por traer carcasa de aleación de zinc, 10 pares de puntas y un cable USB-C DSP que empuja el subgrave para música urbana y uso diario.",
    soundDetails: {
      bass: "Con el cable USB-C DSP pega con fuerza en subgraves; si lo usas con cable 3.5mm analógico suena más contenido.",
      mids: "Cálidos en la parte baja, con un empujón en medios superiores para que las voces no queden atrás.",
      treble: "Suaves en la zona baja del agudo y con un pequeño toque de brillo arriba."
    },
    pros: [
      "Construcción metálica muy resistente por $35",
      "Graves con mucha pegada al usar el cable USB-C DSP",
      "Viene con 10 pares de ear tips de silicona",
      "Boquilla alargada que facilita un buen sellado"
    ],
    cons: [
      "Algo de coloración cálida en voces masculinas graves",
      "Solo incluye una bolsa blanda en lugar de estuche rígido",
      "El cable USB-C no incorpora botones físicos de volumen"
    ],
    curvePoints: "0,58 45,54 90,64 140,86 200,92 260,68 320,82 370,74 420,96"
  }
];

const IEMS_MAP = Object.fromEntries(IEMS_DATA.map((item) => [item.id, item]));

// =========================================================
// 2. UTILIDAD DE SEGURIDAD PARA TEXTOS INGRESADOS POR USUARIO
// =========================================================
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// =========================================================
// 3. INICIALIZACIÓN GLOBAL AL CARGAR EL DOM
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
// 4. MARCAR ENLACE ACTIVO EN LA BARRA DE NAVEGACIÓN
// =========================================================
function highlightActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    const isActive = link.getAttribute("href") === currentPage;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

// =========================================================
// 5. ALTERNADOR DE TEMA CLARO / OSCURO CON LOCALSTORAGE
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
      btnTema.setAttribute(
        "aria-label",
        theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      );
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
// 6. FEED DE RESEÑAS DESTACADAS EN index.html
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
              <img src="${iem.photo}" onerror="this.onerror=null;this.src='${iem.fallbackImage}';" alt="Fotografía de los monitores intraurales ${iem.name}" loading="lazy" class="feed-thumb rounded border border-subtle">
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
// 7. CATÁLOGO DINÁMICO CON FILTROS, BÚSQUEDA Y ORDENAMIENTO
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

    const list = IEMS_DATA.filter((iem) => {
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
            <img src="${iem.photo}" onerror="this.onerror=null;this.src='${iem.fallbackImage}';" class="iem-thumb" loading="lazy" alt="Fotografía de los monitores intraurales ${iem.name}">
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
// 8. MODAL DE FICHA TÉCNICA + COMENTARIOS POR MODELO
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
          <img src="${iem.photo}" onerror="this.onerror=null;this.src='${iem.fallbackImage}';" alt="Fotografía de los monitores intraurales ${iem.name}" class="img-fluid rounded border border-subtle">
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
        <svg viewBox="0 0 440 160" class="w-100" role="img" aria-label="Curva aproximada de respuesta en frecuencia de ${iem.name}">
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
            <label for="modalCommentAuthor" class="visually-hidden">Tu alias</label>
            <input type="text" id="modalCommentAuthor" class="form-control form-control-sm custom-input" placeholder="Tu alias" required>
          </div>
          <div class="col-sm-6">
            <label for="modalCommentText" class="visually-hidden">Tu comentario</label>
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
            <strong>${escapeHTML(c.author)}</strong>
            <span class="mono-label">${escapeHTML(c.date)}</span>
          </div>
          <p class="text-secondary-custom mb-0 mt-1">${escapeHTML(c.text)}</p>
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
// 9. VALIDACIÓN DEL FORMULARIO DE CONTACTO (contacto.html)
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