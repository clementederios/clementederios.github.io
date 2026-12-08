// Two versions of the portfolio share data.js and the images; this file sets what changes.
// exec = portada principal (cargos de marketing y negocio). creative = /creativo/ (trabajos creativos y de moda).
// Each text is [español, english].
window.PROFILES = {
  exec: {
    title: ['Clemente del Río — Marketing Manager & Brand Strategy', 'Clemente del Río — Marketing Manager & Brand Strategy'],
    description: ['Gerente de Marketing especializado en estrategia de marca, retail, crecimiento comercial, liderazgo de equipos e IA aplicada.',
      'Marketing Manager specialized in brand strategy, retail, commercial growth, team leadership and applied AI.'],
    kicker: ['Marketing & Brand Strategy · Santiago de Chile', 'Marketing & Brand Strategy · Santiago, Chile'],
    h1: ['Construyo marcas, impulso el <em>crecimiento comercial</em> y transformo equipos de marketing.',
      'I build brands, drive <em>commercial growth</em> and transform marketing teams.'],
    h1Class: 'long',
    lede: ['Gerente de Marketing especializado en estrategia de marca, retail, crecimiento comercial e inteligencia artificial aplicada al negocio. Lidero el marketing de Everlast, Zoo York, Errante, NGX y Origin en Sportex.',
      'Marketing Manager specialized in brand strategy, retail, commercial growth and artificial intelligence applied to business. I lead marketing for Everlast, Zoo York, Errante, NGX and Origin at Sportex.'],
    cta: ['Ver casos de negocio ↓', 'See business cases ↓'],
    cta2: ['Descargar CV', 'Download resume'],
    stats: [
      { n: 17, suf: '+', es: 'años en diseño, marca y marketing', en: 'years in design, brand and marketing' },
      { n: 5, es: 'marcas bajo gestión', en: 'brands under management' },
      { n: 49, pre: '+', suf: '%', es: 'venta Black Week 2022–2026, junto a Planificación Comercial', en: 'Black Week sales 2022–2026, jointly with Commercial Planning' },
      { n: 8, es: 'personas en la estructura de marketing diseñada para 2027', en: 'people in the marketing structure designed for 2027' }
    ],
    marquee: ['Marcas, licencias e instituciones con las que he trabajado', 'Brands, licenses and institutions I have worked with'],
    workTitle: ['Casos de negocio y trabajo seleccionado', 'Business cases and selected work'],
    aboutTitle: ['Perfil', 'Profile'],
    bio: ["Soy Clemente del Río, Gerente de Marketing en Santiago de Chile. Llevo más de 17 años cruzando estrategia de marca, creatividad y desarrollo comercial, con foco en retail, moda, deporte y lifestyle.\n\nEn Sportex lidero el marketing de cinco marcas —Everlast, Zoo York, Errante, NGX y Origin—: posicionamiento, táctica comercial semanal, campañas omnicanal, e-commerce, licencias internacionales y gestión del equipo. Decido con datos de stock, venta y descuento, en estrecha relación con los canales de venta, y diseño los procesos y herramientas de IA que convierten esa información en acciones medibles.\n\nMi formación en Bellas Artes e Ilustración (Universidad Finis Terrae) es la base de mi criterio visual y me permite conectar negocio, marca, creatividad y tecnología.",
      "I'm Clemente del Río, a Marketing Manager based in Santiago, Chile. For more than 17 years I have brought together brand strategy, creativity and commercial development, with a focus on retail, fashion, sports and lifestyle.\n\nAt Sportex I lead marketing for five brands —Everlast, Zoo York, Errante, NGX and Origin—: positioning, weekly commercial tactics, omnichannel campaigns, e-commerce, international licensing and team management. I decide with stock, sales and discount data, in close relationship with the sales channels, and I design the processes and AI tools that turn that information into measurable actions.\n\nMy background in Fine Arts and Illustration (Universidad Finis Terrae) is the base of my visual judgment and lets me connect business, brand, creativity and technology."],
    skills: [['Estrategia de marca', 'Gestión multimarca', 'Táctica comercial y trade marketing', 'Retail omnicanal y e-commerce', 'Licencias y brand partnerships', 'Liderazgo de equipos', 'Planificación y presupuesto', 'Datos y KPIs', 'IA aplicada al negocio'],
      ['Brand strategy', 'Multi-brand management', 'Commercial tactics & trade marketing', 'Omnichannel retail & e-commerce', 'Licensing & brand partnerships', 'Team leadership', 'Planning & budgeting', 'Data & KPIs', 'AI applied to business']],
    order: ['tactica-comercial', 'gestion-equipos', 'ia-aplicada', 'ia-creativa', 'optimizacion', 'zoo-york-30-years', 'cobranding', 'errante-x-pablo-del-cielo', 'editorial-moda', 'zy-x-alone-files', 'fun', 'ripley', 'index', 'grolschxfaxxi', 'format'],
    hide: [],
    wide: ['tactica-comercial', 'ia-aplicada', 'cobranding', 'editorial-moda'],
    cats: { 'tactica-comercial': 'negocio', 'gestion-equipos': 'negocio', 'ia-aplicada': 'negocio', 'optimizacion': 'negocio' },
    catNames: { negocio: ['Casos de negocio', 'Business cases'] },
    reel: [['tactica-comercial', '01.jpg'], ['zoo-york-30-years', '01.jpg'], ['tactica-comercial', '06.jpg'], ['errante-x-pablo-del-cielo', '01.jpg'], ['tactica-comercial', '12.jpg'], ['zoo-york-30-years', '02.jpg']],
    cv: ['cv/Clemente-del-Rio-CV-es.pdf', 'cv/Clemente-del-Rio-CV-en.pdf'],
    other: { href: 'creativo/', label: ['Versión creativa', 'Creative version'] },
    // Executive summary on top of the three key cases: context, role, action, result.
    summary: {
      'tactica-comercial': [
        ['Contexto', 'Context', 'Cinco marcas con venta semanal en tiendas propias, outlets y e-commerce. La comunicación tenía que moverse con el stock y la venta reales.', 'Five brands with weekly sales across own stores, outlets and e-commerce. Communication had to move with real stock and sales.'],
        ['Mi rol', 'My role', 'Defino y envío cada lunes el brief de acciones comerciales de las cinco marcas, en conjunto con Planificación Comercial y los canales de venta.', 'Every Monday I define and send the brief of commercial actions for all five brands, together with Commercial Planning and the sales channels.'],
        ['Acción', 'Action', 'New In por carga, horas de descuento, packs, precios gancho, Black Week y Cyber. Cada acción se mide contra la semana y referencias comparables.', 'New In by load, discount hours, packs, hook prices, Black Week and Cyber. Every action is measured against the week and comparable references.'],
        ['Resultado', 'Result', 'Black Week +49% (2022–2026) y Navidad +31% (2022–2025) en canales propios, en pesos nominales. 8 de 11 meses de acción sobre la meta (2024–2026). Resultados compartidos con Planificación Comercial.', 'Black Week +49% (2022–2026) and Christmas +31% (2022–2025) in own channels, in nominal pesos. 8 of 11 action months above target (2024–2026). Results shared with Commercial Planning.']
      ],
      'gestion-equipos': [
        ['Contexto', 'Context', 'Un área de marketing al servicio de cinco marcas, con muchos entregables y relaciones cruzadas con otras áreas.', 'A marketing department serving five brands, with many deliverables and cross-department relationships.'],
        ['Mi rol', 'My role', 'Lidero el equipo de Marketing de Sportex y diseñé su estructura para 2027.', 'I lead the Sportex Marketing team and designed its structure for 2027.'],
        ['Acción', 'Action', 'Estructura de ocho personas con misión, funciones, KPIs y límites por rol; flujos clave documentados; red de trabajo interactiva y medición de carga por frentes.', 'An eight-person structure with mission, duties, KPIs and limits per role; key workflows documented; interactive work network and workload measured by fronts.'],
        ['Resultado', 'Result', 'Un solo dueño por relación, proyecto o entregable, y una prioridad clara para 2027: que toda la comunicación empuje la conversión en tiendas propias.', 'A single owner per relationship, project or deliverable, and a clear priority for 2027: all communication drives conversion in own stores.']
      ],
      'ia-aplicada': [
        ['Contexto', 'Context', 'La edición manual de fotos de producto frenaba la llegada a la tienda online, y qué comunicar cada semana se decidía muchas veces por intuición.', 'Manual product-photo editing slowed the path to the online store, and what to communicate each week was often decided by intuition.'],
        ['Mi rol', 'My role', 'Diseño e implementación de los procesos con IA del área: línea base, estándar de calidad, prueba comparativa y paso a operación.', "Design and rollout of the department's AI processes: baseline, quality standard, comparative test and move to operation."],
        ['Acción', 'Action', 'Edición e-commerce con IA y un estándar de fidelidad de producto de 98% o más; MKT Radar, un reporte semanal que cruza stock, venta y descuento.', 'AI e-commerce editing with a product-fidelity standard of 98% or more; MKT Radar, a weekly report crossing stock, sales and discounts.'],
        ['Resultado', 'Result', 'De 10–20 códigos editados por día a más de 80 en una noche, por una fracción del costo. La reunión comercial semanal parte de datos, no de opiniones.', 'From 10–20 SKUs edited a day to 80+ overnight, at a fraction of the cost. The weekly commercial meeting starts from data, not opinions.']
      ]
    }
  },

  creative: {
    title: ['Clemente del Río (DERIOS) — Dirección creativa, moda e ilustración', 'Clemente del Río (DERIOS) — Creative direction, fashion and illustration'],
    description: ['Clemente del Río (DERIOS): dirección creativa y de arte, editoriales de moda, collabs de licencia, ilustración y animación. Santiago de Chile.',
      'Clemente del Río (DERIOS): creative and art direction, fashion editorials, licensing collabs, illustration and animation. Santiago, Chile.'],
    kicker: ['DERIOS · Dirección creativa, moda e ilustración', 'DERIOS · Creative direction, fashion and illustration'],
    h1: ['Imagen, moda e <em>ilustración</em> para marcas con cultura.', 'Image, fashion and <em>illustration</em> for brands with culture.'],
    h1Class: '',
    lede: ['Ilustrador, diseñador y Gerente de Marketing. Dirijo editoriales, campañas y collabs de licencia para Zoo York, Everlast, Errante y NGX, del brief a la última imagen aprobada, con un criterio visual formado en Bellas Artes.',
      'Illustrator, designer and Marketing Manager. I lead editorials, campaigns and licensing collabs for Zoo York, Everlast, Errante and NGX, from the brief to the last approved image, with a visual eye trained in Fine Arts.'],
    cta: ['Ver trabajo ↓', 'See work ↓'],
    cta2: ['Descargar CV', 'Download resume'],
    stats: [
      { n: 17, suf: '+', es: 'años de ilustración, diseño y marca', en: 'years of illustration, design and brand' },
      { n: 300, suf: '+', es: 'sesiones de fotos dirigidas', en: 'photo shoots directed' },
      { n: 9000, suf: '+', es: 'imágenes de campaña', en: 'campaign images' },
      { n: 12, suf: '+', es: 'collabs con licencias globales', en: 'collabs with global licenses' }
    ],
    marquee: ['Marcas, licencias e instituciones con las que he trabajado', 'Brands, licenses and institutions I have worked with'],
    workTitle: ['Trabajo seleccionado', 'Selected work'],
    aboutTitle: ['Sobre mí', 'About'],
    bio: ["Soy Clemente del Río (DERIOS), ilustrador, diseñador y Gerente de Marketing en Santiago de Chile. Me formé en Bellas Artes, con un Magíster en Ilustración en la Universidad Finis Terrae, y llevo más de 17 años entre la ilustración, la animación, la dirección de arte y la marca.\n\nEn Sportex dirijo la imagen de Zoo York, Everlast, Errante, NGX y Origin: más de 300 sesiones de fotos y 9.000 imágenes de campaña desde 2023, collabs con Paramount, Nickelodeon, MTV y VIZ Media, y proyectos con artistas como Pablo Delcielo y Alonefiles. Escribo el brief, armo los equipos —fotografía, estilismo, producción, casting y diseño— y apruebo cada imagen hasta que llega a tienda, e-commerce y redes.\n\nComo freelance he creado ilustración, animación y campañas para Absolut, Ripley, Grolsch, Index, el Gobierno de Chile y la Fundación Pablo Neruda.",
      "I'm Clemente del Río (DERIOS), an illustrator, designer and Marketing Manager based in Santiago, Chile. I hold a BFA and a Master's degree in Illustration from Universidad Finis Terrae, and for more than 17 years I have worked across illustration, animation, art direction and brand.\n\nAt Sportex I lead the image of Zoo York, Everlast, Errante, NGX and Origin: 300+ photo shoots and 9,000+ campaign images since 2023, collabs with Paramount, Nickelodeon, MTV and VIZ Media, and projects with artists such as Pablo Delcielo and Alonefiles. I write the brief, build the teams —photography, styling, production, casting and design— and approve every image until it reaches stores, e-commerce and social media.\n\nAs a freelancer I have created illustration, animation and campaigns for Absolut, Ripley, Grolsch, Index, the Government of Chile and the Pablo Neruda Foundation."],
    skills: [['Dirección creativa', 'Dirección de arte', 'Editorial de moda', 'Fotografía, estilismo y casting', 'Licencias y collabs', 'Branding', 'Campañas 360', 'Ilustración y animación', 'IA generativa con criterio visual'],
      ['Creative direction', 'Art direction', 'Fashion editorial', 'Photography, styling and casting', 'Licensing & collabs', 'Branding', '360 campaigns', 'Illustration & animation', 'Generative AI with a visual eye']],
    order: ['editorial-moda', 'ia-creativa', 'errante-x-pablo-del-cielo', 'cobranding', 'zy-x-alone-files', 'zoo-york-30-years', 'fun', 'ripley', 'index', 'grolschxfaxxi', 'format', 'ia-aplicada', 'gestion-equipos'],
    hide: ['tactica-comercial', 'optimizacion'],
    wide: ['editorial-moda', 'ia-creativa', 'cobranding'],
    cats: {},
    catNames: { procesos: ['IA y equipos', 'AI & teams'] },
    reel: [['editorial-moda', '07.jpg'], ['errante-x-pablo-del-cielo', '01.jpg'], ['zy-x-alone-files', '02.jpg'], ['editorial-moda', '13.jpg'], ['zoo-york-30-years', '01.jpg'], ['cobranding', '01.jpg'], ['editorial-moda', '25.jpg'], ['zy-x-alone-files', '05.jpg']],
    cv: ['cv/Clemente-del-Rio-CV-creativo-es.pdf', 'cv/Clemente-del-Rio-CV-creative-en.pdf'],
    other: { href: '../', label: ['Versión marketing y negocio', 'Marketing & business version'] },
    darkDefault: true,
    summary: {}
  }
};
