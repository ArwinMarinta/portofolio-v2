export type ProjectCategory =
  | "Professional"
  | "Freelance"
  | "Internship"
  | "Personal"
  | "Bootcamp";

export type ProjectPlatform =
  | "Web"
  | "Mobile"
  | "IoT"
  | "Web & Mobile"
  | "Web & IoT";

export type ProjectStatus =
  | "Completed"
  | "In Development"
  | "Active"
  | "Unspecified";

export interface Project {
  id: string;
  slug: string;
  name: string;
  category: ProjectCategory;
  platform: ProjectPlatform;
  status: ProjectStatus;
  role: string;
  company?: string;

  featured: boolean;

  description: string;
  overview: string;

  technologies: string[];
  features: string[];
  images: string[];

  thumbnail?: string;
  liveUrl?: string;
  repositoryUrl?: string;
}

export const projects: Project[] = [
  // ==================================================
  // PROFESSIONAL PROJECTS
  // ==================================================

  {
    id: "fms",
    slug: "fleet-management-system",
    name: "Fleet Management System",
    category: "Professional",
    platform: "Web & IoT",
    status: "Active",
    thumbnail: "/images/project/fms.png",
    role: "Co-Technology Lead & Full-stack Engineer",
    company: "Minergo Systems - Jobsite Borneo Indobara",
    featured: true,
    description:
      "A real-time fleet management system for monitoring and optimizing mining and hauling operations.",

    overview:
      "A centralized operational platform designed to monitor, manage, and optimize fleet and heavy equipment operations at mining sites. The system supports real-time tracking, hauling cycles, trip management, daily task assignments, and operational performance monitoring.",

    technologies: [
      // Programming Languages
      "JavaScript",
      "TypeScript",
      "Go",
      "PHP",

      // Frontend
      "React.js",
      "Tailwind CSS",
      "Redux",
      "SWR",

      // Backend
      "Node.js",
      "Express.js",

      // Database & Caching
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",

      // Object-Relational Mapping (ORM)
      "Sequelize",
      "Prisma",

      // Message Broker & Event Streaming
      "RabbitMQ",
      "Apache Kafka",

      // Real-time Communication
      "MQTT",
      "WebSocket",
      "Socket.IO",

      // IoT & Telematics Integration
      "Traccar",
      "MDVR",
      "CAN Bus",
      "AEBS",

      // Version Control
      "Git",
      "GitLab",

      // DevOps, Infrastructure & CI/CD
      "Docker",
      "Kubernetes",
      "Jenkins",

      // Monitoring & Observability
      "Grafana",
      "Sentry",
      "GlitchTip",

      // Load & Performance Testing
      "k6",
    ],

    features: [
      "Real-time fleet monitoring",
      "GPS tracking and telemetry",
      "Hauling cycle management",
      "Equipment trip management",
      "Daily task management",
      "Production monitoring",
      "Operational dashboard",
      "Geofence monitoring",
      "Device integration",
    ],

    images: [],
  },

  {
    id: "cms",
    slug: "ev-charging-management-system",
    name: "EV Charging Management System",
    category: "Professional",
    platform: "Web & IoT",
    status: "Active",
    thumbnail: "/images/project/Screenshot 2026-12-11 at 22.54.53.png",
    role: "Co-Technology Lead & Full-stack Engineer",
    company: "Minergo Systems - Jobsite Borneo Indobara",
    featured: true,
    description: "A real-time charging management platform for monitoring and optimizing electric vehicle charging operations.",
    overview:"An integrated charging management system designed to monitor charging station availability, manage charging sessions and reservations, estimate charging duration, and support electric vehicle operations through real-time device communication.",

    technologies: [
      // Programming Languages
      "JavaScript",
      "TypeScript",
      "Go",
      // Frontend
      "React.js",
      "Tailwind CSS",
      "Redux",
      "SWR",
      // Backend
      "Node.js",
      "Express.js",
      // Database & Caching
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      // Object-Relational Mapping (ORM)
      "Sequelize",
      // Message Broker & Event Streaming
      "RabbitMQ",
      "Apache Kafka",
      // Real-time Communication
      "MQTT",
      "WebSocket",
      "Socket.IO",
      // IoT & Telematics Integration
      "Traccar",
      "CAN Bus",
      // Version Control
      "Git",
      "GitLab",
      // DevOps, Infrastructure & CI/CD
      "Docker",
      "Kubernetes",
      "Jenkins",
      // Monitoring & Observability
      "Grafana",
      "Sentry",
      "GlitchTip",
      // Load & Performance Testing
      "k6",
    ],

    features: [
      "Real-time charging station monitoring",
      "Charging session management",
      "Charging reservation management",
      "Charging duration estimation",
      "Charging history",
      "Charging station recommendations",
      "Device telemetry monitoring",
      "Real-time device communication",
    ],

    images: [],
  },

  {
    id: "obu",
    slug: "on-board-unit",
    name: "On-Board Unit",
    category: "Professional",
    platform: "Web & Mobile",
    thumbnail: "/images/project/WhatsApp Image 2026-12-12 at 08.42.50.jpeg",
    status: "Active",
    role: "Co-Technology Lead & Backend Engineer",
    company: "Minergo Systems - Jobsite Borneo Indobara",
    featured: true,
    description: "An integrated on-board system supporting real-time mining vehicle operations and device communication.",
    overview:
      "An on-board operational system designed to connect mining vehicles with centralized fleet management services through real-time communication, GPS telemetry, driver workflows, and equipment monitoring.",

    technologies: [
      "React.js",
      "Express.js",
      "MQTT",
      "Redis",
    ],

    features: [
      "Real-time device communication",
      "GPS telemetry",
      "Driver check-in",
      "Equipment pairing",
      "Device health monitoring",
      "Pre-operational inspection",
      "Emergency notification",
      "Operational status monitoring",
    ],

    images: [],
  },

  {
    id: "driver-attendance",
    slug: "driver-attendance-system",
    name: "Driver Attendance System",
    category: "Professional",
    platform: "Web & Mobile",
    status: "Active",
    thumbnail: "/images/project/Screenshot 2026-12-10 at 12.40.45.png",
    role: "Co-Technology Lead & Backend Engineer",
    company: "Minergo Systems - Jobsite Borneo Indobara",

    featured: true,

    description:
      "An operational attendance system for managing driver shifts, safety assessments, and equipment pairing.",

    overview:
      "A driver attendance management system that integrates roster schedules, attendance validation, Fit to Work assessments, pre-operational inspections, and equipment pairing to support safe and efficient mining operations.",

    technologies: [
      "Flutter",
      "Express.js",
      "Redis",
      "MQTT",
    ],

    features: [
      "Driver check-in and check-out",
      "Roster and shift management",
      "Attendance validation",
      "Fit to Work assessment",
      "Pre-operational inspection (P2H)",
      "Equipment pairing",
      "Roster change requests",
      "Attendance reporting",
    ],

    images: [],
  },

  // ==================================================
  // FREELANCE PROJECTS
  // ==================================================

  {
    id: "kunjung-family",
    slug: "kunjung-family",
    name: "Kunjung Family",
    category: "Freelance",
    platform: "Web",
    status: "Unspecified",
    role: "Full-stack Developer",
    thumbnail: "/images/project/Screenshot 2026-12-11 at 22.54.03.png",
    featured: true,

    description:
      "An online villa booking platform for accommodations in Bandung, Indonesia.",

    overview:
      "A villa booking platform designed to simplify accommodation discovery and reservations. The platform provides villa information, booking packages, availability details, reservation submissions, and administrative booking management.",

    technologies: [
      "TypeScript",
      "Next.js",
      "Express.js",
      "PostgreSQL",
      "Tailwind CSS",
      "Xendit",
    ],

    features: [
      "Villa information and listings",
      "Accommodation packages",
      "Availability checking",
      "Online booking",
      "Payment integration",
      "Booking management dashboard",
      "Customer information management",
    ],

    images: [],
  },

  {
    id: "sentra-ki-itk",
    slug: "sentra-ki-itk",
    name: "Sentra KI ITK",
    category: "Freelance",
    platform: "Web",
    status: "Unspecified",
    thumbnail: "/images/project/screencapture-hki-itk-wynz-site-2025-06-17-02_10_31.png",
    role: "Frontend Developer",

    featured: true,

    description:
      "An intellectual property management information system for Institut Teknologi Kalimantan.",

    overview:
      "A frontend redevelopment of the Sentra Kekayaan Intelektual information system designed to improve usability, streamline intellectual property submissions, and support institutional intellectual property management.",

    technologies: [
      "TypeScript",
      "React.js",
      "Tailwind CSS",
      "Redux",
      "REST API",
    ],

    features: [
      "Intellectual property submissions",
      "Copyright application management",
      "Patent application management",
      "Trademark application management",
      "Industrial design submissions",
      "Application data management",
      "Responsive user interface",
    ],

    images: [],
  },

  // ==================================================
  // INTERNSHIP PROJECTS
  // ==================================================

  {
    id: "affiliate-onjourney",
    slug: "affiliate-onjourney",
    name: "Affiliate Onjourney",
    category: "Internship",
    platform: "Web",
    status: "Unspecified",
    thumbnail: "/images/project/Screenshot 2025-01-30 012302.jpg",
    role: "Full-stack Developer",
    company: "Onjourney",

    featured: true,

    description:
      "An affiliate management platform for promoting vehicle rental services and managing referral commissions.",

    overview:
      "An affiliate web application integrated with the Onjourney platform, designed to reward users with commissions for successfully promoting and referring vehicle rental services.",

    technologies: [
      "Python",
      "Django",
      "REST API",
    ],

    features: [
      "Affiliate dashboard",
      "Affiliate profile management",
      "Referral management",
      "Commission tracking",
      "Withdrawal management",
      "Bank account management",
      "User management",
      "Role-based access control",
    ],

    images: [],
  },

  {
    id: "karya-berdaya",
    slug: "karya-berdaya",
    name: "Karya Berdaya",
    category: "Internship",
    platform: "Web",
    status: "Unspecified",
    thumbnail: "/images/project/Screenshot 2025-02-03 173019.jpg",
    role: "Full-stack Developer",
    company: "Onjourney",

    featured: true,

    description:
      "An inclusive e-commerce platform empowering people with disabilities to sell handmade products online.",

    overview:
      "A digital marketplace designed to support people with disabilities in Bali by providing an online platform to showcase, promote, and sell handmade products to a wider audience.",

    technologies: [
      "Python",
      "Django",
      "REST API",
    ],

    features: [
      "Product catalog",
      "Product management",
      "Order management",
      "Customer management",
      "Sales reporting",
      "Administrative dashboard",
    ],

    images: [],
  },

  // ==================================================
  // PERSONAL PROJECTS
  // ==================================================

  {
    id: "rentcost",
    slug: "rentcost",
    name: "RentCost",
    category: "Personal",
    platform: "Mobile",
    status: "Unspecified",
    thumbnail: "/images/project/rentcost.png",
    role: "Mobile Developer",

    featured: true,

    description:
      "An online anime costume rental platform that simplifies costume discovery and rental bookings.",

    overview:
      "A personal web application designed to provide an online marketplace for anime costume rentals, allowing users to explore a wide selection of costumes, view product information, place orders, and rent costumes online.",

    technologies: [
      "NestJS",
      "Flutter",
      "Dart",
      "Bloc",
    ],

    features: [
      "Anime costume catalog",
      "Costume detail pages",
      "Costume discovery",
      "Rental booking",
      "Online order submission",
    ],

    images: [],
  },

  {
    id: "portfolio",
    slug: "personal-portfolio",
    name: "Personal Portfolio",
    category: "Personal",
    platform: "Web",
    status: "In Development",
    thumbnail: "/images/project/Screenshot 2026-12-11 at 22.54.03.png",
    role: "Frontend Developer",

    featured: false,

    description:
      "A personal portfolio website showcasing professional experience, technical expertise, and software development projects.",

    overview:
      "A modern personal portfolio website designed to present professional experience, technical skills, educational background, certifications, and software development projects through an interactive and responsive interface.",

    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "GSAP",
    ],

    features: [
      "Professional profile",
      "Career timeline",
      "Technical skills showcase",
      "Project showcase",
      "Education and certifications",
      "Interactive animations",
      "Responsive design",
      "Contact information",
    ],

    images: [],
  },

  // ==================================================
  // ACADEMIC & BOOTCAMP PROJECTS
  // ==================================================

  {
    id: "mooc",
    slug: "massive-open-online-course",
    name: "Massive Open Online Course",
    thumbnail: "/images/project/MOOC.svg",
    category: "Bootcamp",
    platform: "Web",
    status: "Unspecified",

    role: "Frontend Developer",
    company: "Binar Academy",

    featured: false,

    description:
      "A responsive online learning platform providing accessible video-based educational content.",

    overview:
      "An online learning application developed to provide users with access to educational videos and courses across multiple devices, supporting flexible and accessible learning experiences.",

    technologies: [
      "React.js",
      "Tailwind CSS",
      "Redux",
      "REST API",
    ],

    features: [
      "Online course catalog",
      "Video-based learning",
      "Course information",
      "Responsive interface",
      "Cross-device accessibility",
    ],

    images: [],
  },
  {
    id: "employee-attendance",
    slug: "employee-attendance",
    name: "Employee Attendance",
    category: "Personal",
    platform: "Mobile",
    status: "Unspecified",
    role: "Mobile Developer",
    thumbnail: "/images/project/Meraih.svg",
    featured: true,
    description:
      "A mobile employee attendance application supporting attendance recording and employee administrative activities.",
    overview:
      "A mobile application designed to simplify employee attendance recording, face-based attendance, leave requests, sick leave, permission requests, and access to salary information.",

    technologies: [
      "Flutter",
      "Dart",
      "Riverpod",
    ],
    features: [
      "Employee attendance",
      "Face-based attendance",
      "Leave requests",
      "Sick leave requests",
      "Permission requests",
      "Salary information",
      "Attendance history",
    ],

    images: [],
  },
];