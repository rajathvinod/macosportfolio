'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import PixelLogo from '../../../public/pixel-logo.png';
import { useOSStore } from '@/store/useOSStore';
import { enterFullscreen } from '@/utils/fullscreen';
import { playBootChime } from '@/utils/sound';

type BootPhase = 'idle' | 'zooming' | 'booting' | 'hello';

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<BootPhase>('idle');
  const [loadingProgress, setLoadingProgress] = useState(0);
  const { soundEnabled } = useOSStore();
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => clearTimers, []);

  const handleSkip = () => {
    clearTimers();
    enterFullscreen();
    onComplete();
  };

  const handlePowerClick = () => {
    if (phase !== 'idle') return;
    enterFullscreen();
    playBootChime(soundEnabled);
    setPhase('zooming');

    // After zoom animation completes, start booting
    const t1 = setTimeout(() => {
      setPhase('booting');

      // Simulate loading bar
      let progress = 0;
      intervalRef.current = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
          progress = 100;
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          // Transition to hello screen
          const t2 = setTimeout(() => {
            setPhase('hello');
            // Wait on hello screen for stroke animation to complete before transitioning
            const t3 = setTimeout(() => {
              onComplete();
            }, 3400);
            timersRef.current.push(t3);
          }, 500);
          timersRef.current.push(t2);
        }
        setLoadingProgress(progress);
      }, 300);
    }, 1200);
    timersRef.current.push(t1);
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
            className="absolute top-20 text-white/50 text-xl font-light tracking-widest text-center px-4"
          >
            Click the power button to start
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip intro */}
      <button
        onClick={handleSkip}
        className="fixed bottom-6 right-6 z-[10000] text-xs font-medium text-white/50 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md transition-colors cursor-pointer"
      >
        Skip intro →
      </button>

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
                  <Image
                    src={PixelLogo}
                    alt="Rajath Pixel Logo"
                    width={96}
                    height={96}
                    priority
                    className="mb-8 object-contain"
                    style={{ imageRendering: 'pixelated' }}
                  />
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
                <div style={{ transform: 'scale(0.1)' }} className="flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="-150 -50 2600 830"
                    className="w-[80vw] max-w-[560px] h-auto drop-shadow-[0_6px_24px_rgba(0,0,0,0.25)]"
                    aria-label="hello"
                  >
                    <g transform="scale(1, -1) translate(0, -728.156005859375)">
                      <motion.path
                        d="M-109.06069946289062,95.92639923095703 C1.9544999599456787,157.6403045654297 103.11389923095703,236.9969940185547 217.881103515625,372.07550048828125 C296,464.2846984863281 337.9999084472656,569.5725708007812 340,642.1939697265625 C341,696.1920166015625 314.6702880859375,737.156005859375 266,737.156005859375 C212,737.156005859375 178,696.1920166015625 157,602.1610107421875 C134,498.82000732421875 117,380.239990234375 74,0 "
                        fill="none"
                        stroke="white"
                        strokeWidth="60"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{
                          pathLength: { duration: 0.65, delay: 0.2, ease: 'easeInOut' },
                          opacity: { duration: 0.05, delay: 0.2 },
                        }}
                      />
                      <motion.path
                        d="M78.21453094482422,37.160953521728516 C100.22924041748047,230.68260192871094 184,372 291,372 C355,372 395.6745910644531,321 384.1253967285156,248 C377.6238098144531,205 370.0873107910156,161 361.3063049316406,110 C351.0714111328125,46 380.3254089355469,-4 468.96173095703125,-4 C598.2246704101562,-4 739.2435302734375,67.83381652832031 811.4124145507812,179.0941619873047 C836,217 846,251 847,284 C848,344 814,389 754,389 C678,389 620,303 620,193 C620,75 684,-8 819.9180908203125,-8 C1004.7244873046875,-8 1209.4246826171875,213.84754943847656 1303.4808349609375,461.42327880859375 C1330.037353515625,531.3258056640625 1340,596.2349243164062 1340,641.593994140625 C1340,695.3764038085938 1323,736.673583984375 1275,736.673583984375 C1228,736.673583984375 1197,700.1784057617188 1169,642.5543823242188 C1136.1939697265625,575.7216186523438 1111.927734375,479.32598876953125 1102,370.3599853515625 C1077,96.94000244140625 1133,-4 1266.152099609375,-4 C1427.6083984375,-4 1607.1151123046875,220.92921447753906 1698.771728515625,462.18878173828125 C1725.037353515625,531.3258056640625 1735,596.2349243164062 1735,641.593994140625 C1735,695.3764038085938 1718,736.673583984375 1670,736.673583984375 C1623,736.673583984375 1592,700.1784057617188 1564,642.5543823242188 C1531.1939697265625,575.7216186523438 1506.927734375,479.32598876953125 1497,370.3599853515625 C1472,96.94000244140625 1528,-4 1646.906005859375,-4 C1765.623779296875,-4 1830.114990234375,99.48485565185547 1868.77880859375,209.3712158203125 C1907,318 1954,385 2052,385 C2133,385 2197,325 2197,212 C2197,87 2115.90087890625,-7 2013.41845703125,-8 C1923.234130859375,-9 1864,64 1870,174 C1877,296 1951,385 2048,385 C2104,385 2151.03564453125,360.1071472167969 2188,333 C2288.21435546875,259.8928527832031 2365.4287109375,305.0714416503906 2395,377.3571472167969 "
                        fill="none"
                        stroke="white"
                        strokeWidth="60"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{
                          pathLength: { duration: 1.9, delay: 0.82, ease: [0.42, 0, 0.2, 1] },
                          opacity: { duration: 0.05, delay: 0.82 },
                        }}
                      />
                    </g>
                  </svg>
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
