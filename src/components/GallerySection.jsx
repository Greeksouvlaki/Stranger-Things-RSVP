import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

const GallerySection = () => {
  const fileInputRef = useRef(null);

  // Placeholder gallery images
  const galleryImages = [
    { id: 1, caption: 'The Party - Season 1', rotation: -3 },
    { id: 2, caption: 'Eleven - Powers', rotation: 2 },
    { id: 3, caption: 'Upside Down Discovery', rotation: -2 },
    { id: 4, caption: 'Hawkins High', rotation: 4 },
    { id: 5, caption: 'Starcourt Mall', rotation: -1 },
    { id: 6, caption: 'Hellfire Club', rotation: 3, hasLogo: true },
  ];

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <section id="gallery" className="relative py-20 px-4">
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
          MEMORIES FROM THE VOID
        </h2>
        <p className="text-gray-500 text-sm font-benguiat font-bold tracking-widest mt-2">
          Share your Stranger Things moments
        </p>
      </motion.div>

      {/* Polaroid Gallery Grid */}
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 50, rotate: image.rotation }}
              whileInView={{ opacity: 1, y: 0, rotate: image.rotation }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100 
              }}
            >
              <PolaroidPhoto image={image} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Upload Button */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-center mt-12"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            // Handle file upload
            console.log('File selected:', e.target.files?.[0]);
          }}
        />
        <motion.button
          onClick={handleUploadClick}
          className="neon-button inline-flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          UPLOAD YOUR EVIDENCE
        </motion.button>
      </motion.div>
    </section>
  );
};

const PolaroidPhoto = ({ image }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Generate placeholder gradient based on image id
  const gradients = [
    'from-red-900 via-orange-800 to-red-900',
    'from-purple-900 via-indigo-800 to-purple-900',
    'from-blue-900 via-cyan-800 to-blue-900',
    'from-red-900 via-pink-800 to-red-900',
    'from-amber-900 via-yellow-800 to-amber-900',
    'from-emerald-900 via-teal-800 to-emerald-900',
  ];

  const gradient = gradients[(image.id - 1) % gradients.length];

  return (
    <motion.div
      className="polaroid relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      animate={{
        rotate: isHovered ? 0 : image.rotation,
        scale: isHovered ? 1.05 : 1,
        zIndex: isHovered ? 20 : 1,
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
      }}
      style={{
        transformOrigin: 'center center',
      }}
      whileHover={{
        boxShadow: '0 15px 40px rgba(0,0,0,0.4), 0 0 30px rgba(229, 9, 20, 0.3)',
      }}
    >
      {/* Photo area */}
      <div className="relative aspect-square overflow-hidden bg-gray-900">
        {/* Placeholder image with gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`}>
          {/* VHS/static overlay */}
          <div className="absolute inset-0 vhs-effect opacity-50" />
          
          {/* Noise texture */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Centered content */}
          <div className="absolute inset-0 flex items-center justify-center">
            {image.hasLogo ? (
              <HellfireClubLogo />
            ) : (
              <div className="text-center">
                <motion.div
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <svg
                    className="w-16 h-16 mx-auto text-white/30"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </motion.div>
              </div>
            )}
          </div>

          {/* Light leak effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-red-500/20"
            animate={{
              opacity: isHovered ? 0.6 : 0.3,
            }}
          />
        </div>

        {/* Hover glow overlay */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            boxShadow: isHovered
              ? 'inset 0 0 30px rgba(229, 9, 20, 0.4)'
              : 'inset 0 0 0px transparent',
          }}
        />
      </div>

      {/* Caption area */}
      <div className="pt-3 pb-2 text-center">
        <p
          className="font-benguiat font-bold text-gray-700 text-xs sm:text-sm tracking-wide"
          style={{
            fontFamily: "'ITC Benguiat', Georgia, serif",
          }}
        >
          {image.caption}
        </p>
      </div>

      {/* Tape decoration on corners */}
      <div className="absolute -top-2 -left-2 w-8 h-8 bg-yellow-100/60 transform -rotate-45 opacity-70" />
      <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-100/60 transform rotate-45 opacity-70" />

      {/* Date stamp */}
      <div className="absolute bottom-12 right-2 text-[8px] text-orange-600/80 font-mono">
        '87
      </div>
    </motion.div>
  );
};

const HellfireClubLogo = () => {
  return (
    <motion.div
      className="relative"
      animate={{
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-24 h-24"
        fill="none"
      >
        {/* Outer circle with flames */}
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="#E50914"
          strokeWidth="2"
          fill="none"
        />
        
        {/* Inner pentagram (simplified) */}
        <path
          d="M50 15 L61 40 L88 40 L67 55 L75 85 L50 65 L25 85 L33 55 L12 40 L39 40 Z"
          fill="none"
          stroke="#E50914"
          strokeWidth="1.5"
        />
        
        {/* Center demon head (simplified) */}
        <circle cx="50" cy="50" r="12" fill="#E50914" />
        
        {/* Horns */}
        <path
          d="M38 45 L32 30 M62 45 L68 30"
          stroke="#E50914"
          strokeWidth="2"
          strokeLinecap="round"
        />
        
        {/* Text around edge */}
        <text
          x="50"
          y="92"
          textAnchor="middle"
          fill="#E50914"
          fontSize="6"
          fontFamily="'ITC Benguiat', serif"
          letterSpacing="1"
        >
          HELLFIRE CLUB
        </text>
      </svg>

      {/* Glow effect */}
      <div
        className="absolute inset-0 blur-xl opacity-50"
        style={{
          background: 'radial-gradient(circle, #E50914 0%, transparent 70%)',
        }}
      />
    </motion.div>
  );
};

export default GallerySection;

