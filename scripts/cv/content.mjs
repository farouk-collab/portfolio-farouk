// Contenu du CV (FR / EN). Source unique des PDF de public/cv/ :
// modifier ici puis lancer `npm run cv`.

const identity = {
  firstName: "Ayinde Farouk",
  lastName: "SALAMI",
  email: "farouksalami47@gmail.com",
  phoneHref: "tel:+33749093972",
  links: [
    { label: "portfolio-farouk.onrender.com", href: "https://portfolio-farouk.onrender.com" },
    { label: "github.com/farouk-collab", href: "https://github.com/farouk-collab" },
    { label: "linkedin.com/in/ayinde-farouk-salami-1946951b0", href: "https://www.linkedin.com/in/ayinde-farouk-salami-1946951b0" },
  ],
};

const stack = "Python - SQL - pandas - Scikit-Learn - Airflow - dbt - Kafka - MLflow - FastAPI - Docker - Kubernetes - Git - CI/CD - AWS";
const cryptoRepo = { label: "github.com/farouk-collab/crypto-platform", href: "https://github.com/farouk-collab/crypto-platform" };

export const fr = {
  lang: "fr",
  file: "ayinde-farouk-salami-cv.pdf",
  title: "CV - Ayinde Farouk SALAMI - Alternant Data Engineer / MLOps",
  identity: { ...identity, phone: "07 49 09 39 72", location: "Orly (94310) - France" },
  role: "ALTERNANT DATA ENGINEER / MLOps",
  availability: ["Disponibilité : immédiate", "Rythme : 1 semaine entreprise / 1 semaine école", "Présentiel & télétravail"],
  stackLabel: "Stack :",
  stack,
  sections: {
    profile: "Profil",
    skills: "Compétences techniques",
    experience: "Expériences professionnelles",
    projects: "Projets techniques",
    education: "Formation",
    languages: "Langues",
  },
  profile:
    "Étudiant en Master IA & Data (spécialisations Intelligence Artificielle et Ingénierie Data) à SUPINFO, titulaire d'un Bachelor en DevOps. Expérience en développement web chez Bowo (Django / PostgreSQL, Vue.js) et en full-stack & DevOps chez Studelecta. Conception d'une plateforme de données temps réel de bout en bout (streaming, dbt, MLOps, Kubernetes). Je recherche une alternance Data Engineer / MLOps pour construire des pipelines de données fiables et déployer des modèles en production.",
  skills: [
    ["Data & IA", "Python, pandas, Scikit-Learn, MLflow, SQL, PostgreSQL, TimescaleDB, MongoDB, Redis, Power BI, Metabase"],
    ["Pipelines & Big Data", "ETL / ELT, Airflow, Dagster, dbt, Kafka, Flink, Hadoop"],
    ["DevOps & Cloud", "Docker, Kubernetes, Git, GitHub Actions, CI/CD, Prometheus, Grafana, Linux, Bash, AWS, Render, Vercel"],
    ["Développement", "Python, FastAPI, Django, Node.js, TypeScript, React, Vue.js / Nuxt, API REST, WebSocket, JWT, OAuth2"],
    ["Systèmes & Sécurité", "Proxmox, Nginx, Wireshark, Nmap"],
    ["Outils & méthodes", "Jira, Postman, Bitbucket, Slack, Agile Scrum"],
  ],
  experience: [
    {
      title: "Stagiaire Développeur Web (Django / Vue.js)", org: "Bowo, Paris", date: "06/2026 - 09/2026",
      bullets: [
        "Plateforme SaaS hôtelière en production (1 300+ hôtels) : 18 tickets sur 3 dépôts (Django / PostgreSQL, Vue.js / Nuxt, PWA)",
        "Fonctionnalités de bout en bout, du modèle Django à l'interface : filtres par segment, dashboards configurables, notifications",
        "Livraison sans régression : tests Django, Ruff / ESLint, pull requests Bitbucket avec code review et CI, résolution de conflits",
      ],
    },
    {
      title: "Développeur Full-Stack & DevOps", org: "Studelecta, Paris", date: "01/2026 - 06/2026",
      bullets: [
        "Conception et déploiement d'applications conteneurisées en production (Next.js, NestJS, MongoDB)",
        "Pipelines CI/CD sur Render et Vercel ; environnements staging / production",
        "Coordination Agile Scrum et validation des API via Postman",
      ],
    },
    { title: "Ambassadeur étudiants", org: "ESIEA, Ivry-sur-Seine", date: "03/2023 - 05/2025", bullets: [] },
  ],
  projects: [
    {
      title: "Plateforme de données crypto en temps réel",
      org: "Kafka, TimescaleDB, dbt, Airflow, MLflow, FastAPI, Kubernetes",
      date: "12/2026",
      link: cryptoRepo,
      bullets: [
        "Ingestion en streaming des trades Binance (WebSocket) vers Kafka puis TimescaleDB, écriture idempotente (dédoublonnage) ; historique rechargé par un DAG Airflow",
        "Transformations dbt testées (OHLCV, indicateurs techniques, flux d'ordres) ; modèle ML suivi et versionné avec MLflow, évalué par un backtest honnête",
        "API FastAPI (REST + WebSocket live), dashboard React à 5 écrans et monitoring Prometheus / Grafana ; déploiement Kubernetes (Kustomize) et CI GitHub Actions (lint, tests dbt, build des images)",
      ],
    },
    {
      title: "Analyse de données de santé (cancer par tranche d'âge)", org: "Python, pandas", date: "03/2026 - 04/2026",
      bullets: ["Nettoyage, analyse exploratoire et statistique, visualisations et règles de calcul documentées pour la reproductibilité"],
    },
    {
      title: "Analyse de ventes et dashboard", org: "Python, pandas, Power BI", date: "03/2026",
      bullets: ["Calcul des KPI (CA, marges, TVA), segmentation par produit et dashboard Power BI interactif"],
    },
    {
      title: "Plateforme musicale sociale - API REST en production", org: "Node.js, TypeScript, JWT / OAuth2", date: "11/2025 - 01/2026",
      bullets: ["API REST Express / TypeScript déployée sur Render, avec authentification JWT / OAuth2"],
    },
    {
      title: "Infrastructure virtualisée & audit cybersécurité", org: "ESIEA, Proxmox, Wireshark, Nmap", date: "09/2024 - 04/2025",
      bullets: ["Infrastructure Proxmox (VMs, BorgBackup, Samba) en équipe de 4 ; audit et recommandations priorisées"],
    },
  ],
  education: [
    {
      title: "Master IA & Data", org: "SUPINFO, Paris", date: "2026 - en cours",
      bullets: ["Spécialisations Intelligence Artificielle et Ingénierie Data : apprentissage automatique supervisé et non supervisé, data processing (Airflow, dbt), data development (Kafka, Flink, Hadoop), bases de données avancées"],
    },
    { title: "Bachelor 3 Informatique - DevOps", org: "SUPINFO, Paris", date: "2025 - 2026", bullets: [] },
    { title: "L1 & L2 Sciences et technologies du numérique", org: "ESIEA, Ivry-sur-Seine", date: "2022 - 2025", bullets: [] },
    { title: "Baccalauréat Scientifique", org: "Lycée Sainte-Catherine", date: "2022", bullets: [] },
  ],
  languages: [
    ["Français :", "langue maternelle"],
    ["Anglais :", "professionnel (B2), documentation technique, GitHub"],
  ],
};

