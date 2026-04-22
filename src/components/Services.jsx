import React from 'react'
import { motion } from 'framer-motion'
import { FaMicrophoneAlt, FaCompactDisc, FaMusic, FaVideo, FaMagic } from 'react-icons/fa'

const Services = () => {
  const services = [
    {
      icon: <FaMicrophoneAlt className="text-3xl" />,
      title: 'Recording',
      description: 'Professional studio recording with top-tier equipment',
      features: ['Vocals', 'Instruments', 'Live Sessions'],
    },
    {
      icon: <FaMagic className="text-3xl" />,
      title: 'Mastering',
      description: 'Final polish to make your music radio-ready',
      features: ['Loudness Optimization', 'Final EQ', 'Format Preparation'],
    },
    {
      icon: <FaMusic className="text-3xl" />,
      title: 'Production',
      description: 'Complete music production from concept to completion',
      features: ['Songwriting', 'Arrangement', 'Instrumentation'],
    },
    {
      icon: <FaCompactDisc className="text-3xl" />,
      title: 'Album Production',
      description: 'Full album production and project management',
      features: ['Concept Development', 'Track Sequencing', 'Artwork Coordination'],
    },
    {
      icon: <FaVideo className="text-3xl" />,
      title: 'Audio for Video',
      description: 'Sound design and audio post-production for videos',
      features: ['Sound Effects', 'Music Sync', 'Voiceover'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="services" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#0F0F0F' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive music production services to bring your vision to life
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="music-card group hover:border-red-500/50"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="text-red-500 mb-4"
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {service.icon}
              </motion.div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-4 text-sm sm:text-base">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <motion.li 
                    key={idx} 
                    className="text-gray-300 flex items-center text-sm sm:text-base"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + idx * 0.1 }}
                  >
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div 
          className="mt-12 sm:mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.a
            href="#collaborate"
            className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-red-600 to-red-700 rounded-full font-semibold text-sm sm:text-base"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(220, 38, 38, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            Get Started Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
