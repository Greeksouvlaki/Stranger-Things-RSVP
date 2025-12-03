import { useState } from 'react';
import { motion } from 'framer-motion';

const StrangerThingsLogo = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="relative flex flex-col items-center"
    >
      {/* Main Logo */}
      <motion.div
        className="relative"
        animate={{
          filter: [
            'drop-shadow(0 0 20px #E50914) drop-shadow(0 0 40px #E50914)',
            'drop-shadow(0 0 30px #FF1744) drop-shadow(0 0 60px #FF1744)',
            'drop-shadow(0 0 20px #E50914) drop-shadow(0 0 40px #E50914)',
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {!imageError ? (
          <img
            src="/images/djfqa72-0b59929d-5558-45f2-bd4d-ec8a99c69bbb.png"
            alt="Stranger Things 5"
            className="w-full max-w-[300px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] h-auto"
            onError={() => setImageError(true)}
            style={{
              filter: 'drop-shadow(0 0 20px #E50914) drop-shadow(0 0 40px rgba(229, 9, 20, 0.5))',
            }}
          />
        ) : (
          // Fallback text logo if image is not found
          <FallbackTextLogo />
        )}
      </motion.div>

      {/* Decorative lines */}
      <div className="flex items-center gap-4 mt-6">
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-stranger-red to-transparent"
          initial={{ width: 0 }}
          animate={{ width: '100px' }}
          transition={{ delay: 0.8, duration: 1 }}
          style={{ boxShadow: '0 0 10px #E50914' }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="w-2 h-2 bg-stranger-red rounded-full"
          style={{ boxShadow: '0 0 10px #E50914, 0 0 20px #E50914' }}
        />
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-stranger-red to-transparent"
          initial={{ width: 0 }}
          animate={{ width: '100px' }}
          transition={{ delay: 0.8, duration: 1 }}
          style={{ boxShadow: '0 0 10px #E50914' }}
        />
      </div>

      {/* Background glow effect */}
      <div
        className="absolute inset-0 -z-10 blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(ellipse at center, #E50914 0%, transparent 70%)',
        }}
      />
    </motion.div>
  );
};

// Fallback text-based logo using ITC Benguiat
const FallbackTextLogo = () => {
  return (
    <div className="relative flex flex-col items-center">
      {/* STRANGER Text */}
      <motion.div
        className="relative"
        animate={{
          textShadow: [
            '0 0 20px #E50914, 0 0 40px #E50914, 0 0 60px #8B0000',
            '0 0 30px #FF1744, 0 0 60px #FF1744, 0 0 90px #E50914',
            '0 0 20px #E50914, 0 0 40px #E50914, 0 0 60px #8B0000',
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <h1
          className="font-benguiat font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-stranger-red tracking-[0.2em] sm:tracking-[0.3em]"
          style={{
            textShadow: `
              0 0 10px #E50914,
              0 0 20px #E50914,
              0 0 30px #E50914,
              0 0 40px #8B0000,
              0 0 50px #8B0000,
              2px 2px 4px rgba(0, 0, 0, 0.8)
            `,
            WebkitTextStroke: '1px #FF1744',
          }}
        >
          STRANGER
        </h1>
      </motion.div>

      {/* THINGS Text with 5 */}
      <motion.div
        className="relative -mt-2 sm:-mt-4"
        animate={{
          textShadow: [
            '0 0 20px #E50914, 0 0 40px #E50914, 0 0 60px #8B0000',
            '0 0 30px #FF1744, 0 0 60px #FF1744, 0 0 90px #E50914',
            '0 0 20px #E50914, 0 0 40px #E50914, 0 0 60px #8B0000',
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
      >
        <div className="relative">
          <h1
            className="font-benguiat font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-stranger-red tracking-[0.2em] sm:tracking-[0.3em]"
            style={{
              textShadow: `
                0 0 10px #E50914,
                0 0 20px #E50914,
                0 0 30px #E50914,
                0 0 40px #8B0000,
                0 0 50px #8B0000,
                2px 2px 4px rgba(0, 0, 0, 0.8)
              `,
              WebkitTextStroke: '1px #FF1744',
            }}
          >
            THINGS
          </h1>
          
          {/* Season 5 Number */}
          <motion.div
            className="absolute -top-8 sm:-top-12 md:-top-16 -right-4 sm:-right-8 md:-right-12"
            initial={{ opacity: 0, scale: 0, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}
          >
            <span
              className="font-benguiat font-bold text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-stranger-red"
              style={{
                textShadow: `
                  0 0 20px #E50914,
                  0 0 40px #E50914,
                  0 0 60px #E50914,
                  0 0 80px #8B0000,
                  3px 3px 6px rgba(0, 0, 0, 0.9)
                `,
                WebkitTextStroke: '2px #FF1744',
              }}
            >
              5
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Add your logo hint */}
      <p className="text-gray-600 text-xs mt-4 font-benguiat font-bold tracking-wider">
        Add logo image to /public/images/stranger-things-5-logo.png
      </p>
    </div>
  );
};

export default StrangerThingsLogo;
