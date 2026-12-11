import { Button, TechLogo } from "@/components/ui";
import { profile } from "@/data/profile";

import HeroScene from "./HeroScene";

const technologies = [
  "Next.js",
  "TypeScript",
  "WebSocket",
  "Redis",
  "MySQL",
  "PostgreSQL",
  "Go",
];

export default function Hero() {
  return (
    <section className="hero-shell">
      <div className="wrap hero-container">
        <div className="hero">
          {/* Hero Content */}
          <div className="hero-content">
            <div className="eyebrow">
              Hello, I'm {profile.name}
            </div>

            <h1>
              Full-stack{" "}
              <span className="blue">Engineer</span>
              <span className="red">.</span>
            </h1>

            <h3>
              {profile.position} at {profile.company}
            </h3>

            <p>{profile.description}</p>

            <div className="actions">
              <Button primary to="/projects">
                Explore projects ↗
              </Button>

              <Button to="/contact">
                Let's talk →
              </Button>
            </div>
          </div>

          {/* Hero Animation */}
          <div className="heroart">
            <HeroScene />

            {/* Decorative Sparks */}
            <span className="spark s1" />
            <span className="spark s2" />
            <span className="spark s3" />

            {/* Floating Technologies */}
            {technologies.map((name, index) => (
              <div
                key={name}
                className={`techfloat t${index + 1}`}
              >
                <TechLogo name={name} />
                {name}
              </div>
            ))}

            {/* Floating Code Editor */}
            <div className="editor">
              <div className="editorhead">
                <span className="red">●</span>{" "}
                <span className="blue">●</span>{" "}
                <span>●</span>
                &nbsp; engineer.ts
              </div>

              <pre>
                {`const engineer = {
  name: 'Arwin Marinta',
  role: 'Co-Technology Lead',
  focus: [
    'Real-time Systems',
    'Event-driven Architecture',
    'Scalable Backend'
  ],
  mindset: 'Build. Scale. Optimize.',
  learning: true
};`}
                <span className="cursor" />
              </pre>
            </div>

            {/* Floating Label */}
            <div className="floatlabel">
              &lt;/&gt; Engineering the future
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}