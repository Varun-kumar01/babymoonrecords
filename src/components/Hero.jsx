import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPlay, FaArrowDown, FaMusic } from 'react-icons/fa'
import coverPhoto from "../../images/coverpt.png"

/**
 * Hero Section Component
 * 
 * Features:
 * - Cover photo support (set coverPhoto variable)
 * - Animated particles background
 * - Floating music note icons
 * - Animated gradient overlays
 * - Large floating orbs for depth
 * - Glassmorphism effects
 * - Smooth animations and transitions
 * 
 * To add your cover photo:
 * 1. Replace the coverPhoto URL with your image URL
 * 2. Or set coverPhoto to null to use gradient background only
 * 3. Recommended image size: 1920x1080px or larger
 */
const Hero = () => {
  // Generate initial particles for animated background (reduced for performance)
  const generateParticles = () => {
    const particles = []
    for (let i = 0; i < 15; i++) { // Reduced from 30 to 15
      particles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1, // Slightly smaller
        duration: Math.random() * 3 + 5, // Faster animations
        delay: Math.random() * 1.5,
      })
    }
    return particles
  }

  const [particles] = useState(generateParticles())

  // ✨ ADD YOUR COVER PHOTO HERE ✨
  // Replace this URL with your cover photo, or set to null for gradient only
  // const coverPhoto = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1920&h=1080&fit=crop'
  // const coverPhoto = null // Uncomment to use gradient background only

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Faster stagger
        delayChildren: 0.2, // Reduced delay
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 }, // Reduced movement
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6, // Faster
        ease: [0.4, 0, 0.2, 1], // Optimized easing
      },
    },
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: coverPhoto ? `url(${coverPhoto})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        // Removed fixed attachment for better performance
        willChange: 'transform',
      }}
    >
      {/* Animated Gradient Overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: coverPhoto 
            ? 'linear-gradient(135deg, rgba(220, 38, 38, 0.85) 0%, rgba(185, 28, 28, 0.75) 50%, rgba(153, 27, 27, 0.85) 100%)'
            : 'linear-gradient(135deg, rgba(220, 38, 38, 0.4) 0%, rgba(185, 28, 28, 0.3) 50%, rgba(153, 27, 27, 0.4) 100%)',
        }}
      >
        {/* Animated Mesh Gradient - Optimized */}
        <motion.div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `
              radial-gradient(at 0% 0%, rgba(220, 38, 38, 0.5) 0px, transparent 50%),
              radial-gradient(at 100% 0%, rgba(185, 28, 28, 0.5) 0px, transparent 50%),
              radial-gradient(at 100% 100%, rgba(153, 27, 27, 0.5) 0px, transparent 50%),
              radial-gradient(at 0% 100%, rgba(220, 38, 38, 0.5) 0px, transparent 50%)
            `,
            willChange: 'transform',
            transform: 'translateZ(0)', // GPU acceleration
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{
            duration: 20, // Slower for better performance
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      {/* Animated Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Animated Particles - Optimized */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: 0.3,
              boxShadow: '0 0 8px rgba(255, 255, 255, 0.4)', // Reduced shadow
              willChange: 'transform',
              transform: 'translateZ(0)', // GPU acceleration
            }}
            animate={{
              y: [0, -20, 0], // Reduced movement
              x: [0, Math.random() * 15 - 7.5, 0], // Reduced movement
              opacity: [0.3, 0.5, 0.3], // Reduced opacity range
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: [0.4, 0, 0.6, 1], // Optimized easing
            }}
          />
        ))}
      </div>

      {/* Floating Music Notes - Optimized */}
      <motion.div 
        className="absolute top-20 left-4 sm:left-10 w-12 sm:w-20 h-12 sm:h-20 opacity-20"
        style={{
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
        animate={{
          y: [0, -25, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 8, // Slower for better performance
          repeat: Infinity,
          ease: [0.4, 0, 0.6, 1],
        }}
      >
        <FaMusic className="text-4xl sm:text-6xl text-white" />
      </motion.div>
      <motion.div 
        className="absolute bottom-32 right-4 sm:right-16 w-10 sm:w-16 h-10 sm:h-16 opacity-15"
        style={{
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
        animate={{
          y: [0, -25, 0],
          rotate: [0, -5, 5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          delay: 2,
          ease: [0.4, 0, 0.6, 1],
        }}
      >
        <FaMusic className="text-3xl sm:text-5xl text-white rotate-12" />
      </motion.div>
      <motion.div 
        className="absolute top-1/3 right-1/4 w-8 sm:w-12 h-8 sm:h-12 opacity-10 hidden sm:block"
        style={{
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
        animate={{
          y: [0, -25, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          delay: 4,
          ease: [0.4, 0, 0.6, 1],
        }}
      >
        <FaMusic className="text-2xl sm:text-4xl text-white -rotate-12" />
      </motion.div>

      {/* Large Floating Orbs - Optimized (reduced blur for performance) */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 rounded-full blur-2xl opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(220, 38, 38, 0.6) 0%, transparent 70%)',
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
        animate={{
          scale: [1, 1.15, 1], // Reduced scale
          x: [0, 30, 0], // Reduced movement
          y: [0, -20, 0], // Reduced movement
        }}
        transition={{
          duration: 12, // Slower
          repeat: Infinity,
          ease: [0.4, 0, 0.6, 1],
        }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-56 sm:w-80 h-56 sm:h-80 rounded-full blur-2xl opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(185, 28, 28, 0.6) 0%, transparent 70%)',
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, -30, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          delay: 3,
          ease: [0.4, 0, 0.6, 1],
        }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 w-48 sm:w-72 h-48 sm:h-72 rounded-full blur-2xl opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(153, 27, 27, 0.6) 0%, transparent 70%)',
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
        animate={{
          scale: [1, 1.25, 1],
          x: [0, 20, 0],
          y: [0, -25, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          delay: 6,
          ease: [0.4, 0, 0.6, 1],
        }}
      />

      {/* Main Content */}
      <motion.div 
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Animated Play Button */}
        {/* <motion.div 
          className="mb-6 sm:mb-8"
          variants={itemVariants}
        >
          <motion.div 
            className="inline-block p-4 sm:p-6 rounded-full backdrop-blur-md border-2 border-white/30 hover:border-white/60 transition-all duration-300 cursor-pointer group"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              boxShadow: '0 8px 32px rgba(220, 38, 38, 0.3)',
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 8px 32px rgba(220, 38, 38, 0.3)',
                '0 8px 40px rgba(220, 38, 38, 0.5)',
                '0 8px 32px rgba(220, 38, 38, 0.3)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <FaPlay 
              className="text-3xl sm:text-5xl text-white ml-1 group-hover:scale-110 transition-transform duration-300" 
            />
          </motion.div>
        </motion.div> */}
        
        {/* Animated Title */}
        <motion.h1 
          className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black mb-4 sm:mb-6 leading-tight"
          variants={itemVariants}
          style={{
            textShadow: '0 0 40px rgba(220, 38, 38, 0.5), 0 0 80px rgba(185, 28, 28, 0.3)',
          }}
        >
          <motion.span 
            className="block mb-2"
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #f3f4f6 50%, #e5e7eb 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              backgroundSize: '200% 200%',
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            Babymoon
          </motion.span>
          <motion.span 
            className="block text-white"
            style={{
              textShadow: '0 0 30px rgba(255, 255, 255, 0.5)',
              fontFamily: "'Dancing Script', cursive",
              fontWeight: 700,
              transform: 'skewX(-10deg)',
              display: 'inline-block',
            }}
          >
            Records
          </motion.span>
        </motion.h1>
        
        {/* Animated Subtitle */}
        <motion.div 
          className="mb-6 sm:mb-8 max-w-3xl mx-auto"
          variants={itemVariants}
        >
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/90 font-light mb-3 sm:mb-4 leading-relaxed"
            style={{
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
            }}
          >
            Where music meets innovation
          </motion.p>
          <motion.p 
            className="text-base sm:text-lg md:text-xl text-white/80 font-light"
            style={{
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
            }}
          >
            Creating timeless sounds that resonate with your soul
          </motion.p>
        </motion.div>
        
        {/* Animated CTA Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mt-8 sm:mt-12"
          variants={itemVariants}
        >
          <motion.a
            href="#work"
            className="group relative px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg overflow-hidden transition-all duration-300 transform"
            style={{
              background: 'linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)',
              boxShadow: '0 10px 40px rgba(220, 38, 38, 0.4), 0 0 20px rgba(185, 28, 28, 0.3)',
              willChange: 'transform',
              transform: 'translateZ(0)',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 text-white">Explore Our Work</span>
            <motion.div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(135deg, #B91C1C 0%, #DC2626 100%)',
              }}
            />
          </motion.a>
          
          <motion.a
            href="#collaborate"
            className="px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg backdrop-blur-md border-2 border-white/30 hover:border-white/60 transition-all duration-300"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
              willChange: 'transform',
              transform: 'translateZ(0)',
            }}
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-white">Start Collaborating</span>
          </motion.a>
        </motion.div>

        {/* Animated Scroll Indicator */}
        <motion.div 
          className="absolute bottom-6 sm:bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{
            willChange: 'transform',
            transform: 'translateZ(0)',
          }}
        >
          <motion.a 
            href="#about" 
            className="flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors group"
            style={{
              willChange: 'transform',
              transform: 'translateZ(0)',
            }}
            animate={{
              y: [0, 8, 0], // Reduced movement
            }}
            transition={{
              duration: 2.5, // Slower
              repeat: Infinity,
              ease: [0.4, 0, 0.6, 1],
            }}
          >
            <span className="text-xs sm:text-sm font-medium uppercase tracking-wider">Scroll</span>
            <FaArrowDown className="text-xl sm:text-2xl group-hover:scale-110 transition-transform" />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Animated Wave Effect at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-5">
        <svg 
          viewBox="0 0 1440 120" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="#0F0F0F"
            opacity="0.9"
          />
        </svg>
      </div>
    </section>
  )
}

export default Hero
