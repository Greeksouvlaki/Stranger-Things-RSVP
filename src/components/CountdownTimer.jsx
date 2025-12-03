import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = new Date(targetDate) - new Date();
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const formatNumber = (num) => {
    return num.toString().padStart(2, '0');
  };

  const timeUnits = [
    { label: 'DAYS', value: timeLeft.days, format: (n) => n.toString().padStart(3, '0') },
    { label: 'HOURS', value: timeLeft.hours, format: formatNumber },
    { label: 'MINUTES', value: timeLeft.minutes, format: formatNumber },
    { label: 'SECONDS', value: timeLeft.seconds, format: formatNumber },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="flex flex-col items-center"
    >
      {/* Title */}
      <motion.h3
        className="font-benguiat font-bold text-2xl sm:text-3xl md:text-4xl text-stranger-red mb-2 tracking-wider text-center"
        style={{
          textShadow: '0 0 10px #E50914, 0 0 20px #8B0000',
        }}
      >
        THE FINAL BATTLE
      </motion.h3>
      <p className="text-gray-500 text-sm font-benguiat font-bold tracking-widest mb-6">(Below the fold)</p>

      {/* Countdown Display */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
        {timeUnits.map((unit, index) => (
          <div key={unit.label} className="flex items-center">
            <CountdownUnit
              label={unit.label}
              value={unit.format(unit.value)}
              index={index}
            />
            {index < timeUnits.length - 1 && (
              <motion.span
                className="text-stranger-red text-3xl sm:text-4xl md:text-5xl font-benguiat font-bold mx-1 sm:mx-2"
                animate={{
                  opacity: [1, 0.3, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  textShadow: '0 0 10px #E50914',
                }}
              >
                :
              </motion.span>
            )}
          </div>
        ))}
      </div>

      {/* Target Date */}
      <motion.p
        className="mt-4 text-stranger-red font-benguiat font-bold text-sm tracking-widest"
        style={{ textShadow: '0 0 5px #E50914' }}
      >
        DECEMBER 31, 1987
      </motion.p>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-6 text-gray-400 text-center max-w-md px-4 font-benguiat font-bold text-sm sm:text-base leading-relaxed"
      >
        Vecna has returned. The gate is open. Join Eleven and the party 
        for one last stand. The fate of the world hangs in the balance.
      </motion.p>
    </motion.div>
  );
};

const CountdownUnit = ({ label, value, index }) => {
  const digits = value.split('');

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="flex flex-col items-center"
    >
      {/* Digital Display */}
      <div className="flex gap-0.5 sm:gap-1">
        {digits.map((digit, digitIndex) => (
          <DigitalDigit key={digitIndex} digit={digit} />
        ))}
      </div>
      
      {/* Label */}
      <span className="text-stranger-red/70 text-[10px] sm:text-xs font-benguiat font-bold tracking-wider mt-2">
        {label}
      </span>
    </motion.div>
  );
};

const DigitalDigit = ({ digit }) => {
  return (
    <div className="relative">
      {/* Digit container */}
      <motion.div
        className="digital-number text-2xl sm:text-3xl md:text-4xl lg:text-5xl min-w-[28px] sm:min-w-[36px] md:min-w-[44px] text-center"
        style={{
          fontFamily: "'ITC Benguiat', Georgia, serif",
          fontWeight: 700,
        }}
      >
        <AnimatePresence mode="popLayout">
          <motion.span
            key={digit}
            initial={{ y: -20, opacity: 0, rotateX: -90 }}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            exit={{ y: 20, opacity: 0, rotateX: 90 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="block"
          >
            {digit}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      {/* Reflection effect */}
      <div
        className="absolute -bottom-1 left-0 right-0 h-2 opacity-20"
        style={{
          background: 'linear-gradient(180deg, #E50914 0%, transparent 100%)',
          filter: 'blur(2px)',
        }}
      />
    </div>
  );
};

export default CountdownTimer;

