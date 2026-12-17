import { useEffect, useRef, useState } from "react";
import gaanyogiToursPreview from "../assets/projects/gaanyogi-tours.jpg";
import communityIdeasPreview from "../assets/projects/community-ideas.jpg";
import kamGamePreview from "../assets/projects/kam-game.jpg";

const projects = [
  {
    number: "01",
    title: "Gaanyogi Tours & Travels",
    category: "AI WEB PLATFORM",
    group: "web",
    featured: true,
    previewImage: gaanyogiToursPreview,
    previewUrl: "gaanyogi-tours-ai.vercel.app",
    description:
      "Multi-role travel & ride automation platform featuring an AI tour recommendation engine (live match scoring), automated captain dispatch, dynamic fare/promo calculator, and Customer, Ride Captain & Admin portals.",
    technologies: [
      "React",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "Context API",
      "AI Scoring",
      "Vite",
    ],
    status: "Live on Vercel",
    liveDemo: "https://gaanyogi-tours-ai.vercel.app",
    github: "https://github.com/KarthikGodige/gaanyogi-tours-ai",
    caseStudy: {
      subtitle: "3-in-1 AI Tour Recommender & Automated Ride Dispatch Platform",
      challenge:
        "Travel agencies struggle to match customers with budget-fit tour packages while coordinating driver assignments, fare calculations, promo codes, and customer notifications without manual phone back-and-forth.",
      solution:
        "Built an interactive React 19 + Tailwind CSS v4 multi-role prototype uniting Customer Portal, Ride Captain Dashboard, and Admin Panel under a shared Context API state engine with automatic localStorage persistence.",
      highlights: [
        "Engineered a live AI Tour Recommender scoring packages (42%–99% match) across destination search, budget slider, traveler count, and 8 interest tags with explainable match reasons.",
        "Automated end-to-end ride workflows: generates unique Booking IDs, auto-assigns available captains, calculates vehicle surcharges & promo discounts, and fires cross-role alerts.",
        "Added one-click Google Maps driving navigation and pre-filled WhatsApp dispatch deep-links for frictionless customer-to-captain handoff.",
      ],
    },
  },
  {
    number: "02",
    title: "Community Ideas Platform",
    category: "FULL STACK WEB",
    group: "web",
    featured: true,
    previewImage: communityIdeasPreview,
    previewUrl: "community-ideas-platform.vercel.app",
    description:
      "Gamified MERN stack platform (IdeaSpark) where students share ideas, collaborate in real time via Socket.IO, and earn XP, levels, and badges with full responsive UI and JWT auth.",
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
    caseStudy: {
      subtitle: "Gamified Real-Time MERN Collaboration Platform",
      challenge:
        "Students often share project ideas in scattered chats where discussions get buried and contributors lose momentum. I wanted to build a structured, responsive community hub with real-time engagement and transparent gamification.",
      solution:
        "Architected a decoupled React 19 + Vite frontend paired with a modular Express 5 & MongoDB backend across 8 route/controller groups. Added React Context providers for Auth, Socket.IO real-time notifications, and persistent Light/Dark theming.",
      highlights: [
        "Engineered 8 modular REST API groups (auth, ideas, comments, leaderboard, notifications, users, admin, and Multer file uploads) with JWT + bcrypt authentication and role-based admin middleware.",
        "Built a gamification engine (XPLog model + leveling utility) awarding XP, levels, and badges across responsive Feed, Detail, Create, Profile, Leaderboard, and Admin pages.",
        "Integrated Socket.IO for live notifications and updates without page reloads, deployed end-to-end with CORS and environment-based config.",
      ],
    },
  },
  {
    number: "03",
    title: "Interactive Web Arcade (Kam-Game)",
    category: "HTML5 · CSS3 · JS",
    group: "web",
    featured: false,
    previewImage: kamGamePreview,
    previewUrl: "kam-game.vercel.app",
    description:
      "Browser-based arcade game built with vanilla HTML5, CSS3, and modern JavaScript (ES6+) featuring custom game loops, DOM/Canvas animations, physics, and audio effects.",
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "DOM & Canvas"],
    status: "Live on Vercel",
    liveDemo: "https://kam-game.vercel.app",
    github: "https://github.com/KarthikGodige/Kam-Game",
    caseStudy: {
      subtitle: "Zero-Framework HTML5, CSS3 & Vanilla JavaScript Arcade",
      challenge:
        "Delivering 60fps arcade responsiveness, smooth physics, collision detection, and responsive touch/keyboard controls in pure browser APIs without relying on a game engine or UI framework.",
      solution:
        "Built a modular vanilla ES6+ game loop driving gravity, obstacle spawning, bounding-box collision checks, customizable character faces, score tracking, and synchronized audio/visual effects.",
      highlights: [
        "Pure HTML5, CSS3, and JavaScript (ES6+) implementation demonstrating strong core DOM manipulation, event handling, and animation timing.",
        "Responsive glassmorphic dark UI supporting both desktop keyboard (Space/Click) and mobile tap controls.",
        "Persisted personal high scores locally and added interactive customization controls (character picker and sound/visual feedback).",
      ],
    },
  },
  {
    number: "04",
    title: "Full-Stack Product & Auth App",
    category: "REACT · REST API",
    group: "web",
    featured: false,
    previewArchitecture: {
      url: "fullstack-frontend-one-liart.vercel.app",
      nodes: ["React SPA", "JWT Auth", "Express REST", "MongoDB"],
      endpoints: ["POST /api/auth/login", "GET /api/products", "PUT / DELETE"],
    },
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
    caseStudy: {
      subtitle: "Decoupled React Client & Express/MongoDB REST API",
      challenge:
        "Managing authenticated client-server state cleanly across protected routes, token expiration, and create/read/update/delete product mutations without stale UI.",
      solution:
        "Built a clean React frontend communicating with a RESTful Express + MongoDB backend using stateless JWT tokens, guarded routes, and structured async error/loading handling.",
      highlights: [
        "Implemented signup, login, and JWT token persistence with protected client routes that redirect unauthenticated sessions cleanly.",
        "Built full product CRUD operations (create, list, update, delete) synced immediately with MongoDB via REST endpoints.",
        "Separated API service helpers from UI components for cleaner maintainability and straightforward Vercel deployment.",
      ],
    },
  },
  {
    number: "05",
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
    number: "06",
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
    number: "07",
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
    number: "08",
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
    number: "09",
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
  const [selectedProject, setSelectedProject] = useState(null);
  const projectsGridRef = useRef(null);

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.group === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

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
            Responsive full-stack web applications deployed live on Vercel with
            architecture breakdowns, alongside data and ML engineering projects.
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
              {project.previewImage && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-preview-frame"
                  aria-label={`Preview ${project.title} live site`}
                >
                  <div className="preview-browser-bar">
                    <span className="browser-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="browser-url">{project.previewUrl}</span>
                  </div>
                  <div className="preview-image-wrap">
                    <img
                      src={project.previewImage}
                      alt={`${project.title} live interface preview`}
                      loading="lazy"
                    />
                  </div>
                </a>
              )}

              {project.previewArchitecture && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-preview-frame is-arch-preview"
                  aria-label={`Open ${project.title} live application`}
                >
                  <div className="preview-browser-bar">
                    <span className="browser-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="browser-url">
                      {project.previewArchitecture.url}
                    </span>
                  </div>
                  <div className="arch-preview-canvas">
                    <span className="arch-preview-kicker">
                      FULL-STACK ARCHITECTURE
                    </span>
                    <div className="arch-flow-row">
                      {project.previewArchitecture.nodes.map((node, i) => (
                        <span key={node} className="arch-node-group">
                          <span className="arch-node">{node}</span>
                          {i < project.previewArchitecture.nodes.length - 1 && (
                            <span className="arch-arrow" aria-hidden="true">
                              →
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                    <div className="arch-endpoints">
                      {project.previewArchitecture.endpoints.map((ep) => (
                        <code key={ep}>{ep}</code>
                      ))}
                    </div>
                  </div>
                </a>
              )}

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

                {project.caseStudy && (
                  <button
                    type="button"
                    className="project-case-btn"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Read engineering case study for ${project.title}`}
                  >
                    Case Study
                  </button>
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

                  <span>
                    {project.liveDemo ? "Code" : "GitHub Repository"}
                  </span>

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

      {selectedProject && selectedProject.caseStudy && (
        <div
          className="case-study-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="case-study-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="certificate-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
            >
              ×
            </button>

            <div className="case-study-header">
              <span className="case-study-kicker">
                ENGINEERING CASE STUDY · /{selectedProject.number}
              </span>
              <h3 id="case-study-title">{selectedProject.title}</h3>
              <p className="case-study-subtitle">
                {selectedProject.caseStudy.subtitle}
              </p>
            </div>

            {selectedProject.previewImage && (
              <div className="case-study-image-wrap">
                <img
                  src={selectedProject.previewImage}
                  alt={`${selectedProject.title} interface screenshot`}
                />
              </div>
            )}

            <div className="case-study-grid">
              <div className="case-study-block">
                <h4>The Challenge</h4>
                <p>{selectedProject.caseStudy.challenge}</p>
              </div>

              <div className="case-study-block">
                <h4>Architecture &amp; Solution</h4>
                <p>{selectedProject.caseStudy.solution}</p>
              </div>
            </div>

            <div className="case-study-highlights">
              <h4>Key Engineering Highlights</h4>
              <ul>
                {selectedProject.caseStudy.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="case-study-tech">
              {selectedProject.technologies.map((tech) => (
                <span key={tech} className="compact-tech-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="case-study-actions">
              {selectedProject.liveDemo && (
                <a
                  href={selectedProject.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-live-btn"
                >
                  <span>Open Live Demo</span>
                  <span className="github-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              )}

              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-github-btn"
              >
                <span>View GitHub Source</span>
                <span className="github-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
