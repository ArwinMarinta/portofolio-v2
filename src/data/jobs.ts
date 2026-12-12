export interface JobRole {
  id: string;
  title: string;
  period: string;
  employmentType: string;
  current: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface JobCompany {
  id: string;
  company: string;
  location: string;
  jobsite?: string;
  initials: string;
  logo?: string;
  roles: JobRole[];
  photos: {
    src: string;
    alt: string;
  }[];
}

export const jobs: JobCompany[] = [
  {
    id: "minergo-systems",
    company: "Minergo Systems",
    location: "Tanah Bumbu, South Kalimantan",
    jobsite: "PT Borneo Indobara",
    initials: "M",
    logo: "/images/minergo_systems_logo.jpeg",

    roles: [
      {
        id: "co-technology-lead",
        title: "Co-Technology Lead - Jobsite Borneo Indobara",
        period: "Apr 2026 — Present",
        employmentType: "Contract",
        current: true,

        description:
          "Coordinating technical development and maintaining real-time mining operational systems, including Fleet Management System and EV Charging Management System.",

        responsibilities: [
          "Develop and maintain real-time mining operational systems, including feature development, debugging, and system improvements.",

          "Coordinate development priorities and technical communication between developers, field teams, and stakeholders.",

          "Perform quality control to ensure system functionality, data accuracy, performance, and alignment with operational requirements.",

          "Conduct field testing and validation with operational users.",

          "Handle critical production issues through root cause analysis, troubleshooting, and system recovery.",

          "Represent the developer team in regular client progress meetings.",
        ],

        technologies: [],
      },
      {
        id: "fullstack-developer",
        title: "Fullstack Developer - Jobsite Borneo Indobara",
        period: "Jul 2025 — Mar 2026",
        employmentType: "Contract",
        current: false,

        description:
          "Developed and maintained real-time Fleet Management System and EV Charging Management System for mining operations.",

        responsibilities: [
          "Developed real-time Fleet Management System supporting equipment trip management, hauling cycles, daily operational tasks, and production monitoring.",

          "Contributed to EV Charging Management System development, including charging station monitoring, charging sessions, reservations, and charging time estimation.",

          "Developed frontend features, backend services, REST APIs, database processes, and operational workflows.",

          "Managed real-time operational data and bidirectional communication between onboard devices and backend services.",

          "Integrated GPS tracking from Traccar, vehicle telemetry, and MDVR video systems.",

          "Performed system refactoring, debugging, and performance improvements.",

          "Investigated and resolved critical production incidents to ensure operational continuity.",
        ],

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
          "MDVR",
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
      },
    ],

    photos: [],
  },
  {
    id: "onjourney",
    company: "Onjourney",
    location: "Denpasar, Bali",
    initials: "O",

    roles: [
      {
        id: "fullstack-intern",
        title: "Fullstack Developer",
        period: "Sep 2024 — Feb 2025",
        employmentType: "Internship",
        current: false,

        description:
          "Developed e-commerce administration and affiliate applications using Django and REST APIs.",

        responsibilities: [
          "Developed an e-commerce admin panel covering dashboards, order management, reporting, and coupon management.",

          "Implemented REST APIs for each application module.",

          "Developed an affiliate application covering profiles, dashboards, commission withdrawals, bank accounts, and user management.",

          "Implemented role-based access control.",

          "Applied Scrum methodology, including sprint planning, backlog management, sprint execution, reviews, and retrospectives.",
        ],

        technologies: [
          "Python",
          "Django",
          "REST API",
          "Scrum",
        ],
      },
    ],

    photos: [],
  },
];