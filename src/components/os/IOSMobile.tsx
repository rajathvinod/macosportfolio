'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Battery, Wifi, SignalHigh, ChevronLeft, X, Maximize2, Minimize2, Mail, LayoutTemplate } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';
import { APPS } from '@/config/apps';
import BgImg from '../../../public/BgImgRajath.jpg';
import Window from './Window';

const VSCode = dynamic(() => import('../apps/VSCode'), { ssr: false });
const Safari = dynamic(() => import('../apps/Safari'), { ssr: false });
const Notes = dynamic(() => import('../apps/Notes'), { ssr: false });
const Terminal = dynamic(() => import('../apps/Terminal'), { ssr: false });
const Finder = dynamic(() => import('../apps/Finder'), { ssr: false });
const TextEdit = dynamic(() => import('../apps/TextEdit'), { ssr: false });
const Preview = dynamic(() => import('../apps/Preview'), { ssr: false });

const renderAppContent = (appId: string) => {
  switch (appId) {
    case 'VSCode':
      return <VSCode />;
    case 'Safari':
      return <Safari />;
    case 'Notes':
      return <Notes />;
    case 'Terminal':
      return <Terminal />;
    case 'Finder':
      return <Finder />;
    case 'TextEdit':
      return <TextEdit />;
    case 'Preview':
      return <Preview />;
    default:
      return <div className="p-4 text-white">App not found</div>;
  }
};

