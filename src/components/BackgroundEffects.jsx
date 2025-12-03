import { motion } from 'framer-motion';

const BackgroundEffects = () => {
  return (
    <>
      {/* Base gradient background */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse at 20% 20%, rgba(139, 0, 0, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(107, 91, 149, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(10, 10, 10, 1) 0%, #0A0A0A 100%),
            linear-gradient(180deg, #0D0D0D 0%, #0A0A0A 50%, #050505 100%)
          `,
        }}
      />

      {/* Animated glowing tendrils */}
      <motion.div 
        className="tendril tendril-1"
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div 
        className="tendril tendril-2"
        animate={{
          opacity: [0.2, 0.4, 0.2],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />
      <motion.div 
        className="tendril tendril-3"
        animate={{
          opacity: [0.15, 0.3, 0.15],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 4,
        }}
      />

      {/* Upside Down particles/spores */}
      <div className="fixed inset-0 z-[2] pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-stranger-red rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 0.5, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Floating ash/debris */}
      <div className="fixed inset-0 z-[2] pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`ash-${i}`}
            className="absolute w-0.5 h-0.5 bg-gray-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-5%',
            }}
            animate={{
              y: [0, -window.innerHeight * 1.2],
              x: [0, (Math.random() - 0.5) * 100],
              rotate: [0, 360],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* CRT scanlines */}
      <div className="scanlines" />

      {/* Film grain/noise */}
      <div className="noise" />

      {/* Vignette effect */}
      <div 
        className="fixed inset-0 z-[3] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(0, 0, 0, 0.6) 100%)`,
        }}
      />

      {/* Lightning flicker effect (occasional) */}
      <motion.div
        className="fixed inset-0 z-[4] pointer-events-none bg-white"
        animate={{
          opacity: [0, 0, 0, 0.1, 0, 0.05, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </>
  );
};

export default BackgroundEffects;

