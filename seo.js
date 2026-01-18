/**
 * SEO Configuration for Sohaib Khan Portfolio
 * This file handles meta tags, Open Graph, Twitter Cards, and Structured Data
 */

const SEO_CONFIG = {
  // Basic Meta
  title: "Sohaib Khan - Flutter Developer | Mobile App Development Expert",
  description: "Flutter Developer with 3+ years of experience building scalable mobile applications for Android and iOS. Expertise in Flutter, Dart, Firebase, REST APIs. Based in Riyadh, Saudi Arabia. Open to opportunities.",
  keywords: "Flutter Developer, Mobile App Developer, Android Developer, iOS Developer, Dart, Firebase, REST APIs, Sohaib Khan, Cross-Platform Development, Mobile Applications, Saudi Arabia, Riyadh",
  author: "Sohaib Khan",
  
  // Open Graph (Facebook, LinkedIn)
  og: {
    title: "Sohaib Khan - Flutter Developer",
    description: "Experienced Flutter Developer specializing in scalable mobile applications. 3+ years building production-ready Android & iOS apps.",
    type: "website",
    url: "https://sohaibkhan.dev", // Update with actual domain
    image: "assets/images/Sohaib-Hero.jpg",
    siteName: "Sohaib Khan Portfolio"
  },
  
  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Sohaib Khan - Flutter Developer",
    description: "Flutter Developer with 3+ years of experience. Building scalable mobile apps for Android & iOS.",
    image: "assets/images/Sohaib-Hero.jpg",
    creator: "@sohaibkhan209" // Update with actual Twitter handle
  },
  
  // Structured Data (JSON-LD)
  structuredData: {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Sohaib Khan",
    "jobTitle": "Flutter Developer",
    "description": "Flutter Developer with 3+ years of experience building scalable mobile applications for Android and iOS.",
    "url": "https://sohaibkhan.dev",
    "image": "assets/images/Sohaib-Hero.jpg",
    "email": "sohaib.akhund209@gmail.com",
    "telephone": "+966538038296",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Riyadh",
      "addressCountry": "Saudi Arabia"
    },
    "sameAs": [
      "https://github.com/sohaibkhan209",
      "https://linkedin.com/in/sohaibkhan209"
    ],
    "knowsAbout": [
      "Flutter",
      "Dart",
      "Firebase",
      "Mobile App Development",
      "Android Development",
      "iOS Development",
      "REST APIs",
      "Python",
      "Machine Learning"
    ],
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "UET Peshawar",
      "description": "B.S. in Computer Science"
    },
    "worksFor": {
      "@type": "Organization",
      "name": "Cloud Business Company",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Riyadh",
        "addressCountry": "Saudi Arabia"
      }
    }
  }
};

// Function to inject all SEO meta tags
function injectSEO() {
  const head = document.head;
  
  // Basic Meta Tags
  setMeta("description", SEO_CONFIG.description);
  setMeta("keywords", SEO_CONFIG.keywords);
  setMeta("author", SEO_CONFIG.author);
  setMeta("robots", "index, follow");
  setMeta("language", "English");
  setMeta("revisit-after", "7 days");
  
  // Canonical URL
  const canonical = document.createElement("link");
  canonical.rel = "canonical";
  canonical.href = SEO_CONFIG.og.url;
  head.appendChild(canonical);
  
  // Open Graph Meta Tags
  setMeta("og:title", SEO_CONFIG.og.title, "property");
  setMeta("og:description", SEO_CONFIG.og.description, "property");
  setMeta("og:type", SEO_CONFIG.og.type, "property");
  setMeta("og:url", SEO_CONFIG.og.url, "property");
  setMeta("og:image", SEO_CONFIG.og.image, "property");
  setMeta("og:site_name", SEO_CONFIG.og.siteName, "property");
  setMeta("og:locale", "en_US", "property");
  
  // Twitter Card Meta Tags
  setMeta("twitter:card", SEO_CONFIG.twitter.card);
  setMeta("twitter:title", SEO_CONFIG.twitter.title);
  setMeta("twitter:description", SEO_CONFIG.twitter.description);
  setMeta("twitter:image", SEO_CONFIG.twitter.image);
  setMeta("twitter:creator", SEO_CONFIG.twitter.creator);
  
  // Structured Data (JSON-LD)
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(SEO_CONFIG.structuredData, null, 2);
  head.appendChild(script);
  
  // Additional SEO enhancements
  setMeta("theme-color", "#08090A");
  setMeta("msapplication-TileColor", "#08090A");
  
  console.log("✅ SEO meta tags injected successfully");
}

// Helper function to create/update meta tags
function setMeta(name, content, attributeType = "name") {
  let meta = document.querySelector(`meta[${attributeType}="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attributeType, name);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

// Auto-inject SEO when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", injectSEO);
} else {
  injectSEO();
}

// Export for potential module usage
if (typeof module !== "undefined" && module.exports) {
  module.exports = { SEO_CONFIG, injectSEO };
}
