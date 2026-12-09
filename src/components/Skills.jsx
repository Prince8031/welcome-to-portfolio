import {
  Code2,
  Database,
  Globe,
  Cpu,
  Wrench,
} from "lucide-react";

import { Section } from "./Section";

const skillCategories = [
  {
    title: "Languages",
    icon: <Code2 size={22} />,
    skills: ["C", "C++", "Java", "Python", "TypeScript", "PHP"],
  },
  {
    title: "Web Technologies",
    icon: <Globe size={22} />,
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "Node.js", "Flask"],
  },
  {
    title: "Database",
    icon: <Database size={22} />,
    skills: ["MySQL", "Firebase", "MongoDB"],
  },
  {
    title: "Core CS",
    icon: <Cpu size={22} />,
    skills: ["Data Structures & Algorithms", "Operating Systems", "DBMS", "OOPS"],
  },
  {
    title: "Tools",
    icon: <Wrench size={22} />,
    skills: ["Git", "GitHub", "VS Code", "Vite"],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Technologies I use"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="glass rounded-2xl p-6 hover-lift"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-primary text-primary-foreground grid place-items-center">
                {category.icon}
              </div>

              <h3 className="text-xl font-semibold font-playflair">
                {category.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-share"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}