'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type BootPhase = 'idle' | 'zooming' | 'booting' | 'hello';

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<BootPhase>('idle');
  const [loadingProgress, setLoadingProgress] = useState(0);

  const handlePowerClick = () => {
    if (phase !== 'idle') return;
    setPhase('zooming');

    // After zoom animation completes, start booting
    setTimeout(() => {
      setPhase('booting');
      
      // Simulate loading bar
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          // Transition to hello screen
          setTimeout(() => {
            setPhase('hello');
            // Wait on hello screen before completing
            setTimeout(() => {
              onComplete();
            }, 2500);
          }, 500);
        }
        setLoadingProgress(progress);
      }, 300);
    }, 1200); // Wait for zoom to finish
  };

  return (
    <div className="fixed inset-0 bg-[#0f172a] z-[9999] flex items-center justify-center overflow-hidden" style={{ perspective: '1200px' }}>
      
      {/* Background hint text */}
      <AnimatePresence>
        {phase === 'idle' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-20 text-white/50 text-xl font-light tracking-widest"
          >
            Click the power button to start
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="relative flex flex-col items-center"
        style={{ transformStyle: 'preserve-3d' }}
        initial={{ rotateX: -30, rotateY: 0, rotateZ: 0, scale: 0.5 }}
        animate={
          phase === 'idle' 
            ? { 
                rotateX: [-30, -28, -30], 
                rotateY: [0, 2, 0], 
                scale: 0.6,
                transition: { rotateX: { repeat: Infinity, duration: 4 }, rotateY: { repeat: Infinity, duration: 5 } } 
              }
            : { 
                rotateX: 0, 
                rotateY: 0, 
                scale: 10, // Huge scale to fill screen
                transition: { duration: 1.2, ease: [0.25, 0.1, 0.25, 1] } 
              }
        }
      >
        {/* LID (Screen) */}
        <div 
          className="w-[800px] h-[500px] bg-black border-[12px] border-[#d1d5db] rounded-2xl relative shadow-2xl flex items-center justify-center overflow-hidden"
          style={{ 
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 0 0 1px #9ca3af',
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Boot Screen Content */}
          <AnimatePresence>
            {phase === 'booting' && (
              <motion.div 
                key="booting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-black"
              >
                <div style={{ transform: 'scale(0.1)' }} className="flex flex-col items-center">
                  {/* Apple Logo SVG */}
                  <svg viewBox="0 0 170 170" width="80" height="80" className="mb-10 fill-white">
                    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.74 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.92.21-9.84-1.96-14.74-6.53-3.13-2.73-7.1-7.43-11.9-14.1-5.25-7.22-9.83-15.53-13.76-24.96C26.54 110.97 24 101.45 24 91.82c0-14.18 3.51-25.6 10.53-34.25 5.25-6.53 11.66-10.22 19.23-11.08 4.7-.44 9.87 1.05 15.52 4.47 5.64 3.42 9.53 5.12 11.66 5.12 1.91 0 6-1.7 12.27-5.12 6.27-3.42 11.63-4.8 16.08-4.23 9.49 1.17 17.13 5.29 22.92 12.35-8.49 5.3-12.86 12.43-13.11 21.41-.33 10.3 3.73 18.23 12.2 23.8 2.34 1.54 5.05 2.76 8.12 3.66-2.07 6.24-4.8 11.53-8.19 15.86l-8.86 6.44zM113.11 32.22c-5.16.21-10.42-1.95-15.77-6.47-5.13-4.47-8.35-10.05-9.67-16.73.11-1.07.16-2.13.16-3.18 0-4.47 1.76-8.77 5.28-12.94 4.31-5.28 9.54-8.17 15.7-8.64.44-.06 1.05-.1 1.83-.1 1.6 0 3.3.16 5.11.47 5.17 1.01 9.4 3.72 12.7 8.12 3.5 4.6 5.36 9.68 5.6 15.24.11 1.34.16 2.6.16 3.77 0 4.12-1.8 8.17-5.41 12.17-4.14 4.76-9.14 7.6-15 8.52-.22-.05-.45-.09-.69-.23z"/>
                  </svg>
                  {/* Loading Bar */}
                  <div className="w-48 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-300 ease-out"
                      style={{ width: `${loadingProgress}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {phase === 'hello' && (
              <motion.div 
                key="hello"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 1 } }}
                exit={{ opacity: 0, transition: { duration: 0.5 } }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#ff0a78] via-[#a328d6] to-[#4c00ff]"
              >
                <div style={{ transform: 'scale(0.1)' }}>
                  <motion.div
                    initial={{ clipPath: 'inset(0 100% 0 0)' }}
                    animate={{ clipPath: 'inset(0 0 0 0)', transition: { duration: 1.5, ease: 'easeInOut', delay: 0.3 } }}
                  >
                    <h1 
                       className="text-white tracking-widest drop-shadow-md pr-4" 
                       style={{ fontFamily: '"Brush Script MT", "Pacifico", "Dancing Script", cursive', fontSize: '10rem', fontWeight: 400, lineHeight: 1 }}
                    >
                       hello
                    </h1>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* BASE (Keyboard & Trackpad) */}
        <div 
          className="w-[800px] h-[500px] bg-[#e5e7eb] rounded-b-2xl absolute top-full left-0 origin-top flex flex-col items-center p-8 shadow-2xl"
          style={{ transform: 'rotateX(105deg)', transformStyle: 'preserve-3d' }} // Hinge angle
        >
          <div className="w-[700px] h-[250px] bg-[#9ca3af] rounded-md grid grid-cols-12 gap-[2px] p-[4px] relative shadow-inner border border-gray-400">
            
            {/* Fake Keyboard Keys */}
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={i} className="bg-black/90 rounded-sm w-full h-full shadow-[0_2px_4px_rgba(0,0,0,0.5)]" />
            ))}

            {/* Power Button */}
            <button 
              className="absolute top-1 right-1 w-12 h-12 bg-black rounded-md border border-gray-700 hover:bg-gray-800 transition-colors z-10 cursor-pointer flex items-center justify-center group shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
              onClick={handlePowerClick}
              disabled={phase !== 'idle'}
            >
              <div className={`text-white transition-all duration-300 ${phase === 'idle' ? 'opacity-50 group-hover:opacity-100 group-hover:scale-110' : 'opacity-0 scale-50'}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
                  <line x1="12" y1="2" x2="12" y2="12"></line>
                </svg>
              </div>
            </button>
          </div>

          {/* Trackpad */}
          <div className="w-[280px] h-[160px] bg-[#d1d5db] border border-gray-300 rounded-xl mt-6 shadow-inner" />
          
          {/* Cutout notch for lifting lid */}
          <div className="absolute bottom-0 w-32 h-4 bg-gray-400 rounded-t-xl" />
        </div>
      </motion.div>
    </div>
  );
}
