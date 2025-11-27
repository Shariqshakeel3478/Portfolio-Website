import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hero from '../components/Hero'
import "tailwindcss";
import About from '../components/About'
import Portfolio from '../components/Portfolio'
import Contact from '../components/Contact'
import Header from '../components/Header'
import Skills from '../components/Skills'
import Experiences from '../components/Experiences'
import Projects from '../components/Projects'
import Footer from '../components/Footer'


function App() {


  return (
    // <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white'>

    // </div>
    <>
      <Header />
      <Hero />
      <About />
      <Skills />
      <Experiences />
      <Projects />
      <Contact />
      <Footer />


    </>
  )
}

export default App
