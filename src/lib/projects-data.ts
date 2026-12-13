export interface ProjectImage {
  url: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  niche: string;
  impact: string;
  period: string;
  description: string;
  role: string;
  highlights: string[];
  tags: string[];
  links: { live: string; github: string };
  image: string;
  gallery: ProjectImage[];
  team_members?: string[];
  reportUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'sec-admission-portal',
    title: 'SEC Admission Portal',
    niche: 'University Admission System',
    impact: 'Maintained across 2 admission cycles with zero downtime.',
    period: 'Live Production',
    description:
      'Undergraduate admission platform for Sylhet Engineering College handling applications, OTP verification, SSLCommerz payments, admit cards, and exam seat planning.',
    role: 'Designed the UI in Figma and built the full Next.js, MySQL/Prisma, and Docker CI/CD stack. Managed security and production uptime across two admission cycles.',
    highlights: [
      'Multi-step application with SMS/Email OTP and Cloudflare Turnstile',
      'SSLCommerz payment integration with idempotent webhooks',
      'Role-based admin panel with 2FA, IP tracking, and bulk SMS',
      'Automated roll assignment and ZIP seat-plan generation',
    ],
    tags: ['Next.js', 'TypeScript', 'MySQL', 'Prisma', 'SSLCommerz', 'Docker'],
    links: {
      live: 'https://admission.sec.ac.bd/',
      github: 'https://github.com/cslomarfaruk/admission.sec.ac.bd',
    },
    image: '/admission.sec.ac.bd/LandingPage.png',
    gallery: [
      { url: '/admission.sec.ac.bd/admin-stats.png', description: 'Admin overview & stats' },
      { url: '/admission.sec.ac.bd/admin-profile-rbac.png', description: 'Role-based access & 2FA' },
      { url: '/admission.sec.ac.bd/seat-plan-gen.png', description: 'Exam seat plan generator' },
      { url: '/admission.sec.ac.bd/payment-page.png', description: 'SSLCommerz payment flow' },
      { url: '/admission.sec.ac.bd/student-issues.png', description: 'Student support tickets' },
      { url: '/admission.sec.ac.bd/ip-tracker.png', description: 'IP tracking & bot protection' },
    ],
  },
  {
    slug: 'impex-eco-tech',
    title: 'Impex Eco Tech',
    niche: 'Corporate Catalog & ERP',
    impact: 'Live bilingual catalog across 8 sectors, with custom ERP software in development.',
    period: 'Live & Ongoing ERP',
    description:
      'Official website for Impex Eco Tech Limited with an English/Bengali product catalog across 8 industrial sectors, quote requests, and ongoing custom ERP software.',
    role: 'Built and launched the live site (www.impexecotech.com) and currently developing the company ERP for inventory, orders, and internal workflows on Linux VPS.',
    highlights: [
      'Bilingual English and Bengali product catalog across 8 sectors',
      'Product detail pages with image galleries and WhatsApp/quote flows',
      'Custom ERP modules for inventory and order tracking (in progress)',
      'Hosted and managed on Linux VPS',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'ERP', 'Linux VPS'],
    links: { live: 'https://www.impexecotech.com', github: '#' },
    image: '/impexecotech.com/hero_section.png',
    gallery: [
      { url: '/impexecotech.com/hero_section.png', description: 'Bilingual hero & sector overview' },
      { url: '/impexecotech.com/product_category.png', description: '8 industrial product categories' },
      { url: '/impexecotech.com/product_page.png', description: 'Product details & quote request' },
    ],
  },
  {
    slug: 'greenway-academy',
    title: 'Greenway Academy',
    niche: 'Education Platform',
    impact: 'Live education platform with Qualifi UK diploma pathways and online student applications.',
    period: 'Live & Ongoing',
    description:
      'Web platform for Greenway Academy in Sylhet featuring Qualifi UK diploma pathways, course pages, online student applications, and inquiry workflows.',
    role: 'Designing, building, and maintaining the live website (greenway-academy.com) with course pathways, application forms, dark/light mode, and ongoing feature updates.',
    highlights: [
      'Qualifi UK Level 3–7 diploma and university progression pages',
      'Online student application and general inquiry forms with programme selection',
      'Light and dark theme support with WhatsApp quick contact',
      'Ongoing updates for intakes, courses, and campus announcements',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    links: { live: 'https://greenway-academy.com', github: '#' },
    image: '/greenway-academy.com/hero_section.png',
    gallery: [
      { url: '/greenway-academy.com/hero_section.png', description: 'Homepage hero & Qualifi pathways' },
      { url: '/greenway-academy.com/qualifi.png', description: 'Qualifi UK diploma progression page' },
      { url: '/greenway-academy.com/faculty.png', description: 'Founder message & academy overview' },
      { url: '/greenway-academy.com/contact_page.png', description: 'Online application & campus map' },
    ],
  },
  {
    slug: 'hive-social-media',
    title: 'Hive Social Media',
    niche: 'Real-Time Social App',
    impact: 'Real-time chat, live feeds, and multiplayer games in one app.',
    period: 'Live Demo',
    description:
      'A real-time social web app with live post updates, friend requests, group chat, and built-in multiplayer games like Connect 4 and 9x9 Ultimate Tic-Tac-Toe.',
    role: 'Built the real-time feed, friend system, Firebase security rules, instant messaging, and multiplayer game sync.',
    highlights: [
      'Live post feed with comments, nested replies, and light/dark mode',
      'Friend requests, user timelines, and guest demo login',
      'Real-time 1-on-1 and group chat with message editing',
      'Built-in multiplayer Connect 4 and 9x9 Ultimate Tic-Tac-Toe',
    ],
    tags: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    links: { live: 'https://hive.devcsl.tech/', github: 'https://github.com/cslomarfaruk/hive' },
    image: '/hive/homepage-hive-with-all-the-public-post-and-all-menue-just-like-facebook.png',
    gallery: [
      { url: '/hive/hive-home.png', description: 'Main social feed' },
      { url: '/hive/hive-chat.png', description: 'Real-time messaging & group chat' },
      { url: '/hive/hive-profile.png', description: 'User profile & timeline' },
      { url: '/hive/hive-games.png', description: 'Multiplayer games hub' },
    ],
  },
  {
    slug: 'certichain',
    title: 'CertiChain',
    niche: 'Blockchain / ZK-Proofs',
    impact: 'Final year thesis — certificate verification using zero-knowledge proofs and face recognition.',
    period: 'Thesis (2026)',
    description:
      'A blockchain certificate issuing and verification platform built for my final year thesis. Uses zero-knowledge proofs to verify credentials without exposing private student data, plus face recognition for identity checks.',
    role: 'Full-stack developer for the web app, smart contract integration, ZK-proof flow, face verification, role-based access, and deployment.',
    team_members: ['Md. Omar Faruk', 'Labib Al Faisal', 'Jarin Siddiqua'],
    reportUrl: '/certichain/CertiChain_Thesis_Report.pdf',
    highlights: [
      'On-chain certificate hashes for tamper-proof verification',
      'Public ZK-proof verification without exposing private records',
      'Face recognition check to confirm the certificate holder',
      'Student portal with download limits and revocation requests',
    ],
    tags: ['Next.js', 'TypeScript', 'Blockchain', 'ZK-Proofs', 'Prisma'],
    links: { live: 'https://c.devcsl.tech', github: '#' },
    image: '/certichain/landing_page.png',
    gallery: [
      { url: '/certichain/public_verifier_page.png', description: 'Public certificate verifier' },
      { url: '/certichain/zk_proof_verification(public).png', description: 'Zero-knowledge proof check' },
      { url: '/certichain/face_verification_for_certificate_verification.png', description: 'Face verification step' },
      { url: '/certichain/stdent_dashboard(after_login).png', description: 'Student dashboard' },
    ],
  },
  {
    slug: 'detect-vehicle-ai',
    title: 'Detect Vehicle AI',
    niche: 'Computer Vision / AI',
    impact: 'Real-time WebSocket vehicle detection across 11+ vehicle classes.',
    period: 'Live Demo',
    description:
      'A computer vision web app that detects and classifies vehicles in live camera streams, uploaded photos, and videos — with object tracking and speed estimation.',
    role: 'Built the FastAPI + YOLOv8/ONNX backend and the Next.js frontend with live WebSocket streaming, Docker setup, and Cloudflare Turnstile.',
    highlights: [
      'Live webcam and screen-share inference over WebSockets',
      'YOLOv8 ONNX optimization across 11+ vehicle classes',
      'Photo labeling and downloadable annotated video output',
      'Containerized FastAPI + Next.js deployment',
    ],
    tags: ['Next.js', 'FastAPI', 'YOLOv8', 'ONNX', 'WebSockets', 'Docker'],
    links: { live: 'https://vehicle.devcsl.tech', github: 'https://github.com/cslomarfaruk/detect-vehicle-ai' },
    image: '/vehicle/landing-page.png',
    gallery: [
      { url: '/vehicle/vehicle-live.png', description: 'Live stream vehicle detection' },
      { url: '/vehicle/vehicle-upload.png', description: 'Static image detection' },
      { url: '/vehicle/vehicle-video.png', description: 'Annotated video processing' },
    ],
  },
  {
    slug: 'managemed-v2',
    title: 'ManageMed V2',
    niche: 'Healthcare SaaS',
    impact: 'Type-safe medical platform with scheduling and clinic discovery.',
    period: 'In Progress',
    description:
      'A healthcare web app built to connect patients with clinics and doctors, featuring appointment booking, a Bangladesh clinic directory, and a clean mobile-first UI.',
    role: 'Designed and built the Next.js frontend, clinic directory, and accessible UI components using shadcn/ui and Tailwind CSS.',
    highlights: [
      'Clinic and hospital directory across Bangladesh',
      'Appointment scheduling and early-access demo booking',
      'Accessible shadcn/ui component system in TypeScript',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
    links: {
      live: 'https://managemed.vercel.app/',
      github: 'https://github.com/cslomarfaruk/medicare-bd',
    },
    image: '/managemed/managemed-landing-page.png',
    gallery: [
      { url: '/managemed/one-platform-for-every-workflow.png', description: 'Clinic & patient workflows' },
      { url: '/managemed/Where clinics in Bangladesh.png', description: 'Bangladesh clinic directory' },
      { url: '/managemed/pricing-section.png', description: 'Clinic pricing plans' },
    ],
  },
  {
    slug: 'ultimate-ttt',
    title: 'Ultimate 9x9 Tic-Tac-Toe',
    niche: 'Browser Game / AI',
    impact: 'Nested 9x9 board state logic with a smart AI opponent.',
    period: 'Completed',
    description:
      'A strategic 9x9 version of Tic-Tac-Toe where winning small boards wins the larger grid. Supports both local two-player matches and an AI opponent.',
    role: 'Implemented the recursive 9x9 board logic, valid-move highlighting, AI opponent, and responsive UI.',
    highlights: [
      'Nested 9x9 grid rules with valid-move highlighting',
      'AI opponent and local two-player mode',
      'Custom game settings and score tracking',
    ],
    tags: ['Next.js', 'React', 'Tailwind CSS'],
    links: {
      live: 'https://advanched-ttt.vercel.app/',
      github: 'https://github.com/cslomarfaruk/advanched-9x9--tic-tak-toe-gameplay-with-ai-or-friends',
    },
    image: '/uttt/tik-tac-toe-game-page.png',
    gallery: [
      { url: '/uttt/tik-tac-toe-game-page.png', description: '9x9 gameplay board' },
      { url: '/uttt/ttt-game-settings-page.png', description: 'Game mode & AI settings' },
    ],
  },
];
