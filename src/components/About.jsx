import React from 'react'
import { motion } from 'framer-motion'
import { FaMicrophone, FaHeadphones, FaMusic } from 'react-icons/fa'

const About = () => {
  const features = [
    {
      icon: <FaMicrophone className="text-4xl" />,
      title: 'Professional Recording',
      description: 'State-of-the-art recording equipment for crystal-clear sound quality.',
    },
    {
      icon: <FaHeadphones className="text-4xl" />,
      title: 'Mixing & Mastering',
      description: 'Expert audio engineering to make your music sound professional.',
    },
    {
      icon: <FaMusic className="text-4xl" />,
      title: 'Music Production',
      description: 'Full production services from concept to final master.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Faster stagger
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 }, // Reduced movement
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5, // Faster
        ease: [0.4, 0, 0.2, 1], // Optimized easing
      },
    },
  }

  return (
    <section id="about" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#0F0F0F' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">About</span> Babymoon Records
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
            We are a passionate music production studio dedicated to bringing your musical vision to life.
            With years of experience and cutting-edge technology, we create sounds that inspire.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="music-card text-center group"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              style={{
                willChange: 'transform',
                transform: 'translateZ(0)',
              }}
            >
              <motion.div 
                className="text-red-500 mb-4 flex justify-center"
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm sm:text-base">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { number: '100+', label: 'Projects' },
            { number: '50+', label: 'Artists' },
            { number: '10+', label: 'Years Experience' },
            { number: '24/7', label: 'Support' },
          ].map((stat, index) => (
            <motion.div 
              key={index} 
              className="text-center glass-effect rounded-xl p-4 sm:p-6"
              variants={itemVariants}
              whileHover={{ scale: 1.1, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-400 text-sm sm:text-base">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About
