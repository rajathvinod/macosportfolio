'use client';

import React, { useState, useEffect } from 'react';
import { useOSStore } from '@/store/useOSStore';
import { APPS } from '@/config/apps';
import VSCode from '../apps/VSCode';
import Safari from '../apps/Safari';
import Notes from '../apps/Notes';
import Terminal from '../apps/Terminal';
import Finder from '../apps/Finder';
import TextEdit from '../apps/TextEdit';
import Preview from '../apps/Preview';
import Image from 'next/image';
import BgImg from "../../../public/BgImgRajath.png";
import { Battery, Wifi, SignalHigh } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const renderAppContent = (appId: string) => {
  switch (appId) {
    case 'VSCode': return <VSCode />;
    case 'Safari': return <Safari />;
    case 'Notes': return <Notes />;
    case 'Terminal': return <Terminal />;
    case 'Finder': return <Finder />;
    case 'TextEdit': return <TextEdit />;
    case 'Preview': return <Preview />;
    default: return <div className="p-4 text-white">App not found</div>;
  }
};

export default function IOSMobile() {
  const { windows, activeApp, openApp, minimizeApp, closeApp, goHome, isDevServerRunning } = useOSStore();
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(' AM', '').replace(' PM', ''));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const activeWindow = activeApp && windows[activeApp] && windows[activeApp].isOpen && !windows[activeApp].isMinimized ? windows[activeApp] : null;

  return (
    <div className="relative w-full h-full sm:h-[100dvh] overflow-hidden bg-black text-white selection:bg-blue-500/30">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image src={BgImg} alt="Wallpaper" className="w-full h-full object-cover blur-[2px] brightness-75" />
      </div>

      {/* Status Bar */}
      <div className="absolute top-0 w-full h-12 z-[500] flex justify-between items-center px-6 pt-2 pointer-events-none">
        <div className="text-[15px] font-semibold tracking-tight mix-blend-difference">{time}</div>
        <div className="flex items-center space-x-1.5 mix-blend-difference">
          <SignalHigh size={16} />
          <Wifi size={16} />
          <Battery size={20} />
        </div>
      </div>

      {/* Home Screen */}
      <div className="absolute inset-0 pt-16 px-6 pb-28 z-10 flex flex-col">
        <div className="flex-1 grid grid-cols-4 auto-rows-max gap-x-4 gap-y-6">
          {APPS.filter(app => !app.url).map((app) => (
            <div 
              key={app.id}
              className="flex flex-col items-center cursor-pointer active:opacity-70 transition-opacity"
              onClick={() => openApp(app.id, app.name)}
            >
              <div className="w-[60px] h-[60px] rounded-[14px] bg-white shadow-sm overflow-hidden flex items-center justify-center p-1">
                {app.icon}
              </div>
              <span className="text-white text-xs font-medium mt-1.5 drop-shadow-md text-center line-clamp-1">{app.name}</span>
            </div>
          ))}
          
          {/* Extra Desktop Files as Apps */}
          <div 
            className="flex flex-col items-center cursor-pointer active:opacity-70 transition-opacity"
            onClick={() => openApp('Safari', 'Safari', undefined, undefined, '/resume.pdf')}
          >
            <div className="w-[60px] h-[60px] rounded-[14px] bg-[#ef4444] shadow-sm overflow-hidden flex items-center justify-center p-2">
              <span className="text-white font-bold text-xs text-center leading-tight">RESUME<br/>PDF</span>
            </div>
            <span className="text-white text-xs font-medium mt-1.5 drop-shadow-md text-center line-clamp-1">Resume</span>
          </div>

          <div 
            className="flex flex-col items-center cursor-pointer active:opacity-70 transition-opacity"
            onClick={() => openApp('TextEdit', 'TextEdit')}
          >
            <div className="w-[60px] h-[60px] rounded-[14px] bg-white shadow-sm overflow-hidden flex items-center justify-center p-2">
              <span className="text-gray-800 font-bold text-sm text-center leading-tight">README</span>
            </div>
            <span className="text-white text-xs font-medium mt-1.5 drop-shadow-md text-center line-clamp-1">README</span>
          </div>
        </div>

        {/* Dock Area (Simulated) */}
        <div className="absolute bottom-6 left-4 right-4 h-24 rounded-[32px] bg-white/20 backdrop-blur-2xl flex items-center justify-around px-4">
          {APPS.filter(app => app.id === 'Safari' || app.id === 'Notes' || app.id === 'VSCode' || app.id === 'Terminal').map((app) => (
            <div 
              key={`dock-${app.id}`}
              className="flex flex-col items-center cursor-pointer active:opacity-70 transition-opacity"
              onClick={() => openApp(app.id, app.name)}
            >
              <div className="w-[60px] h-[60px] rounded-[14px] bg-white shadow-sm overflow-hidden flex items-center justify-center p-1">
                {app.icon}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* App Fullscreen View */}
      <AnimatePresence>
        {activeWindow && (
          <motion.div
            key={activeWindow.id}
            initial={{ scale: 0.9, y: 100, opacity: 0, borderRadius: '40px' }}
            animate={{ scale: 1, y: 0, opacity: 1, borderRadius: '0px' }}
            exit={{ scale: 0.9, y: 100, opacity: 0, borderRadius: '40px' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute inset-0 z-[400] bg-black flex flex-col"
          >
            {/* Top SafeArea Padding */}
            <div className="h-12 w-full bg-[#1e1e1e]" /> 
            
            <div className="flex-1 w-full relative overflow-hidden bg-white">
              {renderAppContent(activeWindow.appName)}
            </div>

            {/* Bottom SafeArea & Home Indicator Overlay */}
            <div 
              className="absolute bottom-0 w-full h-14 flex justify-center items-end pb-3 cursor-pointer z-[9999]"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                goHome();
              }}
            >
              <div className="w-[40%] h-1.5 bg-gray-400/80 rounded-full shadow-sm" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
