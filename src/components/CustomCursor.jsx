import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [trail, setTrail] = useState([]);

  const updateMousePosition = useCallback((e) => {
    const newPosition = { x: e.clientX, y: e.clientY };
    setMousePosition(newPosition);
    
    // Add to trail
    setTrail(prev => {
      const newTrail = [...prev, { ...newPosition, id: Date.now() }];
      return newTrail.slice(-8); // Keep last 8 positions
    });

    // Check if hovering over clickable element
    const target = e.target;
    const isClickable = 
      target.tagName === 'BUTTON' ||
      target.tagName === 'A' ||
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.closest('button') ||
      target.closest('a') ||
      target.style.cursor === 'pointer' ||
      window.getComputedStyle(target).cursor === 'pointer';
    
    setIsPointer(isClickable);
  }, []);

  const handleMouseDown = useCallback(() => {
    setIsClicking(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsClicking(false);
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [updateMousePosition, handleMouseDown, handleMouseUp]);

  // Clear old trail particles
  useEffect(() => {
    const interval = setInterval(() => {
      setTrail(prev => prev.slice(-6));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Cursor Trail */}
      <AnimatePresence>
        {trail.map((point, index) => (
          <motion.div
            key={point.id}
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: 0, scale: 0.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="fixed pointer-events-none z-[10000]"
            style={{
              left: point.x,
              top: point.y,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div
              className="w-2 h-2 rounded-full bg-stranger-red"
              style={{
                boxShadow: '0 0 10px #E50914, 0 0 20px #E50914',
                opacity: (index + 1) / trail.length * 0.5,
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Main Cursor */}
      <motion.div
        className="fixed pointer-events-none z-[10001]"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: isClicking ? 0.8 : isPointer ? 1.2 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
        style={{
          transform: 'translate(-50%, -50%)',
        }}
      >
        {/* Outer glow ring */}
        <motion.div
          className="absolute -inset-4 rounded-full"
          animate={{
            opacity: isPointer ? 0.6 : 0.3,
            scale: isPointer ? 1.3 : 1,
          }}
          style={{
            background: 'radial-gradient(circle, rgba(229, 9, 20, 0.4) 0%, transparent 70%)',
            filter: 'blur(8px)',
          }}
        />
        
        {/* Retro Digital Arrow Cursor */}
        <svg
          width="24"
          height="28"
          viewBox="0 0 24 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-glow-lg"
          style={{
            filter: `drop-shadow(0 0 10px #E50914) drop-shadow(0 0 20px #E50914) ${isPointer ? 'drop-shadow(0 0 30px #FF1744)' : ''}`,
          }}
        >
          {/* Arrow body - pixelated retro style */}
          <path
            d="M2 2L2 22L7 17L12 26L16 24L11 15L18 15L2 2Z"
            fill="#E50914"
            stroke="#FF1744"
            strokeWidth="1.5"
          />
          {/* Inner highlight */}
          <path
            d="M4 5L4 18L7 15L10 21L12 20L9 14L14 14L4 5Z"
            fill="#FF4444"
            opacity="0.6"
          />
        </svg>

        {/* Pulse effect when hovering interactive elements */}
        {isPointer && (
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              background: 'radial-gradient(circle, #E50914 0%, transparent 70%)',
            }}
          />
        )}
      </motion.div>

      {/* Click ripple effect */}
      <AnimatePresence>
        {isClicking && (
          <motion.div
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="fixed pointer-events-none z-[9999] w-8 h-8 rounded-full border-2 border-stranger-red"
            style={{
              left: mousePosition.x,
              top: mousePosition.y,
              transform: 'translate(-50%, -50%)',
              boxShadow: '0 0 20px #E50914',
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default CustomCursor;

