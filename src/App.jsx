import React from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WorkShowcase from './components/WorkShowcase'
import Services from './components/Services'
import SpotifySection from './components/SpotifySection'
import ImageGallery from './components/ImageGallery'
import Collaboration from './components/Collaboration'
import Footer from './components/Footer'

function App() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      width: '100%',
      backgroundColor: '#050505',
      color: '#ffffff'
    }}>
      <Navbar />
      <Hero />
      <About />
      <WorkShowcase />
      <Services />
      <SpotifySection />
      <ImageGallery />
      <Collaboration />
      <Footer />
    </div>
  )
}

export default App
