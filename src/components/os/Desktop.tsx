'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion } from 'framer-motion';
import MenuBar from './MenuBar';
import Dock from './Dock';
import Spotlight from './Spotlight';
import Window from './Window';
import { useOSStore, type WallpaperId } from '@/store/useOSStore';
import BgImg from '../../../public/BgImgRajath.jpg';
import { toggleFullscreen, isFullscreenActive } from '@/utils/fullscreen';
import { playUiTap } from '@/utils/sound';

const VSCode = dynamic(() => import('../apps/VSCode'), { ssr: false });
const Safari = dynamic(() => import('../apps/Safari'), { ssr: false });
const Notes = dynamic(() => import('../apps/Notes'), { ssr: false });
const Terminal = dynamic(() => import('../apps/Terminal'), { ssr: false });
const Finder = dynamic(() => import('../apps/Finder'), { ssr: false });
const TextEdit = dynamic(() => import('../apps/TextEdit'), { ssr: false });
const Preview = dynamic(() => import('../apps/Preview'), { ssr: false });
const AboutMacModal = dynamic(() => import('./AboutMacModal'), { ssr: false });
const LockScreen = dynamic(() => import('./LockScreen'), { ssr: false });

const PdfIcon = () => (
  <svg viewBox="0 0 64 64" width="44" height="44" className="drop-shadow-md">
    <path d="M14 4h26l14 14v42H14z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
    <path d="M40 4v14h14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
    <rect x="22" y="26" width="20" height="24" rx="4" fill="#ef4444" />
    <text x="32" y="42" fill="#ffffff" fontFamily="sans-serif" fontSize="10" fontWeight="bold" textAnchor="middle">
      PDF
    </text>
  </svg>
);

