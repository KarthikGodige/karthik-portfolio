import { useEffect, useRef, useState } from "react";

const projects = [
  {
    number: "01",
    title: "Community Ideas Platform",
    category: "FULL STACK WEB",
    group: "web",
    featured: true,
    description:
      "Gamified MERN stack platform where students share ideas, collaborate in real time via Socket.IO, and earn XP, levels, and badges with full responsive UI and JWT auth.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "REST API",
    ],
    status: "Live on Vercel",
    liveDemo: "https://community-ideas-platform.vercel.app",
    github: "https://github.com/KarthikGodige/community-ideas-platform",
  },
  {
    number: "02",
    title: "Full-Stack Product & Auth App",
    category: "REACT · REST API",
    group: "web",
    featured: true,
    description:
      "Responsive React web application with JWT authentication, protected routes, and complete CRUD workflows connected to an Express.js and MongoDB REST API backend.",
    technologies: [
      "React",
      "JavaScript (ES6+)",
      "REST API",
      "JWT Auth",
      "Express",
      "MongoDB",
    ],
    status: "Live on Vercel",
    liveDemo: "https://fullstack-frontend-one-liart.vercel.app",
    github: "https://github.com/KarthikGodige/fullstack-frontend",
  },
  {
    number: "03",
    title: "Interactive Web Arcade (Kam-Game)",
    category: "HTML5 · CSS3 · JS",
    group: "web",
    featured: false,
    description:
      "Browser-based arcade game built with vanilla HTML5, CSS3, and modern JavaScript (ES6+) featuring custom game loops, DOM/Canvas animations, physics, and audio effects.",
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "DOM & Canvas"],
    status: "Live on Vercel",
    liveDemo: "https://kam-game.vercel.app",
    github: "https://github.com/KarthikGodige/Kam-Game",
  },
  {
    number: "04",
    title: "Enterprise Quiz System",
    category: "FULL STACK · INDUSTRIAL",
    group: "web",
    featured: false,
    description:
      "Assessment platform engineered during 6-month industrial training featuring dynamic question banks, timed sessions, automated scoring, and relational MySQL persistence.",
    technologies: ["React", "Node.js", "Java", "MySQL", "REST API"],
    status: "Industrial Project",
    liveDemo: null,
    github: "https://github.com/KarthikGodige/QUIZ-SYSTEM",
  },
  {
    number: "05",
    title: "Smart Retail Data Mining",
    category: "DATA ANALYTICS",
    group: "ai",
    featured: false,
    description:
      "Interactive retail analytics dashboard exploring purchasing behavior via RFM analysis, K-Means segmentation, and Apriori market basket analysis over 392,000+ records.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Streamlit", "Apriori"],
    status: "Completed",
    liveDemo: null,
    github: "https://github.com/KarthikGodige/Smart_Retail_Data_Mining",
  },
  {
    number: "06",
    title: "Face Recognition Attendance System",
    category: "COMPUTER VISION",
    group: "ai",
    featured: false,
    description:
      "Automated multi-person attendance system using Python, OpenCV (LBPH), and MySQL to detect and recognize faces in real time with automated daily roster sync.",
    technologies: ["Python", "OpenCV", "Flask", "MySQL"],
    status: "Verified Code",
    liveDemo: null,
    github:
      "https://github.com/KarthikGodige/Face-Recognition-Attendance-System",
  },
  {
    number: "07",
    title: "Personalized Book Recommendation System",
    category: "NLP · MACHINE LEARNING",
    group: "ai",
    featured: false,
    description:
      "Content-based recommendation engine matching readers to relevant literature using TF-IDF vectorization and cosine similarity over 5,197 books.",
    technologies: ["Python", "TF-IDF", "Cosine Similarity", "NLP", "Pandas"],
    status: "Completed",
    liveDemo: null,
    github:
      "https://github.com/KarthikGodige/Personalized_Book_Recommendation_System",
  },
  {
    number: "08",
    title: "AI for Smart Academic Management",
    category: "HACKATHON PROJECT",
    group: "ai",
    featured: false,
    description:
      "Interactive academic monitoring dashboard analyzing attendance and marks to surface early performance insights. Awarded 3rd Prize in a collegiate hackathon.",
    technologies: ["Python", "Streamlit", "Pandas", "Data Analysis"],
    status: "3rd Prize Winner",
    liveDemo: null,
    github: "https://github.com/KarthikGodige",
  },
];

