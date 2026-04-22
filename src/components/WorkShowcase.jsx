import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlay, FaExternalLinkAlt } from 'react-icons/fa'

const WorkShowcase = () => {
  const [selectedProject, setSelectedProject] = useState(0)

  const projects = [
    {
      title: 'Album: Midnight Vibes',
      artist: 'Artist Name',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
      description: 'A soulful collection of tracks that capture the essence of late-night creativity.',
      year: '2024',
    },
    {
      title: 'Single: Electric Dreams',
      artist: 'Artist Name',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=600&fit=crop',
      description: 'An electrifying single that blends electronic and acoustic elements seamlessly.',
      year: '2024',
    },
    {
      title: 'EP: Urban Stories',
      artist: 'Artist Name',
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=600&fit=crop',
      description: 'A powerful EP telling urban stories through rhythm and melody.',
      year: '2023',
    },
    {
      title: 'Album: Acoustic Sessions',
      artist: 'Artist Name',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop',
      description: 'Intimate acoustic recordings that showcase raw musical talent.',
      year: '2023',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section id="work" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#050505' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Work</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
            Explore our portfolio of musical projects and collaborations
          </p>
        </motion.div>

        {/* Featured Project */}
        <div className="mb-8 sm:mb-12">
          <motion.div 
            className="relative group"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProject}
                className="relative h-[400px] sm:h-[500px] md:h-[600px] rounded-2xl sm:rounded-3xl overflow-hidden glass-effect"
                style={{
                  backgroundImage: `url(${projects[selectedProject].image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-babymoon-darker via-transparent to-transparent"></div>
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                >
                  <motion.button 
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaPlay className="text-2xl sm:text-3xl text-white ml-1" />
                  </motion.button>
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-12">
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <span className="px-3 sm:px-4 py-1 sm:py-2 glass-effect rounded-full text-xs sm:text-sm">
                      {projects[selectedProject].year}
                    </span>
                    <span className="text-red-500 text-sm sm:text-base">{projects[selectedProject].artist}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3">
                    {projects[selectedProject].title}
                  </h3>
                  <p className="text-gray-300 text-base sm:text-lg max-w-2xl">
                    {projects[selectedProject].description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Project Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              onClick={() => setSelectedProject(index)}
              className={`music-card cursor-pointer ${
                selectedProject === index ? 'ring-2 ring-red-500' : ''
              }`}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <div
                className="h-40 sm:h-48 rounded-xl mb-3 sm:mb-4 bg-cover bg-center"
                style={{ backgroundImage: `url(${project.image})` }}
              ></div>
              <h4 className="text-lg sm:text-xl font-bold mb-2">{project.title}</h4>
              <p className="text-gray-400 text-xs sm:text-sm mb-2 sm:mb-3">{project.artist}</p>
              <div className="flex items-center justify-between">
                <span className="text-red-500 text-xs sm:text-sm">{project.year}</span>
                <FaExternalLinkAlt className="text-gray-400" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default WorkShowcase
