import React from 'react'
import Hero from './Components/Hero'
import About from './Components/About'
import Navbar from './Components/Navbar'

const App = () => {
  return (
    <div className='relative min-h-screen w-full'>
      <Navbar />
      <Hero />
      <About />
    </div>
  )
}

export default App