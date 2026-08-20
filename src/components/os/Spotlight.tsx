'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';
import { APPS } from '@/config/apps';

export default function Spotlight() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { openApp } = useOSStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === ' ') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const filteredApps = APPS.filter(
    (app) =>
      app.name.toLowerCase().includes(query.toLowerCase()) ||
      app.id.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center pointer-events-auto">
          {/* Backdrop to close on click outside */}
          <div className="absolute inset-0 bg-transparent" onClick={() => setIsOpen(false)} />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
            className="w-[600px] max-w-[90vw] bg-[var(--os-window-bg)] backdrop-blur-2xl border border-[var(--os-border)] rounded-2xl shadow-2xl overflow-hidden relative"
          >
            <div className="flex items-center px-4 py-4 border-b border-white/10">
              <Search className="w-8 h-8 text-white/50 mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Spotlight Search"
                className="flex-1 bg-transparent border-none outline-none text-2xl text-white font-light placeholder:text-white/30"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filteredApps.length > 0) {
                    const app = filteredApps[0];
                    if (app.url) {
                      window.open(app.url, '_blank');
                    } else {
                      openApp(app.id, app.name, { width: app.defaultWidth || 800, height: app.defaultHeight || 500 });
                    }
                    setIsOpen(false);
                  }
                }}
              />
            </div>
            
            {query && (
              <div className="max-h-[300px] overflow-auto py-2">
                {filteredApps.length > 0 ? (
                  filteredApps.map((app) => (
                    <div
                      key={app.id}
                      onClick={() => {
                        if (app.url) {
                          window.open(app.url, '_blank');
                        } else {
                          openApp(app.id, app.name, { width: app.defaultWidth || 800, height: app.defaultHeight || 500 });
                        }
                        setIsOpen(false);
                      }}
                      className="flex items-center px-6 py-3 hover:bg-blue-600 cursor-pointer transition-colors"
                    >
                      <div className="w-8 h-8 mr-4">{app.icon}</div>
                      <span className="text-white text-lg">{app.name}</span>
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-8 text-center text-white/50">
                    No results found
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
