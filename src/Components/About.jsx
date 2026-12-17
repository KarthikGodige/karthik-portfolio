function About() {
  const highlights = [
    {
      icon: "🎓",
      title: "Education",
      text: "B.Tech — Computer Science & Data Science",
    },
    {
      icon: "💻",
      title: "Core Stack",
      text: "HTML5, CSS3, JavaScript (ES6+), React & Node.js",
    },
    {
      icon: "🌐",
      title: "Shipped Web Apps",
      text: "4+ Live Deployments with AI, REST APIs & Real-Time Features",
    },
    {
      icon: "🚀",
      title: "Goal",
      text: "Contribute clean, responsive code on an engineering team",
    },
  ];

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-heading about-heading">
          <p className="section-label">ABOUT ME</p>
          <h2>
            Building skills. Building projects.
            <br />
            Building my career.
          </h2>
        </div>

        <div className="about-layout">
          <div className="about-content">
            <p>
              I'm <strong>Karthik Godige</strong>, a Computer Science and
              Data Science student at Vardhaman College of Engineering, passionate about software development and
              building solutions to real-world problems.
            </p>

            <p>
              I completed a <strong>6-month industrial software development training</strong> at AIML Services Pvt. Ltd., gaining hands-on experience in application engineering and database integration.
            </p>

            <p>
              I'm currently focused on <strong>Modern Web &amp; Full Stack Development</strong> — building responsive interfaces with <strong>HTML5, CSS3, JavaScript (ES6+), and React</strong>, backed by <strong>Node.js, Express, REST APIs, and MongoDB/MySQL</strong>, while continuously strengthening my foundations in <strong>Data Structures &amp; Algorithms</strong> and <strong>AI/ML</strong>.
            </p>

            <p>
              I believe the best way to grow as an engineer is by shipping real projects. From real-time MERN collaboration platforms to interactive browser apps and analytics dashboards, I enjoy writing clean, maintainable code and troubleshooting UI/UX details.
            </p>
          </div>

          <div className="about-cards">
            {highlights.map((item, index) => (
              <article
                className="about-card"
                key={item.title}
                style={{ "--card-index": index }}
              >
                <span className="about-card-icon">
                  {item.icon}
                </span>

                <div className="about-card-info">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
