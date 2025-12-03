import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';

const RSVPSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    guests: '',
    allies: '',
    dietary: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [qrValue, setQrValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Generate QR code value
    const qrData = `HAWKINS-MISSION-${Date.now()}-${formData.name.toUpperCase().replace(/\s/g, '')}`;
    setQrValue(qrData);
    setIsSubmitted(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="rsvp" className="relative py-20 px-4">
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
          YOUR MISSION DIRECTIVE
        </h2>
        <p className="text-gray-500 text-sm font-benguiat font-bold tracking-widest mt-2">(RSVP Section)</p>
      </motion.div>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
        {/* Walkie Talkie Decoration */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <WalkieTalkie />
        </motion.div>

        {/* Hawkins Lab Document Form */}
        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-md"
        >
          <HawkinsLabDocument
            formData={formData}
            onInputChange={handleInputChange}
            onSubmit={handleSubmit}
            isSubmitted={isSubmitted}
          />
        </motion.div>

        {/* QR Code Result */}
        <AnimatePresence>
          {isSubmitted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p className="font-benguiat font-bold text-white text-sm tracking-wider mb-4">
                MISSION CONFIRMED.
              </p>
              <p className="font-benguiat font-bold text-stranger-red text-xs tracking-wider mb-6">
                SEE YOU ON THE OTHER SIDE.
              </p>
              <div
                className="bg-white p-4 inline-block"
                style={{
                  boxShadow: '0 0 20px #E50914, 0 0 40px rgba(229, 9, 20, 0.3)',
                }}
              >
                <QRCodeSVG
                  value={qrValue}
                  size={150}
                  level="H"
                  bgColor="#ffffff"
                  fgColor="#0A0A0A"
                />
              </div>
              <p className="text-gray-500 text-xs font-benguiat font-bold tracking-wider mt-4">
                Unique QR code for entry.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

const HawkinsLabDocument = ({ formData, onInputChange, onSubmit, isSubmitted }) => {
  return (
    <div className="hawkins-document p-6 sm:p-8 relative">
      {/* Worn edges effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-8 h-8 bg-gradient-to-br from-black/10 to-transparent" />
        <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 w-10 h-10 bg-gradient-to-tr from-black/10 to-transparent" />
        <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-tl from-black/10 to-transparent" />
      </div>

      {/* Header */}
      <div className="flex justify-between items-start mb-6 relative">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 bg-hawkins-ink/80 rounded-full flex items-center justify-center">
              <span className="text-hawkins-paper text-xs font-bold">HNL</span>
            </div>
            <div>
              <h3 className="font-benguiat font-bold text-hawkins-ink text-lg tracking-wide">
                HAWKINS LAB
              </h3>
              <p className="text-[8px] text-hawkins-ink/60 tracking-wider">DEPARTMENT OF ENERGY</p>
            </div>
          </div>
        </div>
        
        {/* Confidential Stamp */}
        <motion.div
          initial={{ rotate: -15, scale: 0 }}
          animate={{ rotate: -12, scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="absolute -right-2 top-0"
        >
          <div
            className="border-2 border-red-700 px-3 py-1 text-red-700 font-benguiat font-bold text-xs tracking-wider transform"
            style={{
              backgroundColor: 'transparent',
            }}
          >
            CONFIDENTIAL
          </div>
        </motion.div>
      </div>

      {/* Document Title */}
      <div className="text-center mb-6 border-b-2 border-hawkins-ink/20 pb-4">
        <h4 className="font-benguiat font-bold text-hawkins-ink text-sm tracking-[0.3em]">
          D&D CHARACTER SHEET
        </h4>
      </div>

      {/* Form Fields */}
      <form onSubmit={onSubmit} className="space-y-4">
        <DocumentField
          label="NAME"
          sublabel="(Codename optional)"
          name="name"
          value={formData.name}
          onChange={onInputChange}
          placeholder="Enter your name..."
          required
        />
        
        <DocumentField
          label="EMAIL"
          sublabel="(for classified comms)"
          name="email"
          type="email"
          value={formData.email}
          onChange={onInputChange}
          placeholder="your@email.com"
          required
        />
        
        <DocumentField
          label="NUMBER OF GUESTS"
          sublabel="(Party Size)"
          name="guests"
          type="number"
          value={formData.guests}
          onChange={onInputChange}
          placeholder="1"
          min="1"
          max="10"
        />
        
        <DocumentField
          label="ALLIES"
          sublabel="(Tag friends)"
          name="allies"
          value={formData.allies}
          onChange={onInputChange}
          placeholder="@mike, @dustin, @lucas..."
        />
        
        <DocumentField
          label="DIETARY RESTRICTIONS"
          sublabel="(Eggos only?)"
          name="dietary"
          value={formData.dietary}
          onChange={onInputChange}
          placeholder="Any allergies or preferences..."
          isTextarea
        />

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isSubmitted}
          className="w-full mt-6 py-3 bg-stranger-red text-white font-benguiat font-bold text-sm tracking-widest relative overflow-hidden disabled:opacity-50"
          whileHover={{ scale: isSubmitted ? 1 : 1.02 }}
          whileTap={{ scale: isSubmitted ? 1 : 0.98 }}
          style={{
            boxShadow: '0 0 20px rgba(229, 9, 20, 0.5)',
          }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.6 }}
          />
          <span className="relative z-10">
            {isSubmitted ? 'MISSION ACCEPTED' : 'ACCEPT MISSION'}
          </span>
          <span className="block text-[10px] tracking-wider opacity-70 relative z-10">
            {isSubmitted ? 'SEE YOU IN HAWKINS' : "I'M IN. FIGHT FOR HAWKINS."}
          </span>
        </motion.button>
      </form>

      {/* Side perforation marks */}
      <div className="absolute left-0 top-1/4 w-1 h-32 flex flex-col justify-between">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-hawkins-ink/20" />
        ))}
      </div>
    </div>
  );
};

const DocumentField = ({ 
  label, 
  sublabel, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  placeholder,
  isTextarea,
  ...props 
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const inputClasses = `
    w-full bg-hawkins-paper/50 border-2 border-hawkins-ink/30 
    px-3 py-2 font-benguiat font-bold text-hawkins-ink text-sm
    transition-all duration-300 placeholder:text-hawkins-ink/30
    focus:outline-none
    ${isFocused ? 'border-stranger-red bg-hawkins-paper/70 shadow-[0_0_10px_rgba(229,9,20,0.3)]' : ''}
  `;

  return (
    <div className="space-y-1">
      <label className="flex items-baseline gap-2">
        <span className="font-benguiat font-bold text-hawkins-ink text-xs tracking-wider">{label}</span>
        {sublabel && (
          <span className="text-[10px] text-hawkins-ink/50 tracking-wider">{sublabel}</span>
        )}
      </label>
      {isTextarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          rows={2}
          className={inputClasses + ' resize-none'}
          {...props}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={inputClasses}
          {...props}
        />
      )}
    </div>
  );
};

const WalkieTalkie = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative w-32 h-64"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      animate={{ rotate: isHovered ? 5 : 0 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      {/* Walkie talkie body */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-700 to-gray-900 rounded-lg shadow-2xl">
        {/* Antenna */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-2 h-12 bg-gradient-to-t from-gray-600 to-gray-800 rounded-full">
          {/* Static sparks */}
          <AnimatePresence>
            {isHovered && (
              <>
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-stranger-red rounded-full"
                    initial={{ 
                      opacity: 0, 
                      x: 0, 
                      y: -10,
                      scale: 0 
                    }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      x: (Math.random() - 0.5) * 20,
                      y: -20 - Math.random() * 20,
                      scale: [0, 1, 0]
                    }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.1,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                    }}
                    style={{
                      left: '50%',
                      top: 0,
                      boxShadow: '0 0 5px #E50914, 0 0 10px #E50914',
                    }}
                  />
                ))}
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Speaker grille */}
        <div className="absolute top-8 left-4 right-4 h-20 bg-gray-800 rounded">
          <div className="grid grid-cols-6 gap-1 p-2">
            {[...Array(36)].map((_, i) => (
              <div key={i} className="w-2 h-2 bg-gray-900 rounded-full" />
            ))}
          </div>
        </div>

        {/* Display */}
        <div className="absolute top-32 left-4 right-4 h-8 bg-black rounded flex items-center justify-center">
          <motion.span
            className="font-benguiat font-bold text-stranger-red text-xs"
            animate={{
              opacity: [1, 0.5, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          >
            CH-11
          </motion.span>
        </div>

        {/* Buttons */}
        <div className="absolute top-44 left-4 right-4 flex justify-between">
          <div className="w-6 h-6 bg-stranger-red rounded shadow-inner" />
          <div className="w-6 h-6 bg-gray-600 rounded shadow-inner" />
          <div className="w-6 h-6 bg-gray-600 rounded shadow-inner" />
        </div>

        {/* PTT Button */}
        <div className="absolute bottom-4 left-4 right-4 h-12 bg-gray-600 rounded-lg shadow-inner flex items-center justify-center">
          <span className="text-gray-400 text-[8px] font-benguiat font-bold">PUSH TO TALK</span>
        </div>
      </div>

      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-lg"
        animate={{
          boxShadow: isHovered
            ? '0 0 30px rgba(229, 9, 20, 0.5), 0 0 60px rgba(229, 9, 20, 0.3)'
            : '0 0 0px transparent',
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

export default RSVPSection;

