import React from 'react'
import { motion } from 'framer-motion'
import { FaMusic, FaSpotify, FaInstagram, FaTwitter, FaYoutube, FaFacebook } from 'react-icons/fa'

const Footer = () => {
  const socialLinks = [
    { icon: <FaSpotify />, href: '#', label: 'Spotify' },
    { icon: <FaInstagram />, href: '#', label: 'Instagram' },
    { icon: <FaTwitter />, href: '#', label: 'Twitter' },
    { icon: <FaYoutube />, href: '#', label: 'YouTube' },
    { icon: <FaFacebook />, href: '#', label: 'Facebook' },
  ]

  const footerLinks = [
    {
      title: 'Quick Links',
      links: [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Work', href: '#work' },
        { name: 'Services', href: '#services' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Gallery', href: '#gallery' },
        { name: 'Music', href: '#spotify' },
        { name: 'Collaborate', href: '#collaborate' },
        { name: 'Contact', href: '#collaborate' },
      ],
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <footer className="border-t border-white/10" style={{ backgroundColor: '#0F0F0F' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <motion.div 
          className="grid md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {/* Brand */}
          <motion.div 
            className="md:col-span-1"
            variants={itemVariants}
          >
            <div className="flex items-center space-x-2 mb-3 sm:mb-4">
              <FaMusic className="text-xl sm:text-2xl text-red-500" />
              <span className="text-lg sm:text-xl font-bold text-gradient">Babymoon Records</span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">
              Creating timeless sounds that resonate with your soul.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 sm:w-10 sm:h-10 glass-effect rounded-full flex items-center justify-center hover:bg-red-500/20 hover:text-red-500 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {footerLinks.map((section, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
            >
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <motion.li 
                    key={linkIndex}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: linkIndex * 0.05 }}
                  >
                    <motion.a
                      href={link.href}
                      className="text-gray-400 hover:text-red-500 transition-colors duration-200 text-xs sm:text-sm"
                      whileHover={{ x: 5 }}
                    >
                      {link.name}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Newsletter */}
          <motion.div
            variants={itemVariants}
          >
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Newsletter</h3>
            <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">
              Subscribe to get updates on new releases and projects.
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-3 sm:px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-white placeholder-gray-400 text-xs sm:text-sm"
              />
              <motion.button
                type="submit"
                className="w-full px-3 sm:px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all duration-300 text-xs sm:text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </motion.div>

        {/* Bottom */}
        <motion.div 
          className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-gray-400 text-xs sm:text-sm text-center md:text-left">
            © {new Date().getFullYear()} Babymoon Records. All rights reserved.
          </p>
          <div className="flex space-x-4 sm:space-x-6">
            <motion.a 
              href="#" 
              className="text-gray-400 hover:text-red-500 text-xs sm:text-sm transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              Privacy Policy
            </motion.a>
            <motion.a 
              href="#" 
              className="text-gray-400 hover:text-red-500 text-xs sm:text-sm transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              Terms of Service
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
