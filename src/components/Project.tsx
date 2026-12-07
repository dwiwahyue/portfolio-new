import { useState } from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import portfolioImg from "../assets/portfolio.png";
import weatherAppImg from "../assets/wather-app.png";
import movieSearchImg from "../assets/movie-search.png";
import movieAppImg from "../assets/movie-app.png";

type Category = "All" | "Frontend" | "Fullstack";

interface ProjectItem {
  id: number;
  title: string;
  description: string;
  category: Exclude<Category, "All">;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
}

const projects: ProjectItem[] = [
  {
    id: 1,
    title: "Personal Portfolio",
    description:
      "A responsive personal portfolio website built with React, TypeScript, and Tailwind CSS featuring glassmorphism UI.",
    category: "Frontend",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    demoUrl: "#home",
    image: portfolioImg,
  },
  {
    id: 2,
    title: "Weather Dashboard",
    description:
      "Modern weather application with real-time data, forecasts, and location-based services.",
    category: "Frontend",
    tags: ["HTML5", "CSS3", "JavaScript", "REST API"],
    githubUrl: "https://github.com/dwiwahyue/weather-app",
    demoUrl: "https://weather-app-five-liart-32.vercel.app/",
    image: weatherAppImg,
  },
  {
    id: 3,
    title: "Movie Search App",
    description:
      "Web app to search and browse trending movies with detailed info, ratings, and watchlist functionality.",
    category: "Frontend",
    tags: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "REST API",
      "React Router",
      "React Query",
      "Zustand",
    ],
    githubUrl: "https://github.com/dwiwahyue/movie-js",
    demoUrl: "https://cinemaxvii.vercel.app/",
    image: movieSearchImg,
  },
  {
    id: 4,
    title: "Movie Explorer App",
    description:
      "Fullstack web application for CRUD movie and category management.",
    category: "Fullstack",
    tags: ["React", "Bootstrap", "Node.js", "MySQL", "Express"],
    demoUrl: "http://mymovie.dwiwahyue.cloud/",
    image: movieAppImg,
  },
];

const categories: Category[] = ["All", "Frontend", "Fullstack"];

export default function Project() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="project" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold mt-2">Projects</h2>
        <p className="text-white/75 mt-3 max-w-xl mx-auto text-sm sm:text-base">
          Beberapa proyek yang saya bangun sambil mempelajari dan mengeksplorasi
          pengembangan web modern.
        </p>
      </div>

      <div className="flex justify-center gap-2 mb-10 flex-wrap">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors border ${
                isActive
                  ? "bg-rose-500 border-rose-400 text-white shadow-md shadow-rose-950/40"
                  : "bg-white/5 border-white/10 text-white/80 hover:bg-white/15"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="group rounded-3xl bg-white/10 backdrop-blur-md border border-[#ff8181]/20 p-6 sm:p-7 flex flex-col justify-between hover:border-rose-300/40 hover:bg-white/13 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-40 overflow-hidden bg-rose-500/20 flex items-center justify-center text-rose-200">
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {project.githubUrl && (<a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub`}
                    className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/80 hover:text-rose-200 transition-colors"
                  >
                    <FiGithub size={18} />
                  </a>)}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} Live Demo`}
                      className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/80 hover:text-rose-200 transition-colors"
                    >
                      <FiExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-semibold group-hover:text-rose-200 transition-colors">
                {project.title}
              </h3>
              <p className="text-white/75 text-sm leading-relaxed mt-2">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-rose-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
