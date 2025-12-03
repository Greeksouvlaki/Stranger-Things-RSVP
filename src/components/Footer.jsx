import { motion } from 'framer-motion';

const Footer = () => {
  const footerLinks = [
    { name: 'Netflix', href: 'https://netflix.com' },
    { name: 'Official Stranger Things Merchandise', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
  ];

  return (
    <footer className="relative py-12 px-4 border-t border-stranger-red/20">
      {/* Demogorgon decoration */}
      <motion.div
        className="absolute right-4 bottom-4 opacity-20"
        animate={{
          opacity: [0.1, 0.3, 0.1],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <DemogorgonIcon />
      </motion.div>

      <div className="max-w-6xl mx-auto">
        {/* Links */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-8">
          {footerLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-gray-500 hover:text-stranger-red text-xs sm:text-sm font-benguiat font-bold tracking-wider transition-colors"
              whileHover={{
                textShadow: '0 0 10px #E50914',
              }}
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <p className="text-gray-600 text-[10px] sm:text-xs font-benguiat font-bold tracking-wider">
            © 1987 HAWKINS NATIONAL LABORATORY / NETFLIX. ALL RIGHTS RESERVED.
          </p>
          <p className="text-stranger-red/50 text-[10px] font-benguiat font-bold tracking-widest mt-2">
            BEWARE THE UPSIDE DOWN.
          </p>
        </motion.div>

        {/* Decorative element */}
        <motion.div
          className="flex justify-center mt-8"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, type: 'spring' }}
        >
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-stranger-red/50" />
            <motion.div
              className="w-3 h-3 rounded-full bg-stranger-red/50"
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
            />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-stranger-red/50" />
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

const DemogorgonIcon = () => {
  return (
    <svg
      viewBox="0 0 100 120"
      className="w-24 h-28 sm:w-32 sm:h-36"
      fill="none"
    >
      {/* Head petals/mouth */}
      <g stroke="#E50914" strokeWidth="1" fill="none">
        {/* Center petal */}
        <path d="M50 10 Q55 30 50 50 Q45 30 50 10" fill="#E50914" fillOpacity="0.3" />
        
        {/* Left petals */}
        <path d="M30 20 Q40 35 50 50 Q35 40 30 20" fill="#E50914" fillOpacity="0.2" />
        <path d="M15 35 Q30 40 50 50 Q25 45 15 35" fill="#E50914" fillOpacity="0.15" />
        
        {/* Right petals */}
        <path d="M70 20 Q60 35 50 50 Q65 40 70 20" fill="#E50914" fillOpacity="0.2" />
        <path d="M85 35 Q70 40 50 50 Q75 45 85 35" fill="#E50914" fillOpacity="0.15" />
        
        {/* Bottom left petals */}
        <path d="M20 55 Q35 50 50 50 Q30 55 20 55" fill="#E50914" fillOpacity="0.15" />
        
        {/* Bottom right petals */}
        <path d="M80 55 Q65 50 50 50 Q70 55 80 55" fill="#E50914" fillOpacity="0.15" />
      </g>

      {/* Body */}
      <path
        d="M35 55 Q30 75 35 95 L40 115 M50 50 Q50 80 50 115 M65 55 Q70 75 65 95 L60 115"
        stroke="#E50914"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />

      {/* Arms */}
      <path
        d="M35 65 Q20 70 10 80 M65 65 Q80 70 90 80"
        stroke="#E50914"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />

      {/* Claws */}
      <g stroke="#E50914" strokeWidth="0.5" opacity="0.4">
        <path d="M10 80 L5 85 M10 80 L8 88 M10 80 L12 87" />
        <path d="M90 80 L95 85 M90 80 L92 88 M90 80 L88 87" />
      </g>

      {/* Central mouth/void */}
      <motion.circle
        cx="50"
        cy="50"
        r="8"
        fill="#0A0A0A"
        stroke="#E50914"
        strokeWidth="1"
        animate={{
          r: [8, 10, 8],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Teeth around mouth */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const x1 = 50 + Math.cos(angle) * 12;
        const y1 = 50 + Math.sin(angle) * 12;
        const x2 = 50 + Math.cos(angle) * 18;
        const y2 = 50 + Math.sin(angle) * 18;
        
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#E50914"
            strokeWidth="1"
            opacity="0.6"
          />
        );
      })}
    </svg>
  );
};

export default Footer;

