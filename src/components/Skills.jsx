function Skills() {
  // simple array of skills - you can add or remove skills here
  const skillsList = ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'Basic Node.js']

  return (
    <section id="skills">
      <h2>My Skills</h2>
      <div className="skills-list">
        {skillsList.map((skill) => (
          <div className="skill-box" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
