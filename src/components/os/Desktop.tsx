'use client';

import React from 'react';
import MenuBar from './MenuBar';
import Dock from './Dock';
import Spotlight from './Spotlight';
import Window from './Window';
import { useOSStore } from '@/store/useOSStore';
import { APPS } from '@/config/apps';
import VSCode from '../apps/VSCode';
import Safari from '../apps/Safari';
import Notes from '../apps/Notes';
import Terminal from '../apps/Terminal';
import Finder from '../apps/Finder';
import TextEdit from '../apps/TextEdit';
import Preview from '../apps/Preview';
import BgImg from "../../../public/BgImgRajath.png"
import Image from 'next/image';

const PdfIcon = () => (
  <svg viewBox="0 0 64 64" width="44" height="44" className="drop-shadow-md">
    <path d="M14 4h26l14 14v42H14z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2"/>
    <path d="M40 4v14h14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2"/>
    <rect x="22" y="26" width="20" height="24" rx="4" fill="#ef4444"/>
    <text x="32" y="42" fill="#ffffff" fontFamily="sans-serif" fontSize="10" fontWeight="bold" textAnchor="middle">PDF</text>
  </svg>
);

const TextIcon = () => (
  <svg viewBox="0 0 64 64" width="44" height="44" className="drop-shadow-md">
    <path d="M14 4h26l14 14v42H14z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2"/>
    <path d="M40 4v14h14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2"/>
    <path d="M22 28h20M22 36h20M22 44h14" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const FolderIcon = () => (
  <svg viewBox="0 0 64 64" width="44" height="44" className="drop-shadow-md">
    <path d="M4 16c0-4.418 3.582-8 8-8h16l8 8h20c4.418 0 8 3.582 8 8v28c0 4.418-3.582 8-8 8H12c-4.418 0-8-3.582-8-8V16z" fill="#3b82f6"/>
    <path d="M4 22c0-4.418 3.582-8 8-8h44c4.418 0 8 3.582 8 8v22c0 4.418-3.582 8-8 8H12c-4.418 0-8-3.582-8-8V22z" fill="#60a5fa"/>
  </svg>
);

const ImageIcon = () => (
  <svg viewBox="0 0 64 64" width="44" height="44" className="drop-shadow-md">
    <path d="M14 4h26l14 14v42H14z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2"/>
    <path d="M40 4v14h14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2"/>
    <rect x="20" y="24" width="24" height="20" rx="2" fill="#3b82f6"/>
    <circle cx="28" cy="30" r="3" fill="#ffffff"/>
    <path d="M20 40l6-8 4 4 6-6 8 10" fill="none" stroke="#ffffff" strokeWidth="2"/>
  </svg>
);

const DESKTOP_FILES = [
  { id: 'resume', name: 'Resume.pdf', icon: <PdfIcon />, top: '15%', left: '10%' },
  { id: 'readme', name: 'README.md', icon: <TextIcon />, top: '35%', left: '8%' },
  { id: 'projects', name: 'Projects', icon: <FolderIcon />, top: '25%', left: '18%' },
  { id: 'portrait', name: 'portrait.jpg', icon: <ImageIcon />, top: '50%', left: '12%' },
  { id: 'stage', name: 'STAGE VISUALS', icon: <ImageIcon />, top: '20%', left: '30%' },
  { id: 'collage', name: 'COLLAGE', icon: <ImageIcon />, top: '60%', left: '25%' },
];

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

export default function Desktop() {
  const { windows, openApp } = useOSStore();

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[var(--os-bg)]">
      {/* Background/Wallpaper */}
      {/* In the future, this can be swapped with a real image */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1128] via-[#122149] to-[#0a1128] z-0">
        <Image src={BgImg} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Menu Bar */}
      <div className="absolute top-0 w-full z-[300]">
        <MenuBar />
      </div>

      {/* Desktop Area */}
      <div className="absolute inset-0 pt-7 z-10" onClick={(e) => {
        // Clear focus if clicking on empty desktop
      }}>
        {DESKTOP_FILES.map((file) => (
          <div
            key={file.id}
            className="absolute flex flex-col items-center justify-center w-24 p-2 rounded-md hover:bg-white/10 cursor-pointer group transition-colors"
            style={{ top: file.top, left: file.left }}
            onDoubleClick={() => {
              if (file.id === 'resume') {
                openApp('Safari', 'Safari', { width: 1000, height: 700 }, undefined, '/resume.pdf');
              } else if (file.id === 'readme') {
                openApp('TextEdit', 'TextEdit', { width: 600, height: 500 });
              } else if (file.id === 'projects') {
                openApp('VSCode', 'VS Code', { width: 900, height: 600 });
              } else if (['portrait', 'stage', 'collage'].includes(file.id)) {
                openApp('Preview', 'Preview', { width: 700, height: 600 }, undefined, file.name);
              } else {
                openApp('Finder', 'Finder', { width: 700, height: 500 });
              }
            }}
          >
            <div className="mb-1">{file.icon}</div>
            <span className="text-black text-xs font-medium text-center px-1 rounded-sm bg-transparent group-hover:bg-blue-600 group-hover:text-white transition-colors drop-shadow-sm">
              {file.name}
            </span>
          </div>
        ))}

        {/* Windows */}
        {Object.values(windows).map((win) => (
          <Window key={win.id} id={win.id}>
            {renderAppContent(win.appName)}
          </Window>
        ))}
      </div>

      {/* Dock */}
      <Dock />

      {/* Spotlight */}
      <Spotlight />
    </div>
  );
}
