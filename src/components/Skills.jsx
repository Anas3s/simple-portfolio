const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'Networking Basics']

function Skills() {
  return (
    <section id="skills">
      <div className="container" data-aos="fade-up">
        <h2 className="section-title">Skills</h2>
        <div className="skills-list">
          {skills.map((skill) => (
            <span className="skill-badge" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
