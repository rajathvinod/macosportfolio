'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';
import PixelLogo from '../../../public/pixel-logo.png';

export default function AboutMacModal() {
  const { aboutMacOpen, setAboutMacOpen } = useOSStore();

  return (
    <AnimatePresence>
      {aboutMacOpen && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
            onClick={() => setAboutMacOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ duration: 0.18 }}
            className="relative w-[340px] rounded-2xl bg-[#1e2333]/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-6 text-white text-center"
          >
            <button
              onClick={() => setAboutMacOpen(false)}
              className="absolute top-3.5 left-3.5 w-3.5 h-3.5 rounded-full bg-[#FF5F56] border border-[#E0443E] flex items-center justify-center group"
              aria-label="Close About This Mac"
            >
              <X size={8} className="opacity-0 group-hover:opacity-100 text-[#990000]" />
            </button>

            <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/15 flex items-center justify-center overflow-hidden p-2">
              <Image
                src={PixelLogo}
                alt="Rajath"
                width={80}
                height={80}
                className="object-contain"
                style={{ imageRendering: 'pixelated' }}
              />
            </div>

            <h2 className="text-xl font-bold tracking-tight">Rajath&apos;s MacBook Pro</h2>
            <p className="text-xs text-white/50 mt-0.5 mb-5">macOS Portfolio Edition</p>

            <div className="space-y-2 text-xs bg-black/25 rounded-xl p-3.5 border border-white/10 text-left">
              <div className="flex justify-between">
                <span className="text-white/50">Processor</span>
                <span className="font-medium text-white/90">Next.js 16 + Turbopack</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Memory</span>
                <span className="font-medium text-white/90">React 19 + Zustand</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Graphics</span>
                <span className="font-medium text-white/90">Tailwind CSS + Framer Motion</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Developer</span>
                <span className="font-medium text-blue-400">Rajath Vinod</span>
              </div>
            </div>

            <a
              href="https://github.com/rajathvinod/macosportfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-xs text-white/70 hover:text-white bg-white/10 hover:bg-white/15 px-4 py-1.5 rounded-lg border border-white/10 transition-colors"
            >
              View Source on GitHub
            </a>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
