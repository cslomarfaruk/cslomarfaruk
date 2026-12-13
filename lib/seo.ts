// lib/seo.ts — Structured JSON-LD Schema Generator

const SITE_URL = "https://devcsl.tech";
const PERSON_ID = `${SITE_URL}/#person`;
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const WEBPAGE_ID = `${SITE_URL}/#webpage`;

function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Omar Faruk",
    additionalName: "cslomarfaruk",
    jobTitle: "Full-Stack Software & DevOps Engineer",
    url: SITE_URL,
    image: `${SITE_URL}/logo.png`,
    description:
      "Omar Faruk is a Full-Stack Software & DevOps Engineer (B.Sc. in CSE, Sylhet Engineering College, SUST-affiliated) with 3+ years of experience shipping production platforms, real-time AI/computer vision pipelines, zero-knowledge blockchain verification systems (ICCIT 2026), and hardened cloud infrastructure.",
    sameAs: [
      "https://github.com/cslomarfaruk",
      "https://www.linkedin.com/in/csl-omarfaruk/",
      "https://www.facebook.com/cslomarfaruk1/",
      "https://twitter.com/cslomarfaruk",
    ],
    knowsAbout: [
      "Full-Stack Web Engineering",
      "SaaS Architecture",
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "DevOps & Linux Infrastructure",
      "Docker & CI/CD Pipelines",
      "Cloudflare WAF & Turnstile",
      "Database Architecture (MySQL, PostgreSQL, Firebase)",
      "REST API & Webhook Design",
      "Computer Vision (YOLOv8, ONNX, FastAPI)",
      "Blockchain & Zero-Knowledge Proofs",
      "Technical Mentorship",
    ],
    hasOccupation: [
      {
        "@type": "Occupation",
        name: "Full-Stack Software Engineer",
        occupationLocation: { "@type": "Country", name: "Bangladesh" },
        description:
          "Designs, engineers, and deploys production-grade web platforms, institutional portals, SaaS dashboards, and AI-enabled applications.",
        skills:
          "Next.js, React, TypeScript, Node.js, FastAPI, PostgreSQL, MySQL, Docker, Linux, CI/CD",
        experienceRequirements: "3+ years",
      },
      {
        "@type": "Occupation",
        name: "Technical Mentor",
        description:
          "Guides computer science students and junior engineers on system architecture, code quality, research implementations, and production deployment.",
        skills:
          "System Architecture, Code Review, Research Implementation, Technical Writing",
      },
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Sylhet Engineering College",
      department: "Computer Science & Engineering",
    },
  };
}

function professionalServiceSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: "DEV.CSL",
    alternateName: ["DEV CSL", "DEV CSL Tech", "devcsl", "Omar Faruk Engineering"],
    founder: { "@id": PERSON_ID },
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
      width: 512,
      height: 512,
      caption: "DEV.CSL Logo",
    },
    image: `${SITE_URL}/logo.png`,
    email: "omar@devcsl.tech",
    telephone: "+8801839467728",
    description:
      "DEV.CSL is the software engineering studio of Omar Faruk — delivering production SaaS platforms, institutional portals, AI/computer vision systems, and resilient cloud infrastructure for startups and organizations worldwide.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "BD",
    },
    areaServed: "Worldwide",
    priceRange: "$$",
    serviceType: [
      "Full-Stack SaaS & Web Application Development",
      "Institutional & Enterprise Portal Engineering",
      "Role-Based Admin Dashboards & Payment Integration",
      "Cloud Infrastructure, DevOps & Workflow Automation",
      "Technical Mentorship & Architecture Review",
    ],
    hasOfferCatalog: { "@id": `${SITE_URL}/#offers` },
    sameAs: [
      "https://github.com/cslomarfaruk",
      "https://www.linkedin.com/in/csl-omarfaruk/",
    ],
  };
}

function courseSchema() {
  return {
    "@type": "Course",
    "@id": `${SITE_URL}/#mentorship`,
    name: "Technical & Research Mentorship by Omar Faruk",
    description:
      "Structured technical mentorship for computer science students and emerging engineers covering system architecture, full-stack execution, research prototypes, and production deployment.",
    provider: { "@id": ORG_ID },
    instructor: { "@id": PERSON_ID },
    courseMode: "Online",
    isAccessibleForFree: false,
    inLanguage: ["en", "bn"],
    teaches: [
      "Full-Stack Web Engineering",
      "System Architecture & Database Modeling",
      "Production Deployment & DevOps",
      "Code Review & Security Hardening",
      "Research & Capstone Implementation",
    ],
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "Student",
      audienceType:
        "Computer Science students, researchers, and aspiring software engineers",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: "Flexible scheduling",
    },
  };
}

function offerCatalogSchema() {
  return {
    "@type": "OfferCatalog",
    "@id": `${SITE_URL}/#offers`,
    name: "DEV.CSL Engineering Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Full-Stack SaaS & Web Platform Engineering",
          description:
            "End-to-end architecture and development of scalable web applications, portals, and SaaS products with Next.js, React, and TypeScript.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Admin Consoles & RBAC Systems",
          description:
            "Secure role-based dashboards, analytics, reporting pipelines, and idempotent payment gateway integrations.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "DevOps, Cloud Deployment & Automation",
          description:
            "Automated CI/CD pipelines, containerized infrastructure, edge security hardening, and workflow automation.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Technical & Research Mentorship",
          description:
            "1:1 architecture guidance, code reviews, and deployment mentorship for students and researchers.",
        },
      },
    ],
  };
}

function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "DEV.CSL — Omar Faruk",
    description:
      "Portfolio, production case studies, and engineering services of Omar Faruk.",
    publisher: { "@id": ORG_ID },
    inLanguage: ["en-US", "bn-BD"],
  };
}

function webpageSchema() {
  return {
    "@type": "WebPage",
    "@id": WEBPAGE_ID,
    url: SITE_URL,
    name: "Omar Faruk — Full-Stack Software & DevOps Engineer | DEV.CSL",
    description:
      "Full-stack software engineer with 3+ years of experience shipping production platforms, AI/CV pipelines, blockchain verification research (ICCIT 2026), and cloud infrastructure.",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    breadcrumb: { "@id": `${SITE_URL}/#breadcrumb` },
  };
}

function breadcrumbSchema() {
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}/#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
    ],
  };
}

function navigationSchema() {
  return {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#sitelinks`,
    name: "DEV.CSL Navigation",
    itemListElement: [
      {
        "@type": "SiteNavigationElement",
        position: 1,
        name: "Services",
        url: `${SITE_URL}/#services`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 2,
        name: "Student & Research Hub",
        url: `${SITE_URL}/#students`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 3,
        name: "Projects",
        url: `${SITE_URL}/#projects`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 4,
        name: "Education",
        url: `${SITE_URL}/#education`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 5,
        name: "Contact",
        url: `${SITE_URL}/#contact`,
      },
    ],
  };
}

/**
 * Generates the complete JSON-LD structured data for the homepage.
 */
export function generatePageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema(),
      professionalServiceSchema(),
      courseSchema(),
      offerCatalogSchema(),
      websiteSchema(),
      webpageSchema(),
      breadcrumbSchema(),
      navigationSchema(),
    ],
  };
}
