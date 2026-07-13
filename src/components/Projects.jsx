const projects = [
  {
    title: 'This Portfolio',
    description: 'My personal portfolio website, built with React and AOS animations.',
  },
]

function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Projects</h2>
        <div className="projects-list">
          {projects.map((project) => (
            <div className="project-card" key={project.title} data-aos="fade-up">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
