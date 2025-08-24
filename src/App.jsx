import React from "react"
import Hero from "./Pages/Hero"
import About from "./Pages/About"
import Project from "./Pages/Project"
import Navbar from "./components/Navbar"
import Contact from "./components/Contact"


const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Project />
      <Contact />
    </>

  )
}

export default App
