import type { IconType } from "react-icons";

import {
  SiClickup,
  SiMqtt,
  SiSwr,
} from "react-icons/si";
import { TbServer } from "react-icons/tb";

import {
  TbCube,
  TbLayersIntersect,
  TbDatabase,
  TbPlugConnected,
  TbGps,
  TbDeviceCctv,
  TbCircuitSwitchClosed,
  TbBug,
} from "react-icons/tb";

export const logoMap: Record<string, string> = {
  // Programming Languages
  TypeScript: "typescript/typescript-original",
  JavaScript: "javascript/javascript-original",
  Go: "go/go-original-wordmark",
  Dart: "dart/dart-original",
  Python: "python/python-original",
  PHP: "php/php-original",

  // Frontend
  React: "react/react-original",
  "React.js": "react/react-original",
  "Next.js": "nextjs/nextjs-original",
  "Vue.js": "vuejs/vuejs-original",
  HTML: "html5/html5-original",
  CSS: "css3/css3-original",
  "Tailwind CSS": "tailwindcss/tailwindcss-original",
  Bootstrap: "bootstrap/bootstrap-original",
  Redux: "redux/redux-original",

  // Mobile
  Flutter: "flutter/flutter-original",

  // Backend
  "Node.js": "nodejs/nodejs-original",
  "Express.js": "express/express-original",
  NestJS: "nestjs/nestjs-original",
  Django: "django/django-plain",
  Laravel: "laravel/laravel-original",
  CodeIgniter: "codeigniter/codeigniter-plain",
  "CodeIgniter 4": "codeigniter/codeigniter-plain",

  // Object-Relational Mapping (ORM)
  Prisma: "prisma/prisma-original",
  Sequelize: "sequelize/sequelize-original",

  // Databases & Caching
  MySQL: "mysql/mysql-original",
  PostgreSQL: "postgresql/postgresql-original",
  SQLite: "sqlite/sqlite-original",
  MongoDB: "mongodb/mongodb-original",
  Redis: "redis/redis-original",

  // Message Broker & Event Streaming
  "Apache Kafka": "apachekafka/apachekafka-original",
  RabbitMQ: "rabbitmq/rabbitmq-original",

  // Real-time Communication
  "Socket.IO": "socketio/socketio-original",

  // Version Control
  Git: "git/git-original",
  GitHub: "github/github-original",
  GitLab: "gitlab/gitlab-original",

  // DevOps, Infrastructure & CI/CD
  Docker: "docker/docker-original",
  Kubernetes: "kubernetes/kubernetes-original",
  Jenkins: "jenkins/jenkins-original",
  Nginx: "nginx/nginx-original",
  Linux: "linux/linux-original",

  // Monitoring & Observability
  Sentry: "sentry/sentry-original",
  Grafana: "grafana/grafana-original",

  // Testing
  k6: "k6/k6-original",
  Postman: "postman/postman-original",

  // Productivity & Development Tools
  Jira: "jira/jira-original",
  Figma: "figma/figma-original",
  Firebase: "firebase/firebase-original",
};

interface ReactIconConfig {
  icon: IconType;
  color: string;
}

export const reactIconMap: Record<string, ReactIconConfig> = {
  // Frontend & Data Fetching
  SWR: {
    icon: SiSwr,
    color: "#000000",
  },

  

  // Mobile State Management
  Bloc: {
    icon: TbCube,
    color: "#1976D2",
  },

  Riverpod: {
    icon: TbLayersIntersect,
    color: "#00B4D8",
  },

  // Object-Relational Mapping (ORM)
  TypeORM: {
    icon: TbDatabase,
    color: "#FE0803",
  },

  // Real-time Communication
  MQTT: {
    icon: SiMqtt,
    color: "#660066",
  },

  WebSocket: {
    icon: TbPlugConnected,
    color: "#2563EB",
  },

  // IoT & Telematics Integration
  Traccar: {
    icon: TbGps,
    color: "#1683D8",
  },

  MDVR: {
    icon: TbDeviceCctv,
    color: "#475569",
  },

  "CAN Bus": {
    icon: TbCircuitSwitchClosed,
    color: "#059669",
  },

  // Monitoring & Error Tracking
  GlitchTip: {
    icon: TbBug,
    color: "#6C47FF",
  },

  // Project Management
  ClickUp: {
    icon: SiClickup,
    color: "#7B68EE",
  },

  // Infrastructure
  VPS: {
    icon: TbServer,
    color: "#2C99D6",
  },
};