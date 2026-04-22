import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaSpotify, FaPlay, FaPause } from 'react-icons/fa'

/**
 * Spotify Integration Component
 * 
 * To set up Spotify integration:
 * 1. Go to https://artists.spotify.com and get your Artist ID
 * 2. Replace 'your-artist-id' in the iframe src below with your actual Artist ID
 * 3. Update the spotifyProfile object with your actual profile data
 * 4. Update the tracks array with your actual tracks (you can fetch these via Spotify Web API if needed)
 * 5. Update the Spotify profile link with your actual Spotify profile URL
 */
const SpotifySection = () => {
  const [isPlaying, setIsPlaying] = useState(false)

  // Replace these with your actual Spotify data
  const spotifyProfile = {
    name: 'Babymoon Records',
    followers: '12.5K',
    monthlyListeners: '45.2K',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
  }

  const tracks = [
    {
      id: 1,
      name: 'Midnight Vibes',
      artist: 'Babymoon Records',
      album: 'Night Sessions',
      duration: '3:45',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    },
    {
      id: 2,
      name: 'Electric Dreams',
      artist: 'Babymoon Records',
      album: 'Digital Waves',
      duration: '4:12',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    },
    {
      id: 3,
      name: 'Urban Stories',
      artist: 'Babymoon Records',
      album: 'City Life',
      duration: '3:28',
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
    },
    {
      id: 4,
      name: 'Acoustic Sessions',
      artist: 'Babymoon Records',
      album: 'Unplugged',
      duration: '4:05',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop',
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section id="spotify" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#050505' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <FaSpotify className="text-3xl sm:text-4xl text-green-400" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              <span className="text-gradient">Spotify</span> Profile
            </h2>
          </div>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
            Listen to our latest releases and follow us on Spotify
          </p>
        </motion.div>

        {/* Profile Card */}
        <motion.div 
          className="mb-12 sm:mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-effect rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={spotifyProfile.image}
                  alt={spotifyProfile.name}
                  className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl object-cover shadow-2xl"
                />
                <motion.div 
                  className="absolute -bottom-3 sm:-bottom-4 -right-3 sm:-right-4 bg-green-400 text-babymoon-darker p-2 sm:p-3 rounded-full"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <FaSpotify className="text-xl sm:text-2xl" />
                </motion.div>
              </motion.div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">{spotifyProfile.name}</h3>
                <div className="flex flex-wrap gap-4 sm:gap-6 justify-center md:justify-start mb-4 sm:mb-6">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-gradient">{spotifyProfile.followers}</div>
                    <div className="text-gray-400 text-sm sm:text-base">Followers</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-gradient">{spotifyProfile.monthlyListeners}</div>
                    <div className="text-gray-400 text-sm sm:text-base">Monthly Listeners</div>
                  </div>
                </div>
                <motion.a
                  href="https://open.spotify.com/artist/your-profile-id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-3 bg-green-500 hover:bg-green-600 rounded-full font-semibold transition-colors duration-300 text-sm sm:text-base"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaSpotify className="text-lg sm:text-xl" />
                  Follow on Spotify
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tracks */}
        <div>
          <motion.h3 
            className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Popular Tracks
          </motion.h3>
          <motion.div 
            className="space-y-3 sm:space-y-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {tracks.map((track, index) => (
              <motion.div
                key={track.id}
                className="glass-effect rounded-xl p-3 sm:p-4 hover:bg-white/10 transition-all duration-300 group cursor-pointer"
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="relative w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0">
                    <img
                      src={track.image}
                      alt={track.album}
                      className="w-full h-full rounded-lg object-cover"
                    />
                    <motion.button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {isPlaying ? (
                        <FaPause className="text-white text-sm sm:text-lg" />
                      ) : (
                        <FaPlay className="text-white text-sm sm:text-lg ml-0.5 sm:ml-1" />
                      )}
                    </motion.button>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-base sm:text-lg truncate">{track.name}</div>
                    <div className="text-gray-400 text-xs sm:text-sm truncate">{track.artist}</div>
                  </div>
                  <div className="hidden md:block text-gray-400 text-sm">{track.album}</div>
                  <div className="text-gray-400 text-xs sm:text-sm">{track.duration}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Spotify Embed Widget */}
        <motion.div 
          className="mt-8 sm:mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-effect rounded-2xl p-4 sm:p-6">
            <h4 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Listen Now</h4>
            <div className="bg-black/30 rounded-lg p-3 sm:p-4">
              <iframe
                src="https://open.spotify.com/embed/artist/your-artist-id?utm_source=generator&theme=0"
                width="100%"
                height="352"
                frameBorder="0"
                allowtransparency="true"
                allow="encrypted-media"
                className="rounded-lg"
                title="Spotify Player"
              ></iframe>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default SpotifySection