const filterOptions = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Web & Full Stack" },
  { id: "ai", label: "AI & Data" },
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const projectsGridRef = useRef(null);

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.group === activeFilter);

  useEffect(() => {
    const grid = projectsGridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll(".project-compact-card");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window) ||
      activeFilter !== "all"
    ) {
      cards.forEach((card) => {
        card.style.transitionDelay = "0ms";
        card.classList.add("is-visible", "reveal-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible", "reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    cards.forEach((card, index) => {
      card.style.transitionDelay = `${(index % 3) * 90}ms`;
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, [activeFilter]);

  useEffect(() => {
    const grid = projectsGridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll(".project-compact-card");

    const handleMouseMove = (event) => {
      const rect = event.currentTarget.getBoundingClientRect();

      event.currentTarget.style.setProperty(
        "--mouse-x",
        `${event.clientX - rect.left}px`
      );

      event.currentTarget.style.setProperty(
        "--mouse-y",
        `${event.clientY - rect.top}px`
      );
    };

    cards.forEach((card) => {
      card.addEventListener("mousemove", handleMouseMove);
    });

    return () => {
      cards.forEach((card) => {
        card.removeEventListener("mousemove", handleMouseMove);
      });
    };
  }, [activeFilter]);

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-label">MY WORK</p>
          <h2>Web apps &amp; projects I've shipped.</h2>
          <p>
            Responsive full-stack web applications deployed live on Vercel,
            alongside data analytics and machine learning engineering projects.
          </p>
        </div>

        <div
          className="project-filter-bar"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {filterOptions.map((option) => {
            const count =
              option.id === "all"
                ? projects.length
                : projects.filter((p) => p.group === option.id).length;

            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === option.id}
                className={`project-filter-btn ${
                  activeFilter === option.id ? "is-active" : ""
                }`}
                onClick={() => setActiveFilter(option.id)}
              >
                <span>{option.label}</span>
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="projects-compact-grid" ref={projectsGridRef}>
          {visibleProjects.map((project) => (
            <article
              className={`project-compact-card interactive-card ${
                project.featured ? "is-featured-project" : ""
              }`}
              key={project.number}
            >
              <div className="card-top-row">
                <span className="compact-number">/{project.number}</span>
                <span className="compact-category">{project.category}</span>
                <span
                  className={`compact-status-badge ${
                    project.liveDemo ? "is-live-badge" : ""
                  }`}
                >
                  {project.liveDemo && (
                    <span className="live-badge-dot" aria-hidden="true" />
                  )}
                  {project.status}
                </span>
              </div>

              <h3 className="compact-title">{project.title}</h3>

              <p className="compact-desc">{project.description}</p>

              <div className="compact-tech-list">
                {project.technologies.map((tech) => (
                  <span key={tech} className="compact-tech-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="compact-card-footer">
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-live-btn"
                    aria-label={`Open live demo of ${project.title}`}
                  >
                    <span>Live Demo</span>
                    <span className="github-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                )}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github-btn"
                  aria-label={`View ${project.title} source code on GitHub`}
                >
                  <svg
                    className="github-svg-icon"
                    viewBox="0 0 24 24"
                    width="17"
                    height="17"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>

                  <span>{project.liveDemo ? "Source" : "GitHub Repository"}</span>

                  <span className="github-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-footer">
          <p>Interested in exploring more repositories and live demos?</p>

          <a
            href="https://github.com/KarthikGodige"
            target="_blank"
            rel="noopener noreferrer"
            className="github-project-link"
          >
            Explore GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
