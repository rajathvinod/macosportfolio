'use client';

import { useState } from 'react';
import { Folder, FileText, Image as ImageIcon, Download } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';
import { APPS } from '@/config/apps';

type FinderTab = 'AirDrop' | 'Recents' | 'Applications' | 'Desktop' | 'Documents' | 'Downloads';

const sidebarItems: { name: FinderTab; icon: string }[] = [
  { name: 'AirDrop', icon: '📡' },
  { name: 'Recents', icon: '🕒' },
  { name: 'Applications', icon: '🅰️' },
  { name: 'Desktop', icon: '🖥️' },
  { name: 'Documents', icon: '📄' },
  { name: 'Downloads', icon: '⬇️' },
];

export default function Finder() {
  const [activeTab, setActiveTab] = useState<FinderTab>('Desktop');
  const { openApp } = useOSStore();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  const localApps = APPS.filter((a) => !a.url);

  const renderContent = () => {
    switch (activeTab) {
      case 'Desktop':
        return (
          <div className="flex flex-wrap gap-6">
            <div
              className="flex flex-col items-center w-24 p-2 rounded-lg hover:bg-black/5 cursor-pointer"
              onDoubleClick={() => openApp('VSCode', 'VS Code', { width: 920, height: 600 })}
            >
              <Folder className="text-[#007AFF] w-12 h-12 mb-1 fill-[#007AFF]/20" strokeWidth={1} />
              <span className="text-xs text-center text-gray-800">Projects</span>
            </div>

            <div
              className="flex flex-col items-center w-24 p-2 rounded-lg hover:bg-black/5 cursor-pointer"
              onDoubleClick={() => openApp('Safari', 'Safari', { width: 1000, height: 700 }, undefined, '/resume.pdf')}
            >
              <FileText className="text-red-500 w-12 h-12 mb-1" strokeWidth={1} />
              <span className="text-xs text-center text-gray-800">Resume.pdf</span>
            </div>

            <div
              className="flex flex-col items-center w-24 p-2 rounded-lg hover:bg-black/5 cursor-pointer"
              onDoubleClick={() => openApp('TextEdit', 'TextEdit', { width: 600, height: 500 })}
            >
              <FileText className="text-gray-500 w-12 h-12 mb-1" strokeWidth={1} />
              <span className="text-xs text-center text-gray-800">README.md</span>
            </div>

            <div
              className="flex flex-col items-center w-24 p-2 rounded-lg hover:bg-black/5 cursor-pointer"
              onDoubleClick={() => openApp('Preview', 'Preview', { width: 700, height: 600 }, undefined, 'portrait.jpg')}
            >
              <ImageIcon className="text-blue-400 w-12 h-12 mb-1" strokeWidth={1} />
              <span className="text-xs text-center text-gray-800">portrait.jpg</span>
            </div>
          </div>
        );

      case 'Applications':
        return (
          <div className="flex flex-wrap gap-6">
            {localApps.map((app) => (
              <div
                key={app.id}
                className="flex flex-col items-center w-24 p-2 rounded-lg hover:bg-black/5 cursor-pointer"
                onDoubleClick={() =>
                  openApp(app.id, app.name, {
                    width: app.defaultWidth || 800,
                    height: app.defaultHeight || 500,
                  })
                }
              >
                <div className="w-12 h-12 mb-1">{app.icon}</div>
                <span className="text-xs text-center text-gray-800">{app.name}</span>
              </div>
            ))}
          </div>
        );

      case 'Documents':
        return (
          <div className="flex flex-wrap gap-6">
            <div
              className="flex flex-col items-center w-24 p-2 rounded-lg hover:bg-black/5 cursor-pointer"
              onDoubleClick={() => openApp('Safari', 'Safari', { width: 1000, height: 700 }, undefined, '/resume.pdf')}
            >
              <FileText className="text-red-500 w-12 h-12 mb-1" strokeWidth={1} />
              <span className="text-xs text-center text-gray-800">Resume.pdf</span>
            </div>
            <div
              className="flex flex-col items-center w-24 p-2 rounded-lg hover:bg-black/5 cursor-pointer"
              onDoubleClick={() => openApp('VSCode', 'VS Code', { width: 920, height: 600 })}
            >
              <FileText className="text-blue-500 w-12 h-12 mb-1" strokeWidth={1} />
              <span className="text-xs text-center text-gray-800">experience.json</span>
            </div>
          </div>
        );

      case 'Downloads':
        return (
          <div className="flex flex-wrap gap-6">
            <a
              href={`${basePath}/resume.pdf`}
              download="Rajath_Vinod_Resume.pdf"
              className="flex flex-col items-center w-28 p-2 rounded-lg hover:bg-black/5 cursor-pointer"
            >
              <Download className="text-emerald-600 w-12 h-12 mb-1" strokeWidth={1.3} />
              <span className="text-xs text-center text-gray-800">Download Resume.pdf</span>
            </a>
          </div>
        );

      case 'Recents':
        return (
          <div className="flex flex-wrap gap-6">
            <div
              className="flex flex-col items-center w-24 p-2 rounded-lg hover:bg-black/5 cursor-pointer"
              onDoubleClick={() => openApp('Safari', 'Safari', { width: 1000, height: 700 })}
            >
              <FileText className="text-sky-500 w-12 h-12 mb-1" strokeWidth={1} />
              <span className="text-xs text-center text-gray-800">Portfolio Site</span>
            </div>
            <div
              className="flex flex-col items-center w-24 p-2 rounded-lg hover:bg-black/5 cursor-pointer"
              onDoubleClick={() => openApp('Preview', 'Preview', { width: 700, height: 600 }, undefined, 'portrait.jpg')}
            >
              <ImageIcon className="text-blue-400 w-12 h-12 mb-1" strokeWidth={1} />
              <span className="text-xs text-center text-gray-800">portrait.jpg</span>
            </div>
          </div>
        );

      case 'AirDrop':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
            <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-2xl mb-3">
              📡
            </div>
            <div className="text-sm font-medium text-gray-700">AirDrop is Ready</div>
            <div className="text-xs text-gray-400 mt-1">
              Allow me to be discovered by: Contacts Only
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-full w-full bg-white text-[#2c2c2c] font-sans overflow-hidden">
      {/* Sidebar */}
      <div className="w-44 sm:w-48 bg-[#f5f5f7]/80 backdrop-blur-md border-r border-[#d1d1d1] flex flex-col pt-4 shrink-0">
        <div className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
          Favorites
        </div>
        {sidebarItems.map((item) => (
          <div
            key={item.name}
            onClick={() => setActiveTab(item.name)}
            className={`flex items-center px-3 py-1.5 mx-2 rounded-md cursor-pointer text-sm ${
              activeTab === item.name
                ? 'bg-[#007AFF] text-white font-medium'
                : 'hover:bg-black/5 text-gray-700'
            }`}
          >
            <span className="mr-2 opacity-80 text-base">{item.icon}</span>
            {item.name}
          </div>
        ))}
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col bg-white min-w-0">
        <div className="h-12 border-b border-[#d1d1d1] flex items-center justify-between px-4 bg-[#f5f5f7]/50 backdrop-blur-sm shrink-0">
          <span className="font-medium text-gray-800 text-sm">{activeTab}</span>
          <span className="text-xs text-gray-400">Double-click items to open</span>
        </div>

        <div className="flex-1 overflow-auto p-6 bg-white">{renderContent()}</div>
      </div>
    </div>
  );
}
