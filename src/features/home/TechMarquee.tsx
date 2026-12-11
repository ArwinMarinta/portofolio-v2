import { TechLogo } from "@/components/ui";
const names = [
  "TypeScript",
  "JavaScript",
  "React.js",
  "Next.js",
  "Flutter",
  "Node.js",
  "Express.js",
  "NestJS",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Apache Kafka",
  "Docker",
  "MQTT",
  "WebSocket",
  "Tailwind CSS",
];
export default function TechMarquee() {
  return (
    <div className="ticker">
      <div className="tickertrack">
        {[...names, ...names].map((n, i) => (
          <span key={i}>
            <TechLogo name={n} />
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}
