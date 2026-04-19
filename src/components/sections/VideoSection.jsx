import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';

const VideoSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="bg-[var(--color-obsidian)] py-32 relative border-t border-[var(--color-smoke)] overflow-hidden">
        
        {/* Subtle noise filter overlay */}
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

        <div className="max-w-[1440px] mx-auto px-6 md:px-8 relative z-10">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            
            {/* Left */}
            <div className="w-full md:w-1/2">
              <h2 className="text-5xl md:text-6xl font-display font-bold text-[var(--color-white-off)] mb-6">Inside the <span className="text-[var(--color-copper-hot)]">Factory.</span></h2>
              <p className="text-[var(--color-grey-mid)] font-body text-lg leading-relaxed mb-10 max-w-md">
                Witness industrial scale precision. Our 100,000 sq ft facility utilizes hyper-advanced European machinery to run 14-point QC checks on every single blank.
              </p>
              <MagneticButton onClick={() => window.location.href='/factory'} className="px-8 py-4 rounded-full font-bold">
                Take the Virtual Tour 
              </MagneticButton>
            </div>

            {/* Right */}
            <div className="w-full md:w-1/2 relative group">
              <div className="aspect-video bg-[var(--color-carbon)] border border-[var(--color-smoke)] rounded-3xl overflow-hidden relative shadow-2xl">
                <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200" alt="Factory Floor" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
                
                {/* Play Button */}
                <div 
                  className="absolute inset-0 flex items-center justify-center cursor-pointer"
                  onClick={() => setIsVideoOpen(true)}
                >
                   <div className="w-20 h-20 bg-[var(--color-copper-hot)] rounded-full flex items-center justify-center relative hover:scale-110 transition-transform">
                     <span className="absolute w-full h-full rounded-full border border-[var(--color-copper-hot)] animate-pulse-ring"></span>
                     <Play className="text-[var(--color-white-off)] ml-2" size={32} />
                   </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-[var(--color-obsidian)]/95 backdrop-blur flex items-center justify-center"
          >
            <button onClick={() => setIsVideoOpen(false)} className="absolute top-8 right-8 text-[var(--color-white-off)] hover:text-[var(--color-copper-hot)] transition-colors">
              <X size={32} />
            </button>
            <div className="w-full max-w-6xl aspect-video px-4">
               {/* Stand in for actual full screen video */}
               <video autoPlay controls className="w-full h-full object-cover outline-none">
                 <source src="https://player.vimeo.com/external/498425261.sd.mp4?s=d120f2621ecbce418ca4718cd395b0fe6ed6c0dc&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
               </video>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VideoSection;
