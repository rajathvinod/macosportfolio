'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { ArrowRight } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';
import { playUiTap } from '@/utils/sound';
import PixelLogo from '../../../public/pixel-logo.png';

export default function LockScreen() {
  const { isLocked, setIsLocked, soundEnabled } = useOSStore();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    if (!isLocked) return;
    const init = setTimeout(() => setNow(new Date()), 0);
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => {
      clearTimeout(init);
      clearInterval(interval);
    };
  }, [isLocked]);

  const unlock = () => {
    playUiTap(soundEnabled);
    setIsLocked(false);
  };

  return (
    <AnimatePresence>
      {isLocked && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          onClick={unlock}
          className="fixed inset-0 z-[900] bg-gradient-to-br from-[#081024] via-[#17254e] to-[#0a0f1f] backdrop-blur-2xl flex flex-col items-center justify-between py-16 px-6 text-white select-none cursor-pointer"
        >
          <div className="text-center mt-4">
            <div className="text-lg font-medium text-white/80">
              {now ? format(now, 'EEEE, MMMM d') : ''}
            </div>
            <div className="text-7xl md:text-8xl font-bold tracking-tight tabular-nums mt-1 drop-shadow-lg">
              {now ? format(now, 'h:mm') : ''}
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-white/10 border border-white/20 p-3 shadow-2xl mb-4 flex items-center justify-center">
              <Image
                src={PixelLogo}
                alt="Rajath"
                width={76}
                height={76}
                className="object-contain"
                style={{ imageRendering: 'pixelated' }}
              />
            </div>
            <div className="text-lg font-semibold mb-3">Rajath Vinod</div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                unlock();
              }}
              className="flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/20 px-4 py-1.5 rounded-full text-xs font-medium transition-colors"
            >
              <span>Click anywhere to unlock</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
