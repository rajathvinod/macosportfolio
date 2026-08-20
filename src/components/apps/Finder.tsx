'use client';

import { useState } from 'react';
import { Folder, FileText, Image as ImageIcon, Archive, ChevronRight, ChevronDown } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';

const sidebarItems = [
  { name: 'AirDrop', icon: '📡' },
  { name: 'Recents', icon: '🕒' },
  { name: 'Applications', icon: '🅰️' },
  { name: 'Desktop', icon: '🖥️' },
  { name: 'Documents', icon: '📄' },
  { name: 'Downloads', icon: '⬇️' },
];

export default function Finder() {
  const [activeTab, setActiveTab] = useState('Desktop');
  const { openApp } = useOSStore();

  return (
    <div className="flex h-full w-full bg-white text-[#2c2c2c] font-sans overflow-hidden">
      {/* Sidebar */}
      <div className="w-48 bg-[#f5f5f7]/80 backdrop-blur-md border-r border-[#d1d1d1] flex flex-col pt-4">
        <div className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
          Favorites
        </div>
        {sidebarItems.map(item => (
          <div 
            key={item.name}
            onClick={() => setActiveTab(item.name)}
            className={`flex items-center px-4 py-1.5 mx-2 rounded-md cursor-pointer text-sm ${activeTab === item.name ? 'bg-[#007AFF] text-white font-medium' : 'hover:bg-black/5 text-gray-700'}`}
          >
            <span className="mr-2 opacity-80 text-base">{item.icon}</span>
            {item.name}
          </div>
        ))}
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Toolbar */}
        <div className="h-14 border-b border-[#d1d1d1] flex items-center justify-between px-4 bg-[#f5f5f7]/50 backdrop-blur-sm">
          <div className="flex items-center space-x-4">
            <span className="font-medium text-gray-800">{activeTab}</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6 bg-white">
          {activeTab === 'Desktop' ? (
            <div className="flex flex-wrap gap-6">
              {/* Fake desktop items */}
              <div 
                className="flex flex-col items-center w-24 p-2 rounded-lg hover:bg-black/5 cursor-pointer group"
                onDoubleClick={() => openApp('VSCode', 'VS Code', { width: 900, height: 600 })}
              >
                <Folder className="text-[#007AFF] w-12 h-12 mb-1 fill-[#007AFF]/20" strokeWidth={1} />
                <span className="text-xs text-center text-gray-800">Projects</span>
              </div>
              
              <div 
                className="flex flex-col items-center w-24 p-2 rounded-lg hover:bg-black/5 cursor-pointer group"
                onDoubleClick={() => openApp('Safari', 'Safari', { width: 1000, height: 700 }, undefined, '/resume.pdf')}
              >
                <FileText className="text-gray-400 w-12 h-12 mb-1" strokeWidth={1} />
                <span className="text-xs text-center text-gray-800">Resume.pdf</span>
              </div>
              
              <div 
                className="flex flex-col items-center w-24 p-2 rounded-lg hover:bg-black/5 cursor-pointer group"
                onDoubleClick={() => openApp('Preview', 'Preview', { width: 700, height: 600 }, undefined, 'portrait.jpg')}
              >
                <ImageIcon className="text-blue-300 w-12 h-12 mb-1" strokeWidth={1} />
                <span className="text-xs text-center text-gray-800">portrait.jpg</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              Folder is empty
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
