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
const idfRepo = { label: "github.com/farouk-collab/idf-transit-platform", href: "https://github.com/farouk-collab/idf-transit-platform" };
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
    "Étudiant en Master IA & Data (spécialisations Intelligence Artificielle et Ingénierie Data) à SUPINFO, titulaire d'un Bachelor en DevOps. Expérience en développement web chez Bowo (Django / PostgreSQL, Vue.js) et en full-stack & DevOps chez Studelecta. Conception de deux plateformes de données temps réel (transports d'Île-de-France, crypto) : streaming, dbt, MLOps, Kubernetes. Je recherche une alternance Data Engineer / MLOps pour construire des pipelines fiables et déployer des modèles en production.",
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
      title: "Plateforme temps réel des transports d'Île-de-France",
      org: "Kafka, Flink, dbt, MLflow, Kubernetes",
      date: "12/2026",
      link: idfRepo,
      bullets: [
        "Passages et perturbations (travaux, grèves, manifestations, accidents) sur 46 lignes réelles : Kafka, Flink SQL (interruptions détectées en ~2 min), Dagster, dbt (46 tests), modèle de retard MLflow / Airflow",
        "API FastAPI (JWT, WebSocket, Redis), alertes Node.js / TypeScript (OAuth2), interfaces React, Nuxt, Django, BI Metabase / Power BI ; Nginx HTTPS, Prometheus / Grafana, Kubernetes, Terraform AWS, audit Nmap",
      ],
    },
    {
      title: "Plateforme de données crypto en temps réel",
      org: "Kafka, TimescaleDB, dbt, MLflow, Kubernetes",
      date: "12/2026",
      link: cryptoRepo,
      bullets: [
        "Trades Binance en streaming (Kafka → TimescaleDB), dbt, MLflow, API FastAPI, dashboard React, Kubernetes et CI",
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
    "Master's student in AI & Data (AI and Data Engineering tracks) at SUPINFO, with a Bachelor's degree in DevOps. Web development experience at Bowo (Django / PostgreSQL, Vue.js) and full-stack & DevOps experience at Studelecta. Built two end-to-end real-time data platforms (Paris-region public transport, crypto): streaming, dbt, MLOps, Kubernetes. Seeking a Data Engineer / MLOps apprenticeship to build reliable data pipelines and deploy models to production.",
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
      title: "Real-time Paris-region public transport platform",
      org: "Kafka, Flink, dbt, MLflow, Kubernetes",
      date: "12/2026",
      link: idfRepo,
      bullets: [
        "Train passages and disruptions (works, strikes, demonstrations, accidents) on 46 real lines: Kafka, Flink SQL (interruptions detected in ~2 min), Dagster, dbt (46 tests), MLflow / Airflow delay model",
        "FastAPI API (JWT, WebSocket, Redis), Node.js / TypeScript alerts (OAuth2), React, Nuxt and Django interfaces, Metabase / Power BI; Nginx HTTPS, Prometheus / Grafana, Kubernetes, Terraform AWS, Nmap audit",
      ],
    },
    {
      title: "Real-time crypto data platform",
      org: "Kafka, TimescaleDB, dbt, MLflow, Kubernetes",
      date: "12/2026",
      link: cryptoRepo,
      bullets: [
        "Streaming Binance trades (Kafka → TimescaleDB), dbt, MLflow, FastAPI API, React dashboard, Kubernetes and CI",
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
