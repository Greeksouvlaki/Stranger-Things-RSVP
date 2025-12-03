import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Header,
  CustomCursor,
  BackgroundEffects,
  HeroSection,
  RSVPSection,
  LocationSection,
  GallerySection,
  Footer,
} from './components';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Simulate loading time for dramatic effect
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-stranger-black overflow-x-hidden">
      {/* Custom Cursor */}
      {isMounted && <CustomCursor />}
      
      {/* Background Effects */}
      <BackgroundEffects />

      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      {/* Main Content */}
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10"
          >
            {/* Header */}
            <Header />

            {/* Main Sections */}
            <main>
              {/* Hero Section */}
              <HeroSection />

              {/* Mission/RSVP Section Divider */}
              <SectionDivider id="mission" />

              {/* RSVP Section */}
              <RSVPSection />

              {/* Location Section */}
              <LocationSection />

              {/* Gallery Section */}
              <GallerySection />
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const LoadingScreen = () => {
  return (
    <motion.div
      className="fixed inset-0 z-[200] bg-stranger-black flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Flickering lights effect */}
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundColor: [
            'rgba(229, 9, 20, 0)',
            'rgba(229, 9, 20, 0.05)',
            'rgba(229, 9, 20, 0)',
            'rgba(229, 9, 20, 0.1)',
            'rgba(229, 9, 20, 0)',
          ],
        }}
        transition={{
          duration: 0.5,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />

      {/* Loading text */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.h1
          className="font-benguiat font-bold text-4xl sm:text-5xl md:text-6xl text-stranger-red tracking-[0.3em]"
          style={{
            textShadow: '0 0 20px #E50914, 0 0 40px #E50914',
          }}
          animate={{
            textShadow: [
              '0 0 20px #E50914, 0 0 40px #E50914',
              '0 0 10px #E50914, 0 0 20px #E50914',
              '0 0 30px #FF1744, 0 0 60px #FF1744',
              '0 0 20px #E50914, 0 0 40px #E50914',
            ],
            opacity: [1, 0.7, 1, 0.8, 1],
          }}
          transition={{
            duration: 0.3,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          ST
        </motion.h1>
        
        <motion.p
          className="font-benguiat font-bold text-gray-500 text-sm tracking-[0.5em] mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          ENTERING THE UPSIDE DOWN
        </motion.p>

        {/* Loading bar */}
        <motion.div className="mt-8 w-48 h-1 bg-stranger-dark-red/30 rounded-full overflow-hidden mx-auto">
          <motion.div
            className="h-full bg-stranger-red"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            style={{
              boxShadow: '0 0 10px #E50914',
            }}
          />
        </motion.div>

        {/* Floating particles around loader */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-stranger-red rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                y: [0, -50],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Christmas lights flicker (bottom) */}
      <div className="absolute bottom-20 left-0 right-0 flex justify-center gap-6">
        {[...'STRANGER'].map((letter, i) => (
          <motion.div
            key={i}
            className="w-4 h-4 rounded-full"
            style={{
              backgroundColor: ['#E50914', '#FFFF00', '#00FF00', '#0000FF', '#FF00FF'][i % 5],
            }}
            animate={{
              opacity: [0, 1, 0, 1, 0],
              boxShadow: [
                '0 0 5px currentColor',
                '0 0 20px currentColor',
                '0 0 5px currentColor',
                '0 0 15px currentColor',
                '0 0 5px currentColor',
              ],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

const SectionDivider = ({ id }) => {
  return (
    <div id={id} className="relative py-8">
      <motion.div
        className="max-w-4xl mx-auto px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-4">
          <motion.div
            className="h-px flex-1 max-w-32 bg-gradient-to-r from-transparent to-stranger-red/50"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ transformOrigin: 'left' }}
          />
          
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="relative"
          >
            <svg
              viewBox="0 0 40 40"
              className="w-10 h-10"
              fill="none"
            >
              {/* Stylized Stranger Things inspired symbol */}
              <motion.circle
                cx="20"
                cy="20"
                r="18"
                stroke="#E50914"
                strokeWidth="1"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.path
                d="M20 5 L20 35 M5 20 L35 20"
                stroke="#E50914"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
              />
              <circle cx="20" cy="20" r="4" fill="#E50914" />
            </svg>
            
            <motion.div
              className="absolute inset-0"
              animate={{
                boxShadow: [
                  '0 0 10px #E50914',
                  '0 0 20px #E50914',
                  '0 0 10px #E50914',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ borderRadius: '50%' }}
            />
          </motion.div>
          
          <motion.div
            className="h-px flex-1 max-w-32 bg-gradient-to-l from-transparent to-stranger-red/50"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ transformOrigin: 'right' }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default App;

