import type { IconType } from "react-icons";

import {
  SiClickup,
  SiMqtt,
  SiSocketdotio,
} from "react-icons/si";

import {
  TbCube,
  TbLayersIntersect,
  TbDatabase,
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
  CodeIgniter: "codeigniter/codeigniter-plain",
  "CodeIgniter 4": "codeigniter/codeigniter-plain",
  Prisma: "prisma/prisma-original",
  Sequelize: "sequelize/sequelize-original",

  // Databases
  MySQL: "mysql/mysql-original",
  PostgreSQL: "postgresql/postgresql-original",
  SQLite: "sqlite/sqlite-original",
  MongoDB: "mongodb/mongodb-original",

  // DevOps
  Docker: "docker/docker-original",
  Jenkins: "jenkins/jenkins-original",
  Git: "git/git-original",
  GitHub: "github/github-original",
  GitLab: "gitlab/gitlab-original",

  // Real-time
  Redis: "redis/redis-original",
  "Apache Kafka": "apachekafka/apachekafka-original",
  "Socket.IO": "socketio/socketio-original",
  RabbitMQ: "rabbitmq/rabbitmq-original",

  // Monitoring & Testing
  Sentry: "sentry/sentry-original",
  Grafana: "grafana/grafana-original",
  k6: "k6/k6-original",
  Postman: "postman/postman-original",

  // Tools
  Jira: "jira/jira-original",
  Figma: "figma/figma-original",
  Firebase: "firebase/firebase-original",
};

interface ReactIconConfig {
  icon: IconType;
  color: string;
}

export const reactIconMap: Record<string, ReactIconConfig> = {
  // Mobile
  Bloc: {
    icon: TbCube,
    color: "#1976D2",
  },

  Riverpod: {
    icon: TbLayersIntersect,
    color: "#00B4D8",
  },

  // Backend
  TypeORM: {
    icon: TbDatabase,
    color: "#FE0803",
  },

  // Real-time
  MQTT: {
    icon: SiMqtt,
    color: "#660066",
  },

  WebSocket: {
    icon: SiSocketdotio,
    color: "#010101",
  },

  // Tools
  ClickUp: {
    icon: SiClickup,
    color: "#7B68EE",
  },
};