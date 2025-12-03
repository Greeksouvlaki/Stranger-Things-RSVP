import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'THE EVENT', href: '#hero' },
    { name: 'THE MISSION', href: '#mission' },
    { name: 'LOCATION', href: '#location' },
    { name: 'RSVP', href: '#rsvp' },
    { name: 'GALLERY', href: '#gallery' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled
          ? 'bg-stranger-black/90 backdrop-blur-md border-b border-stranger-red/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo/Brand */}
          <motion.a
            href="#hero"
            onClick={(e) => scrollToSection(e, '#hero')}
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="font-benguiat font-bold text-stranger-red text-lg md:text-xl tracking-wider">
              ST
            </span>
            <span className="text-white text-xs ml-1 font-benguiat font-bold tracking-widest hidden sm:inline">
              SEASON 5
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item, index) => (
              <NavLink
                key={item.name}
                item={item}
                index={index}
                onClick={(e) => scrollToSection(e, item.href)}
              />
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden relative w-10 h-10 flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <div className="flex flex-col gap-1.5">
              <motion.span
                animate={{
                  rotate: isMobileMenuOpen ? 45 : 0,
                  y: isMobileMenuOpen ? 8 : 0,
                }}
                className="w-6 h-0.5 bg-stranger-red block"
                style={{ boxShadow: '0 0 10px #E50914' }}
              />
              <motion.span
                animate={{
                  opacity: isMobileMenuOpen ? 0 : 1,
                }}
                className="w-6 h-0.5 bg-stranger-red block"
                style={{ boxShadow: '0 0 10px #E50914' }}
              />
              <motion.span
                animate={{
                  rotate: isMobileMenuOpen ? -45 : 0,
                  y: isMobileMenuOpen ? -8 : 0,
                }}
                className="w-6 h-0.5 bg-stranger-red block"
                style={{ boxShadow: '0 0 10px #E50914' }}
              />
            </div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-2 border-t border-stranger-red/20">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="block px-4 py-3 font-benguiat font-bold text-sm tracking-widest text-gray-400 hover:text-stranger-red transition-colors"
                    style={{
                      textShadow: '0 0 10px transparent',
                    }}
                    whileHover={{
                      textShadow: '0 0 10px #E50914',
                      x: 10,
                    }}
                  >
                    {item.name}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

const NavLink = ({ item, index, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={item.href}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative px-3 lg:px-4 py-2 font-benguiat font-bold text-xs lg:text-sm tracking-widest transition-colors"
      style={{
        color: isHovered ? '#E50914' : '#9CA3AF',
      }}
    >
      {/* Flicker effect on hover */}
      <motion.span
        animate={isHovered ? {
          textShadow: [
            '0 0 10px #E50914, 0 0 20px #E50914',
            '0 0 5px #E50914, 0 0 10px #E50914',
            '0 0 15px #E50914, 0 0 30px #E50914',
            '0 0 10px #E50914, 0 0 20px #E50914',
          ],
          opacity: [1, 0.8, 1, 0.9, 1],
        } : {
          textShadow: '0 0 0px transparent',
          opacity: 1,
        }}
        transition={{
          duration: 0.15,
          repeat: isHovered ? Infinity : 0,
          repeatType: 'reverse',
        }}
      >
        {item.name}
      </motion.span>

      {/* Underline effect */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-stranger-red"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          boxShadow: '0 0 10px #E50914',
          transformOrigin: 'center',
        }}
      />
    </motion.a>
  );
};

export default Header;

