'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileText, Image as ImageIcon, FolderCode } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';
import { APPS } from '@/config/apps';
import { playUiTap } from '@/utils/sound';

type SpotlightItem = {
  id: string;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
  action: () => void;
};

export default function Spotlight() {
  const { spotlightOpen, setSpotlightOpen, toggleSpotlight, openApp, setDevServerRunning, soundEnabled } = useOSStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === ' ') {
        e.preventDefault();
        playUiTap(soundEnabled);
        toggleSpotlight();
      }
      if (e.key === 'Escape' && spotlightOpen) {
        setSpotlightOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [spotlightOpen, setSpotlightOpen, toggleSpotlight, soundEnabled]);

  useEffect(() => {
    if (!spotlightOpen) return;
    const focusTimer = setTimeout(() => {
      setQuery('');
      setSelectedIndex(0);
      inputRef.current?.focus();
    }, 30);
    return () => clearTimeout(focusTimer);
  }, [spotlightOpen]);

  const items: SpotlightItem[] = useMemo(() => {
    const appItems: SpotlightItem[] = APPS.map((app) => ({
      id: `app-${app.id}`,
      label: app.name,
      subtitle: app.url ? 'External Link' : 'Application',
      icon: <div className="w-7 h-7">{app.icon}</div>,
      action: () => {
        if (app.url) {
          window.open(app.url, '_blank', 'noopener,noreferrer');
        } else {
          openApp(app.id, app.name, {
            width: app.defaultWidth || 800,
            height: app.defaultHeight || 500,
          });
        }
      },
    }));

    const fileItems: SpotlightItem[] = [
      {
        id: 'file-resume',
        label: 'Resume.pdf',
        subtitle: 'PDF Document — Open in Safari',
        icon: <FileText className="w-6 h-6 text-red-400" />,
        action: () => openApp('Safari', 'Safari', { width: 1000, height: 700 }, undefined, '/resume.pdf'),
      },
      {
        id: 'file-readme',
        label: 'README.md',
        subtitle: 'Text Document — Open in TextEdit',
        icon: <FileText className="w-6 h-6 text-blue-300" />,
        action: () => openApp('TextEdit', 'TextEdit', { width: 600, height: 500 }),
      },
      {
        id: 'file-projects',
        label: 'Projects & Experience Code',
        subtitle: 'Workspace — Open in VS Code',
        icon: <FolderCode className="w-6 h-6 text-sky-400" />,
        action: () => openApp('VSCode', 'VS Code', { width: 920, height: 600 }),
      },
      {
        id: 'file-portfolio-web',
        label: 'Portfolio Website (localhost:3000)',
        subtitle: 'Start Dev Server & Open in Safari',
        icon: <Search className="w-6 h-6 text-emerald-400" />,
        action: () => {
          setDevServerRunning(true);
          openApp('Safari', 'Safari', { width: 1000, height: 700 });
        },
      },
      {
        id: 'file-portrait',
        label: 'portrait.jpg',
        subtitle: 'Image — Open in Preview',
        icon: <ImageIcon className="w-6 h-6 text-indigo-300" />,
        action: () => openApp('Preview', 'Preview', { width: 700, height: 600 }, undefined, 'portrait.jpg'),
      },
    ];

    return [...appItems, ...fileItems];
  }, [openApp, setDevServerRunning]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 6);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
    );
  }, [items, query]);

  const activeIndex = Math.min(selectedIndex, Math.max(0, filteredItems.length - 1));

  const launchItem = (item: SpotlightItem) => {
    playUiTap(soundEnabled);
    item.action();
    setSpotlightOpen(false);
  };

  return (
    <AnimatePresence>
      {spotlightOpen && (
        <div className="fixed inset-0 z-[450] flex items-start justify-center pt-[16vh] pointer-events-auto">
          <div className="absolute inset-0 bg-black/25" onClick={() => setSpotlightOpen(false)} />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.14 } }}
            className="w-[620px] max-w-[92vw] bg-[var(--os-window-bg)]/95 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden relative"
          >
            <div className="flex items-center px-4 py-3.5 border-b border-white/10">
              <Search className="w-6 h-6 text-white/50 mr-3 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Spotlight Search (apps, resume, projects…)"
                className="flex-1 bg-transparent border-none outline-none text-xl text-white font-light placeholder:text-white/35"
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' && filteredItems.length > 0) {
                    e.preventDefault();
                    setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
                  } else if (e.key === 'ArrowUp' && filteredItems.length > 0) {
                    e.preventDefault();
                    setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
                  } else if (e.key === 'Enter' && filteredItems.length > 0) {
                    launchItem(filteredItems[activeIndex]);
                  }
                }}
              />
            </div>

            <div className="max-h-[320px] overflow-auto py-1.5">
              {filteredItems.length > 0 ? (
                filteredItems.map((item, idx) => (
                  <div
                    key={item.id}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => launchItem(item)}
                    className={`flex items-center px-5 py-2.5 cursor-pointer transition-colors ${
                      idx === activeIndex ? 'bg-[#007AFF] text-white' : 'text-white/90 hover:bg-white/5'
                    }`}
                  >
                    <div className="w-8 h-8 mr-3.5 flex items-center justify-center shrink-0">{item.icon}</div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-medium truncate">{item.label}</span>
                      <span className={`text-xs truncate ${idx === activeIndex ? 'text-white/80' : 'text-white/45'}`}>
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-6 py-8 text-center text-white/50 text-sm">No results found</div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
