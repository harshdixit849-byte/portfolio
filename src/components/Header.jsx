function Header({ isLoggedIn, onLoginClick, onLogout }) {
  // simple function to scroll to a section when a nav link is clicked
  function scrollToSection(id) {
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="header">
      <div className="logo">My Portfolio</div>

      <div className="nav-links">
        <button onClick={() => scrollToSection('home')}>Home</button>
        <button onClick={() => scrollToSection('about')}>About</button>
        <button onClick={() => scrollToSection('skills')}>Skills</button>
        <button onClick={() => scrollToSection('projects')}>Projects</button>
        <button onClick={() => scrollToSection('contact')}>Contact</button>
      </div>

      
    </div>
  )
}

export default Header
