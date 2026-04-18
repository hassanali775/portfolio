function About() {
  return (
    <section id="about" className="section about">
      <div className="section-inner">
        <h2 className="section-title">About Me</h2>
        <div className="about-grid">
          <div className="about-avatar">
            <div className="avatar-placeholder">HAI</div>
          </div>
          <div className="about-text">
            <p>
              I'm a 6th-semester Computer Science student at Government College University (GCU),
              Lahore, with a strong focus on full-stack web development using the MERN stack.
            </p>
            <p>
              I enjoy building clean, component-driven UIs with React.js and pairing them with
              robust REST APIs using Node.js and Express. I'm comfortable with both SQL (MySQL)
              and NoSQL (MongoDB) databases.
            </p>
            <p>
              I'm actively looking for an internship where I can contribute to real projects,
              grow alongside experienced developers, and take my skills to the next level.
            </p>
            <div className="about-links">
              <a
                href="https://github.com/hassanali775"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/hassan-ali-imran-aa47a3325"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
