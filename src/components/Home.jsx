function Home() {
  return (
    <section id="home" className="home-section">
      <h1>Hi, I'm Paarth</h1>
      <p>I am a beginner web developer who loves building simple and clean websites.</p>
      <button
        className="btn"
        onClick={() =>
          document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })
        }
      >
        View My Projects
      </button>
    </section>
  )
}

export default Home
