'use client';

import React from 'react';
import { Rnd } from 'react-rnd';
import { motion, AnimatePresence } from 'framer-motion';
import { useOSStore } from '@/store/useOSStore';

interface WindowProps {
  id: string;
  children: React.ReactNode;
}

export default function Window({ id, children }: WindowProps) {
  const { windows, closeApp, minimizeApp, maximizeApp, focusApp, updateWindowPosition, updateWindowSize } = useOSStore();
  const windowState = windows[id];

  if (!windowState) return null;

  const { title, isOpen, isMinimized, isMaximized, zIndex, position, size } = windowState;

  return (
    <AnimatePresence>
      {isOpen && (
        <Rnd
          key={`rnd-${id}`}
          default={{
            x: position.x,
            y: position.y,
            width: size.width,
            height: size.height,
          }}
          position={isMaximized ? { x: 0, y: 28 } : position} // 28px is menu bar height
          size={isMaximized ? { width: '100%', height: 'calc(100vh - 28px)' } : size}
          minWidth={300}
          minHeight={200}
          bounds="parent"
          dragHandleClassName="window-titlebar"
          onDragStop={(e, d) => {
            if (!isMaximized) updateWindowPosition(id, { x: d.x, y: d.y });
          }}
          onResizeStop={(e, direction, ref, delta, position) => {
            if (!isMaximized) {
              updateWindowSize(id, { width: ref.style.width, height: ref.style.height });
              updateWindowPosition(id, position);
            }
          }}
          onMouseDown={() => focusApp(id)}
          style={{ zIndex, pointerEvents: isMinimized ? 'none' : 'auto' }}
          disableDragging={isMaximized}
          enableResizing={!isMaximized}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.25, y: '40vh', transformOrigin: 'bottom center' }}
            animate={
              isMinimized
                ? { opacity: 0, scale: 0.25, y: '40vh', transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } }
                : { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, type: 'spring', bounce: 0.25 } }
            }
            exit={{ opacity: 0, scale: 0.25, y: '40vh', transition: { duration: 0.3, ease: 'easeIn' } }}
            className={`flex flex-col w-full h-full bg-[var(--os-window-bg)] backdrop-blur-xl border border-[var(--os-border)] rounded-xl shadow-2xl overflow-hidden ${
              isMaximized ? 'rounded-none border-none' : ''
            }`}
          >
            {/* Titlebar */}
            <div
              className="window-titlebar h-12 flex items-center justify-between px-4 border-b border-white/5 select-none"
              onDoubleClick={() => maximizeApp(id)}
            >
              <div className="flex space-x-2">
                {/* Close */}
                <button
                  onClick={(e) => { e.stopPropagation(); closeApp(id); }}
                  className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E] flex items-center justify-center group"
                >
                  <span className="opacity-0 group-hover:opacity-100 text-[#990000] text-[8px] font-bold leading-none select-none -mt-[1px]">✕</span>
                </button>
                {/* Minimize */}
                <button
                  onClick={(e) => { e.stopPropagation(); minimizeApp(id); }}
                  className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123] flex items-center justify-center group"
                >
                  <span className="opacity-0 group-hover:opacity-100 text-[#995500] text-[8px] font-bold leading-none select-none -mt-[1px]">−</span>
                </button>
                {/* Maximize */}
                <button
                  onClick={(e) => { e.stopPropagation(); maximizeApp(id); }}
                  className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29] flex items-center justify-center group"
                >
                  <span className="opacity-0 group-hover:opacity-100 text-[#006500] text-[8px] font-bold leading-none select-none -mt-[1px]">＋</span>
                </button>
              </div>
              <div className="flex-1 text-center text-sm font-semibold text-white/80 pr-12 cursor-default">
                {title}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto bg-black/20">
              {children}
            </div>
          </motion.div>
        </Rnd>
      )}
    </AnimatePresence>
  );
}
