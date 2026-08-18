// Translation dictionary for the site. Keys mirror the `data-i18n` attributes in
// index.html; `hero.phrases` is an array consumed by the animated hero typer.
// Proper nouns, company names, and technology names are intentionally left in
// their original form across all languages.
export const I18N = {
  en: {
    "nav.about": "About",
    "nav.education": "Education",
    "nav.work": "Work",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.resume": "Resume",

    "hero.eyebrow": "Building scalable systems",
    "hero.first": "Yuejia",
    "hero.role": "Software engineer crafting",
    "hero.phrases": [
      "backend services.",
      "data pipelines.",
      "AI automation.",
      "distributed systems.",
    ],
    "hero.summary":
      "Computer Science and Data Science at the University of Waterloo. I design reliable backend systems, data pipelines, and API-driven applications — from regulatory ingestion at scale to LLM-powered tooling that turns messy workflows into production software.",
    "hero.cta1": "Explore my work",
    "hero.cta2": "Get in touch",
    "hero.meta.loc": "Waterloo, Canada",
    "hero.meta.open": "Open to software engineering opportunities",
    "hero.scroll": "scroll",

    "label.backend": "BACKEND",
    "label.data": "DATA PIPELINES",
    "label.automation": "AUTOMATION",
    "label.ai": "AI AGENTS",

    "about.eyebrow": "About me",
    "about.h2":
      "I build backend systems where reliability meets intelligent automation.",
    "about.lead":
      "I am a Waterloo Computer Science and Data Science student with a 3.9 GPA, focused on backend engineering, scalable data pipelines, and API-driven applications across Python, TypeScript, C++, and SQL.",
    "about.p1":
      "At Capsule AI, I engineer production ingestion systems for life-sciences data across hundreds of heterogeneous sources — press releases, investor events, scientific literature, and regulatory feeds (NMPA and CDE are two of the newest we added). The core of my work is the automation around them: an AI-assisted onboarding pipeline that discovers, configures, validates, and ships a new company's scrapers with minimal hand-tuning, and a triage-and-debug system that detects extraction failures, isolates the root cause, and proposes the fix — keeping 500+ sources healthy without one-off maintenance.",
    "about.p2":
      "Previously at Sanofi, I rebuilt fragmented analytics into a unified Snowflake and Power BI platform, cut dashboard load times by over 70%, and prototyped LLM interfaces that let non-technical stakeholders query enterprise KPIs in natural language.",
    "about.metric1": "companies scraped",
    "about.metric2": "companies onboarded / day",
    "about.metric3": "onboarding throughput gain",

    "edu.eyebrow": "Education",
    "edu.h2":
      "Computer science, statistics, and systems — grounded in practice.",
    "edu.degree": "Bachelor of Computer Science, Data Science · AI Specialist",
    "edu.date": "Sep 2023 — Present",
    "edu.standing":
      "Honours Co-operative Program · GPA 3.9 / 4.0 · Excellent Standing · Term Distinction",
    "edu.c1": "Data Structures",
    "edu.c2": "Operating Systems",
    "edu.c3": "Database Systems",
    "edu.c4": "Systems Programming",
    "edu.c5": "Computer Architecture",
    "edu.c6": "Applied Linear Models",
    "edu.c7": "Computational Statistics",

    "exp.eyebrow": "Work experience",
    "exp.h2": "From enterprise analytics to production ingestion at scale.",
    "exp.current": "CURRENT",
    "exp.capsule.role": "Software Engineering Intern",
    "exp.capsule.desc":
      "Built and hardened production data-ingestion systems for life-sciences intelligence — spanning regulatory records, scientific publications, press releases, investor events, and company onboarding at scale.",
    "exp.capsule.b1":
      "Engineered a multi-layer NMPA/CDE regulatory ingestion pipeline across four NestJS modules and nine Playwright routes, handling anti-bot defenses, JavaScript-rendered pages, nested result views, popup and PDF documents, inconsistent metadata, bilingual entity matching, and extraction fallbacks.",
    "exp.capsule.b2":
      "Developed Publication Watch, a seven-source scientific-literature tracking system with fault-isolated parallel retrieval, cross-source deduplication, and a Gemini-powered natural-language query compiler with deterministic fallback behavior.",
    "exp.capsule.b3":
      "Refactored company onboarding from one-off, company-specific scraper development into an AI-assisted batch workflow — increasing effective throughput by 20x+ and enabling validation and onboarding of 50+ new companies per day.",
    "exp.capsule.b4":
      "Built an end-to-end browser-based data-labeling platform for medical-conference posters — designing the annotation data model, bounding-box workflow, chart/table taxonomy, zoom/pan, progress tracking, and contributor leaderboard.",
    "exp.capsule.b5":
      "Led the labeling effort to generate 5,000+ ground-truth chart/table annotations for model training, personally labeling 500+ posters and 2,000+ table bounding boxes.",
    "exp.capsule.b6":
      "Trained and evaluated an oriented-bounding-box (OBB) YOLO chart-panel detector on the human-labeled data — reaching 0.851 sensitivity, 0.907 area precision, and 0.854 F1 at IoU ≥ 0.75 while outperforming four off-the-shelf baselines — feeding a recognition-and-extraction pipeline that classifies each chart type and parses it into structured Pydantic schemas.",
    "exp.sanofi.role": "Data Analytics Co-op (Portfolio+)",
    "exp.sanofi.desc":
      "Rebuilt a fragmented reporting ecosystem into a unified analytics platform serving multiple business units across Sanofi's digital portfolio.",
    "exp.sanofi.b1":
      "Redesigned data models and backend KPI computation logic to improve consistency across business units, replacing Excel-based workflows with Snowflake and automated Power BI refresh pipelines.",
    "exp.sanofi.b2":
      "Developed scalable ETL pipelines using Snowflake and SQL to automate data ingestion and transformation, reducing manual processing effort by 40%.",
    "exp.sanofi.b3":
      "Optimized query performance and data access patterns, cutting dashboard load times from roughly 5–10 minutes to under 2 minutes — a 70%+ improvement.",
    "exp.sanofi.b4":
      "Implemented validation and processing logic across 100k+ record datasets to ensure consistency and reliability at scale.",
    "exp.sanofi.b5":
      "Prototyped an LLM-powered querying interface for natural-language access to structured enterprise data, improving accessibility for non-technical stakeholders; won 1st place in an internal hackathon.",
    "exp.visa.role": "Business Planning & Operations Intern",
    "exp.visa.desc":
      "Analyzed international-student credit-card application behavior and built an end-to-end data pipeline to turn survey responses into actionable business insights.",
    "exp.visa.b1":
      "Built a Python pipeline integrating the Google Forms API with automated preprocessing scripts for survey data collection and cleaning.",
    "exp.visa.b2":
      "Processed and analyzed 2,000+ survey responses, identifying key behavioral patterns and improving reporting accuracy by 25%.",
    "exp.visa.b3":
      "Designed interactive Tableau dashboards and a written strategy report to support business decision-making and improve insight delivery efficiency.",

    "proj.eyebrow": "Selected projects",
    "proj.h2": "Systems that ingest, process, and deliver data at scale.",
    "proj.featured1.tag": "01 · FEATURED",
    "proj.featured1.title": "Life-Sciences Ingestion Platform",
    "proj.featured1.desc":
      "Production ingestion infrastructure spanning NMPA/CDE regulatory pipelines, Publication Watch literature tracking, and AI-assisted company onboarding — built to handle anti-bot defenses, heterogeneous page structures, and 500+ company sources with fault isolation and deterministic fallbacks.",
    "proj.featured2.tag": "AUTOMATION PLATFORM",
    "proj.featured2.title": "Cortex — Autonomous Scraper Ops",
    "proj.featured2.desc":
      "The internal platform behind the scraping fleet: an LLM dev-agent plus automation services that onboard new companies, keep 500+ scrapers healthy, and ship fixes with minimal human touch. Onboarding discovers a company's feeds, configures each route — press, investor, pipeline, regulatory — and validates it by actually running the worker before go-live. From there a triage service classifies extraction failures, reproduces them, and drafts the fix, canary health checks watch production for regressions, and a ticket-driven workflow turns a reported bug into a tested pull request.",
    "proj.featured3.tag": "COMPUTER VISION",
    "proj.featured3.title": "Poster Chart & Table Extraction",
    "proj.featured3.desc":
      "An end-to-end pipeline that turns medical-conference posters into structured data. I built the browser-based labeling platform and led a team to produce 5,000+ ground-truth chart/table annotations, then that data trained an oriented-bounding-box YOLO detector (0.851 sensitivity · 0.907 area precision · 0.854 F1 at IoU ≥ 0.75, beating four off-the-shelf baselines). A downstream step classifies each detected chart type — including tables — and extracts the contents into structured Pydantic schemas.",
    "proj.coop.tag": "AI PRODUCT",
    "proj.coop.desc":
      "A full-stack AI job-matching platform for WaterlooWorks that processes 1,000+ postings, parses unstructured descriptions into structured features (skills, requirements, experience levels), and scores fit using contextual signals beyond keyword overlap — improving matching precision by 30%.",
    "proj.url.tag": "BACKEND DESIGN",
    "proj.url.desc":
      "A backend system design project supporting high read/write traffic with hash-based unique ID generation, RESTful encode/decode APIs backed by MySQL, and Redis cache-aside caching that cut average response latency by 50%.",
    "proj.dq.tag": "1ST PLACE",
    "proj.dq.title": "Data Quality Classification System",
    "proj.dq.desc":
      "A prototype that identifies and classifies enterprise data-quality issues using rule-based logic, returning structured outputs with issue categorization and recommended resolution workflows for stakeholder routing.",
    "proj.sys.tag": "SYSTEMS",
    "proj.sys.title": "Backend & System Design Practice",
    "proj.sys.desc":
      "Built RESTful services and simulated high-concurrency load to study backend behavior under pressure — applying Redis cache-aside caching to cut database latency, distributed locking and token-bucket rate limiting for safe concurrent requests, and TCP client-server programs in C++ for low-level connection handling.",
    "proj.lru.tag": "DATA STRUCTURES",
    "proj.lru.desc":
      "Implemented a least-recently-used cache with O(1) get and put using a hash map backed by a doubly linked list, mirroring Redis-style eviction policies — then optimized access patterns to improve cache hit rate across test scenarios.",
    "proj.tetris.tag": "C++ · GAME",
    "proj.tetris.desc":
      "Built a complete Tetris game in C++ with an ADT-based design — implementing piece rotation logic, collision detection, and scoring. Hardened stability by debugging memory and pointer issues with GDB and Valgrind, eliminating leaks.",

    "contact.eyebrow": "Contact",
    "contact.h2": "Let’s build something reliable, scalable, and ambitious.",
    "contact.p":
      "I am interested in backend engineering, data systems, AI automation, and graduate-study conversations.",
    "footer.tagline": "Designed with a galactic star system.",
    "footer.top": "Back to top ↑",
  },

  fr: {
    "nav.about": "À propos",
    "nav.education": "Formation",
    "nav.work": "Expérience",
    "nav.projects": "Projets",
    "nav.contact": "Contact",
    "nav.resume": "CV",

    "hero.eyebrow": "Concevoir des systèmes évolutifs",
    "hero.first": "Yuejia",
    "hero.role": "Ingénieur logiciel qui conçoit",
    "hero.phrases": [
      "des services backend.",
      "des pipelines de données.",
      "de l’automatisation par IA.",
      "des systèmes distribués.",
    ],
    "hero.summary":
      "Informatique et science des données à l’Université de Waterloo. Je conçois des systèmes backend fiables, des pipelines de données et des applications pilotées par API — de l’ingestion réglementaire à grande échelle aux outils propulsés par LLM qui transforment des flux de travail désordonnés en logiciels de production.",
    "hero.cta1": "Découvrir mon travail",
    "hero.cta2": "Me contacter",
    "hero.meta.loc": "Waterloo, Canada",
    "hero.meta.open": "Ouvert aux opportunités en génie logiciel",
    "hero.scroll": "défiler",

    "label.backend": "BACKEND",
    "label.data": "PIPELINES DE DONNÉES",
    "label.automation": "AUTOMATISATION",
    "label.ai": "AGENTS IA",

    "about.eyebrow": "À propos",
    "about.h2":
      "Je construis des systèmes backend où la fiabilité rencontre l’automatisation intelligente.",
    "about.lead":
      "Je suis étudiant en informatique et science des données à Waterloo avec une moyenne de 3,9, spécialisé dans l’ingénierie backend, les pipelines de données évolutifs et les applications pilotées par API en Python, TypeScript, C++ et SQL.",
    "about.p1":
      "Chez Capsule AI, je développe des systèmes d’ingestion en production pour des données des sciences de la vie provenant de centaines de sources hétérogènes — communiqués de presse, événements investisseurs, littérature scientifique et flux réglementaires (NMPA et CDE font partie des plus récents que nous avons ajoutés). Le cœur de mon travail, c’est l’automatisation qui les entoure : un pipeline d’intégration assisté par IA qui découvre, configure, valide et déploie les scrapers d’une nouvelle entreprise avec un réglage manuel minimal, et un système de triage et de débogage qui détecte les échecs d’extraction, isole la cause racine et propose le correctif — gardant plus de 500 sources en bonne santé sans maintenance ponctuelle.",
    "about.p2":
      "Auparavant chez Sanofi, j’ai reconstruit des analyses fragmentées en une plateforme unifiée Snowflake et Power BI, réduit les temps de chargement des tableaux de bord de plus de 70 %, et prototypé des interfaces LLM permettant aux parties prenantes non techniques d’interroger les KPI de l’entreprise en langage naturel.",
    "about.metric1": "entreprises scrapées",
    "about.metric2": "entreprises intégrées / jour",
    "about.metric3": "gain de débit d’intégration",

    "edu.eyebrow": "Formation",
    "edu.h2":
      "Informatique, statistiques et systèmes — ancrés dans la pratique.",
    "edu.degree": "Baccalauréat en informatique, science des données · Spécialiste en IA",
    "edu.date": "Sep. 2023 — Présent",
    "edu.standing":
      "Programme coopératif avec distinction · Moyenne 3,9 / 4,0 · Excellent dossier · Distinction de session",
    "edu.c1": "Structures de données",
    "edu.c2": "Systèmes d’exploitation",
    "edu.c3": "Systèmes de bases de données",
    "edu.c4": "Programmation système",
    "edu.c5": "Architecture des ordinateurs",
    "edu.c6": "Modèles linéaires appliqués",
    "edu.c7": "Statistique computationnelle",

    "exp.eyebrow": "Expérience professionnelle",
    "exp.h2":
      "De l’analytique d’entreprise à l’ingestion en production à grande échelle.",
    "exp.current": "ACTUEL",
    "exp.capsule.role": "Stagiaire en génie logiciel",
    "exp.capsule.desc":
      "J’ai conçu et fiabilisé des systèmes d’ingestion de données en production pour l’intelligence des sciences de la vie — couvrant les dossiers réglementaires, les publications scientifiques, les communiqués de presse, les événements investisseurs et l’intégration d’entreprises à grande échelle.",
    "exp.capsule.b1":
      "J’ai conçu un pipeline d’ingestion réglementaire NMPA/CDE multicouche réparti sur quatre modules NestJS et neuf routes Playwright, gérant les défenses anti-bot, les pages rendues en JavaScript, les vues de résultats imbriquées, les fenêtres pop-up et documents PDF, les métadonnées incohérentes, l’appariement d’entités bilingue et les mécanismes de repli d’extraction.",
    "exp.capsule.b2":
      "J’ai développé Publication Watch, un système de suivi de la littérature scientifique à sept sources, avec récupération parallèle à défaillances isolées, déduplication inter-sources et un compilateur de requêtes en langage naturel propulsé par Gemini avec repli déterministe.",
    "exp.capsule.b3":
      "J’ai transformé l’intégration des entreprises, d’un développement de scrapers ponctuel et spécifique en un flux de travail par lots assisté par IA — multipliant le débit effectif par plus de 20 et permettant de valider et d’intégrer plus de 50 nouvelles entreprises par jour.",
    "exp.capsule.b4":
      "J’ai créé une plateforme d’annotation de données de bout en bout, dans le navigateur, pour les affiches de congrès médicaux — en concevant le modèle de données d’annotation, le flux de boîtes englobantes, la taxonomie graphiques/tableaux, le zoom/déplacement, le suivi de progression et le classement des contributeurs.",
    "exp.capsule.b5":
      "J’ai dirigé l’effort d’annotation pour générer plus de 5 000 annotations de référence de graphiques/tableaux destinées à l’entraînement du modèle, en annotant personnellement plus de 500 affiches et 2 000 boîtes englobantes de tableaux.",
    "exp.capsule.b6":
      "J’ai entraîné et évalué un détecteur de panneaux de graphiques YOLO à boîtes orientées (OBB) sur les données annotées par des humains — atteignant 0,851 de sensibilité, 0,907 de précision surfacique et 0,854 de F1 à IoU ≥ 0,75, tout en surpassant quatre modèles de référence prêts à l’emploi — alimentant un pipeline de reconnaissance et d’extraction qui classe chaque type de graphique et l’analyse en schémas Pydantic structurés.",
    "exp.sanofi.role": "Stage coopératif en analytique de données (Portfolio+)",
    "exp.sanofi.desc":
      "J’ai reconstruit un écosystème de reporting fragmenté en une plateforme d’analytique unifiée servant plusieurs unités d’affaires du portefeuille numérique de Sanofi.",
    "exp.sanofi.b1":
      "J’ai repensé les modèles de données et la logique de calcul des KPI côté backend pour améliorer la cohérence entre les unités d’affaires, en remplaçant les flux basés sur Excel par Snowflake et des pipelines de rafraîchissement Power BI automatisés.",
    "exp.sanofi.b2":
      "J’ai développé des pipelines ETL évolutifs avec Snowflake et SQL pour automatiser l’ingestion et la transformation des données, réduisant l’effort de traitement manuel de 40 %.",
    "exp.sanofi.b3":
      "J’ai optimisé les performances des requêtes et les schémas d’accès aux données, réduisant les temps de chargement des tableaux de bord d’environ 5–10 minutes à moins de 2 minutes — une amélioration de plus de 70 %.",
    "exp.sanofi.b4":
      "J’ai mis en œuvre une logique de validation et de traitement sur des jeux de données de plus de 100 000 enregistrements pour garantir cohérence et fiabilité à grande échelle.",
    "exp.sanofi.b5":
      "J’ai prototypé une interface de requête propulsée par LLM pour un accès en langage naturel aux données d’entreprise structurées, améliorant l’accessibilité pour les parties prenantes non techniques ; j’ai remporté la 1re place lors d’un hackathon interne.",
    "exp.visa.role": "Stagiaire en planification d’affaires et opérations",
    "exp.visa.desc":
      "J’ai analysé le comportement de demande de cartes de crédit des étudiants internationaux et construit un pipeline de données de bout en bout pour transformer les réponses aux sondages en informations d’affaires exploitables.",
    "exp.visa.b1":
      "J’ai construit un pipeline Python intégrant l’API Google Forms avec des scripts de prétraitement automatisés pour la collecte et le nettoyage des données de sondage.",
    "exp.visa.b2":
      "J’ai traité et analysé plus de 2 000 réponses de sondage, identifiant des schémas comportementaux clés et améliorant l’exactitude des rapports de 25 %.",
    "exp.visa.b3":
      "J’ai conçu des tableaux de bord Tableau interactifs et un rapport stratégique écrit pour appuyer la prise de décision et améliorer l’efficacité de diffusion des informations.",

    "proj.eyebrow": "Projets sélectionnés",
    "proj.h2":
      "Des systèmes qui ingèrent, traitent et livrent des données à grande échelle.",
    "proj.featured1.tag": "01 · EN VEDETTE",
    "proj.featured1.title": "Plateforme d’ingestion pour les sciences de la vie",
    "proj.featured1.desc":
      "Infrastructure d’ingestion en production couvrant les pipelines réglementaires NMPA/CDE, le suivi de littérature Publication Watch et l’intégration d’entreprises assistée par IA — conçue pour gérer les défenses anti-bot, des structures de page hétérogènes et plus de 500 sources d’entreprises, avec isolation des pannes et replis déterministes.",
    "proj.featured2.tag": "PLATEFORME D’AUTOMATISATION",
    "proj.featured2.title": "Cortex — Opérations autonomes de scraping",
    "proj.featured2.desc":
      "La plateforme interne derrière la flotte de scraping : un agent de développement LLM et des services d’automatisation qui intègrent de nouvelles entreprises, maintiennent plus de 500 scrapers en bon état et déploient des correctifs avec un minimum d’intervention humaine. L’intégration découvre les flux d’une entreprise, configure chaque route — presse, investisseurs, pipeline, réglementaire — et la valide en exécutant réellement le worker avant la mise en service. Ensuite, un service de triage classe les échecs d’extraction, les reproduit et rédige le correctif, des vérifications canari surveillent la production pour détecter les régressions, et un flux piloté par tickets transforme un bug signalé en une pull request testée.",
    "proj.featured3.tag": "VISION PAR ORDINATEUR",
    "proj.featured3.title": "Extraction de graphiques et de tableaux d’affiches",
    "proj.featured3.desc":
      "Un pipeline de bout en bout qui transforme les affiches de congrès médicaux en données structurées. J’ai construit la plateforme d’annotation dans le navigateur et dirigé une équipe pour produire plus de 5 000 annotations de référence de graphiques/tableaux ; ces données ont ensuite entraîné un détecteur YOLO à boîtes orientées (0,851 de sensibilité · 0,907 de précision surfacique · 0,854 de F1 à IoU ≥ 0,75, surpassant quatre modèles de référence). Une étape en aval classe chaque type de graphique détecté — y compris les tableaux — et en extrait le contenu dans des schémas Pydantic structurés.",
    "proj.coop.tag": "PRODUIT IA",
    "proj.coop.desc":
      "Une plateforme d’appariement d’emplois IA full-stack pour WaterlooWorks qui traite plus de 1 000 offres, analyse des descriptions non structurées en caractéristiques structurées (compétences, exigences, niveaux d’expérience) et évalue l’adéquation à l’aide de signaux contextuels au-delà des mots-clés — améliorant la précision de l’appariement de 30 %.",
    "proj.url.tag": "CONCEPTION BACKEND",
    "proj.url.desc":
      "Un projet de conception de système backend supportant un fort trafic de lecture/écriture, avec génération d’identifiants uniques basée sur le hachage, des API REST d’encodage/décodage adossées à MySQL, et une mise en cache Redis (cache-aside) qui a réduit la latence moyenne de réponse de 50 %.",
    "proj.dq.tag": "1RE PLACE",
    "proj.dq.title": "Système de classification de la qualité des données",
    "proj.dq.desc":
      "Un prototype qui identifie et classe les problèmes de qualité des données d’entreprise à l’aide d’une logique à base de règles, renvoyant des sorties structurées avec catégorisation des problèmes et flux de résolution recommandés pour l’acheminement vers les parties prenantes.",
    "proj.sys.tag": "SYSTÈMES",
    "proj.sys.title": "Pratique de conception backend et système",
    "proj.sys.desc":
      "J’ai construit des services REST et simulé une charge à forte concurrence pour étudier le comportement du backend sous pression — en appliquant une mise en cache Redis (cache-aside) pour réduire la latence de la base de données, du verrouillage distribué et une limitation de débit par seau à jetons pour des requêtes concurrentes sûres, et des programmes client-serveur TCP en C++ pour la gestion des connexions bas niveau.",
    "proj.lru.tag": "STRUCTURES DE DONNÉES",
    "proj.lru.desc":
      "J’ai implémenté un cache LRU avec get et put en O(1) à l’aide d’une table de hachage adossée à une liste doublement chaînée, reproduisant des politiques d’éviction de type Redis — puis optimisé les schémas d’accès pour améliorer le taux de succès du cache dans divers scénarios de test.",
    "proj.tetris.tag": "C++ · JEU",
    "proj.tetris.desc":
      "J’ai développé un jeu de Tetris complet en C++ avec une conception à base de types abstraits (ADT) — en implémentant la rotation des pièces, la détection de collisions et le score. J’ai renforcé la stabilité en déboguant les problèmes de mémoire et de pointeurs avec GDB et Valgrind, éliminant les fuites.",

    "contact.eyebrow": "Contact",
    "contact.h2":
      "Construisons quelque chose de fiable, d’évolutif et d’ambitieux.",
    "contact.p":
      "Je m’intéresse à l’ingénierie backend, aux systèmes de données, à l’automatisation par IA et aux échanges sur les études supérieures.",
    "footer.tagline": "Conçu avec un système d’étoiles galactique.",
    "footer.top": "Retour en haut ↑",
  },

  zh: {
    "nav.about": "关于",
    "nav.education": "教育",
    "nav.work": "经历",
    "nav.projects": "项目",
    "nav.contact": "联系",
    "nav.resume": "简历",

    "hero.eyebrow": "构建可扩展的系统",
    "hero.first": "Yuejia",
    "hero.role": "软件工程师，专注打造",
    "hero.phrases": ["后端服务。", "data pipelines.", "AI 自动化。", "分布式系统。"],
    "hero.summary":
      "滑铁卢大学计算机科学与数据科学。我设计可靠的后端系统、data pipeline 和以 API 为核心的应用——从大规模的法规数据采集，到由大语言模型驱动、把杂乱流程变为生产级软件的工具。",
    "hero.cta1": "浏览我的作品",
    "hero.cta2": "联系我",
    "hero.meta.loc": "加拿大，滑铁卢",
    "hero.meta.open": "正在寻找软件工程机会",
    "hero.scroll": "向下滚动",

    "label.backend": "后端",
    "label.data": "DATA PIPELINES",
    "label.automation": "自动化",
    "label.ai": "AI 智能体",

    "about.eyebrow": "关于我",
    "about.h2": "构建后端系统，让可靠性与智能自动化相遇。",
    "about.lead":
      "我是滑铁卢大学计算机科学与数据科学专业的学生，GPA 3.9，专注于后端工程、可扩展的 data pipeline，以及使用 Python、TypeScript、C++ 和 SQL 构建以 API 为核心的应用。",
    "about.p1":
      "在 Capsule AI，我为生命科学数据构建生产级的采集系统，覆盖数百个异构来源——新闻稿、投资者活动、科学文献以及监管数据源（NMPA 和 CDE 是我们最新接入的两个）。我工作的核心是围绕它们的自动化：一条由 AI 辅助的接入流水线，能以最少的人工调整去发现、配置、验证并上线一家新公司的爬虫；以及一套排查与调试系统，能检测抽取失败、定位根因并提出修复方案——在无需逐个维护的情况下让 500 多个来源保持健康。",
    "about.p2":
      "此前在赛诺菲（Sanofi），我把分散的分析重建为统一的 Snowflake 与 Power BI 平台，将仪表盘加载时间缩短了 70% 以上，并构建了 LLM 界面原型，让非技术人员用自然语言查询企业 KPI。",
    "about.metric1": "已采集公司",
    "about.metric2": "每日接入公司",
    "about.metric3": "接入吞吐提升",

    "edu.eyebrow": "教育",
    "edu.h2": "计算机科学、统计与系统——立足于实践。",
    "edu.degree": "计算机科学学士，数据科学与 AI 方向",
    "edu.date": "2023 年 9 月 — 至今",
    "edu.standing": "荣誉合作教育项目 · GPA 3.9 / 4.0 · 优秀学籍 · 学期荣誉",
    "edu.c1": "数据结构",
    "edu.c2": "操作系统",
    "edu.c3": "数据库系统",
    "edu.c4": "系统编程",
    "edu.c5": "计算机体系结构",
    "edu.c6": "应用线性模型",
    "edu.c7": "计算统计",

    "exp.eyebrow": "工作经历",
    "exp.h2": "从企业分析到大规模生产级数据采集。",
    "exp.current": "当前",
    "exp.capsule.role": "软件工程实习生",
    "exp.capsule.desc":
      "为生命科学情报构建并加固了生产级的数据采集系统——涵盖监管记录、科学出版物、新闻稿、投资者活动，以及大规模的公司接入。",
    "exp.capsule.b1":
      "在四个 NestJS 模块和九条 Playwright 路由上构建了多层的 NMPA/CDE 监管采集流水线，处理反爬防护、JavaScript 渲染页面、嵌套结果视图、弹窗与 PDF 文档、不一致的元数据、双语实体匹配以及抽取回退。",
    "exp.capsule.b2":
      "开发了 Publication Watch——一个覆盖七个来源的科学文献追踪系统，具备故障隔离的并行检索、跨来源去重，以及由 Gemini 驱动、带确定性回退的自然语言查询编译器。",
    "exp.capsule.b3":
      "把公司接入从一次性、针对单个公司的爬虫开发，重构为 AI 辅助的批量流程——将有效吞吐提升 20 倍以上，实现每天验证并接入 50 多家新公司。",
    "exp.capsule.b4":
      "为医学会议海报构建了端到端、基于浏览器的数据标注平台——设计了标注数据模型、边界框工作流、图表/表格分类体系、缩放平移、进度追踪以及贡献者排行榜。",
    "exp.capsule.b5":
      "带领标注工作，为模型训练生成了 5,000 多条图表/表格真值标注，本人亲自标注了 500 多张海报和 2,000 多个表格边界框。",
    "exp.capsule.b6":
      "在人工标注的数据上训练并评估了一个定向边界框（OBB）YOLO 图表面板检测器——在 IoU ≥ 0.75 下达到 0.851 灵敏度、0.907 面积精度和 0.854 F1，并优于四个现成基线——为下游的识别与抽取流水线提供输入，该流水线对每种图表类型进行分类，并将其解析为结构化的 Pydantic 模式。",
    "exp.sanofi.role": "数据分析实习生（Portfolio+）",
    "exp.sanofi.desc":
      "把分散的报表体系重建为统一的分析平台，服务于赛诺菲数字化组合中的多个业务部门。",
    "exp.sanofi.b1":
      "重新设计了数据模型和后端 KPI 计算逻辑以提升各业务部门间的一致性，用 Snowflake 和自动化的 Power BI 刷新流水线取代了基于 Excel 的流程。",
    "exp.sanofi.b2":
      "使用 Snowflake 和 SQL 开发了可扩展的 ETL 流水线，自动化数据采集与转换，将人工处理工作量减少了 40%。",
    "exp.sanofi.b3":
      "优化了查询性能和数据访问模式，将仪表盘加载时间从约 5–10 分钟降到 2 分钟以内——提升超过 70%。",
    "exp.sanofi.b4":
      "在 10 万多条记录的数据集上实现了校验与处理逻辑，确保大规模下的一致性与可靠性。",
    "exp.sanofi.b5":
      "构建了由 LLM 驱动的查询界面原型，用自然语言访问结构化的企业数据，提升了非技术人员的可用性；在内部黑客松中获得第一名。",
    "exp.visa.role": "业务规划与运营实习生",
    "exp.visa.desc":
      "分析了国际学生信用卡申请行为，并构建了端到端的 data pipeline，把问卷回答转化为可落地的业务洞察。",
    "exp.visa.b1":
      "构建了一个 Python 管道，集成 Google Forms API 与自动化预处理脚本，用于问卷数据的采集与清洗。",
    "exp.visa.b2":
      "处理并分析了 2,000 多份问卷回答，识别出关键行为模式，将报表准确率提升了 25%。",
    "exp.visa.b3":
      "设计了交互式 Tableau 仪表盘和一份书面战略报告，支持业务决策并提升洞察交付效率。",

    "proj.eyebrow": "精选项目",
    "proj.h2": "在规模化下采集、处理并交付数据的系统。",
    "proj.featured1.tag": "01 · 精选",
    "proj.featured1.title": "生命科学数据采集平台",
    "proj.featured1.desc":
      "生产级采集基础设施，涵盖 NMPA/CDE 监管流水线、Publication Watch 文献追踪，以及 AI 辅助的公司接入——用于应对反爬防护、异构页面结构和 500 多个公司来源，具备故障隔离与确定性回退。",
    "proj.featured2.tag": "自动化平台",
    "proj.featured2.title": "Cortex — 自主化爬虫运维",
    "proj.featured2.desc":
      "支撑整个爬虫集群的内部平台：一个 LLM 开发智能体，加上一系列自动化服务，负责接入新公司、让 500 多个爬虫保持健康，并以最少的人工介入交付修复。接入流程会发现一家公司的数据源，为每条路由——新闻、投资者、管线、监管——进行配置，并在上线前通过真实运行 worker 来验证。随后，一个排查服务会对抽取失败进行分类、复现并起草修复，金丝雀健康检查持续监控生产环境的回归，一条由工单驱动的流程则把上报的缺陷变成经过测试的 Pull Request。",
    "proj.featured3.tag": "计算机视觉",
    "proj.featured3.title": "海报图表与表格抽取",
    "proj.featured3.desc":
      "一条端到端流水线，把医学会议海报转化为结构化数据。我构建了基于浏览器的标注平台，并带领团队产出 5,000 多条图表/表格真值标注；这些数据随后训练了一个定向边界框 YOLO 检测器（IoU ≥ 0.75 下 0.851 灵敏度 · 0.907 面积精度 · 0.854 F1，优于四个现成基线）。下游步骤对每个检测到的图表类型——包括表格——进行分类，并把内容抽取为结构化的 Pydantic 模式。",
    "proj.coop.tag": "AI 产品",
    "proj.coop.desc":
      "为 WaterlooWorks 打造的全栈 AI 岗位匹配平台，处理 1,000 多条职位，把非结构化描述解析为结构化特征（技能、要求、经验层级），并用超越关键词重叠的上下文信号进行匹配打分——将匹配精度提升了 30%。",
    "proj.url.tag": "后端设计",
    "proj.url.desc":
      "一个支持高读写流量的后端系统设计项目，采用基于哈希的唯一 ID 生成、以 MySQL 为后端的 RESTful 编码/解码 API，以及 Redis cache-aside 缓存，将平均响应延迟降低了 50%。",
    "proj.dq.tag": "第一名",
    "proj.dq.title": "数据质量分类系统",
    "proj.dq.desc":
      "一个原型系统，使用基于规则的逻辑识别并分类企业数据质量问题，返回带有问题归类和推荐处理流程的结构化输出，用于分派给相关干系人。",
    "proj.sys.tag": "系统",
    "proj.sys.title": "后端与系统设计实践",
    "proj.sys.desc":
      "构建了 RESTful 服务并模拟高并发负载，研究后端在压力下的行为——用 Redis cache-aside 缓存降低数据库延迟，用分布式锁和令牌桶限流保证并发请求安全，并用 C++ 编写 TCP 客户端-服务器程序处理底层连接。",
    "proj.lru.tag": "数据结构",
    "proj.lru.desc":
      "用哈希表配合双向链表实现了 O(1) get 与 put 的 LRU 缓存，模拟 Redis 风格的淘汰策略——并优化访问模式，在多种测试场景下提升缓存命中率。",
    "proj.tetris.tag": "C++ · 游戏",
    "proj.tetris.desc":
      "用 C++ 基于抽象数据类型（ADT）实现了一个完整的俄罗斯方块游戏——实现方块旋转逻辑、碰撞检测和计分。通过 GDB 与 Valgrind 调试内存与指针问题、消除泄漏，增强了稳定性。",

    "contact.eyebrow": "联系",
    "contact.h2": "让我们一起做点可靠、可扩展且有雄心的东西。",
    "contact.p":
      "我对后端工程、数据系统、AI 自动化以及研究生深造的交流很感兴趣。",
    "footer.tagline": "以银河般的星系设计。",
    "footer.top": "回到顶部 ↑",
  },
};