const TextIcon = () => (
  <svg viewBox="0 0 64 64" width="44" height="44" className="drop-shadow-md">
    <path d="M14 4h26l14 14v42H14z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
    <path d="M40 4v14h14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
    <path d="M22 28h20M22 36h20M22 44h14" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const FolderIcon = () => (
  <svg viewBox="0 0 64 64" width="44" height="44" className="drop-shadow-md">
    <path
      d="M4 16c0-4.418 3.582-8 8-8h16l8 8h20c4.418 0 8 3.582 8 8v28c0 4.418-3.582 8-8 8H12c-4.418 0-8-3.582-8-8V16z"
      fill="#3b82f6"
    />
    <path
      d="M4 22c0-4.418 3.582-8 8-8h44c4.418 0 8 3.582 8 8v22c0 4.418-3.582 8-8 8H12c-4.418 0-8-3.582-8-8V22z"
      fill="#60a5fa"
    />
  </svg>
);

const ImageIcon = () => (
  <svg viewBox="0 0 64 64" width="44" height="44" className="drop-shadow-md">
    <path d="M14 4h26l14 14v42H14z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
    <path d="M40 4v14h14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
    <rect x="20" y="24" width="24" height="20" rx="2" fill="#3b82f6" />
    <circle cx="28" cy="30" r="3" fill="#ffffff" />
    <path d="M20 40l6-8 4 4 6-6 8 10" fill="none" stroke="#ffffff" strokeWidth="2" />
  </svg>
);

const DESKTOP_FILES = [
  { id: 'resume', name: 'Resume.pdf', icon: <PdfIcon />, top: '14%', left: '8%' },
  { id: 'readme', name: 'README.md', icon: <TextIcon />, top: '34%', left: '8%' },
  { id: 'projects', name: 'Projects', icon: <FolderIcon />, top: '24%', left: '19%' },
  { id: 'portrait', name: 'portrait.jpg', icon: <ImageIcon />, top: '52%', left: '11%' },
  { id: 'stage', name: 'STAGE VISUALS', icon: <ImageIcon />, top: '18%', left: '31%' },
  { id: 'collage', name: 'COLLAGE', icon: <ImageIcon />, top: '58%', left: '25%' },
];

const WALLPAPER_CLASSES: Record<Exclude<WallpaperId, 'default'>, string> = {
  aurora: 'bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]',
  sunset: 'bg-gradient-to-br from-[#ff5e62] via-[#ff9966] to-[#6a11cb]',
  midnight: 'bg-gradient-to-br from-[#090d16] via-[#1e1b4b] to-[#312e81]',
};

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

export default function Desktop() {
  const {
    windows,
    activeApp,
    openApp,
    closeApp,
    minimizeApp,
    wallpaper,
    setWallpaper,
    brightness,
    soundEnabled,
  } = useOSStore();

  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [dragResetKey, setDragResetKey] = useState(0);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const desktopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleShortcuts = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'w') {
        if (activeApp && windows[activeApp]?.isOpen) {
          e.preventDefault();
          closeApp(activeApp);
        }
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'm') {
        if (activeApp && windows[activeApp]?.isOpen) {
          e.preventDefault();
          minimizeApp(activeApp);
        }
      }
    };
    window.addEventListener('keydown', handleShortcuts);
    return () => window.removeEventListener('keydown', handleShortcuts);
  }, [activeApp, windows, closeApp, minimizeApp]);

  const openDesktopFile = (fileId: string, fileName: string) => {
    playUiTap(soundEnabled);
    if (fileId === 'resume') {
      openApp('Safari', 'Safari', { width: 1000, height: 700 }, undefined, '/resume.pdf');
    } else if (fileId === 'readme') {
      openApp('TextEdit', 'TextEdit', { width: 600, height: 500 });
    } else if (fileId === 'projects') {
      openApp('VSCode', 'VS Code', { width: 920, height: 600 });
    } else if (['portrait', 'stage', 'collage'].includes(fileId)) {
      openApp('Preview', 'Preview', { width: 700, height: 600 }, undefined, fileName);
    } else {
      openApp('Finder', 'Finder', { width: 740, height: 500 });
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[var(--os-bg)]">
      {/* Background / Wallpaper */}
      <div
        className={`absolute inset-0 z-0 transition-all duration-500 ${
          wallpaper === 'default'
            ? 'bg-gradient-to-br from-[#0a1128] via-[#122149] to-[#0a1128]'
            : WALLPAPER_CLASSES[wallpaper]
        }`}
      >
        {wallpaper === 'default' && (
          <Image src={BgImg} alt="Desktop Wallpaper" className="w-full h-full object-cover" priority />
        )}
      </div>

      {/* Display Brightness Overlay */}
      {brightness < 100 && (
        <div
          className="fixed inset-0 z-[800] bg-black pointer-events-none transition-opacity"
          style={{ opacity: ((100 - brightness) / 100) * 0.75 }}
        />
      )}

      {/* Menu Bar */}
      <div className="absolute top-0 w-full z-[350]">
        <MenuBar />
      </div>

      {/* Desktop Area */}
      <div
        ref={desktopRef}
        className="absolute inset-0 pt-7 z-10"
        onClick={() => {
          setSelectedFile(null);
          setContextMenu(null);
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          const x = Math.min(e.clientX, window.innerWidth - 220);
          const y = Math.min(e.clientY, window.innerHeight - 230);
          setContextMenu({ x, y });
        }}
      >
        {DESKTOP_FILES.map((file) => {
          const isSelected = selectedFile === file.id;
          return (
            <motion.div
              key={`${file.id}-${dragResetKey}`}
              drag
              dragConstraints={desktopRef}
              dragMomentum={false}
              className={`absolute flex flex-col items-center justify-center w-24 p-2 rounded-lg cursor-pointer group transition-colors select-none ${
                isSelected ? 'bg-white/20 ring-1 ring-white/40' : 'hover:bg-white/10'
              }`}
              style={{ top: file.top, left: file.left }}
              onClick={(e) => {
                e.stopPropagation();
                setContextMenu(null);
                setSelectedFile(file.id);
              }}
              onDoubleClick={() => openDesktopFile(file.id, file.name)}
            >
              <div className="mb-1 pointer-events-none">{file.icon}</div>
              <span
                className={`text-xs font-medium text-center px-1.5 py-0.5 rounded-sm transition-colors drop-shadow-sm ${
                  isSelected
                    ? 'bg-[#007AFF] text-white'
                    : wallpaper === 'default'
                    ? 'text-black group-hover:bg-blue-600 group-hover:text-white'
                    : 'text-white group-hover:bg-blue-600'
                }`}
              >
                {file.name}
              </span>
            </motion.div>
          );
        })}

        {/* Windows */}
        {Object.values(windows).map((win) => (
          <Window key={win.id} id={win.id}>
            {renderAppContent(win.appName)}
          </Window>
        ))}

        {/* Desktop Context Menu */}
        {contextMenu && (
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ top: contextMenu.y, left: contextMenu.x }}
            className="fixed w-52 rounded-xl bg-[#1a1f2e]/95 backdrop-blur-2xl border border-white/15 shadow-2xl py-1.5 z-[400] text-xs text-white/90"
          >
            <button
              onClick={() => {
                setContextMenu(null);
                openApp('Notes', 'Notes', { width: 620, height: 480 });
              }}
              className="w-full px-3.5 py-1.5 text-left hover:bg-[#007AFF] hover:text-white transition-colors"
            >
              New Note
            </button>
            <button
              onClick={() => {
                setContextMenu(null);
                openApp('Safari', 'Safari', { width: 1000, height: 700 }, undefined, '/resume.pdf');
              }}
              className="w-full px-3.5 py-1.5 text-left hover:bg-[#007AFF] hover:text-white transition-colors"
            >
              Open Resume.pdf
            </button>
            <button
              onClick={() => {
                setContextMenu(null);
                openApp('VSCode', 'VS Code', { width: 920, height: 600 });
              }}
              className="w-full px-3.5 py-1.5 text-left hover:bg-[#007AFF] hover:text-white transition-colors"
            >
              Open Projects in VS Code
            </button>
            <div className="my-1 border-t border-white/10" />
            <button
              onClick={() => {
                const order: WallpaperId[] = ['default', 'aurora', 'sunset', 'midnight'];
                const next = order[(order.indexOf(wallpaper) + 1) % order.length];
                setWallpaper(next);
                setContextMenu(null);
              }}
              className="w-full px-3.5 py-1.5 text-left hover:bg-[#007AFF] hover:text-white transition-colors"
            >
              Next Wallpaper
            </button>
            <button
              onClick={() => {
                setDragResetKey((k) => k + 1);
                setContextMenu(null);
              }}
              className="w-full px-3.5 py-1.5 text-left hover:bg-[#007AFF] hover:text-white transition-colors"
            >
              Clean Up Icons
            </button>
            <div className="my-1 border-t border-white/10" />
            <button
              onClick={() => {
                toggleFullscreen();
                setContextMenu(null);
              }}
              className="w-full px-3.5 py-1.5 text-left hover:bg-[#007AFF] hover:text-white transition-colors"
            >
              {isFullscreenActive() ? 'Exit Full Screen' : 'Enter Full Screen'}
            </button>
          </div>
        )}
      </div>

      {/* Dock */}
      <Dock />

      {/* Spotlight */}
      <Spotlight />

      {/* System Modals / Overlays */}
      <AboutMacModal />
      <LockScreen />
    </div>
  );
}
