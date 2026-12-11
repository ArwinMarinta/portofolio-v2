export interface Education {
  id: string;
  institution: string;
  location: string;
  degree: string;
  period: string;
  grade: string;
  achievement?: string;
  description: string;
  subjects: string[];
}

export const education: Education[] = [
  {
    id: "itk",
    institution: "Institut Teknologi Kalimantan",
    location: "Balikpapan, East Kalimantan",
    degree: "Bachelor of Informatics Engineering",
    period: "Aug 2021 — Oct 2025",
    grade: "GPA: 3.67 / 4.00",
    achievement: "Cum Laude",
    description:  "Bachelor's degree in Informatics Engineering with a focus on software engineering, application development, database management, and distributed systems.",
    subjects: [
      "Web Design",
      "Web Application Development",
      "Database Management",
      "Software Implementation and Testing",
      "Mobile Application Development",
      "Distributed Systems",
      "Software Quality Assurance",
    ],
  },
  {
    id: "binar",
    institution: "Binar Academy",
    location: "Tangerang, West Java",
    degree: "Frontend Developer",
    period: "Aug 2023 — Dec 2023",
    grade: "Grade: 86 / 100",
    description:  "Frontend development bootcamp focused on modern web development and responsive application interfaces.",
    subjects: [
      "React.js",
      "Tailwind CSS",
      "Redux",
      "CI/CD",
      "Responsive Web",
    ],
  },
];