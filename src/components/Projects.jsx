import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Section } from "./Section";

const projects = [
  {
    title: "BEU CONNECT",
    description:
      "A public academic resource portal for Bihar Engineering University (BEU) students, featuring engineering notes, study material, online quizzes, and an AI generator.",
    tech: ["React", "TypeScript", "Vite", "Google Apps Script"],
    github: "https://github.com/Prince8031/beu-connect.git",
    live: "https://beu-connect.onrender.com/",
  },
  {
    title: "Smart Mess Management System",
    description:
      "A full-stack web application designed to automate mess operations, featuring student attendance tracking, meal management, and digital record-keeping with fallback support.",
    tech: ["TypeScript", "React", "Node.js", "Vite"],
    github: "https://github.com/Prince8031/smart-mess-management-system.git",
    live: "https://smart-mess-management-system-brown.vercel.app/",
  },
  {
    title: "ImageToPDF – Online PDF Toolkit",
    description:
      "A modern, responsive web app to convert images into PDFs and perform 12 PDF operations (merge, split, compress, rotate, watermark, protect, page numbers, delete/organize pages, sign, OCR and more) with fully client-side processing — no files are uploaded to a server.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "pdf-lib", "PDF.js", "Tesseract.js"],
    github: "https://github.com/Prince8031/image-to-pdf",
    live: "https://image-to-pdf-cyan-phi.vercel.app",
  },
  {
    title: "Prince Music Player",
    description:
      "A Spotify-inspired, responsive web-based music player that lets users upload and play their own audio files, with a clean, user-friendly interface and full playback controls.",
    tech: ["HTML5", "CSS3", "JavaScript (Vanilla JS)"],
    github: "https://github.com/Prince8031/Prince-Music-Player",
    live: "https://prince-music-player.vercel.app",
  },
  {
    title: "Course Coverage Monitoring System",
    description:
      "A web-based academic monitoring application built with Google Apps Script, Google Sheets, and HTML/CSS/JavaScript to track syllabus progress, monitor teacher topic completion, and provide real-time dashboards for administrators, teachers, and students.",
    tech: ["Google Apps Script", "Google Sheets", "HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/Prince8031/Course-Coverage-Monitoring-System",
    live: "https://script.google.com/macros/s/AKfycbxJv6kM-H5XKcYkDPRB39w-Ra3uklgL4jUyWLIjDwc/dev",
  },
  {
    title: "NIVORA Food Ordering Platform",
    description:
      "A modern food ordering and delivery web app built with PHP and Firebase, featuring a responsive customer experience and an admin dashboard for managing restaurants, dishes, and orders.",
    tech: ["PHP", "Firebase", "HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/Prince8031/Nivora-Food-",
    live: "https://nivora.infinityfree.me/",
  },
  {
    title: "Railvixo",
    description:
      "A real-time railway journey intelligence platform with live train tracking, interactive route maps, travel analytics, weather insights, elevation data, and smart travel recommendations.",
    tech: ["React", "JavaScript", "APIs", "Live Tracking"],
    github: "https://github.com/Prince8031/Railvixo",
    live: "https://railvixo.vercel.app/",
  },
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
      "A simple, responsive web app that calculates body mass index from height and weight and instantly classifies the result as underweight, normal, overweight, or obese.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6)"],
    github: "https://github.com/Prince8031/BMI-Calculator",
    live: "https://bmi-calculator.vercel.app/",
  },
  {
    title: "Dynamic Random Image Generator",
    description:
      "A web app that dynamically fetches and renders a random image on every click, built for fast, engaging one-click interaction and visual exploration.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6)"],
    github: "https://github.com/Prince8031/random-image-generator",
    live: "https://dynamic-random-image-generator.vercel.app/",
  },
  {
    title: "Clock",
    description:
      "A polished digital clock experience with a modern interface, real-time updates, and smooth visuals for quick everyday use.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6)"],
    github: "https://github.com/Prince8031/clock.git",
    live: "https://clock-rho-orcin.vercel.app/",
  },
  {
    title: "E-Commerce Website",
    description:
      "A full-stack modern e-commerce platform built with Next.js, React, TypeScript, Tailwind CSS, Shadcn UI, MongoDB, JWT, and Cloudinary, featuring product listing, details, categories, brands, search, filters, wishlist, cart, checkout, reviews, coupons, order management, and an admin dashboard.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn UI", "MongoDB", "JWT", "Cloudinary"],
    github: "https://github.com/Prince8031/Prince-shoes-and-general-store.git",
    live: "https://prince-shoes-and-general-store.vercel.app/",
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
