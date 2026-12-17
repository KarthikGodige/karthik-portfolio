const learningAreas = [
  {
    number: "01",
    title: "Responsive Frontend & UI",
    status: "Shipping",
    description:
      "Crafting responsive React interfaces with semantic HTML5, modern CSS3, clean component structure, and smooth user interactions.",
    technologies: ["React", "HTML5", "CSS3", "JavaScript (ES6+)"],
  },
  {
    number: "02",
    title: "REST APIs & Full Stack",
    status: "Shipping",
    description:
      "Building Node.js and Express backends with JWT authentication, real-time Socket.IO features, and MongoDB/MySQL persistence.",
    technologies: ["Node.js", "Express", "REST APIs", "MongoDB"],
  },
  {
    number: "03",
    title: "Data Structures & Algorithms",
    status: "Practicing daily",
    description:
      "Strengthening core problem-solving and algorithmic thinking in Java and JavaScript through LeetCode challenges.",
    technologies: ["Java", "JavaScript", "DSA", "Problem Solving"],
  },
  {
    number: "04",
    title: "AI & Data Applications",
    status: "Building",
    description:
      "Combining data analysis, machine learning, and computer vision with web dashboards to solve real-world problems.",
    technologies: ["Python", "Pandas", "Scikit-learn", "OpenCV"],
  },
];

const metrics = [
  {
    icon: "01",
    metric: "4+",
    title: "Live Web Apps",
    description: "Deployed React, Tailwind & full-stack apps on Vercel",
  },
  {
    icon: "02",
    metric: "6 Mos",
    title: "Industrial Training",
    description: "Software Development at AIML Services",
  },
  {
    icon: "03",
    metric: "392K+",
    title: "Records Analyzed",
    description: "Retail transactions clustered & mined",
  },
  {
    icon: "04",
    metric: "3rd",
    title: "Hackathon Prize",
    description: "AI Academic Management prototype",
  },
];

function DailyProgress() {
  return (
    <section id="daily-progress" className="daily-progress-section">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-label">BEYOND THE PROJECTS</p>
          <h2>Always learning. Always building.</h2>
          <p>
            A snapshot of the areas I'm currently exploring and
            the milestones achieved so far.
          </p>
        </div>

        <div className="learning-grid">
          {learningAreas.map((area) => (
            <article className="learning-card" key={area.number}>
              <div className="learning-card-top">
                <span className="learning-number">{area.number}</span>
                <span className="learning-status">
                  <span className="learning-dot" />
                  {area.status}
                </span>
              </div>

              <h3>{area.title}</h3>

              <p className="learning-description">
                {area.description}
              </p>

              <div className="learning-technologies">
                {area.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="progress-dashboard">
          <div className="progress-dashboard-heading">
            <div>
              <p className="section-label">KEY STATS</p>
              <h3>Project &amp; Learning Highlights</h3>
            </div>
          </div>

          <div className="progress-metrics">
            {metrics.map((metric) => (
              <article className="progress-metric" key={metric.title}>
                <span className="metric-number">{metric.metric}</span>
                <h4>{metric.title}</h4>
                <p>{metric.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DailyProgress;
