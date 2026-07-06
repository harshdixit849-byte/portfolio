import { useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'

function App() {
  // simple state to keep track of login status and whether the login popup is open



  return (
    <div>
      <Header
      />

      <Home />
      <About />
      <Skills />
      <Projects/>
      <Contact />

      <Footer />

    
    </div>
  )
}

export default App
