/**
 * Sohaib Khan — Portfolio Content
 * ---------------------------------------------------------------------------
 * Single source of truth for every piece of text on the site.
 * Edit this file to update the portfolio — no HTML changes needed.
 *
 * Kept as a .js file (not .json) so the site also renders correctly when
 * index.html is opened directly from disk (file://), where fetch() is blocked.
 */

window.PORTFOLIO = {

  /* ======================================================================
     PERSONAL
  ====================================================================== */
  personal: {
    name: "Sohaib Khan",
    shortName: "Sohaib",
    title: "Full-Stack Developer",
    titleLong: "Full-Stack Developer — Enterprise Web, Mobile & AI/GenAI Applications",
    company: "Vision Solutions",
    tagline: "Open to Opportunities",
    yearsOfExperience: "5+",
    headline: "I build enterprise platforms that go live — web, mobile and GenAI.",
    bio: "Full-Stack Developer with 5+ years building production-grade enterprise web, mobile and AI/GenAI applications. React and Next.js front-ends on FastAPI and NestJS microservices, secured with JWT and role-based access control, containerised with Docker and shipped through CI/CD to Google Cloud. 5+ applications live on the Apple App Store and Google Play.",
    about: [
      "I'm a Full-Stack Developer based in Makkah, Saudi Arabia, currently engineering enterprise fleet, HR and operations platforms at Vision Solutions. My work spans the full delivery cycle — API contract design, front-end architecture, mobile release management, deployment and post go-live performance tuning.",
      "On the back end I build REST and microservice APIs with FastAPI and NestJS, secured by JWT authentication and role-based access control, backed by PostgreSQL and Redis. On the front end I work in TypeScript with React and Next.js, using SSR, SSG and ISR to keep enterprise dashboards fast under real load.",
      "I integrate GenAI where it removes real work: LLM APIs, RAG pipelines, vector search and agentic workflows feeding decision-support dashboards — including Law Lion, a legal intelligence platform that cut research and drafting time from hours to seconds. I've also applied deep learning to medical imaging: a knee osteoarthritis system that grades X-rays on the Kellgren-Lawrence scale with an EfficientNetB5 model at 95% validation accuracy.",
      "For mobile I ship cross-platform with Flutter and React Native (Expo), using Expo Go for rapid iteration and EAS for store builds and over-the-air updates. Five applications and counting are live on the Apple App Store and Google Play.",
      "On the data side I build the pipelines behind the dashboards. Vision Fleet ingests live GPS telemetry from Teltonika devices over TCP, streams it through Redis Streams into PostgreSQL and TimescaleDB hypertables with compression and retention policies, and turns it into analytics on fleet utilisation, fuel efficiency, driver behaviour and temperature compliance, delivered as branded PDF and Excel reports. In VS-HR, scheduled nightly jobs close each day's attendance and HR reports export straight to Excel. I also work with ClickHouse, data lakes and data warehouses for analytical workloads, using ETL / ELT, batch and stream processing."
    ]
  },

  /* ======================================================================
     HEADLINE METRICS
  ====================================================================== */
  stats: [
    { value: "5+", label: "Years building production software" },
    { value: "5+", label: "Apps live on App Store & Google Play" },
    { value: "2",  label: "Enterprise platforms in production" },
    { value: "2",  label: "GenAI products shipped (RAG + agentic)" }
  ],

  /* ======================================================================
     CONTACT
  ====================================================================== */
  contact: {
    email: "sohaib.akhund209@gmail.com",
    phone: "+966538038296",
    phoneDisplay: "+966 53 803 8296",
    whatsapp: "966538038296",
    location: {
      city: "Makkah",
      country: "KSA",
      note: "Open to Riyadh",
      coordinates: { latitude: "21.3891° N", longitude: "39.8579° E" }
    },
    workAuthorization: "Transferable Iqama"
  },

  social: {
    github: "https://github.com/sohaibkhan209",
    linkedin: "https://linkedin.com/in/sohaibkhan209",
    whatsappMessage: "Hello Sohaib, I saw your portfolio and I'd like to connect."
  },

  /* ======================================================================
     QUICK FACTS (sidebar)
  ====================================================================== */
  quickFacts: [
    { label: "Based in",   value: "Makkah, Saudi Arabia" },
    { label: "Relocation", value: "Open to Riyadh & KSA-wide" },
    { label: "Work status", value: "Transferable Iqama" },
    { label: "Focus",      value: "Full-Stack · Mobile · GenAI · Data" },
    { label: "Availability", value: "Open to opportunities" }
  ],

  /* ======================================================================
     SKILLS
     icon = devicon path fragment · invert = true for dark-on-white logos
  ====================================================================== */
  skillGroups: [
    {
      title: "Languages",
      items: [
        { name: "TypeScript", icon: "typescript/typescript-original" },
        { name: "JavaScript", icon: "javascript/javascript-original" },
        { name: "Python",     icon: "python/python-original" },
        { name: "Dart",       icon: "dart/dart-original" },
        { name: "SQL",        icon: "postgresql/postgresql-original" }
      ]
    },
    {
      title: "Frontend",
      items: [
        { name: "React",        icon: "react/react-original" },
        { name: "Next.js",      icon: "nextjs/nextjs-original", invert: true },
        { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original" },
        { name: "Redux",        icon: "redux/redux-original" },
        { name: "SSR / SSG / ISR", icon: null },
        { name: "Responsive UI",   icon: null }
      ]
    },
    {
      title: "Backend & APIs",
      items: [
        { name: "FastAPI",  icon: "fastapi/fastapi-original" },
        { name: "NestJS",   icon: "nestjs/nestjs-original" },
        { name: "Node.js",  icon: "nodejs/nodejs-original" },
        { name: "REST & Microservices", icon: null },
        { name: "JWT + RBAC",           icon: null },
        { name: "SQLAlchemy · TypeORM", icon: null }
      ]
    },
    {
      title: "AI, Deep Learning & GenAI",
      items: [
        { name: "TensorFlow & Keras",  icon: "tensorflow/tensorflow-original" },
        { name: "Deep learning (CNNs)", icon: null },
        { name: "Medical image classification", icon: null },
        { name: "LLM API integration", icon: null },
        { name: "RAG architecture",    icon: null },
        { name: "Agentic workflows",   icon: null },
        { name: "Vector databases",    icon: null },
        { name: "Semantic search",     icon: null },
        { name: "AI decision dashboards", icon: null }
      ]
    },
    {
      title: "Mobile",
      items: [
        { name: "Flutter",  icon: "flutter/flutter-original" },
        { name: "React Native (Expo)", icon: "react/react-original" },
        { name: "iOS",      icon: "apple/apple-original", invert: true },
        { name: "Android",  icon: "android/android-original" },
        { name: "NFC & Push", icon: null },
        { name: "EAS / OTA updates", icon: null }
      ]
    },
    {
      title: "Cloud, DevOps & Data",
      items: [
        { name: "Docker",     icon: "docker/docker-original" },
        { name: "Google Cloud", icon: "googlecloud/googlecloud-original" },
        { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
        { name: "Redis",      icon: "redis/redis-original" },
        { name: "Firebase",   icon: "firebase/firebase-plain" },
        { name: "CI/CD · Git", icon: "git/git-original" }
      ]
    },
    {
      title: "Data Engineering & Analytics",
      items: [
        { name: "ClickHouse",               icon: "clickhouse/clickhouse-original" },
        { name: "Data warehouses",          icon: null },
        { name: "Data lakes",               icon: null },
        { name: "ETL / ELT pipelines",      icon: null },
        { name: "Batch & stream processing", icon: null },
        { name: "Real-time IoT telemetry pipelines", icon: null },
        { name: "Redis Streams",            icon: "redis/redis-original" },
        { name: "TimescaleDB time-series",  icon: "postgresql/postgresql-original" },
        { name: "Data modelling",           icon: null },
        { name: "Partitioning, compression & retention", icon: null },
        { name: "Data validation & de-duplication", icon: null },
        { name: "Scheduled batch jobs",     icon: null },
        { name: "Excel & CSV import / export", icon: null },
        { name: "KPI dashboards (Recharts, ApexCharts)", icon: null },
        { name: "PDF & Excel reporting",    icon: null }
      ]
    }
  ],

  practices: [
    "Agile delivery",
    "Secure SDLC",
    "UAT support & defect resolution",
    "Production deployment",
    "Monitoring & performance tuning",
    "API contract documentation",
    "UI architecture documentation"
  ],

  /* Logos for the scrolling tech strip */
  marquee: [
    { name: "TypeScript", icon: "typescript/typescript-original" },
    { name: "React",      icon: "react/react-original" },
    { name: "Next.js",    icon: "nextjs/nextjs-original", invert: true },
    { name: "Python",     icon: "python/python-original" },
    { name: "FastAPI",    icon: "fastapi/fastapi-original" },
    { name: "NestJS",     icon: "nestjs/nestjs-original" },
    { name: "Node.js",    icon: "nodejs/nodejs-original" },
    { name: "Flutter",    icon: "flutter/flutter-original" },
    { name: "Dart",       icon: "dart/dart-original" },
    { name: "PostgreSQL", icon: "postgresql/postgresql-original" },
    { name: "Redis",      icon: "redis/redis-original" },
    { name: "ClickHouse", icon: "clickhouse/clickhouse-original" },
    { name: "Docker",     icon: "docker/docker-original" },
    { name: "Google Cloud", icon: "googlecloud/googlecloud-original" },
    { name: "Firebase",   icon: "firebase/firebase-plain" },
    { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original" },
    { name: "Git",        icon: "git/git-original" }
  ],

  /* ======================================================================
     PROJECTS
     categories → used by the filter bar: enterprise | ai | mobile
     icon       → key from the ICONS map in index.html
     links      → store buttons: [{ label: "App Store" | "Google Play", url }]
     gallery    → phone screenshots; shown as a row of phones, or on top of
                  `image` when both are set
  ====================================================================== */
  projectFilters: [
    { id: "all",        label: "All Work" },
    { id: "enterprise", label: "Enterprise" },
    { id: "ai",         label: "AI & GenAI" },
    { id: "mobile",     label: "Mobile" }
  ],

  projects: [
    {
      id: 2,
      title: "Vision Solution HR",
      subtitle: "Enterprise HR & Workforce Platform",
      categories: ["enterprise", "mobile"],
      live: true,
      badges: ["Enterprise", "App Store & Play"],
      icon: "users",
      image: "assets/images/vs-hr/dashboard.jpg",
      gallery: ["assets/images/vs-hr/mobile-home.jpg"],
      description: "End-to-end employee lifecycle platform serving employees, managers and administrators from one system.",
      highlights: [
        "Onboarding, attendance, payroll, leave, approvals, performance reviews and reporting",
        "Secure REST APIs with JWT auth and granular role-based permissions per persona",
        "Mobile-first workflows with Redis caching for fast approval and attendance flows",
        "Scheduled nightly attendance runs, bulk Excel imports and exportable HR reports"
      ],
      tech: ["Flutter", "Next.js", "FastAPI", "PostgreSQL", "Redis", "GCP"],
      link: null,
      linkLabel: null,
      links: [
        { label: "App Store",   url: "https://apps.apple.com/sa/app/vs-hr/id6807817632" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=sa.com.vsolution.visionhr" }
      ]
    },
    {
      id: 1,
      title: "Vision Fleet",
      subtitle: "Enterprise Fleet Management Platform",
      categories: ["enterprise", "mobile"],
      live: true,
      badges: ["Enterprise", "App Store & Play"],
      icon: "truck",
      image: null,
      gallery: [
        "assets/images/vision-fleet/01-home.jpg",
        "assets/images/vision-fleet/02-live-map.jpg",
        "assets/images/vision-fleet/04-trip-route.jpg"
      ],
      description: "Real-time fleet operations platform for tracking, dispatch and maintenance across an entire vehicle estate.",
      highlights: [
        "Live GPS tracking, geofencing, route optimisation, trip history and driver monitoring",
        "Next.js admin dashboard with real-time WebSocket updates, RBAC and analytics",
        "Automated maintenance scheduling backed by Redis caching for enterprise load",
        "Telemetry pipeline: Teltonika devices over TCP → Redis Streams → TimescaleDB hypertables with compression and retention",
        "30+ analytics and report endpoints — utilisation, fuel efficiency, driver scores, temperature compliance — exported as PDF and Excel"
      ],
      tech: ["Flutter", "Next.js", "TypeScript", "FastAPI", "NestJS", "PostgreSQL", "TimescaleDB", "Redis Streams", "WebSockets", "Docker", "GCP"],
      link: null,
      linkLabel: null,
      links: [
        { label: "App Store",   url: "https://apps.apple.com/sa/app/vision-fleet/id6773099980" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.vsolution.visionfleet" }
      ]
    },
    {
      id: 3,
      title: "Law Lion",
      subtitle: "Legal Intelligence Platform",
      categories: ["ai"],
      live: false,
      badges: ["GenAI", "RAG"],
      icon: "scale",
      image: "assets/images/project-lawlion.webp",
      description: "AI legal assistant that retrieves relevant case law, drafts documents and answers legal questions in seconds.",
      highlights: [
        "Semantic case retrieval over a vector database using RAG pipelines",
        "AI-assisted drafting and a legal Q&A chatbot built on LLM APIs",
        "Next.js decision-support dashboard — research and drafting cut from hours to seconds"
      ],
      tech: ["Next.js", "FastAPI", "PostgreSQL", "Redis", "RAG", "Vector DB", "LLM APIs"],
      link: "https://thelawlion.com/",
      linkLabel: "Visit thelawlion.com"
    },
    {
      id: 4,
      title: "MamaMate AI",
      subtitle: "AI Pregnancy Guidance Platform",
      categories: ["ai", "mobile"],
      live: false,
      badges: ["GenAI", "Agentic AI"],
      icon: "heart",
      image: "assets/images/project-mamamate.webp",
      description: "Personalised pregnancy companion delivering stage-aware health guidance through agentic AI workflows.",
      highlights: [
        "Personalised health and pregnancy-stage recommendations via RAG and vector search",
        "Agentic multi-step AI workflows orchestrated over LLM APIs",
        "FastAPI services behind a smooth, offline-tolerant Flutter experience"
      ],
      tech: ["Flutter", "FastAPI", "Agentic AI", "RAG", "Vector DB", "Firebase"],
      link: null,
      linkLabel: null
    },
    {
      id: 5,
      title: "Knee Osteoarthritis Classification",
      subtitle: "Deep Learning Medical Imaging System",
      categories: ["ai", "mobile"],
      live: false,
      badges: ["Deep Learning", "Medical Imaging"],
      icon: "activity",
      image: "assets/images/project-medical.jpg",
      description: "Deep learning system that grades knee osteoarthritis severity from X-rays on the Kellgren-Lawrence (KL) scale, with a Flutter app that gives clinicians instant, confidence-scored results.",
      highlights: [
        "EfficientNetB5 model (TensorFlow / Keras) trained on OAI knee X-rays, grading KL severity as Healthy, Moderate or Severe",
        "95% validation accuracy, trained on a Kaggle T4 GPU with 224×224 inputs",
        "Flutter app for clinicians: camera or gallery upload, confidence scores, Google sign-in and Firebase scan history",
        "93% classification accuracy with sub-3s prediction latency in production",
        "Redis inference caching and FastAPI model serving on Google Cloud Run",
        "Admin review workflows, prediction history and performance dashboards"
      ],
      tech: ["TensorFlow", "Keras", "EfficientNetB5", "CNN", "Flutter", "Firebase", "FastAPI", "Next.js", "PostgreSQL", "Redis", "Docker", "Cloud Run"],
      link: "https://github.com/sohaibkhan209/KOASystemFlutter",
      linkLabel: "View on GitHub"
    },
    {
      id: 6,
      title: "BeesApp",
      subtitle: "Retail Loyalty & Rewards Platform",
      categories: ["mobile"],
      live: true,
      badges: ["iOS & Android", "NFC"],
      icon: "wallet",
      image: "assets/images/project-beesapp.jpg",
      description: "Cross-platform retail loyalty platform with NFC visit detection and a gamified digital points wallet.",
      highlights: [
        "NFC visit detection, digital points wallet and gamified retention flows",
        "Redis pub/sub powering live notifications and feed ranking",
        "GCP infrastructure with Git/GitHub CI/CD through to app-store release"
      ],
      tech: ["Flutter", "React Native", "REST APIs", "NFC", "Redis", "GCP"],
      link: "https://beesapp.sa",
      linkLabel: "Visit beesapp.sa"
    }
  ],

  /* ======================================================================
     EXPERIENCE
  ====================================================================== */
  experience: [
    {
      id: 1,
      company: "Vision Solutions",
      role: "Full-Stack & Mobile Developer",
      location: "Makkah, KSA",
      period: "Jan 2025 — Present",
      current: true,
      bullets: [
        "Engineer Vision Fleet and Vision HR — two live enterprise platforms shipped to the Apple App Store and Google Play — using TypeScript/Next.js front-ends with FastAPI and NestJS microservices.",
        "Design and build REST APIs secured with JWT and role-based access control for employees, managers and administrators, documenting API contracts and UI architecture for downstream teams.",
        "Deliver real-time capabilities — GPS tracking, geofencing, route optimisation and live WebSocket dashboards — backed by Redis caching to meet enterprise performance targets.",
        "Build and ship cross-platform mobile apps with Flutter and React Native (Expo), using Expo Go for rapid iteration and EAS for store builds and over-the-air updates.",
        "Containerise services with Docker and run CI/CD pipelines to Google Cloud Run, supporting UAT, production deployment, monitoring, performance tuning and post go-live support."
      ],
      stack: ["Next.js", "TypeScript", "FastAPI", "NestJS", "Flutter", "React Native", "Redis", "Docker", "GCP"]
    },
    {
      id: 2,
      company: "Cloud Business Company",
      role: "Full-Stack Developer",
      location: "Dammam, KSA",
      period: "Aug 2024 — Jan 2025",
      current: false,
      bullets: [
        "Delivered BeesApp, a live cross-platform retail loyalty platform, integrating REST APIs, NFC visit detection, a digital points wallet and gamified retention flows for iOS and Android.",
        "Used Redis pub/sub for live notifications and feed ranking; managed GCP infrastructure and Git/GitHub CI/CD release pipelines through to app-store deployment."
      ],
      stack: ["Flutter", "React Native", "REST APIs", "NFC", "Redis", "GCP", "CI/CD"]
    },
    {
      id: 3,
      company: "CECOS College London",
      role: "Full-Stack Developer",
      location: "London, UK",
      period: "Nov 2023 — Aug 2024",
      current: false,
      bullets: [
        "Built an academic portal with Next.js, FastAPI and PostgreSQL, applying RBAC across faculty, staff and student roles.",
        "Developed React dashboards for performance tracking, reporting and Moodle LMS data visualisation; integrated Redis session caching and Google Cloud Storage.",
        "Deployed on Cloud Run with automated reporting pipelines that reduced manual administration."
      ],
      stack: ["Next.js", "React", "FastAPI", "PostgreSQL", "Redis", "Cloud Run"]
    },
    {
      id: 4,
      company: "Hoop",
      role: "Full-Stack & Mobile Developer",
      location: "Peshawar, Pakistan",
      period: "Dec 2021 — Nov 2023",
      current: false,
      bullets: [
        "Built internal business applications with Next.js, FastAPI, PostgreSQL, SQLAlchemy, Alembic and JWT-secured REST APIs.",
        "Containerised backend services and deployed on Google Cloud Run and Cloud SQL; implemented Redis caching and CI/CD workflows that improved response times and reduced database load."
      ],
      stack: ["Next.js", "FastAPI", "PostgreSQL", "SQLAlchemy", "Docker", "Cloud Run", "Redis"]
    }
  ],

  /* ======================================================================
     EDUCATION · LEADERSHIP · LANGUAGES
  ====================================================================== */
  education: [
    {
      id: 1,
      institution: "University of Engineering & Technology (UET), Peshawar",
      shortName: "UET Peshawar",
      degree: "BSc Computer Science",
      period: "Sep 2020 — Jul 2024"
    }
  ],

  leadership: [
    {
      id: 1,
      organization: "UET Sports Society",
      role: "Treasurer",
      location: "Peshawar, Pakistan",
      period: "Sep 2023 — Jul 2024",
      note: "Managed corporate and government sponsorships and helped lead USS EXPO 24 with 2,000+ participants."
    }
  ],

  languages: [
    { name: "English", level: "Fluent" },
    { name: "Urdu",    level: "Native" },
    { name: "Arabic",  level: "Basic" }
  ],

  /* ======================================================================
     META
  ====================================================================== */
  meta: {
    // NOTE: page title, description, Open Graph and structured data are static
    // in the <head> of index.html — social crawlers do not run JavaScript.
    // Update them there when the headline below changes.
    copyrightName: "SOHAIB KHAN",
    resumePath: "assets/resume/Sohaib-Khan-Data-Engineer-CV.pdf",
    heroImage: "assets/images/Sohaib-Hero-opt.jpg",
    aboutImage: "assets/images/Sohaib-About.jpg"
  }
};