export const en = {
  lang: "en",
  file: "ayinde-farouk-salami-cv-en.pdf",
  title: "Resume - Ayinde Farouk SALAMI - Apprentice Data Engineer / MLOps",
  identity: { ...identity, phone: "+33 7 49 09 39 72", location: "Orly (94310) - France" },
  role: "APPRENTICE DATA ENGINEER / MLOps",
  availability: ["Availability: immediate", "Schedule: 1 week at company / 1 week at school", "On-site & remote"],
  stackLabel: "Stack:",
  stack,
  sections: {
    profile: "Profile",
    skills: "Technical skills",
    experience: "Professional experience",
    projects: "Technical projects",
    education: "Education",
    languages: "Languages",
  },
  profile:
    "Master's student in AI & Data (AI and Data Engineering tracks) at SUPINFO, with a Bachelor's degree in DevOps. Web development experience at Bowo (Django / PostgreSQL, Vue.js) and full-stack & DevOps experience at Studelecta. Built an end-to-end real-time data platform (streaming, dbt, MLOps, Kubernetes). Seeking a Data Engineer / MLOps apprenticeship to build reliable data pipelines and deploy models to production.",
  skills: [
    ["Data & AI", "Python, pandas, Scikit-Learn, MLflow, SQL, PostgreSQL, TimescaleDB, MongoDB, Redis, Power BI, Metabase"],
    ["Pipelines & Big Data", "ETL / ELT, Airflow, Dagster, dbt, Kafka, Flink, Hadoop"],
    ["DevOps & Cloud", "Docker, Kubernetes, Git, GitHub Actions, CI/CD, Prometheus, Grafana, Linux, Bash, AWS, Render, Vercel"],
    ["Development", "Python, FastAPI, Django, Node.js, TypeScript, React, Vue.js / Nuxt, REST APIs, WebSocket, JWT, OAuth2"],
    ["Systems & Security", "Proxmox, Nginx, Wireshark, Nmap"],
    ["Tools & methods", "Jira, Postman, Bitbucket, Slack, Agile Scrum"],
  ],
  experience: [
    {
      title: "Web Developer Intern (Django / Vue.js)", org: "Bowo, Paris", date: "06/2026 - 09/2026",
      bullets: [
        "Hotel SaaS platform in production (1,300+ hotels): 18 tickets in 3 repos (Django / PostgreSQL, Vue.js / Nuxt, PWA)",
        "End-to-end features from Django models to the UI: customer-segment filters, configurable dashboards, notifications",
        "Regression-free delivery: Django tests, Ruff / ESLint, Bitbucket pull requests with code review and CI, conflict resolution",
      ],
    },
    {
      title: "Full-Stack & DevOps Developer", org: "Studelecta, Paris", date: "01/2026 - 06/2026",
      bullets: [
        "Designed and deployed containerized applications in production (Next.js, NestJS, MongoDB)",
        "Set up CI/CD pipelines on Render and Vercel; staging / production environments",
        "Agile Scrum coordination and API validation with Postman",
      ],
    },
    { title: "Student Ambassador", org: "ESIEA, Ivry-sur-Seine", date: "03/2023 - 05/2025", bullets: [] },
  ],
  projects: [
    {
      title: "Real-time crypto data platform",
      org: "Kafka, TimescaleDB, dbt, Airflow, MLflow, FastAPI, Kubernetes",
      date: "12/2026",
      link: cryptoRepo,
      bullets: [
        "Streaming ingestion of Binance trades (WebSocket) into Kafka then TimescaleDB, with idempotent writes (deduplication); history backfilled by an Airflow DAG",
        "Tested dbt transformations (OHLCV, technical indicators, order flow); ML model tracked and versioned with MLflow, evaluated with an honest backtest",
        "FastAPI API (REST + live WebSocket), 5-screen React dashboard and Prometheus / Grafana monitoring; deployed on Kubernetes (Kustomize) with GitHub Actions CI (lint, dbt tests, image builds)",
      ],
    },
    {
      title: "Health data analysis (cancer by age group)", org: "Python, pandas", date: "03/2026 - 04/2026",
      bullets: ["Data cleaning, exploratory and statistical analysis, visualizations and documented calculation rules for reproducibility"],
    },
    {
      title: "Sales analysis and dashboard", org: "Python, pandas, Power BI", date: "03/2026",
      bullets: ["KPI calculation (revenue, margins, VAT), per-product segmentation and interactive Power BI performance dashboard"],
    },
    {
      title: "Social music platform - production REST API", org: "Node.js, TypeScript, JWT / OAuth2", date: "11/2025 - 01/2026",
      bullets: ["Express / TypeScript REST API deployed on Render, with JWT / OAuth2 authentication"],
    },
    {
      title: "Virtualized infrastructure & cybersecurity audit", org: "ESIEA, Proxmox, Wireshark, Nmap", date: "09/2024 - 04/2025",
      bullets: ["Proxmox infrastructure (VMs, BorgBackup, Samba) in a team of 4; audit and prioritized recommendations"],
    },
  ],
  education: [
    {
      title: "Master's in AI & Data", org: "SUPINFO, Paris", date: "2026 - present",
      bullets: ["AI and Data Engineering tracks: supervised / unsupervised ML, data processing (Airflow, dbt), Kafka, Flink, Hadoop, advanced databases"],
    },
    { title: "Bachelor 3 in Computer Science - DevOps", org: "SUPINFO, Paris", date: "2025 - 2026", bullets: [] },
    { title: "L1 & L2 in Digital Science and Technology", org: "ESIEA, Ivry-sur-Seine", date: "2022 - 2025", bullets: [] },
    { title: "Scientific Baccalauréat (French high-school diploma)", org: "Lycée Sainte-Catherine", date: "2022", bullets: [] },
  ],
  languages: [
    ["French:", "native"],
    ["English:", "professional (B2), technical documentation, GitHub"],
  ],
};
