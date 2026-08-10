/**
 * SEO for the Sohaib Khan portfolio
 * ---------------------------------------------------------------------------
 * Injects meta tags, Open Graph, Twitter Cards and Person structured data.
 * Reads names, roles and contact details from portfolio.js so the CV, the page
 * and the search-engine metadata never drift apart.
 *
 * Only SITE below is hand-maintained — update `url` if the domain changes.
 */

const SITE = {
  url: "https://sohaibkhan.dev/",
  twitterHandle: "@sohaibkhan209",
  themeColor: "#08090A"
};

const P = window.PORTFOLIO || {};

const SEO_CONFIG = {
  title: "Sohaib Khan — Full-Stack Developer | React, Next.js, FastAPI, Flutter & GenAI",

  description:
    "Full-Stack Developer with 5+ years building enterprise web, mobile and AI/GenAI applications. " +
    "React & Next.js front-ends, FastAPI and NestJS microservices, Flutter and React Native apps live on the " +
    "App Store and Google Play. Based in Makkah, Saudi Arabia — open to Riyadh. Transferable Iqama.",

  keywords: [
    "Full-Stack Developer", "Full Stack Developer Saudi Arabia", "React Developer", "Next.js Developer",
    "TypeScript Developer", "FastAPI Developer", "NestJS Developer", "Python Developer",
    "Flutter Developer", "React Native Developer", "Mobile App Developer",
    "GenAI Developer", "AI Engineer", "RAG", "LLM Integration", "Vector Database",
    "Microservices", "Docker", "Google Cloud", "PostgreSQL", "Redis",
    "Sohaib Khan", "Developer Makkah", "Developer Riyadh", "Software Engineer KSA"
  ].join(", "),

  author: "Sohaib Khan",

  og: {
    title: "Sohaib Khan — Full-Stack Developer | Web, Mobile & GenAI",
    description:
      "5+ years building enterprise web, mobile and GenAI applications. React, Next.js, FastAPI, NestJS, " +
      "Flutter — with 5+ apps live on the App Store and Google Play.",
    type: "profile",
    url: SITE.url,
    image: SITE.url + "assets/images/Sohaib-Hero-opt.jpg",
    siteName: "Sohaib Khan — Portfolio"
  },

  twitter: {
    card: "summary_large_image",
    title: "Sohaib Khan — Full-Stack Developer",
    description:
      "Enterprise web, mobile & GenAI applications. React · Next.js · FastAPI · NestJS · Flutter · GCP.",
    image: SITE.url + "assets/images/Sohaib-Hero-opt.jpg",
    creator: SITE.twitterHandle
  },

  structuredData: {
    "@context": "https://schema.org",
    "@type": "Person",
    name: P.personal?.name || "Sohaib Khan",
    givenName: "Sohaib",
    familyName: "Khan",
    jobTitle: P.personal?.title || "Full-Stack Developer",
    description:
      P.personal?.bio ||
      "Full-Stack Developer building enterprise web, mobile and AI/GenAI applications.",
    url: SITE.url,
    image: SITE.url + "assets/images/Sohaib-Hero-opt.jpg",
    email: P.contact?.email || "sohaib.akhund209@gmail.com",
    telephone: P.contact?.phone || "+966538038296",
    address: {
      "@type": "PostalAddress",
      addressLocality: P.contact?.location?.city || "Makkah",
      addressCountry: "Saudi Arabia"
    },
    sameAs: [
      P.social?.github || "https://github.com/sohaibkhan209",
      P.social?.linkedin || "https://linkedin.com/in/sohaibkhan209"
    ],
    knowsLanguage: (P.languages || []).map((l) => l.name),
    knowsAbout: [
      "Full-Stack Development", "TypeScript", "JavaScript", "React", "Next.js",
      "Python", "FastAPI", "NestJS", "Node.js", "REST APIs", "Microservices",
      "JWT Authentication", "Role-Based Access Control",
      "Generative AI", "LLM API Integration", "Retrieval-Augmented Generation",
      "Vector Databases", "Agentic AI Workflows", "Machine Learning",
      "Flutter", "Dart", "React Native", "iOS Development", "Android Development",
      "Docker", "CI/CD", "Google Cloud Platform", "PostgreSQL", "Redis", "Firebase"
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Engineering & Technology (UET), Peshawar",
      description: "BSc Computer Science, 2020–2024"
    },
    worksFor: {
      "@type": "Organization",
      name: P.personal?.company || "Vision Solutions",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Makkah",
        addressCountry: "Saudi Arabia"
      }
    },
    seeks: {
      "@type": "Demand",
      name: "Full-Stack, Mobile and AI Engineering roles in Saudi Arabia"
    }
  }
};

/* -------------------------------------------------------------------------
   Injection
------------------------------------------------------------------------- */

function setMeta(name, content, attributeType = "name") {
  if (!content) return;
  let meta = document.querySelector(`meta[${attributeType}="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attributeType, name);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function setLink(rel, href) {
  let link = document.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement("link");
    link.rel = rel;
    document.head.appendChild(link);
  }
  link.href = href;
}

function injectSEO() {
  // Basic
  setMeta("description", SEO_CONFIG.description);
  setMeta("keywords", SEO_CONFIG.keywords);
  setMeta("author", SEO_CONFIG.author);
  setMeta("robots", "index, follow, max-image-preview:large, max-snippet:-1");
  setMeta("googlebot", "index, follow");
  setMeta("language", "English");

  setLink("canonical", SITE.url);

  // Open Graph
  setMeta("og:title", SEO_CONFIG.og.title, "property");
  setMeta("og:description", SEO_CONFIG.og.description, "property");
  setMeta("og:type", SEO_CONFIG.og.type, "property");
  setMeta("og:url", SEO_CONFIG.og.url, "property");
  setMeta("og:image", SEO_CONFIG.og.image, "property");
  setMeta("og:image:alt", "Sohaib Khan — Full-Stack Developer", "property");
  setMeta("og:site_name", SEO_CONFIG.og.siteName, "property");
  setMeta("og:locale", "en_US", "property");
  setMeta("profile:first_name", "Sohaib", "property");
  setMeta("profile:last_name", "Khan", "property");

  // Twitter
  setMeta("twitter:card", SEO_CONFIG.twitter.card);
  setMeta("twitter:title", SEO_CONFIG.twitter.title);
  setMeta("twitter:description", SEO_CONFIG.twitter.description);
  setMeta("twitter:image", SEO_CONFIG.twitter.image);
  setMeta("twitter:creator", SEO_CONFIG.twitter.creator);

  // Theme
  setMeta("theme-color", SITE.themeColor);
  setMeta("msapplication-TileColor", SITE.themeColor);

  // Structured data
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(SEO_CONFIG.structuredData);
  document.head.appendChild(script);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", injectSEO);
} else {
  injectSEO();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SEO_CONFIG, injectSEO };
}
