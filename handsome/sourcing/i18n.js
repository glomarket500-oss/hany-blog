/* Vicky Yang 个人名片站 — 多语言字典（中/英/俄/阿/西） */
/* 英文为默认母语；AR 需 RTL；JS 按 data-i18n key 切换 */
var I18N = {
  /* ---------- header ---------- */
  "brand_name": { en: "VICKY YANG", zh: "杨碧霞", ru: "ВИККИ ЯН", ar: "فيكي يانغ", es: "VICKY YANG" },
  "brand_sub": { en: "China Sourcing Partner", zh: "中国采购伙伴", ru: "Ваш партнёр по закупкам в Китае", ar: "شريككم في التوريد من الصين", es: "Su socio de abastecimiento en China" },
  "nav_home": { en: "Home", zh: "首页" },
  "about_page_kicker": { en: "About Vicky", zh: "关于我" },
  "about_page_title": { en: "Vicky Yang, China Sourcing Partner", zh: "杨碧霞，中国采购伙伴" },
  "about_page_lead": { en: "A professional sourcing partner in China for international buyers, since 2003.", zh: "2003 年起，为国际买家提供专业的中国采购服务。" },
  "nav_services": { en: "Services", zh: "服务", ru: "Услуги", ar: "الخدمات", es: "Servicios" },
  "nav_why": { en: "Why Vicky", zh: "为什么是我", ru: "Почему Викки", ar: "لماذا فيكي", es: "Por qué Vicky" },
  "nav_markets": { en: "Markets", zh: "采购情报", ru: "Рынки", ar: "الأسواق", es: "Mercados" },
  "nav_video": { en: "Video", zh: "我的视频", ru: "Видео", ar: "الفيديو", es: "Vídeo" },
  "nav_articles": { en: "Articles", zh: "我的文章", ru: "Статьи", ar: "المقالات", es: "Artículos" },
  "nav_contact": { en: "Contact", zh: "联系", ru: "Контакты", ar: "اتصل بي", es: "Contacto" },
  "nav_about": { en: "About", zh: "关于我", ru: "Обо мне", ar: "نبذة عني", es: "Sobre mí" },
  "btn_quote": { en: "Request a Quote", zh: "立即询价", ru: "Запросить цену", ar: "اطلب عرض سعر", es: "Solicitar cotización" },

  /* ---------- hero ---------- */
  "hero_eyebrow": { en: "Guangzhou, China · Serving International Buyers", zh: "广州 · 服务全球买家", ru: "Гуанчжоу · Работаем с покупателями по всему миру", ar: "قوانغتشو · نخدم المشترين حول العالم", es: "Guangzhou · Atendemos a compradores de todo el mundo" },
  "hero_h1_a": { en: "Your Sourcing", zh: "我在中国，", ru: "Ваш поиск товаров", ar: "شريككم في التوريد", es: "Su abastecimiento" },
  "hero_h1_b": { en: "Partner in China.", zh: "替你找到。", ru: "в Китае.", ar: "في الصين.", es: "en China." },
  "hero_lead": {
    en: "I am Vicky Yang. Since 2003, I have assisted international buyers with sourcing in China, from product identification and factory verification to quality inspection and export. Based in China, I provide on-site support so that you do not have to rely on assumptions.",
    zh: "我是杨碧霞（Vicky），2003 年起在中国替海外买家找货。从选品、验厂、验货到出口，我帮你在本地把每一分钱花在刀刃上。",
    ru: "Я Викки Ян. С 2003 года помогаю зарубежным покупателям закупать товары в Китае — от подбора продукции и проверки заводов до инспекции и экспорта. Я на месте, чтобы вам не приходилось гадать.",
    ar: "أنا فيكي يانغ. منذ عام 2003، أساعد المشترين الأجانب على التوريد من الصين — من مطابقة المنتجات والتحقق من المصانع إلى الفحص والتصدير. أنا على الأرض، فلا داعي للتخمين.",
    es: "Soy Vicky Yang. Desde 2003 ayudo a compradores extranjeros a abastecerse en China — desde la selección de productos y verificación de fábricas hasta inspección y exportación. Estoy en el terreno, para que usted no tenga que adivinar."
  },
  "hero_articles": { en: "Articles by Vicky", zh: "Vicky 的文章" },
  "hero_watch": { en: "Watch the Video", zh: "看我的视频", ru: "Смотреть моё видео", ar: "شاهد الفيديو", es: "Ver mi vídeo" },
  "hero_what": { en: "My Services", zh: "看看我能做什么", ru: "Что я делаю", ar: "ماذا أقدم", es: "Lo que hago" },
  "hero_whatsapp": { en: "Contact via WhatsApp", zh: "WhatsApp 咨询", ru: "Написать в WhatsApp", ar: "تواصل عبر واتساب", es: "Chatear por WhatsApp" },
  "stat_years": { en: "Years of Sourcing Experience", zh: "年找货经验", ru: "лет в закупках", ar: "سنوات في التوريد", es: "Años de experiencia" },
  "stat_since": { en: "In Business Since", zh: "服务始于", ru: "Работаю с", ar: "نخدم منذ", es: "Sirviendo desde" },
  "stat_countries": { en: "Countries Served", zh: "服务国家", ru: "стран обслуживания", ar: "دولة نخدمها", es: "Países atendidos" },
  "stat_onestop": { en: "One-Stop Sourcing", zh: "一站式找货", ru: "Закупки под ключ", ar: "توريد شامل", es: "Abastecimiento integral" },
  "chip_ground": { en: "On-Site in China", zh: "本地找货", ru: "На месте в Китае", ar: "حضور ميداني", es: "Presencia local" },
  "chip_quality": { en: "Quality Inspected", zh: "严格验货", ru: "Контроль качества", ar: "فحص الجودة", es: "Calidad verificada" },
  "chip_delivery": { en: "Worldwide Delivery", zh: "全球交付", ru: "Доставка по всему миру", ar: "توصيل عالمي", es: "Entrega mundial" },

  /* ---------- services ---------- */
  "svc_eyebrow": { en: "My Services", zh: "我的服务", ru: "Мои услуги", ar: "خدماتي", es: "Mis servicios" },
  "svc_h2": { en: "A Sourcing Partner, Not Merely an Intermediary.", zh: "你在中国的采购伙伴，不只是中间商", ru: "Ваш партнёр по закупкам. Не просто посредник.", ar: "شريككم في التوريد. لسنا مجرد وسيط.", es: "Su socio de abastecimiento. No solo un intermediario." },
  "svc_lead": {
    en: "You provide the requirements, and I manage the process on the ground in China. Sourcing, factory verification, quality inspection and export are handled at every stage with full transparency.",
    zh: "客户提供需求，我在中国本地找货、验厂、验货、出口。每一步都有人盯着，每一步都透明。",
    ru: "Вы присылаете запрос — я делаю всю работу в Китае. Поиск, проверка заводов, инспекция и экспорт — каждый шаг под контролем и прозрачен.",
    ar: "ترسلون الطلب — وأنا أقوم بكل العمل في الصين. التوريد والتحقق من المصانع والفحص والتصدير — كل خطوة تحت السيطرة وشفافة.",
    es: "Usted envía el requisito; yo hago el trabajo en China. Abastecimiento, verificación de fábricas, inspección y exportación — cada paso gestionado y transparente."
  },
  "svc1_h": { en: "Product Sourcing", zh: "找货与选品", ru: "Подбор продукции", ar: "توريد المنتجات", es: "Búsqueda de productos" },
  "svc1_p": {
    en: "Provide a product specification or target price, and I will match it against a supplier network built over twenty years, which is considerably faster than a search from scratch.",
    zh: "你给我产品、规格或目标价，我在中国帮你匹配靠谱工厂。20 年积累的供应商网络，比临时搜索快得多。",
    ru: "Дайте мне продукт, спецификацию или целевую цену. Я подберу вариант из сети поставщиков, построенной за 20 лет — быстрее, чем искать с нуля.",
    ar: "أعطني المنتج أو المواصفات أو السعر المستهدف. أطابقه مع شبكة موردين بنيتها على مدى 20 عامًا — أسرع من البحث من الصفر.",
    es: "Deme un producto, especificación o precio objetivo. Lo comparo con una red de proveedores construida durante 20 años — más rápido que buscar desde cero."
  },
  "svc2_h": { en: "Factory Verification", zh: "验厂与背调", ru: "Проверка заводов", ar: "التحقق من المصانع", es: "Verificación de fábricas" },
  "svc2_p": {
    en: "I verify whether the factory exists and whether its credentials, capacity and management meet expectations, through on-site visits and an objective assessment rather than photographs alone.",
    zh: "工厂是不是真的？资质、产能、管理是否过关？我去现场看，给你真实反馈，不靠照片。",
    ru: "Завод настоящий? В порядке ли документы, мощности и управление? Я езжу на место и даю честный отзыв — а не просто фото.",
    ar: "هل المصنع حقيقي؟ هل الشهادات والطاقة الإنتاجية والإدارة سليمة؟ أزور الموقع وأقدم لكم تقييمًا صادقًا — وليس مجرد صور.",
    es: "¿Es real la fábrica? ¿Están en orden credenciales, capacidad y gestión? Visito el sitio y le doy retroalimentación honesta — no solo fotos."
  },
  "svc3_h": { en: "Sampling and Inspection", zh: "打样与验货", ru: "Образцы и инспекция", ar: "العينات والفحص", es: "Muestras e inspección" },
  "svc3_p": {
    en: "Sample approval, production follow-up and pre-shipment inspection. Specifications, packaging and quantity are checked item by item, and issues are resolved before shipment.",
    zh: "样品确认、生产跟进、出货前检验。规格、包装、数量逐项核对，把问题拦在发货之前。",
    ru: "Согласование образцов, контроль производства, предотгрузочная инспекция. Спецификации, упаковка и количество проверяются по пунктам — проблемы устраняются до отгрузки.",
    ar: "اعتماد العينات ومتابعة الإنتاج والفحص قبل الشحن. المواصفات والتغليف والكمية تُفحص بندًا بندًا — المشاكل تُحل قبل الشحن.",
    es: "Aprobación de muestras, seguimiento de producción, inspección previa al embarque. Especificaciones, empaque y cantidad verificados punto por punto — problemas resueltos antes de embarcar."
  },
  "svc4_h": { en: "Consolidation and Export", zh: "拼柜与出口", ru: "Консолидация и экспорт", ar: "التجميع والتصدير", es: "Consolidación y exportación" },
  "svc4_p": {
    en: "Multi-supplier consolidation, documentation, customs clearance and booking. Several Chinese suppliers can be consolidated into a single container delivered to your port.",
    zh: "多供应商拼柜、单据、报关、订舱。帮你把中国多家的货，变成一个柜子发到你的港口。",
    ru: "Консолидация от нескольких поставщиков, документы, таможня и бронирование — несколько китайских поставщиков превращаются в один контейнер до вашего порта.",
    ar: "تجميع من عدة موردين ومستندات وتخليص جمركي وحجز شحن — نحوّل عدة موردين صينيين إلى حاوية واحدة إلى مينائكم.",
    es: "Consolidación multiproveedor, documentación, aduana y reserva — convierto varios proveedores chinos en un contenedor hasta su puerto."
  },
  "svc5_h": { en: "Market Intelligence", zh: "市场信息与建议", ru: "Аналитика рынка", ar: "استخبارات السوق", es: "Inteligencia de mercado" },
  "svc5_p": {
    en: "Chinese market trends, price movements and alternative sources. I assist you not only in purchasing but also in determining when and how to buy more cost-effectively.",
    zh: "中国行情、价格走势、替代货源。我不只帮你买，还告诉你什么时候买、怎么买更划算。",
    ru: "Тенденции рынка Китая, движение цен, альтернативные поставщики. Я помогаю покупать — и подсказываю, когда и как купить выгоднее.",
    ar: "اتجاهات السوق الصيني وحركة الأسعار والمصادر البديلة. أساعدكم على الشراء — وأخبركم متى وكيف تشترون بذكاء.",
    es: "Tendencias del mercado chino, movimientos de precios, fuentes alternativas. Le ayudo a comprar — y le digo cuándo y cómo comprar mejor."
  },
  "svc6_h": { en: "Long-Term Procurement", zh: "长期采购代理", ru: "Долгосрочные закупки", ar: "الشراء طويل الأمد", es: "Compras a largo plazo" },
  "svc6_p": {
    en: "I can act as your permanent procurement contact in China: requirements are handled, goods are inspected and issues are reported, without the need to re-establish the relationship for each order.",
    zh: "成为你在中国的固定采购负责人：需求来了就办，货到了就验，有问题就反馈，不用每次重新磨合。",
    ru: "Стать вашим постоянным закупщиком в Китае: заявки выполняются, товар проверяется, о проблемах сообщается — без согласований каждый раз заново.",
    ar: "أصبح جهة اتصالكم الدائمة للمشتريات في الصين: الطلبات تُنفَّذ والبضائع تُفحص والمشاكل تُبلَّغ — دون إعادة تعارض في كل مرة.",
    es: "Convertirme en su contacto permanente de compras en China: requisitos gestionados, mercancía inspeccionada, problemas reportados — sin volver a empezar cada vez."
  },

  /* ---------- why me ---------- */
  "why_eyebrow": { en: "Why Vicky", zh: "为什么是我", ru: "Почему я", ar: "لماذا فيكي", es: "Por qué Vicky" },
  "why_h2": { en: "Twenty Years of Sourcing Expertise.", zh: "20 年，我只做找货这一件事", ru: "20 лет. Одна работа: закупки.", ar: "20 عامًا. مهمة واحدة: التوريد.", es: "20 años. Un oficio: abastecimiento." },
  "why_quote_a": { en: "Buyers do not lack suppliers. What they lack is ", zh: "买家不缺供应商，", ru: "У покупателей нет дефицита поставщиков. Им не хватает ", ar: "المشترون لا ينقصهم الموردون، بل ينقصهم ", es: "A los compradores no les faltan proveedores. Les falta " },
  "why_quote_b": { en: "a supplier they can trust.", zh: "一个能信的人。", ru: "тот, кому можно доверять.", ar: "شخص يثقون به.", es: "alguien en quien confiar." },
  "why_lead": {
    en: "Since 2003, I have been sourcing in China for international buyers. Quality, communication, lead time and price are all considered in advance.",
    zh: "我在中国替海外买家找货，从 2003 年到现在。质量、沟通、交期、价格，每一件我都替你想在前面。",
    ru: "С 2003 года я занимаюсь закупками в Китае для зарубежных покупателей. Качество, коммуникация, сроки, цена — по каждому пункту я думаю на шаг вперёд.",
    ar: "منذ 2003 أعمل في التوريد من الصين للمشترين الأجانب. الجودة والتواصل وموعد التسليم والسعر — أفكر مسبقًا في كل واحد منها.",
    es: "Desde 2003 me dedico al abastecimiento en China para compradores extranjeros. Calidad, comunicación, plazos, precio — pienso por adelantado en cada uno."
  },
  "why1_h": { en: "On-Site Presence in China", zh: "本地有人，看得见摸得着", ru: "На месте в Китае", ar: "حضور فعلي في الصين", es: "Presencia local en China" },
  "why1_p": {
    en: "Factories are within reach. I visit, negotiate and inspect in person, eliminating guesswork across time zones.",
    zh: "工厂就在我身边，我直接去看、去谈、去验，不隔着时差猜。",
    ru: "Заводы рядом. Я езжу, веду переговоры и проверяю лично — никаких догадок через часовые пояса.",
    ar: "المصانع قريبة مني. أزور وأتفاوض وأفحص مباشرة — دون تخمين عبر المناطق الزمنية.",
    es: "Las fábricas están cerca. Visito, negocio e inspecciono directamente — sin adivinanzas a través de zonas horarias."
  },
  "why2_h": { en: "A 20-Year Supplier Network", zh: "20 年工厂网络", ru: "Сеть поставщиков за 20 лет", ar: "شبكة موردين على مدى 20 عامًا", es: "Red de proveedores de 20 años" },
  "why2_p": {
    en: "I know which factories are reliable and which compromise on quality. You receive vetted options, not an unscreened list of links.",
    zh: "哪些厂靠谱、哪些会糊弄，我心里有数。给你的是筛过的选项，不是一堆链接。",
    ru: "Какие заводы надёжны, а какие халтурят — я знаю. Вы получаете проверенные варианты, а не кучу ссылок.",
    ar: "أي المصانع موثوقة وأيها تتلاعب — أعرف ذلك. تحصلون على خيارات مفحوصة، وليس كومة من الروابط.",
    es: "Qué fábricas son sólidas y cuáles recortan — lo sé. Usted recibe opciones filtradas, no un montón de enlaces."
  },
  "why3_h": { en: "Inspection Before Shipment", zh: "替你验货，挡掉风险", ru: "Я проверяю — вы в безопасности", ar: "أفحص، فتكونون بأمان", es: "Yo inspecciono, usted está seguro" },
  "why3_p": {
    en: "Specifications and quantities are checked before shipment; issues are addressed on site rather than after loading.",
    zh: "出货前逐项核对规格与数量，发现问题当场处理，不让坏货上船。",
    ru: "Спецификации и количество проверяются до отгрузки; проблемы решаются на месте, а не на судне.",
    ar: "المواصفات والكمية تُفحص قبل الشحن؛ والمشاكل تُحل في الموقع، لا على متن السفينة.",
    es: "Especificaciones y cantidad verificadas antes del embarque; problemas resueltos en el sitio, no en el barco."
  },
  "why4_h": { en: "Small Orders Accepted", zh: "小单也接，灵活起订", ru: "Малые заказы приветствуются", ar: "الطلبات الصغيرة مرحب بها", es: "Pedidos pequeños bienvenidos" },
  "why4_p": {
    en: "For market testing, small batches and mixed containers are available, allowing your product to be validated at reduced risk.",
    zh: "你想先试市场？小批量、混装拼柜都行，用低风险的方式验证你的选品。",
    ru: "Пробуете рынок? Малые партии и сборные контейнеры — без проблем, проверьте продукт с меньшим риском.",
    ar: "تختبرون السوق؟ الدفعات الصغيرة والحاويات المشتركة مقبولة — تحققوا من منتجكم بمخاطر أقل.",
    es: "¿Probando el mercado? Los lotes pequeños y contenedores mixtos están bien — valide su producto con menos riesgo."
  },
  "why5_h": { en: "A Single Point of Contact", zh: "全程一个人对接", ru: "Один контакт на весь цикл", ar: "جهة اتصال واحدة من البداية للنهاية", es: "Un solo contacto, de principio a fin" },
  "why5_p": {
    en: "From initial enquiry to arrival at port, you deal with one person, with no gaps in communication and no shifting of responsibility.",
    zh: "从询盘到到港，你只跟我一个人沟通。信息不断层，责任不推诿。",
    ru: "От запроса до прибытия в порт вы общаетесь с одним человеком. Без разрывов в коммуникации и перекладывания ответственности.",
    ar: "من الاستفسار إلى الوصول للميناء، تتعاملون مع شخص واحد. لا فجوات في التواصل ولا تحميل للمسؤولية.",
    es: "De la consulta a la llegada al puerto, usted habla con una sola persona. Sin huecos de comunicación ni culpas ajenas."
  },

  /* ---------- markets（全球采购情报） ---------- */
  "mkt_eyebrow": { en: "Global Procurement Insights", zh: "全球采购情报", ru: "Мировые закупки", ar: "رؤى المشتريات العالمية", es: "Perspectivas de compras globales" },
  "mkt_h2": { en: "Where My Clients Source Products", zh: "我的客户来自哪里", ru: "Откуда мои клиенты", ar: "من أين يأتي عملائي", es: "De dónde son mis clientes" },
  "mkt_lead": {
    en: "I work with buyers across major procurement markets, each with its own language, culture and sourcing requirements. The following outlines the key markets of my clients and how I serve them.",
    zh: "我的客户遍布全球主要采购市场——每个市场有自己的语言、文化和采购需求。这里是有质量的买家来自哪里，以及我怎么服务他们。",
    ru: "Я работаю с покупателями из основных закупочных рынков — у каждого свой язык, культура и потребности. Вот откуда приходят качественные покупатели и как я им служу.",
    ar: "أعمل مع مشترين من الأسواق الشرائية الرئيسية — لكل سوق لغته وثقافته واحتياجاته. هنا من أين يأتي المشترون الجادون وكيف أخدمهم.",
    es: "Trabajo con compradores de los principales mercados de compra — cada uno con su idioma, cultura y necesidades. Aquí es de dónde vienen los compradores de calidad y cómo les sirvo."
  },
  "mkt_note": {
    en: "Site available in English and Chinese.",
    zh: "网站支持：English · 中文 · Русский · العربية · Español",
    ru: "Сайт доступен на: English · 中文 · Русский · العربية · Español",
    ar: "الموقع متاح بـ: English · 中文 · Русский · العربية · Español",
    es: "Sitio disponible en: English · 中文 · Русский · العربية · Español"
  },

  /* ---------- video ---------- */
  "vid_play": { en: "Watch the Video", zh: "点击观看视频" },
  "vid_all": { en: "View All Videos", zh: "查看全部视频" },
  "vid_eyebrow": { en: "In Practice", zh: "我的视频", ru: "Смотрите в работе", ar: "شاهدوني أعمل", es: "Véame en acción" },
  "vid_h2": { en: "How I Work", zh: "视频里，看我怎么干活", ru: "Посмотрите, как я работаю", ar: "شاهد كيف أعمل", es: "Vea cómo trabajo" },
  "vid_lead": {
    en: "The following video illustrates my working process: real scenes, genuine inspections and completed deliveries.",
    zh: "与其听我说，不如看我现场怎么做。真实场景、真实验货、真实交付。",
    ru: "Вместо чтения — посмотрите, как я работаю: реальные сцены, реальная инспекция, реальная доставка.",
    ar: "بدلاً من القراءة عني، شاهدوني في العمل — مشاهد حقيقية وفحص حقيقي وتسليم حقيقي.",
    es: "En lugar de leer sobre mí, véame trabajar — escenas reales, inspección real, entrega real."
  },
  "vid_h3": { en: "Genuine Sourcing, Recorded", zh: "真实采购现场", ru: "Реальный закуп в кадре", ar: "توريد حقيقي أمام الكاميرا", es: "Abastecimiento real, en cámara" },
  "vid_p": {
    en: "This video records a cosmetics and fragrance sourcing project undertaken for a client, from sample review to specification confirmation, with every step carried out in accordance with the client's requirements. Twenty years of experience is not a slogan; it is demonstrated by the inspection of every single batch.",
    zh: "这段视频记录了我为客户处理化妆品香水定制采购的真实过程——从看样品到确认规格，每一步都按客户要求来。20 年经验不是嘴上说说，是每一批货都这样验过来的。",
    ru: "В этом ролике — реальный проект по закупке косметики и парфюмерии: от образцов до подтверждения спецификаций, каждый шаг по требованиям клиента. 20 лет опыта — не лозунг, а так проверяется каждая партия.",
    ar: "يوضح هذا المقطع مشروع توريد حقيقيًا لمستحضرات التجميل والعطور — من العينات إلى تأكيد المواصفات، كل خطوة وفق متطلبات العميل. خبرة 20 عامًا ليست شعارًا؛ بل هكذا تُفحص كل شحنة.",
    es: "Este clip muestra un proyecto real de abastecimiento de cosméticos y perfumes — desde muestras hasta confirmación de especificaciones, cada paso según los requisitos del cliente. 20 años de experiencia no es un eslogan; así se inspecciona cada lote."
  },
  "vid_tag1": { en: "Cosmetics and Fragrance", zh: "化妆品香水定制", ru: "Косметика и парфюмерия", ar: "مستحضرات التجميل والعطور", es: "Cosméticos y perfumes" },
  "vid_tag2": { en: "Sample Approval", zh: "样品确认", ru: "Согласование образцов", ar: "اعتماد العينات", es: "Aprobación de muestras" },
  "vid_tag3": { en: "On-Site Inspection", zh: "现场验货", ru: "Инспекция на месте", ar: "فحص في الموقع", es: "Inspección en sitio" },

  /* ---------- articles ---------- */
  "art_all": { en: "View All Articles", zh: "查看全部文章" },
  "art_eyebrow": { en: "Insights", zh: "我的文章", ru: "Из моего рабочего стола", ar: "من مكتبي", es: "Desde mi escritorio" },
  "art_h2": { en: "Articles and Insights", zh: "写下来的经验，给想少走弯路的人", ru: "Опыт, записанный на бумаге", ar: "دروس مكتوبة", es: "Lecciones escritas" },
  "art_lead": {
    en: "Pitfalls encountered and lessons learned over twenty years, written for buyers considering sourcing from China.",
    zh: "20 年踩过的坑、总结的经验，我写成文章。给正在找货、或准备从中国采购的你。",
    ru: "Ошибки, которые я совершал, и уроки за 20 лет — записаны для покупателей, нынешних и будущих.",
    ar: "المزالق التي واجهتها والدروس التي تعلمتها خلال 20 عامًا — كتبتها للمشترين الحاليين والمستقبليين.",
    es: "Trampas que he encontrado y lecciones aprendidas en 20 años, escritas para compradores — actuales y futuros."
  },
  "art1_meta": { en: "Experience", zh: "经验分享", ru: "Опыт", ar: "خبرة", es: "Experiencia" },
  "art1_h": { en: "My First Order", zh: "我的第一次生意", ru: "Моя первая сделка", ar: "صفقتي الأولى", es: "Mi primer negocio" },
  "art1_p": {
    en: "Every business has its first order. Mine taught me the most important lesson of the following twenty years.",
    zh: "每个人都有自己的第一次。我的第一次生意，教会了我后来 20 年最重要的道理。",
    ru: "У каждого есть первая сделка. Моя научила меня главному уроку следующих 20 лет.",
    ar: "لكل شخص صفقة أولى. صفقتي الأولى علمتني أهم درس في العشرين عامًا التالية.",
    es: "Todo el mundo tiene un primer negocio. El mío me enseñó la lección más importante de los siguientes 20 años."
  },
  "art1_link": { en: "Read the Full Article", zh: "阅读全文", ru: "Читать далее", ar: "اقرأ المزيد", es: "Leer más" },
  "art_cs_meta": { en: "Coming Soon", zh: "即将上线", ru: "Скоро", ar: "قريبًا", es: "Próximamente" },
  "art2_h": { en: "Why Choosing the Right Partner Matters More Than the Lowest Price", zh: "为什么找货要找对人，不是找便宜", ru: "Почему правильный человек важнее низкой цены", ar: "لماذا الشخص المناسب أفضل من السعر الرخيص", es: "Por qué la persona correcta vence al precio barato" },
  "art2_p": {
    en: "Low-cost goods often carry higher hidden costs. This article explains how to identify them.",
    zh: "便宜货后面往往跟着更高的隐性成本。这一篇讲怎么看穿。",
    ru: "Дешёвые товары часто скрывают более высокие скрытые затраты. Эта статья — о том, как их распознать.",
    ar: "البضائع الرخيصة غالبًا تخفي تكاليف خفية أعلى. هذا المقال عن كيفية كشفها.",
    es: "Los productos baratos a menudo esconden mayores costos ocultos. Este artículo trata de ver a través de ellos."
  },
  "art_cs": { en: "Coming Soon", zh: "即将上线", ru: "Скоро", ar: "قريبًا", es: "Próximamente" },
  "art3_h": { en: "First-Time Importing from China: Key Considerations", zh: "第一次从中国采购，你要注意什么", ru: "Ваш первый импорт из Китая: на что обратить внимание", ar: "أول استيراد لكم من الصين: ما يجب الانتباه له", es: "Su primera importación de China: qué observar" },
  "art3_p": {
    en: "A checklist covering the process from quotation and inspection to arrival, to help you avoid common pitfalls.",
    zh: "从报价到验货到到港，一个清单帮你避坑。",
    ru: "От расчёта до инспекции и прибытия — чек-лист, который поможет избежать ловушек.",
    ar: "من عرض السعر إلى الفحص إلى الوصول — قائمة تحقق تساعدكم على تجنب المخاطر.",
    es: "De la cotización a la inspección y llegada — una lista para evitar las trampas."
  },

  /* ---------- about ---------- */
  "abt_photo_h": { en: "With Clients Around the World", zh: "与客户同行", ru: "С клиентами по всему миру", ar: "مع عملاء من حول العالم", es: "Con clientes de todo el mundo" },
  "abt_photo_cap": {
    en: "Genuine client relationships: from factory inspections to business dinners, I am present throughout.",
    zh: "真实的客户关系：从工厂验货到商务晚宴，我都在场。",
    ru: "Настоящие отношения с клиентами — от визитов на заводы до деловых ужинов, я всегда рядом.",
    ar: "علاقات حقيقية مع العملاء — من زيارات المصانع إلى العشاءات العملية، حاضر دائمًا.",
    es: "Relaciones reales con clientes — de visitas a fábricas a cenas de negocios, estoy allí."
  },
  "abt_eyebrow": { en: "About Me", zh: "关于我", ru: "Обо мне", ar: "نبذة عني", es: "Sobre mí" },
  "abt_h2": { en: "Twenty Years of Sourcing in China.", zh: "20 年，只做一件事：帮你在中国找品", ru: "20 лет. Одна работа: закупки в Китае.", ar: "20 عامًا. مهمة واحدة: التوريد في الصين.", es: "20 años. Un oficio: abastecer en China." },
  "abt_p1": {
    en: "I am Vicky Yang, a graduate of Central South University. A chance encounter led me into foreign trade, where I have worked for twenty years. Over the years I have served clients from around the world and sourced a wide range of products on their behalf, including daily necessities, household appliances, furniture, hotel supplies, agricultural machinery, industrial equipment, chemical products, food and complete production lines.",
    zh: "我叫杨碧霞（Vicky Yang），毕业于中南大学。一次机缘巧合让我接触到了外贸，从此在这行深耕了 20 年。这些年我遇上了世界各地的客户，他们委托我找的产品各式各样——从日用品、家用电器，到各种家具家居、酒店用品；从各种农用机、农用品，到各种机械设备、化工产品；还有各类食品，以及完整的各种工厂生产线。",
    ru: "Я Викки Ян, выпускница Центрального южного университета. Случай привёл меня во внешнюю торговлю, и вот уже 20 лет я в этой сфере. Клиенты со всего мира доверяли мне закупки по всем категориям — товары повседневного спроса, бытовая техника, мебель, гостиничные принадлежности, сельхозтехника, промышленное оборудование, химия, продукты питания и целые производственные линии.",
    ar: "أنا فيكي يانغ، خريجة جامعة جنوب وسط الصين. قادني الصدفة إلى التجارة الخارجية، وها أنا أعمل فيها منذ 20 عامًا. وثق بي عملاء من جميع أنحاء العالم في التوريد عبر كل الفئات — السلع اليومية والأجهزة المنزلية والأثاث ومستلزمات الفنادق والآلات الزراعية والمعدات الصناعية والكيماويات والأغذية وخطوط الإنتاج الكاملة.",
    es: "Soy Vicky Yang, graduada de la Universidad Central del Sur. El azar me llevó al comercio exterior y llevo 20 años inmersa en él. Clientes de todo el mundo me han confiado abastecimiento en todas las categorías — bienes de consumo, electrodomésticos, muebles, suministros hoteleros, maquinaria agrícola, equipo industrial, químicos, alimentos y líneas de producción completas."
  },
  "abt_p2": {
    en: "These experiences have deepened my knowledge across multiple industries and exposed me to cultures and customs around the world. As an outgoing person with a genuine enthusiasm for this work, I am truly passionate about my profession.",
    zh: "这些经历让我的认知在各个领域不断提升，也让我接触到世界各地的文化与习俗。作为一位每天充满热情、性格外向的女性，我真的很热爱我的外贸工作。",
    ru: "Эти годы отточили мои знания в разных отраслях и открыли дверь к культурам и обычаям всего мира. Как открытая женщина, полная ежедневной страсти, я искренне люблю свою работу.",
    ar: "صقلت تلك السنوات معرفتي عبر مختلف الصناعات وفتحت لي بابًا لثقافات وعادات العالم. وبصفتي امرأة منفتحة مليئة بالحماس اليومي، أحب عملي حقًا.",
    es: "Esos años afinaron mi conocimiento en diversas industrias y me abrieron la puerta a culturas y costumbres de todo el mundo. Como mujer extrovertida y llena de pasión diaria, verdaderamente amo mi trabajo."
  },
  "abt_c1": { en: "Daily Necessities", zh: "日用品", ru: "Товары повседневного спроса", ar: "سلع يومية", es: "Bienes de consumo" },
  "abt_c2": { en: "Household Appliances", zh: "家用电器", ru: "Бытовая техника", ar: "أجهزة منزلية", es: "Electrodomésticos" },
  "abt_c3": { en: "Furniture and Home Furnishings", zh: "家具家居", ru: "Мебель", ar: "أثاث", es: "Muebles" },
  "abt_c4": { en: "Hotel Supplies", zh: "酒店用品", ru: "Гостиничные принадлежности", ar: "مستلزمات فندقية", es: "Suministros hoteleros" },
  "abt_c5": { en: "Agricultural Machinery", zh: "农用机具", ru: "Сельхозтехника", ar: "آلات زراعية", es: "Maquinaria agrícola" },
  "abt_c6": { en: "Industrial Machinery", zh: "机械设备", ru: "Промышленное оборудование", ar: "معدات صناعية", es: "Maquinaria industrial" },
  "abt_c7": { en: "Chemical Products", zh: "化工产品", ru: "Химическая продукция", ar: "منتجات كيميائية", es: "Químicos" },
  "abt_c8": { en: "Food Products", zh: "食品", ru: "Продукты питания", ar: "أغذية", es: "Alimentos" },
  "abt_c9": { en: "Complete Production Lines", zh: "整条生产线", ru: "Производственные линии", ar: "خطوط إنتاج", es: "Líneas de producción" },
  "abt_l1": { en: "Over 20 Years of Sourcing in China", zh: "20+ 年专职中国找货", ru: "Более 20 лет закупок в Китае", ar: "أكثر من 20 عامًا في التوريد من الصين", es: "Más de 20 años abasteciendo en China" },
  "abt_l2": { en: "Clients in More Than 30 Countries", zh: "服务 30+ 国家买家", ru: "Покупатели из 30+ стран", ar: "مشترون من أكثر من 30 دولة", es: "Compradores en más de 30 países" },
  "abt_l3": { en: "Quotation, Procurement and Logistics, End to End", zh: "报价 · 采购 · 物流，一条龙", ru: "Расчёт · Закупка · Логистика, под ключ", ar: "عرض سعر · شراء · لوجستيات، من البداية للنهاية", es: "Cotización · Compras · Logística, de principio a fin" },
  "abt_l4": { en: "A Single Contact from Sourcing to Export", zh: "从选品到出口，一个人全程负责", ru: "Один человек — от подбора до экспорта", ar: "شخص واحد، من التوريد إلى التصدير", es: "Una persona, del abastecimiento a la exportación" },
  "abt_p3": {
    en: "In the years ahead, I look forward to serving more international buyers who require sourcing in China. You may be assured that we are professionals when it comes to finding products for you in China.",
    zh: "未来的日子里，我希望认识更多需要在中国找品的外国人——请相信，为你在中国找品，我们是专业的。",
    ru: "В будущем я надеюсь познакомиться с ещё большим числом зарубежных покупателей, которым нужны закупки в Китае. Поверьте — в поиске товаров для вас в Китае мы профессионалы.",
    ar: "في السنوات القادمة، آمل أن أتعرف على مزيد من المشترين الدوليين الذين يحتاجون التوريد من الصين. ثقوا بي — عندما يتعلق الأمر بإيجاد المنتجات لكم في الصين، فنحن المحترفون.",
    es: "En los años venideros, espero conocer a más compradores internacionales que necesiten abastecerse en China. Confíe en mí — cuando se trata de encontrar productos para usted en China, somos los profesionales."
  },

  /* ---------- contact ---------- */
  "ct_h2": { en: "State Your Requirements, and I Will Source the Product for You.", zh: "说说你要找什么，我来帮你找", ru: "Скажите, что вам нужно. Я найду.", ar: "أخبروني بما تحتاجون، وسأجده لكم.", es: "Dígame qué necesita. Yo lo encuentro." },
  "ct_p": {
    en: "A product name, a photograph or a target price is sufficient to begin. Please send the details, and I will provide sourcing options and a quotation.",
    zh: "一个产品名、一张照片、一个目标价——都可以作为开始。发给我，我会给你匹配的货源建议与报价。",
    ru: "Название продукта, фото или целевой цены достаточно для начала. Отправьте — и я вернусь с вариантами и расчётом.",
    ar: "اسم المنتج أو صورة أو سعر مستهدف يكفي للبدء. أرسلوه — وسأعود بخيارات توريد وعرض سعر.",
    es: "Un nombre de producto, una foto o un precio objetivo es suficiente para empezar. Envíelo y volveré con opciones de abastecimiento y una cotización."
  },
  "ct_whatsapp": { en: "Contact via WhatsApp", zh: "WhatsApp 在线咨询", ru: "Написать в WhatsApp", ar: "تواصل عبر واتساب", es: "Chatear por WhatsApp" },
  "ct_email": { en: "Send an Email", zh: "发邮件", ru: "Написать на почту", ar: "راسلوني بالبريد", es: "Escríbame" },
  "ct_phone": { en: "Telephone / WhatsApp / WeChat", zh: "电话 / WhatsApp / 微信", ru: "Телефон / WhatsApp / WeChat", ar: "الهاتف / واتساب / ويتشات", es: "Teléfono / WhatsApp / WeChat" },
  "ct_upload": { en: "Send Your Requirement", zh: "发送需求" },
  "ct_gallery": { en: "View Customer Deliveries", zh: "客户实拍" },
  "ct_email_k": { en: "Email", zh: "邮箱", ru: "Почта", ar: "البريد الإلكتروني", es: "Correo" },
  "ct_office": { en: "Office", zh: "办公地址", ru: "Офис", ar: "المكتب", es: "Oficina" },
  "ct_office_v": {
    en: "Room A115, Keji East Street, No. 200, Wushan Road, Tianhe District, Guangzhou, Guangdong, China",
    zh: "广东省广州市天河区五山路200号科技东街A115房",
    ru: "Комната A115, ул. Кэцзи (вост.), д. 200, ул. Ушань, район Тяньхэ, Гуанчжоу, Гуандун, Китай",
    ar: "غرفة A115، شارع كيجي الشرقي، رقم 200، طريق ووشان، منطقة تيانخه، قوانغتشو، قوانغدونغ، الصين",
    es: "Habitación A115, Calle Keji Este, N.º 200, Camino Wushan, Distrito Tianhe, Guangzhou, Guangdong, China"
  },
  "ct_markets": { en: "Markets", zh: "服务市场", ru: "Рынки", ar: "الأسواق", es: "Mercados" },
  "ct_markets_v": { en: "International Buyers", zh: "全球买家", ru: "Покупатели по всему миру", ar: "مشترون حول العالم", es: "Compradores de todo el mundo" },

  /* ---------- markets cards ---------- */
  "mk_us_h": { en: "United States", zh: "美国", ru: "США", ar: "الولايات المتحدة", es: "Estados Unidos" },
  "mk_us_lang": { en: "English", zh: "英语", ru: "Английский", ar: "الإنجليزية", es: "Inglés" },
  "mk_us_p": {
    en: "Large-volume purchasers of consumer goods, electronics, machinery and factory equipment. English is the working language.",
    zh: "大额采购商，覆盖日用消费品、电子、机械和工厂设备。英语是工作语言。",
    ru: "Крупные покупатели: потребительские товары, электроника, техника и заводское оборудование. Английский — рабочий язык.",
    ar: "مشترون بكميات كبيرة في السلع الاستهلاكية والإلكترونيات والآلات ومعدات المصانع. الإنجليزية هي لغة العمل.",
    es: "Compradores de gran volumen en bienes de consumo, electrónica, maquinaria y equipo de fábrica. El inglés es el idioma de trabajo."
  },
  "mk_uk_h": { en: "United Kingdom", zh: "英国", ru: "Великобритания", ar: "المملكة المتحدة", es: "Reino Unido" },
  "mk_uk_lang": { en: "English", zh: "英语", ru: "Английский", ar: "الإنجليزية", es: "Inglés" },
  "mk_uk_p": {
    en: "Consumer, retail and industrial importers. Communication in English, with a quality-first sourcing culture.",
    zh: "消费、零售和工业进口商。英语沟通，采购文化重质量。",
    ru: "Импортёры потребительских, розничных и промышленных товаров. Общение на английском, культура закупок с акцентом на качество.",
    ar: "مستوردون في السلع الاستهلاكية والتجزئة والصناعة. تواصل بالإنجليزية وثقافة توريد تركز على الجودة.",
    es: "Importadores de consumo, minoristas e industriales. Comunicación en inglés, cultura de compras centrada en la calidad."
  },
  "mk_de_h": { en: "Germany", zh: "德国", ru: "Германия", ar: "ألمانيا", es: "Alemania" },
  "mk_de_lang": { en: "English · German", zh: "英语 · 德语", ru: "Английский · Немецкий", ar: "الإنجليزية · الألمانية", es: "Inglés · Alemán" },
  "mk_de_p": {
    en: "Machinery, automotive parts, chemicals and precision products. Technical specifications and certifications take precedence over price.",
    zh: "机械、汽车零件、化工和精密产品。技术规格和认证排在价格之前。",
    ru: "Техника, автозапчасти, химия и точные изделия. Технические характеристики и сертификаты важнее цены.",
    ar: "الآلات وقطع غيار السيارات والكيماويات والمنتجات الدقيقة. المواصفات الفنية والشهادات تأتي قبل السعر.",
    es: "Maquinaria, autopartes, químicos y productos de precisión. Las especificaciones técnicas y certificaciones van antes del precio."
  },
  "mk_ru_h": { en: "Russia and CIS", zh: "俄罗斯及独联体", ru: "Россия и СНГ", ar: "روسيا ورابطة الدول المستقلة", es: "Rusia y CEI" },
  "mk_ru_lang": { en: "Русский · English", zh: "俄语 · 英语", ru: "Русский · English", ar: "الروسية · الإنجليزية", es: "Ruso · Inglés" },
  "mk_ru_p": {
    en: "Machinery, agricultural equipment, consumer goods and building materials. Russian-language negotiation provides a practical advantage.",
    zh: "机械、农业设备、日用消费品和建材。俄语谈判是真正的优势。",
    ru: "Техника, сельхозоборудование, потребительские товары и стройматериалы. Переговоры на русском — реальное преимущество.",
    ar: "الآلات والمعدات الزراعية والسلع الاستهلاكية ومواد البناء. التفاوض باللغة الروسية ميزة حقيقية.",
    es: "Maquinaria, equipo agrícola, bienes de consumo y materiales de construcción. Negociar en ruso es una ventaja real."
  },
  "mk_sa_h": { en: "Saudi Arabia and UAE", zh: "沙特与阿联酋", ru: "Саудовская Аравия и ОАЭ", ar: "السعودية والإمارات", es: "Arabia Saudita y EAU" },
  "mk_sa_lang": { en: "العربية · English", zh: "阿拉伯语 · 英语", ru: "Арабский · English", ar: "العربية · الإنجليزية", es: "Árabe · Inglés" },
  "mk_sa_p": {
    en: "Building materials, furniture, hotel supplies, food and consumer goods. Arabic is the language of trust for serious buyers.",
    zh: "建材、家具、酒店用品、食品和日用消费品。对认真的买家来说，阿语是建立信任的语言。",
    ru: "Стройматериалы, мебель, гостиничные принадлежности, продукты и потребительские товары. Арабский — язык доверия для серьёзных покупателей.",
    ar: "مواد البناء والأثاث ومستلزمات الفنادق والأغذية والسلع الاستهلاكية. العربية لغة الثقة للمشترين الجادين.",
    es: "Materiales de construcción, muebles, suministros hoteleros, alimentos y bienes de consumo. El árabe es el idioma de confianza para compradores serios."
  },
  "mk_mx_h": { en: "Mexico and Latin America", zh: "墨西哥及拉美", ru: "Мексика и Латинская Америка", ar: "المكسيك وأمريكا اللاتينية", es: "México y América Latina" },
  "mk_es_lang": { en: "Español · English", zh: "西班牙语 · 英语", ru: "Испанский · English", ar: "الإسبانية · الإنجليزية", es: "Español · Inglés" },
  "mk_es_p": {
    en: "Furniture, consumer goods, agricultural machinery and industrial equipment. Outreach in Spanish yields a considerably higher conversion rate.",
    zh: "家具、日用消费品、农业机械和工业设备。用西语触达，转化率高得多。",
    ru: "Мебель, потребительские товары, сельхозтехника и промышленное оборудование. Общение на испанском даёт гораздо больше конверсий.",
    ar: "الأثاث والسلع الاستهلاكية والآلات الزراعية والمعدات الصناعية. التواصل بالإسبانية يحقق تحويلاً أفضل بكثير.",
    es: "Muebles, bienes de consumo, maquinaria agrícola y equipo industrial. La comunicación en español convierte mucho mejor."
  },
  "mk_br_h": { en: "Brazil", zh: "巴西", ru: "Бразилия", ar: "البرازيل", es: "Brasil" },
  "mk_br_lang": { en: "Português · English", zh: "葡萄牙语 · 英语", ru: "Португальский · English", ar: "البرتغالية · الإنجليزية", es: "Portugués · Inglés" },
  "mk_br_p": {
    en: "Industrial and consumer importers. Long-term relationships, once established, tend to endure.",
    zh: "工业和消费进口商。长期关系一旦建立，就会一直保持。",
    ru: "Промышленные и потребительские импортёры. Долгосрочные отношения строятся один раз — и остаются.",
    ar: "مستوردون صناعيون واستهلاكيون. العلاقات طويلة الأمد تُبنى مرة واحدة وتبقى.",
    es: "Importadores industriales y de consumo. Las relaciones a largo plazo se construyen una vez, y perduran."
  },
  "mk_sp_h": { en: "Spain and Europe", zh: "西班牙及欧洲", ru: "Испания и Европа", ar: "إسبانيا وأوروبا", es: "España y Europa" },
  "mk_sp_lang": { en: "Español · English", zh: "西班牙语 · 英语", ru: "Испанский · English", ar: "الإسبانية · الإنجليزية", es: "Español · Inglés" },
  "mk_sp_p": {
    en: "Furniture, hotel supplies, food and consumer goods. A gateway to the Spanish-speaking market.",
    zh: "家具、酒店用品、食品和日用消费品。通往西语世界的门户。",
    ru: "Мебель, гостиничные принадлежности, продукты и потребительские товары. Ворота в испаноязычный мир.",
    ar: "الأثاث ومستلزمات الفنادق والأغذية والسلع الاستهلاكية. بوابة إلى العالم الناطق بالإسبانية.",
    es: "Muebles, suministros hoteleros, alimentos y bienes de consumo. Una puerta de entrada al mundo hispanohablante."
  },

  /* ---------- footer ---------- */
  "ph_eyebrow": { en: "With Clients", zh: "客户合影" },
  "ph_h2": { en: "With Clients", zh: "客户合影" },
  "ph_lead": { en: "Moments with clients from around the world — business dinners, factory visits and time in Guangzhou.", zh: "与来自世界各地的客户在一起的时刻——商务晚宴、验厂、在广州的日常。" },
  "ph1_h": { en: "Business Dinner with Clients", zh: "与客户的商务晚宴" },
  "ph1_p": { en: "Meeting clients over dinner to discuss their sourcing plans.", zh: "和客户一起吃饭，聊他们的采购计划。" },
  "ph2_h": { en: "Visiting Guangzhou with Clients", zh: "陪客户看广州" },
  "ph2_p": { en: "Showing clients the culture of Guangzhou between factory visits.", zh: "验厂间隙带客户了解广州文化。" },
  "ph3_h": { en: "Airport Pickup", zh: "机场接机" },
  "ph3_p": { en: "Picking up clients for their China sourcing trip.", zh: "到机场接客户来中国看货。" },
  "ph4_h": { en: "Factory Visit with Clients", zh: "带客户进厂" },
  "ph4_p": { en: "Inspecting a factory together with the client.", zh: "陪客户一起验厂。" },
  "ft_role": { en: "China Sourcing Partner", zh: "中国采购伙伴", ru: "Партнёр по закупкам в Китае", ar: "شريك التوريد من الصين", es: "Socio de abastecimiento en China" },
  "ft_loc": { en: "Guangzhou · Serving International Buyers", zh: "广州 · 服务全球买家", ru: "Гуанчжоу · Работаем с покупателями по всему миру", ar: "قوانغتشو · نخدم المشترين حول العالم", es: "Guangzhou · Sirviendo a compradores de todo el mundo" }
};
