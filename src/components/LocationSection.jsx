import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LocationSection = () => {
  return (
    <section id="location" className="relative py-20 px-4">
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2
          className="font-benguiat font-bold text-3xl sm:text-4xl md:text-5xl text-stranger-red tracking-wider"
          style={{
            textShadow: '0 0 20px #E50914, 0 0 40px #8B0000',
          }}
        >
          THE UPSIDE DOWN LOUNGE
        </h2>
        <p className="text-gray-500 text-sm font-benguiat font-bold tracking-widest mt-2">Location & Details</p>
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Map */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <StarcortMallMap />
        </motion.div>

        {/* Event Details */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          <EventDetail
            label="DATE"
            value="December 31, 1987"
            icon={CalendarIcon}
          />
          <EventDetail
            label="DASE"
            value="12:00 PM – Dae Muuato"
            icon={TimeIcon}
          />
          <EventDetail
            label="TIME"
            value="10:00 – 20 PM"
            icon={ClockIcon}
          />
          <EventDetail
            label="ADDRESS"
            value={
              <>
                275 Starcourt Place, Palace Road,
                <br />
                Hawkins, GX 25338
              </>
            }
            icon={LocationIcon}
          />
          <EventDetail
            label="DRESS CODE"
            value="80s Survival Gear / Hawkins High Spirit / Hellfire Club Attire"
            icon={ShirtIcon}
          />

          {/* Social Share */}
          <div className="pt-6 border-t border-stranger-red/20">
            <div className="flex items-center gap-4 mb-3">
              <SocialIcon platform="instagram" />
              <SocialIcon platform="twitter" />
              <SocialIcon platform="tiktok" />
            </div>
            <p className="text-stranger-red font-benguiat font-bold text-sm tracking-wider">
              SHARE YOUR ALLIANCE
            </p>
            <p className="text-gray-500 text-xs font-benguiat font-bold tracking-wide mt-1">
              #StrangerThingsFinale
              <br />
              #HawkinsNeedsYou
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const StarcortMallMap = () => {
  const [activeLocation, setActiveLocation] = useState(null);

  const locations = [
    { id: 1, name: 'THE SCREENING ROOM', sublabel: '(Starcourt Mall)', x: 30, y: 25 },
    { id: 2, name: 'THE ARCADE', sublabel: '(Palace Arcade)', x: 20, y: 55 },
    { id: 3, name: 'THE SNACK BAR', sublabel: '(Scoops Ahoy)', x: 65, y: 55 },
    { id: 4, name: 'THE SAFE ZONE', sublabel: "(Byers' Castle)", x: 35, y: 80 },
  ];

  return (
    <div className="relative w-full aspect-square max-w-md mx-auto">
      {/* Map Background */}
      <div
        className="absolute inset-0 rounded-lg overflow-hidden"
        style={{
          background: `
            linear-gradient(180deg, 
              rgba(139, 0, 0, 0.3) 0%, 
              rgba(10, 10, 10, 0.9) 50%,
              rgba(107, 91, 149, 0.2) 100%
            )
          `,
          border: '2px solid rgba(229, 9, 20, 0.3)',
          boxShadow: 'inset 0 0 50px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* Upside Down atmosphere */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 30% 20%, rgba(229, 9, 20, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 70% 80%, rgba(107, 91, 149, 0.1) 0%, transparent 50%)
            `,
          }}
        />

        {/* Creepy trees/vines silhouettes */}
        <svg
          className="absolute inset-0 w-full h-full opacity-30"
          viewBox="0 0 400 400"
          preserveAspectRatio="none"
        >
          {/* Dead trees */}
          <path
            d="M50,400 L60,300 L40,280 L55,260 L45,200 L70,180 L50,150 L80,100 L60,80"
            stroke="#1a1a1a"
            strokeWidth="8"
            fill="none"
          />
          <path
            d="M350,400 L340,320 L360,280 L345,250 L360,200 L330,170"
            stroke="#1a1a1a"
            strokeWidth="8"
            fill="none"
          />
          
          {/* Floating particles/spores */}
          {[...Array(20)].map((_, i) => (
            <motion.circle
              key={i}
              cx={Math.random() * 400}
              cy={Math.random() * 400}
              r={1 + Math.random() * 2}
              fill="#E50914"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0.5, 0],
                y: [0, -50],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </svg>

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(229, 9, 20, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(229, 9, 20, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Location Pins */}
      {locations.map((location) => (
        <MapPin
          key={location.id}
          location={location}
          isActive={activeLocation === location.id}
          onHover={() => setActiveLocation(location.id)}
          onLeave={() => setActiveLocation(null)}
        />
      ))}

      {/* Map border glow */}
      <motion.div
        className="absolute inset-0 rounded-lg pointer-events-none"
        animate={{
          boxShadow: [
            '0 0 20px rgba(229, 9, 20, 0.3)',
            '0 0 40px rgba(229, 9, 20, 0.5)',
            '0 0 20px rgba(229, 9, 20, 0.3)',
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};

const MapPin = ({ location, isActive, onHover, onLeave }) => {
  return (
    <motion.div
      className="absolute z-10"
      style={{
        left: `${location.x}%`,
        top: `${location.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Pin */}
      <motion.div
        className="relative"
        animate={{
          scale: isActive ? 1.2 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        {/* Pulse ring */}
        <motion.div
          className="absolute inset-0 w-4 h-4 bg-stranger-red rounded-full"
          style={{
            transform: 'translate(-50%, -50%)',
            left: '50%',
            top: '50%',
          }}
          animate={{
            scale: [1, 2, 1],
            opacity: [0.6, 0, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Main pin dot */}
        <div
          className="w-4 h-4 bg-stranger-red rounded-full relative"
          style={{
            boxShadow: '0 0 10px #E50914, 0 0 20px #E50914',
          }}
        >
          <div className="absolute inset-1 bg-white/30 rounded-full" />
        </div>
      </motion.div>

      {/* Tooltip */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 -translate-x-1/2 -top-16 whitespace-nowrap"
          >
            <div
              className="bg-stranger-black/95 border border-stranger-red/50 px-3 py-2 rounded"
              style={{
                boxShadow: '0 0 20px rgba(229, 9, 20, 0.3)',
              }}
            >
              <p className="font-benguiat font-bold text-stranger-red text-xs tracking-wider">
                {location.name}
              </p>
              <p className="text-gray-500 text-[10px] font-benguiat font-bold">
                {location.sublabel}
              </p>
            </div>
            {/* Arrow */}
            <div
              className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 bg-stranger-black border-r border-b border-stranger-red/50 transform rotate-45"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const EventDetail = ({ label, value, icon: Icon }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="flex items-start gap-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ x: 5 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <motion.div
        className="flex-shrink-0 w-8 h-8 flex items-center justify-center"
        animate={{
          color: isHovered ? '#E50914' : '#4A0000',
        }}
      >
        <Icon />
      </motion.div>
      <div>
        <motion.p
          className="font-benguiat font-bold text-sm tracking-wider"
          animate={{
            color: isHovered ? '#E50914' : '#E50914',
            textShadow: isHovered ? '0 0 10px #E50914' : '0 0 0px transparent',
          }}
        >
          {label}
        </motion.p>
        <p className="text-gray-300 font-benguiat font-bold text-sm mt-1">{value}</p>
      </div>
    </motion.div>
  );
};

const SocialIcon = ({ platform }) => {
  const [isHovered, setIsHovered] = useState(false);

  const icons = {
    instagram: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
    twitter: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
      </svg>
    ),
    tiktok: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
      </svg>
    ),
  };

  return (
    <motion.a
      href="#"
      className="w-10 h-10 rounded-full border-2 border-stranger-red/50 flex items-center justify-center text-stranger-red/70 hover:text-stranger-red hover:border-stranger-red transition-colors"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        boxShadow: isHovered
          ? '0 0 20px rgba(229, 9, 20, 0.5)'
          : '0 0 0px transparent',
      }}
    >
      {icons[platform]}
    </motion.a>
  );
};

// Icons
const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm-8 4H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/>
  </svg>
);

const TimeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z"/>
  </svg>
);

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
  </svg>
);

const ShirtIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M21.6 5.3l-4.2-2.1c-.1-.1-.3-.1-.4-.1L12 4 7 3.1c-.1 0-.3 0-.4.1L2.4 5.3c-.4.2-.6.7-.4 1.1l1.5 3c.2.4.7.5 1.1.3l1.4-.7V19c0 .6.4 1 1 1h10c.6 0 1-.4 1-1V9l1.4.7c.4.2.9.1 1.1-.3l1.5-3c.2-.4 0-.9-.4-1.1z"/>
  </svg>
);

export default LocationSection;

