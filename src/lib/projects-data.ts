export interface ProjectImage {
  url: string;
  description: string;
}

export interface ProjectTranslation {
  niche: string;
  period: string;
  impact: string;
  description: string;
  role: string;
  highlights: string[];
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
  bn?: ProjectTranslation;
}

export const PROJECTS: Project[] = [
  {
    slug: 'impex-management-system', title: 'Impex Eco Tech Management System', niche: 'Company Management System', impact: 'One system for purchasing, stock, factory, sales, accounts and staff.', period: 'Client Project', description: 'I built a management system for Impex Eco Tech. It is a big system. Purchasing, inventory, manufacturing, sales, accounting, employees and payroll are all in one place. Many people use it, so it has roles and access control. There are 9 roles. Each role has its own permissions by module. Admin can edit permissions, see audit logs and active sessions, and approve high value orders. Demo: https://ecotechmanagement-gamma.vercel.app Demo credentials are available on request.', role: 'I built the full system alone. Frontend, backend, database and deployment.', highlights: ['Purchasing, inventory, manufacturing, sales, accounting and payroll in one system', '9 roles with access control by module', 'Approvals, audit logs and active session control', 'Live demo available; credentials on request'], tags: ['Next.js', 'TypeScript', 'ERP', 'RBAC', 'Docker'], links: { live: 'https://ecotechmanagement-gamma.vercel.app', github: 'https://github.com/cslomarfaruk/impex-ecotech-case-study' },
    image: '/impex-management-system/dashboard.png',
    gallery: [
      { url: '/impex-management-system/dashboard.png', description: 'Executive Dashboard' },
      { url: '/impex-management-system/roles-access.png', description: 'User Roles & Access Rules (9 roles)' },
      { url: '/impex-management-system/inventory.png', description: 'Warehouse Stock Ledger & Reorder Alerts' },
      { url: '/impex-management-system/accounting-payroll.png', description: 'Accounting & Finance Overview' },
      { url: '/impex-management-system/payroll.png', description: 'Staff & Monthly Payroll' },
      { url: '/impex-management-system/manufacturing.png', description: 'Production Batches & Floor Control' },
      { url: '/impex-management-system/purchasing.png', description: 'Purchases & Warehouse Receipts' },
      { url: '/impex-management-system/sales.png', description: 'Sales & Invoices' },
    ]
  }, {
    slug: 'sec-admission-portal',
    title: 'SEC Admission Portal',
    niche: 'University Admission System',
    impact: 'Live in production since 2024 for Sylhet Engineering College.',
    period: '2024 · Sample-data demo',
    description:
      'Undergraduate admission platform for Sylhet Engineering College handling applications, OTP verification, SSLCommerz payments, admit cards, and exam seat planning.',
    role: 'Designed the UI in Figma and built the full Next.js, MySQL/Prisma, and Docker CI/CD stack. Managed security and production uptime since 2024.',
    highlights: [
      'Multi-step application with SMS/Email OTP and Cloudflare Turnstile',
      'SSLCommerz payment integration with idempotent webhooks',
      'Role-based admin panel with 2FA, IP tracking, and bulk SMS',
      'Automated roll assignment and ZIP seat-plan generation',
    ],
    tags: ['Next.js', 'TypeScript', 'MySQL', 'Prisma', 'SSLCommerz', 'Docker'],
    links: {
      live: 'https://demo-sec-admission.vercel.app/',
      github: '#',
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
    bn: {
      niche: 'বিশ্ববিদ্যালয় ভর্তি সিস্টেম',
      period: '২০২৪ থেকে লাইভ',
      impact: '২০২৪ সাল থেকে সিলেট ইঞ্জিনিয়ারিং কলেজে লাইভ চলছে।',
      description:
        'সিলেট ইঞ্জিনিয়ারিং কলেজের স্নাতক ভর্তি প্ল্যাটফর্ম — আবেদন, OTP ভেরিফিকেশন, SSLCommerz পেমেন্ট, অ্যাডমিট কার্ড এবং পরীক্ষার আসন বিন্যাস।',
      role: 'Figma-তে ডিজাইন থেকে শুরু করে Next.js, MySQL/Prisma এবং Docker CI/CD সহ পুরো সিস্টেম তৈরি ও ২০২৪ থেকে রক্ষণাবেক্ষণ করছি।',
      highlights: [
        'SMS/ইমেইল OTP এবং Cloudflare Turnstile সহ আবেদন ফর্ম',
        'SSLCommerz পেমেন্ট গেটওয়ে এবং নিরাপদ ওয়েবকুক',
        '2FA, IP ট্র্যাকিং এবং বাল্ক SMS সহ রোল-বেজড অ্যাডমিন প্যানেল',
        'স্বয়ংক্রিয় রোল নম্বর ও ZIP সিট-প্ল্যান তৈরি',
      ],
    },
  },
  {
    slug: 'impex-eco-tech',
    title: 'Impex Eco Tech',
    niche: 'Company Website and Product Catalog',
    impact: 'Live company website. Products in English and Bangla across 8 sectors.',
    period: 'Live',
    description:
      'Company website for Impex Eco Tech. Product catalog in English and Bangla across 8 sectors. Customers can see products and ask for a quote.',
    role: 'I built the company website and product catalog. I also handle deployment and updates.',
    highlights: [
      'Bilingual English and Bengali product catalog across 8 sectors',
      'Product detail pages with image galleries and WhatsApp/quote flows',

      'Hosted and managed on Linux VPS',
    ],

    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Bilingual', 'Catalog'], links: { live: 'https://www.impexecotech.com', github: '#' },
    image: '/impexecotech.com/hero_section.png',
    gallery: [
      { url: '/impexecotech.com/hero_section.png', description: 'Bilingual hero & sector overview' },
      { url: '/impexecotech.com/product_category.png', description: '8 industrial product categories' },
      { url: '/impexecotech.com/product_page.png', description: 'Product details & quote request' },
    ],
    bn: {
      niche: 'কোম্পানি ওয়েবসাইট ও পণ্য ক্যাটালগ',
      period: 'লাইভ',
      impact: 'লাইভ কোম্পানি ওয়েবসাইট। ৮টি সেক্টরে ইংরেজি ও বাংলায় পণ্য।',
      description:
        'Impex Eco Tech Limited-এর অফিশিয়াল ওয়েবসাইট — ৮টি সেক্টরের ইংরেজি/বাংলা পণ্যের ক্যাটালগ, কোটেশন রিকোয়েস্ট।',
      role: 'লাইভ সাইট (www.impexecotech.com) তৈরি করেছি। ডিপ্লয়মেন্ট ও আপডেটও আমি দেখি।',
      highlights: [
        '৮টি সেক্টরে ইংরেজি ও বাংলা পণ্যের ক্যাটালগ',
        'ছবি গ্যালারি ও WhatsApp/কোটেশন রিকোয়েস্ট সুবিধা',
        'মোবাইলে ভালোভাবে চলে এমন পেজ',
        'Linux VPS সার্ভারে হোস্টেড ও পরিচালিত',
      ],
    },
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
    bn: {
      niche: 'এডুকেশন প্ল্যাটফর্ম',
      period: 'লাইভ ও চলমান',
      impact: 'Qualifi UK ডিপ্লোমা পাথওয়ে ও অনলাইন ভর্তি আবেদনসহ লাইভ প্ল্যাটফর্ম।',
      description:
        'সিলেটের Greenway Academy-র ওয়েব প্ল্যাটফর্ম — Qualifi UK ডিপ্লোমা পাথওয়ে, কোর্স পেজ, অনলাইন ভর্তি আবেদন এবং যোগাযোগ ব্যবস্থা।',
      role: 'লাইভ ওয়েবসাইট (greenway-academy.com) ডিজাইন, ডেভেলপমেন্ট এবং চলমান ফিচার আপডেটের কাজ করছি।',
      highlights: [
        'Qualifi UK লেভেল ৩–৭ ডিপ্লোমা ও ইউনিভার্সিটি প্রোগ্রেশন পেজ',
        'প্রোগ্রাম বাছাইসহ অনলাইন আবেদন ও সাধারণ জিজ্ঞাসা ফর্ম',
        'লাইট/ডার্ক থিম ও সরাসরি WhatsApp যোগাযোগ',
        'ইনটেক ও কোর্স সংক্রান্ত নিয়মিত আপডেট',
      ],
    },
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
    links: { live: 'https://hive.devcsl.tech', github: '#' },
    image: '/hive/homepage-hive-with-all-the-public-post-and-all-menue-just-like-facebook.png',
    gallery: [
      { url: '/hive/hive-home.png', description: 'Main social feed' },
      { url: '/hive/hive-chat.png', description: 'Real-time messaging & group chat' },
      { url: '/hive/hive-profile.png', description: 'User profile & timeline' },
      { url: '/hive/hive-games.png', description: 'Multiplayer games hub' },
    ],
    bn: {
      niche: 'রিয়েল-টাইম সোশ্যাল অ্যাপ',
      period: 'লাইভ ডেমো',
      impact: 'রিয়েল-টাইম চ্যাট, লাইভ ফিড এবং মাল্টিপ্লেয়ার গেম একই অ্যাপে।',
      description:
        'একটি রিয়েল-টাইম সোশ্যাল ওয়েব অ্যাপ — লাইভ পোস্ট, ফ্রেন্ড রিকোয়েস্ট, গ্রুপ চ্যাট এবং মাল্টিপ্লেয়ার Connect 4 ও 9x9 Tic-Tac-Toe গেম।',
      role: 'রিয়েল-টাইম ফিড, ফ্রেন্ড সিস্টেম, Firebase সিকিউরিটি রুলস, ইনস্ট্যান্ট মেসেজিং এবং গেম সিঙ্ক তৈরি করেছি।',
      highlights: [
        'কমেন্ট, রিপ্লাই এবং লাইট/ডার্ক মোডসহ লাইভ পোস্ট ফিড',
        'ফ্রেন্ড রিকোয়েস্ট, টাইমলাইন এবং গেস্ট ডেমো লগইন',
        'রিয়েল-টাইম ১-অন-১ এবং গ্রুপ চ্যাট',
        'মাল্টিপ্লেয়ার Connect 4 ও 9x9 Ultimate Tic-Tac-Toe',
      ],
    },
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
    bn: {
      niche: 'ব্লকচেইন / ZK-Proofs',
      period: 'থিসিস (২০২৬)',
      impact: 'ফাইনাল ইয়ার থিসিস — জিরো-নলেজ প্রুফ ও ফেস রিকগনিশন দিয়ে সার্টিফিকেট ভেরিফিকেশন।',
      description:
        'ফাইনাল ইয়ার থিসিসের জন্য তৈরি ব্লকচেইন সার্টিফিকেট ভেরিফিকেশন প্ল্যাটফর্ম। শিক্ষার্থীর ব্যক্তিগত তথ্য গোপন রেখেই ZK-Proof এবং ফেস রিকগনিশনের মাধ্যমে সার্টিফিকেট যাচাই করা যায়।',
      role: 'ওয়েব অ্যাপ, স্মার্ট কন্ট্র্যাক্ট ইন্টিগ্রেশন, ZK-Proof ফ্লো, ফেস ভেরিফিকেশন এবং ডিপ্লয়মেন্টের কাজ করেছি।',
      highlights: [
        'টেম্পার-প্রুফ ভেরিফিকেশনের জন্য অন-চেইন সার্টিফিকেট হ্যাশ',
        'ব্যক্তিগত তথ্য প্রকাশ না করেই পাবলিক ZK-Proof যাচাই',
        'সার্টিফিকেটধারীর পরিচয় নিশ্চিত করতে ফেস রিকগনিশন',
        'ডাউনলোড লিমিট ও রিভোক রিকোয়েস্টসহ স্টুডেন্ট পোর্টাল',
      ],
    },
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
    links: { live: 'https://vehicle.devcsl.tech', github: '#' },
    image: '/vehicle/landing-page.png',
    gallery: [
      { url: '/vehicle/vehicle-live.png', description: 'Live stream vehicle detection' },
      { url: '/vehicle/vehicle-upload.png', description: 'Static image detection' },
      { url: '/vehicle/vehicle-video.png', description: 'Annotated video processing' },
    ],
    bn: {
      niche: 'কম্পিউটার ভিশন / AI',
      period: 'লাইভ ডেমো',
      impact: 'WebSocket-এর মাধ্যমে রিয়েল-টাইমে ১১+ ধরনের যানবাহন শনাক্তকরণ।',
      description:
        'একটি কম্পিউটার ভিশন ওয়েব অ্যাপ যা লাইভ ক্যামেরা, ছবি এবং ভিডিও থেকে যানবাহন শনাক্ত করে এবং গতি অনুমান করে।',
      role: 'FastAPI + YOLOv8/ONNX ব্যাকএন্ড, Next.js WebSocket ফ্রন্টএন্ড এবং Docker ডিপ্লয়মেন্ট তৈরি করেছি।',
      highlights: [
        'WebSocket-এর মাধ্যমে লাইভ ওয়েবক্যাম ও স্ক্রিন-শেয়ার ডিটেকশন',
        '১১+ ধরনের যানবাহনের জন্য YOLOv8 ONNX অপ্টিমাইজেশন',
        'ছবি লেবেলিং এবং প্রসেস করা ভিডিও ডাউনলোডের সুবিধা',
        'কন্টেইনারাইজড FastAPI + Next.js ডিপ্লয়মেন্ট',
      ],
    },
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
    bn: {
      niche: 'ব্রাউজার গেম / AI',
      period: 'সম্পন্ন',
      impact: 'নেস্টেড 9x9 বোর্ড লজিক এবং স্মার্ট AI প্রতিপক্ষ।',
      description:
        'Tic-Tac-Toe-এর একটি কৌশলগত 9x9 সংস্করণ, যেখানে ছোট বোর্ড জিতে বড় বোর্ড জিততে হয়। লোকাল ২-প্লেয়ার এবং AI মোড রয়েছে।',
      role: '9x9 রিকার্সিভ বোর্ড লজিক, বৈধ চাল হাইলাইটিং, AI প্রতিপক্ষ এবং রেসপনসিভ UI তৈরি করেছি।',
      highlights: [
        'বৈধ চাল হাইলাইটিংসহ নেস্টেড 9x9 গ্রিড নিয়ম',
        'AI প্রতিপক্ষ এবং লোকাল ২-প্লেয়ার মোড',
        'কাস্টম গেম সেটিংস ও স্কোর ট্র্যাকিং',
      ],
    },
  },
  {
    slug: 'dna-health-cold-chain', title: 'DNA Health Cold Chain', niche: 'Hospital Pharmacy System', impact: 'Cold chain medicine dispatch with safety checks before sending.', period: 'Case Study', description: 'Hospital pharmacy cold chain dispatch. A nurse asks for medicine. The pharmacist checks the order. If patient, medicine, dose, strength and route match, the pharmacist can send it. If anything does not match, dispatch is blocked.', role: 'I built the full system alone. Frontend, backend, database and deployment.', highlights: ['Checks floor request, FHIR prescription and HL7 order together', 'RxNorm medicine and dose check', 'Only pharmacist can dispatch', 'Audit record after dispatch', 'Nurse alerts have no patient private data'], tags: ['React', 'TypeScript', 'PostgreSQL', 'Docker', 'FHIR'], links: { live: 'https://github.com/cslomarfaruk/dna-health-coldchain', github: 'https://github.com/cslomarfaruk/dna-health-coldchain' }, image: '/logo.png', gallery: []
  },
  {
    slug: 'managemed-v2',
    title: 'ManageMed V2',
    niche: 'Healthcare SaaS (Prototype)',
    impact: 'In-progress healthcare UI with scheduling and clinic discovery.',
    period: 'In Progress',
    description:
      'An in-progress healthcare web app designed to connect patients with clinics and doctors, featuring appointment booking and a Bangladesh clinic directory.',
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
    bn: {
      niche: 'হেলথকেয়ার SaaS (চলমান)',
      period: 'চলমান',
      impact: 'অ্যাপয়েন্টমেন্ট ও ক্লিনিক ডিরেক্টরিসহ চলমান হেলথকেয়ার প্রোটোটাইপ।',
      description:
        'রোগী ও ক্লিনিকের মধ্যে সংযোগ তৈরির জন্য নির্মিত একটি চলমান হেলথকেয়ার ওয়েব অ্যাপ — অ্যাপয়েন্টমেন্ট বুকিং ও বাংলাদেশের ক্লিনিক ডিরেক্টরি।',
      role: 'Next.js ফ্রন্টএন্ড, ক্লিনিক ডিরেক্টরি এবং shadcn/ui কম্পোনেন্ট সিস্টেম তৈরি করছি।',
      highlights: [
        'বাংলাদেশের ক্লিনিক ও হাসপাতালের ডিরেক্টরি',
        'অ্যাপয়েন্টমেন্ট শিডিউলিং ও ডেমো বুকিং',
        'TypeScript ও shadcn/ui ভিত্তিক অ্যাক্সেসিবল ইন্টারফেস',
      ],
    },
  },
];

