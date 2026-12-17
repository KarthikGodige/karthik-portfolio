const skillGroups = [
  {
    title: "Frontend & Web Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React",
      "Tailwind CSS",
      "Responsive Design",
      "React Router",
      "Vite",
    ],
  },
  {
    title: "Backend & REST APIs",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "JWT Auth",
      "Flask",
    ],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "SQL", "SQLite"],
  },
  {
    title: "Programming Languages",
    skills: ["JavaScript", "Java", "Python", "C", "C++"],
  },
  {
    title: "Tools & Workflow",
    skills: ["Git", "GitHub", "Vercel", "VS Code", "Axios", "NetBeans"],
  },
  {
    title: "Data & Machine Learning",
    skills: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "OpenCV",
      "TF-IDF",
      "Streamlit",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-heading">
          <p className="section-label">TECHNICAL SKILLS</p>
          <h2>Tools I work with.</h2>
          <p>
            Technologies I use to design responsive interfaces, integrate
            REST APIs, manage databases, and ship production web apps.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3 className="skill-title">{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
