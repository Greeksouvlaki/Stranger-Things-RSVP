import { useState } from 'react';
import { motion } from 'framer-motion';
import ReactPlayer from 'react-player';

const VideoPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Placeholder YouTube URL - replace with actual trailer URL
  const videoUrl = 'https://www.youtube.com/watch?v=yQEondeGvKo';

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Video Container with Organic Border */}
      <div
        className="relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Organic Vine/Rift Border */}
        <div className="absolute -inset-4 sm:-inset-6">
          {/* Top vine */}
          <svg
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-[90%] h-8"
            viewBox="0 0 400 30"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M0,15 Q50,5 100,15 T200,15 T300,15 T400,15"
              fill="none"
              stroke="#E50914"
              strokeWidth="2"
              animate={{
                d: [
                  'M0,15 Q50,5 100,15 T200,15 T300,15 T400,15',
                  'M0,15 Q50,25 100,15 T200,15 T300,15 T400,15',
                  'M0,15 Q50,5 100,15 T200,15 T300,15 T400,15',
                ],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                filter: 'drop-shadow(0 0 5px #E50914) drop-shadow(0 0 10px #E50914)',
              }}
            />
          </svg>

          {/* Side vines */}
          <svg
            className="absolute top-1/2 -left-2 -translate-y-1/2 w-8 h-[90%]"
            viewBox="0 0 30 200"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M15,0 Q5,50 15,100 T15,200"
              fill="none"
              stroke="#E50914"
              strokeWidth="2"
              animate={{
                d: [
                  'M15,0 Q5,50 15,100 T15,200',
                  'M15,0 Q25,50 15,100 T15,200',
                  'M15,0 Q5,50 15,100 T15,200',
                ],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                filter: 'drop-shadow(0 0 5px #E50914) drop-shadow(0 0 10px #E50914)',
              }}
            />
          </svg>

          <svg
            className="absolute top-1/2 -right-2 -translate-y-1/2 w-8 h-[90%]"
            viewBox="0 0 30 200"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M15,0 Q25,50 15,100 T15,200"
              fill="none"
              stroke="#E50914"
              strokeWidth="2"
              animate={{
                d: [
                  'M15,0 Q25,50 15,100 T15,200',
                  'M15,0 Q5,50 15,100 T15,200',
                  'M15,0 Q25,50 15,100 T15,200',
                ],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1,
              }}
              style={{
                filter: 'drop-shadow(0 0 5px #E50914) drop-shadow(0 0 10px #E50914)',
              }}
            />
          </svg>

          {/* Corner decorations */}
          {['top-0 left-0', 'top-0 right-0 rotate-90', 'bottom-0 right-0 rotate-180', 'bottom-0 left-0 -rotate-90'].map((pos, i) => (
            <motion.div
              key={i}
              className={`absolute ${pos} w-6 h-6`}
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            >
              <svg viewBox="0 0 24 24" className="w-full h-full">
                <path
                  d="M0,12 Q12,12 12,0 M0,12 Q12,12 12,24"
                  fill="none"
                  stroke="#E50914"
                  strokeWidth="2"
                  style={{
                    filter: 'drop-shadow(0 0 3px #E50914)',
                  }}
                />
              </svg>
            </motion.div>
          ))}
        </div>

        {/* Video Info Bar */}
        <motion.div
          className="flex items-center justify-between bg-black/80 px-3 py-2 border-b border-stranger-red/30"
          style={{
            boxShadow: 'inset 0 -1px 20px rgba(229, 9, 20, 0.1)',
          }}
        >
          <div className="flex items-center gap-2">
            <div className="w-5 h-4 bg-stranger-red flex items-center justify-center">
              <span className="text-white text-[8px] font-bold">N</span>
            </div>
            <span className="text-white text-xs sm:text-sm font-benguiat font-bold truncate max-w-[200px] sm:max-w-none">
              Teaser trailer for Season 5 ; Finale: Wea...
            </span>
          </div>
          <div className="flex items-center gap-3 text-gray-400 text-xs">
            <button className="hover:text-stranger-red transition-colors">Watch later</button>
            <button className="hover:text-stranger-red transition-colors">Share</button>
          </div>
        </motion.div>

        {/* Video Player */}
        <div className="relative aspect-video bg-black">
          <ReactPlayer
            url={videoUrl}
            width="100%"
            height="100%"
            playing={isPlaying}
            controls={true}
            light={true}
            playIcon={
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-stranger-red/90 flex items-center justify-center"
                style={{
                  boxShadow: '0 0 30px #E50914, 0 0 60px rgba(229, 9, 20, 0.5)',
                }}
              >
                <svg
                  className="w-8 h-8 text-white ml-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.button>
            }
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            config={{
              youtube: {
                playerVars: {
                  modestbranding: 1,
                  rel: 0,
                },
              },
            }}
          />

          {/* VHS overlay effect */}
          <div className="absolute inset-0 pointer-events-none vhs-effect opacity-30" />

          {/* Hover glow effect */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              boxShadow: isHovered
                ? 'inset 0 0 30px rgba(229, 9, 20, 0.3)'
                : 'inset 0 0 0px transparent',
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Watch Trailer Button */}
      <motion.button
        className="mt-6 mx-auto block neon-button text-sm"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsPlaying(true)}
      >
        WATCH TRAILER
      </motion.button>
    </motion.div>
  );
};

export default VideoPlayer;

