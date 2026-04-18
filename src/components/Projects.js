const projects = [
  {
    title: 'MERN To-Do App',
    description:
      'Full-stack task manager with complete CRUD operations and persistent MongoDB storage via Mongoose. RESTful Express API consumed by a React frontend using useState and useEffect hooks.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/hassanali775/todo-mern',
  },
  {
    title: 'Blog System',
    description:
      'Create and read blog posts via Express REST routes with content stored in MongoDB. Features dynamic routing with React Router and a mobile-friendly, SEO-structured layout.',
    tech: ['React.js', 'React Router', 'Express.js', 'MongoDB'],
    github: 'https://github.com/hassanali775/blog-app',
  },
  {
    title: 'Portfolio Website',
    description:
      'Responsive single-page portfolio with reusable React components. UI designed in Figma before development. Deployed on Vercel with smooth scroll navigation and optimised load performance.',
    tech: ['React.js', 'CSS3', 'Figma'],
    github: 'https://github.com/hassanali775/portfolio',
    live: 'https://hassan-ali-imran.vercel.app',
  },
];

function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="section-inner">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.title} className="project-card">
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.description}</p>
              <div className="project-tech">
                {p.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-sm">
                  GitHub
                </a>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline">
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
