import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Section } from "./Section";

const projects = [
  {
    title: "UPI Fraud Detection System",
    description:
      "A full-stack web application that detects fraudulent UPI transactions in real time using machine learning — analyzes transaction behavior, assigns a fraud risk score (0–100), and displays results through a live, interactive dashboard.",
    tech: ["React", "Vite", "Python", "Flask", "MongoDB", "Scikit-learn"],
    github: "https://github.com/Prince8031/upi-fraud-detection",
    live: "https://upi-fraud-detection-self.vercel.app/",
  },
  {
    title: "FlowSpace AI",
    description:
      "A productivity platform combining task management, habit tracking, calendar scheduling, and notes into one dashboard, with Firebase authentication and Firestore for data.",
    tech: ["React", "TypeScript", "Vite", "Firebase", "Firestore"],
    github: "https://github.com/Prince8031/flowspace-ai",
    live: "https://flowspace-ai-five.vercel.app/",
  },
  {
    title: "Expense Tracker App",
    description:
      "A modern expense tracking web app that helps users manage daily income and expenses — record transactions, categorize spending, and view financial summaries in real time.",
    tech: ["React", "JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/Prince8031/expense-tracker-app",
    live: "https://expense-tracker-app-five-ashy.vercel.app/",
  },
  {
    title: "To-Do List Web App",
    description:
      "A responsive to-do list web app to organize daily tasks — add, edit, mark complete, and delete, with localStorage auth, drag-and-drop management, and a theme toggle.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6)"],
    github: "https://github.com/Prince8031/ToDo-List-App",
    live: "https://to-do-list-app-mauve-phi.vercel.app/",
  },
  {
    title: "Video Background Landing Page",
    description:
      "A responsive landing page featuring a full-screen video background, glassmorphism interface, and smooth hero-section animations.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6)"],
    github: "https://github.com/Prince8031/VideoBackground",
    live: "https://video-background-delta.vercel.app/",
  },
  {
    title: "Rock Paper Scissors Game",
    description:
      "An interactive Rock Paper Scissors game against the computer, with random move generation, live score tracking, and instant results across unlimited rounds.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6)"],
    github: "https://github.com/Prince8031/RockPaperScissors",
    live: "https://rock-paper-scissors-two-bay.vercel.app/",
  },
  {
    title: "BMI Calculator",
    description:
      "A simple, responsive web app that calculates a user's Body Mass Index from height and weight, and instantly classifies it as Underweight, Normal, Overweight, or Obese.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6)"],
    github: "https://github.com/Prince8031/BMI-Calculator",
    live: "",
  },
  {
    title: "Dynamic Random Image Generator",
    description:
      "A web app that dynamically fetches and renders a random image on every click, built for fast, engaging one-click interaction.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6)"],
    github: "https://github.com/Prince8031/random-image-generator",
    live: "",
  },
  {
    title: "E-Commerce Website",
    description:
      "A responsive multi-page web application with product listing and cart functionality, optimized for smooth user navigation.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "",
    live: "",
  },
  {
    title: "Course Coverage Monitoring System",
    description:
      "A modular C++ system using OOP and file handling to track and monitor course coverage.",
    tech: ["C++", "OOP", "File Handling"],
    github: "",
    live: "",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="glass rounded-2xl p-6 hover-lift flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-playflair mb-3">
                {project.title}
              </h3>

              <p className="text-muted-foreground  font-share text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs rounded-full bg-secondary text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 mt-6">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                >
                  <FaGithub size={18} />
                  GitHub
                </a>
              ) : null}

              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                >
                  <ExternalLink size={18} />
                  Live
                </a>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