export default function IOSMobile() {
  const {
    windows,
    activeApp,
    openApp,
    closeApp,
    goHome,
    setViewMode,
    mobileWindowMode,
    toggleMobileWindowMode,
  } = useOSStore();
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date()
          .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
          .replace(' AM', '')
          .replace(' PM', '')
      );
    };
    const init = setTimeout(updateTime, 0);
    const timer = setInterval(updateTime, 1000);
    return () => {
      clearTimeout(init);
      clearInterval(timer);
    };
  }, []);

  const activeWindow =
    activeApp && windows[activeApp] && windows[activeApp].isOpen && !windows[activeApp].isMinimized
      ? windows[activeApp]
      : null;

  const activeWindowId = activeWindow?.id;

  // Support browser/phone hardware back button to return to home screen
  useEffect(() => {
    if (!activeWindowId || mobileWindowMode) return;
    window.history.pushState({ iosApp: activeWindowId }, '');
    const handlePopState = () => {
      goHome();
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [activeWindowId, mobileWindowMode, goHome]);

  const handleBack = () => {
    goHome();
  };

  const openAppsInWindowMode = Object.values(windows).filter((w) => w.isOpen && !w.isMinimized);

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-black text-white selection:bg-blue-500/30">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image src={BgImg} alt="Wallpaper" className="w-full h-full object-cover blur-[2px] brightness-75" priority />
      </div>

      {/* Status Bar */}
      <div className="absolute top-0 w-full h-11 z-[500] flex justify-between items-center px-4 pt-1 pointer-events-none">
        <div className="text-[14px] font-semibold tracking-tight drop-shadow">{time}</div>
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={() => setViewMode('standard')}
            className="flex items-center gap-1 text-[11px] font-medium bg-black/45 hover:bg-black/65 border border-white/20 px-2.5 py-1 rounded-full backdrop-blur-md transition-colors"
          >
            <LayoutTemplate size={11} />
            <span>Standard Site</span>
          </button>
          <div className="flex items-center space-x-1.5 drop-shadow">
            <SignalHigh size={15} />
            <Wifi size={15} />
            <Battery size={18} />
          </div>
        </div>
      </div>

      {/* Home Screen */}
      <div className="absolute inset-0 pt-14 px-5 pb-28 z-10 flex flex-col">
        <div className="flex-1 grid grid-cols-4 auto-rows-max gap-x-3 gap-y-5 pt-2">
          {APPS.filter((app) => !app.url).map((app) => (
            <div
              key={app.id}
              className="flex flex-col items-center cursor-pointer active:opacity-70 transition-opacity"
              onClick={() => openApp(app.id, app.name)}
            >
              <div className="w-14 h-14 rounded-[14px] bg-white/95 shadow-md overflow-hidden flex items-center justify-center p-1">
                {app.icon}
              </div>
              <span className="text-white text-[11px] font-medium mt-1.5 drop-shadow-md text-center line-clamp-1">
                {app.name}
              </span>
            </div>
          ))}

          {/* Extra Desktop Files as Apps */}
          <div
            className="flex flex-col items-center cursor-pointer active:opacity-70 transition-opacity"
            onClick={() => openApp('Safari', 'Safari', undefined, undefined, '/resume.pdf')}
          >
            <div className="w-14 h-14 rounded-[14px] bg-[#ef4444] shadow-md overflow-hidden flex items-center justify-center p-2">
              <span className="text-white font-bold text-[10px] text-center leading-tight">
                RESUME
                <br />
                PDF
              </span>
            </div>
            <span className="text-white text-[11px] font-medium mt-1.5 drop-shadow-md text-center line-clamp-1">
              Resume
            </span>
          </div>

          <div
            className="flex flex-col items-center cursor-pointer active:opacity-70 transition-opacity"
            onClick={() => openApp('TextEdit', 'README.md')}
          >
            <div className="w-14 h-14 rounded-[14px] bg-white shadow-md overflow-hidden flex items-center justify-center p-2">
              <span className="text-gray-800 font-bold text-[11px] text-center leading-tight">README</span>
            </div>
            <span className="text-white text-[11px] font-medium mt-1.5 drop-shadow-md text-center line-clamp-1">
              README
            </span>
          </div>

          <a
            href="mailto:rajathvinod122@gmail.com"
            className="flex flex-col items-center cursor-pointer active:opacity-70 transition-opacity"
          >
            <div className="w-14 h-14 rounded-[14px] bg-[#007AFF] shadow-md overflow-hidden flex items-center justify-center">
              <Mail size={26} className="text-white" />
            </div>
            <span className="text-white text-[11px] font-medium mt-1.5 drop-shadow-md text-center line-clamp-1">
              Email
            </span>
          </a>
        </div>

        {/* Compact Mobile Dock */}
        <div className="absolute bottom-4 left-4 right-4 h-[74px] rounded-[26px] bg-white/20 border border-white/20 backdrop-blur-2xl flex items-center justify-around px-3 shadow-xl">
          {APPS.filter((app) => app.id === 'Safari' || app.id === 'Notes' || app.id === 'VSCode' || app.id === 'Terminal').map(
            (app) => (
              <div
                key={`dock-${app.id}`}
                className="flex flex-col items-center cursor-pointer active:opacity-70 transition-opacity"
                onClick={() => openApp(app.id, app.name)}
              >
                <div className="w-12 h-12 rounded-[13px] bg-white shadow-sm overflow-hidden flex items-center justify-center p-1">
                  {app.icon}
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* Touch-Draggable / Resizable Window Mode on Mobile */}
      {mobileWindowMode && openAppsInWindowMode.length > 0 && (
        <div className="absolute inset-0 pt-11 pb-24 z-[420] pointer-events-none">
          {openAppsInWindowMode.map((win) => (
            <Window key={win.id} id={win.id}>
              {renderAppContent(win.appName)}
            </Window>
          ))}
        </div>
      )}

      {/* App Fullscreen View with iOS Back Bar */}
      <AnimatePresence>
        {!mobileWindowMode && activeWindow && (
          <motion.div
            key={activeWindow.id}
            initial={{ scale: 0.94, y: 60, opacity: 0, borderRadius: '28px' }}
            animate={{ scale: 1, y: 0, opacity: 1, borderRadius: '0px' }}
            exit={{ scale: 0.94, y: 60, opacity: 0, borderRadius: '28px' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="absolute inset-0 z-[450] bg-[#16181d] flex flex-col"
          >
            {/* Top SafeArea + App Navigation Header with Back Button */}
            <div className="pt-11 pb-2 px-3 bg-[#1e2028] border-b border-white/10 flex items-center justify-between shrink-0">
              <button
                onClick={handleBack}
                className="flex items-center gap-1 text-[#38bdf8] hover:text-white text-sm font-medium px-2 py-1 rounded-lg active:bg-white/10 cursor-pointer"
                aria-label="Back to Home Screen"
              >
                <ChevronLeft size={18} />
                <span>Back</span>
              </button>

              <div className="text-xs font-semibold text-white/90 truncate max-w-[40%]">{activeWindow.title}</div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={toggleMobileWindowMode}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 cursor-pointer"
                  title="Switch to Touch Window Mode"
                  aria-label="Switch to Touch Window Mode"
                >
                  <Minimize2 size={14} />
                </button>
                <button
                  onClick={() => closeApp(activeWindow.id)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-red-500/80 text-white/80 cursor-pointer"
                  aria-label={`Close ${activeWindow.title}`}
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            <div className="flex-1 w-full relative overflow-hidden bg-white">
              {renderAppContent(activeWindow.appName)}
            </div>

            {/* Bottom Home Bar */}
            <div
              className="h-7 bg-[#16181d] border-t border-white/10 flex items-center justify-center cursor-pointer shrink-0"
              onClick={handleBack}
            >
              <div className="w-32 h-1 bg-white/40 rounded-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button to return to Fullscreen App mode if in Window mode */}
      {mobileWindowMode && activeWindow && (
        <button
          onClick={toggleMobileWindowMode}
          className="fixed top-12 right-3 z-[490] flex items-center gap-1.5 bg-[#007AFF] text-white text-xs font-medium px-3 py-1.5 rounded-full shadow-lg"
        >
          <Maximize2 size={12} />
          <span>Full View</span>
        </button>
      )}
    </div>
  );
}
