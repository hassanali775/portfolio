function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">Hassan Ali Imran</h1>
        <h2 className="hero-role">Junior MERN Stack Developer</h2>
        <p className="hero-sub">
          BS Computer Science student at GCU Lahore — building full-stack web apps with
          React, Node.js, Express &amp; MongoDB.
        </p>
        <div className="hero-btns">
          <a
            href="#projects"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            View My Work
          </a>
          <a href="mailto:hassanaliimran11@gmail.com" className="btn btn-outline">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
