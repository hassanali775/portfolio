function Contact() {
  return (
    <section id="contact" className="section contact bg-light">
      <div className="section-inner contact-inner">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-sub">
          I'm currently looking for internship opportunities. Whether you have a question or just
          want to say hi, my inbox is always open!
        </p>
        <a href="mailto:hassanaliimran11@gmail.com" className="btn btn-primary btn-lg">
          Say Hello ✉️
        </a>
        <div className="social-links">
          <a href="https://github.com/hassanali775" target="_blank" rel="noreferrer">GitHub</a>
          <span>·</span>
          <a href="https://www.linkedin.com/in/hassan-ali-imran-aa47a3325" target="_blank" rel="noreferrer">LinkedIn</a>
          <span>·</span>
          <a href="mailto:hassanaliimran11@gmail.com">Email</a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
