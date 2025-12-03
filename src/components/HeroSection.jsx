import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import StrangerThingsLogo from './StrangerThingsLogo';
import CountdownTimer from './CountdownTimer';
import VideoPlayer from './VideoPlayer';

const HeroSection = () => {
  const [isShaking, setIsShaking] = useState(false);

  const handleEnterRift = useCallback(() => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
    
    // Scroll to RSVP section
    setTimeout(() => {
      const rsvpSection = document.querySelector('#rsvp');
      if (rsvpSection) {
        rsvpSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 600);
  }, []);

  // Target date for the finale event (December 31, 2025)
  const targetDate = '2025-12-31T20:00:00';

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex flex-col items-center justify-center pt-20 pb-16 px-4 ${
        isShaking ? 'screen-shake' : ''
      }`}
    >
      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <StrangerThingsLogo />
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-8 text-center"
        >
          <p
            className="font-benguiat font-bold text-lg sm:text-xl md:text-2xl text-white tracking-[0.15em] sm:tracking-[0.2em] leading-relaxed"
            style={{
              textShadow: '0 0 10px rgba(255, 255, 255, 0.3)',
            }}
          >
            YOU'RE INVITED TO THE END.
          </p>
          <p
            className="font-benguiat font-bold text-lg sm:text-xl md:text-2xl text-white tracking-[0.15em] sm:tracking-[0.2em] leading-relaxed"
            style={{
              textShadow: '0 0 10px rgba(255, 255, 255, 0.3)',
            }}
          >
            HAWKINS IS FALLING.
          </p>
          <p
            className="font-benguiat font-bold text-lg sm:text-xl md:text-2xl text-white tracking-[0.15em] sm:tracking-[0.2em] leading-relaxed"
            style={{
              textShadow: '0 0 10px rgba(255, 255, 255, 0.3)',
            }}
          >
            WILL YOU BE THERE?
          </p>
        </motion.div>

        {/* Enter the Rift Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.6, type: 'spring' }}
          className="mt-10"
        >
          <EnterRiftButton onClick={handleEnterRift} />
        </motion.div>

        {/* Countdown Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-16 w-full"
        >
          <CountdownTimer targetDate={targetDate} />
        </motion.div>

        {/* Video Player */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-16 w-full"
        >
          <VideoPlayer />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{
          y: [0, 10, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <svg
          className="w-6 h-10 text-stranger-red"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 40"
          style={{
            filter: 'drop-shadow(0 0 5px #E50914)',
          }}
        >
          <rect x="6" y="2" width="12" height="20" rx="6" strokeWidth="2" />
          <motion.circle
            cx="12"
            cy="10"
            r="2"
            fill="#E50914"
            animate={{
              y: [0, 6, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </svg>
      </motion.div>
    </section>
  );
};

const EnterRiftButton = ({ onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      className="relative px-8 sm:px-12 py-4 sm:py-5 font-benguiat font-bold text-sm sm:text-base tracking-[0.2em] overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{
        background: 'transparent',
        border: '2px solid #E50914',
        color: '#E50914',
      }}
      animate={{
        boxShadow: isHovered
          ? [
              '0 0 20px #E50914, 0 0 40px #E50914, 0 0 60px #E50914, inset 0 0 20px rgba(229, 9, 20, 0.3)',
              '0 0 30px #FF1744, 0 0 60px #FF1744, 0 0 90px #FF1744, inset 0 0 30px rgba(255, 23, 68, 0.4)',
              '0 0 20px #E50914, 0 0 40px #E50914, 0 0 60px #E50914, inset 0 0 20px rgba(229, 9, 20, 0.3)',
            ]
          : '0 0 10px #E50914, 0 0 20px rgba(229, 9, 20, 0.3)',
      }}
      transition={{
        boxShadow: {
          duration: 0.5,
          repeat: isHovered ? Infinity : 0,
          ease: 'easeInOut',
        },
      }}
    >
      {/* Background sweep effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-stranger-red/20 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: isHovered ? '100%' : '-100%' }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      />

      {/* Pulsing border overlay */}
      <motion.div
        className="absolute inset-0 border-2 border-stranger-red"
        animate={{
          opacity: isHovered ? [1, 0.5, 1] : 0,
        }}
        transition={{
          duration: 0.3,
          repeat: isHovered ? Infinity : 0,
        }}
      />

      {/* Button text */}
      <span className="relative z-10">ENTER THE RIFT</span>

      {/* Cursor indicator (shown in reference) */}
      {isHovered && (
        <motion.div
          className="absolute -right-8 top-1/2 -translate-y-1/2"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
        >
          <svg
            width="32"
            height="36"
            viewBox="0 0 24 28"
            fill="none"
            className="transform rotate-[-20deg]"
          >
            <path
              d="M2 2L2 22L7 17L12 26L16 24L11 15L18 15L2 2Z"
              fill="#E50914"
              stroke="#FF1744"
              strokeWidth="1.5"
              style={{
                filter: 'drop-shadow(0 0 10px #E50914)',
              }}
            />
          </svg>
        </motion.div>
      )}
    </motion.button>
  );
};

export default HeroSection;

