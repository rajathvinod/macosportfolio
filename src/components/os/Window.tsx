'use client';

import React, { useState } from 'react';
import { Rnd } from 'react-rnd';
import { motion, AnimatePresence } from 'framer-motion';
import { useOSStore, type SnapSide } from '@/store/useOSStore';
import { playWindowSwoosh } from '@/utils/sound';

interface WindowProps {
  id: string;
  children: React.ReactNode;
}

export default function Window({ id, children }: WindowProps) {
  const {
    windows,
    activeApp,
    soundEnabled,
    closeApp,
    minimizeApp,
    maximizeApp,
    snapWindow,
    focusApp,
    updateWindowPosition,
    updateWindowSize,
  } = useOSStore();

  const [snapPreview, setSnapPreview] = useState<SnapSide | null>(null);
  const windowState = windows[id];

  if (!windowState) return null;

  const { title, isOpen, isMinimized, isMaximized, zIndex, position, size } = windowState;
  const isActive = activeApp === id;

  const isNarrow = typeof window !== 'undefined' && window.innerWidth < 640;
  const effectiveWidth =
    isNarrow && typeof size.width === 'number' ? Math.min(size.width, window.innerWidth - 16) : size.width;
  const effectiveHeight =
    isNarrow && typeof size.height === 'number' ? Math.min(size.height, window.innerHeight - 110) : size.height;
  const effectivePos = isNarrow
    ? {
        x: Math.max(8, Math.min(position.x, window.innerWidth - 268)),
        y: Math.max(32, Math.min(position.y, window.innerHeight - 240)),
      }
    : position;

  const detectSnapSide = (x: number, y: number, width: number): SnapSide | null => {
    if (typeof window === 'undefined' || isNarrow) return null;
    if (y <= 34) return 'full';
    if (x <= 14) return 'left';
    if (x + width >= window.innerWidth - 14) return 'right';
    return null;
  };

  return (
    <>
      {snapPreview && (
        <div
          className="fixed z-[95] pointer-events-none rounded-xl bg-white/15 border-2 border-white/40 backdrop-blur-md transition-all duration-150"
          style={
            snapPreview === 'full'
              ? { top: 32, left: 6, right: 6, bottom: 6 }
              : snapPreview === 'left'
              ? { top: 32, left: 6, width: 'calc(50vw - 9px)', bottom: 6 }
              : { top: 32, right: 6, width: 'calc(50vw - 9px)', bottom: 6 }
          }
        />
      )}

      <AnimatePresence>
        {isOpen && (
          <Rnd
            key={`rnd-${id}`}
            default={{
              x: effectivePos.x,
              y: effectivePos.y,
              width: effectiveWidth,
              height: effectiveHeight,
            }}
            position={isMaximized ? { x: 0, y: 28 } : effectivePos}
            size={isMaximized ? { width: '100%', height: 'calc(100vh - 28px)' } : { width: effectiveWidth, height: effectiveHeight }}
            minWidth={260}
            minHeight={200}
            bounds="parent"
            dragHandleClassName="window-titlebar"
            onDrag={(e, d) => {
              if (isMaximized) return;
              const numericWidth = typeof effectiveWidth === 'number' ? effectiveWidth : 340;
              setSnapPreview(detectSnapSide(d.x, d.y, numericWidth));
            }}
            onDragStop={(e, d) => {
              if (isMaximized) return;
              const numericWidth = typeof effectiveWidth === 'number' ? effectiveWidth : 340;
              const side = detectSnapSide(d.x, d.y, numericWidth);
              setSnapPreview(null);
              if (side) {
                snapWindow(id, side);
              } else {
                updateWindowPosition(id, { x: d.x, y: d.y });
              }
            }}
            onResizeStop={(e, direction, ref, delta, nextPosition) => {
              if (!isMaximized) {
                updateWindowSize(id, { width: ref.style.width, height: ref.style.height });
                updateWindowPosition(id, nextPosition);
              }
            }}
            onMouseDown={() => focusApp(id)}
            onTouchStart={() => focusApp(id)}
            style={{ zIndex, pointerEvents: isMinimized ? 'none' : 'auto' }}
            disableDragging={isMaximized}
            enableResizing={!isMaximized}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.25, y: '40vh', transformOrigin: 'bottom center' }}
              animate={
                isMinimized
                  ? { opacity: 0, scale: 0.25, y: '40vh', transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } }
                  : { opacity: 1, scale: 1, y: 0, transition: { duration: 0.45, type: 'spring', bounce: 0.22 } }
              }
              exit={{ opacity: 0, scale: 0.25, y: '40vh', transition: { duration: 0.25, ease: 'easeIn' } }}
              className={`flex flex-col w-full h-full bg-[var(--os-window-bg)] backdrop-blur-xl border overflow-hidden transition-shadow ${
                isActive ? 'border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.65)]' : 'border-white/10 shadow-xl'
              } ${isMaximized ? 'rounded-none border-none' : 'rounded-xl'}`}
            >
              {/* Titlebar (touch-none enables smooth touch dragging) */}
              <div
                className="window-titlebar touch-none h-11 flex items-center justify-between px-4 border-b border-white/10 select-none shrink-0 cursor-grab active:cursor-grabbing"
                onDoubleClick={() => maximizeApp(id)}
              >
                <div className="flex space-x-2 group/lights">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playWindowSwoosh(soundEnabled, false);
                      closeApp(id);
                    }}
                    className={`w-3.5 h-3.5 sm:w-3 sm:h-3 rounded-full border flex items-center justify-center transition-colors ${
                      isActive
                        ? 'bg-[#FF5F56] border-[#E0443E]'
                        : 'bg-white/20 border-white/10 group-hover/lights:bg-[#FF5F56] group-hover/lights:border-[#E0443E]'
                    }`}
                    aria-label={`Close ${title}`}
                  >
                    <span className="opacity-0 group-hover/lights:opacity-100 text-[#990000] text-[8px] font-bold leading-none select-none">
                      ✕
                    </span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playWindowSwoosh(soundEnabled, false);
                      minimizeApp(id);
                    }}
                    className={`w-3.5 h-3.5 sm:w-3 sm:h-3 rounded-full border flex items-center justify-center transition-colors ${
                      isActive
                        ? 'bg-[#FFBD2E] border-[#DEA123]'
                        : 'bg-white/20 border-white/10 group-hover/lights:bg-[#FFBD2E] group-hover/lights:border-[#DEA123]'
                    }`}
                    aria-label={`Minimize ${title}`}
                  >
                    <span className="opacity-0 group-hover/lights:opacity-100 text-[#995500] text-[8px] font-bold leading-none select-none">
                      −
                    </span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      maximizeApp(id);
                    }}
                    className={`w-3.5 h-3.5 sm:w-3 sm:h-3 rounded-full border flex items-center justify-center transition-colors ${
                      isActive
                        ? 'bg-[#27C93F] border-[#1AAB29]'
                        : 'bg-white/20 border-white/10 group-hover/lights:bg-[#27C93F] group-hover/lights:border-[#1AAB29]'
                    }`}
                    aria-label={`Maximize ${title}`}
                  >
                    <span className="opacity-0 group-hover/lights:opacity-100 text-[#006500] text-[8px] font-bold leading-none select-none">
                      ＋
                    </span>
                  </button>
                </div>

                <div
                  className={`flex-1 text-center text-xs sm:text-sm font-semibold pr-10 cursor-default truncate transition-colors ${
                    isActive ? 'text-white/90' : 'text-white/45'
                  }`}
                >
                  {title}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-auto bg-black/20">{children}</div>
            </motion.div>
          </Rnd>
        )}
      </AnimatePresence>
    </>
  );
}
