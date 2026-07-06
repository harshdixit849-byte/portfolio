function Projects({ isLoggedIn }) {
  // simple array of projects - replace with your own projects
  const projectList = [
    { title: 'To-Do List App', description: 'A simple app to add and remove daily tasks.' },
    { title: 'Weather App', description: 'Shows the current weather using a weather API.' },
    { title: 'Calculator', description: 'A basic calculator built with JavaScript.' },
  ]

  return (
    <section id="projects">
      <h2>My Projects</h2>
      <div className="project-list">
        {projectList.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {isLoggedIn ? (
              <p className="locked-text">Extra details unlocked after login.</p>
            ) : (
              <p className="locked-text">Login to see more details about this project.</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
