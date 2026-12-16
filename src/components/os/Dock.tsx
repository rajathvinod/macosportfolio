'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { APPS } from '@/config/apps';
import { useOSStore } from '@/store/useOSStore';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { playWindowSwoosh } from '@/utils/sound';

export default function Dock() {
  const mouseX = useMotionValue(Infinity);
  const { windows, openApp, minimizeApp, triggerBounce, bouncingApp, soundEnabled } = useOSStore();
  const isCompact = useMediaQuery('(max-width: 640px)');

  const localApps = APPS.filter((app) => !app.url);
  const externalApps = APPS.filter((app) => Boolean(app.url));

  const handleAppClick = (app: (typeof APPS)[number]) => {
    if (app.url) {
      triggerBounce(app.id);
      window.open(app.url, '_blank', 'noopener,noreferrer');
      return;
    }

    const win = windows[app.id];
    if (win?.isOpen && !win?.isMinimized) {
      playWindowSwoosh(soundEnabled, false);
      minimizeApp(app.id);
    } else {
      playWindowSwoosh(soundEnabled, true);
      if (!win?.isOpen) triggerBounce(app.id);
      openApp(app.id, app.name, {
        width: app.defaultWidth || 800,
        height: app.defaultHeight || 500,
      });
    }
  };

  return (
    <div className="fixed bottom-2.5 sm:bottom-3 left-1/2 -translate-x-1/2 z-[150] max-w-[96vw]">
      <motion.div
        onMouseMove={(e) => {
          if (!isCompact) mouseX.set(e.pageX);
        }}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="mx-auto flex h-14 sm:h-16 items-end gap-1.5 sm:gap-2 rounded-2xl bg-[var(--os-dock)]/45 border border-white/15 px-2.5 sm:px-3.5 pb-1.5 sm:pb-2 backdrop-blur-2xl shadow-2xl overflow-x-auto sm:overflow-visible"
      >
        {localApps.map((app) => (
          <DockItem
            key={app.id}
            mouseX={mouseX}
            isCompact={isCompact}
            name={app.name}
            icon={app.icon}
            isOpen={Boolean(windows[app.id]?.isOpen)}
            isMinimized={Boolean(windows[app.id]?.isMinimized)}
            isBouncing={bouncingApp === app.id}
            onClick={() => handleAppClick(app)}
          />
        ))}

        {/* macOS Dock Divider */}
        <div className="h-8 sm:h-10 w-[1px] bg-white/20 mx-0.5 sm:mx-1 self-center shrink-0" />

        {externalApps.map((app) => (
          <DockItem
            key={app.id}
            mouseX={mouseX}
            isCompact={isCompact}
            name={app.name}
            icon={app.icon}
            isOpen={false}
            isMinimized={false}
            isBouncing={bouncingApp === app.id}
            onClick={() => handleAppClick(app)}
          />
        ))}
      </motion.div>
    </div>
  );
}

function DockItem({
  mouseX,
  isCompact,
  name,
  icon,
  isOpen,
  isMinimized,
  isBouncing,
  onClick,
}: {
  mouseX: MotionValue<number>;
  isCompact: boolean;
  name: string;
  icon: React.ReactNode;
  isOpen: boolean;
  isMinimized: boolean;
  isBouncing: boolean;
  onClick: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const baseSize = isCompact ? 38 : 48;
  const maxSize = isCompact ? 42 : 76;
  const widthSync = useTransform(distance, [-150, 0, 150], [baseSize, maxSize, baseSize]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <div className="relative group shrink-0">
      <motion.button
        ref={ref}
        style={isCompact ? { width: 38, height: 38 } : { width, height: width }}
        animate={isBouncing ? { y: [0, -18, 0, -10, 0] } : { y: 0 }}
        transition={isBouncing ? { duration: 0.75, ease: 'easeInOut' } : undefined}
        onClick={onClick}
        className="relative flex items-center justify-center focus:outline-none origin-bottom cursor-pointer"
        aria-label={name}
      >
        <div className="w-[90%] h-[90%] flex items-center justify-center transition-all group-active:brightness-75">
          {icon}
        </div>
      </motion.button>

      {/* Tooltip */}
      <span className="hidden sm:block absolute -top-10 left-1/2 -translate-x-1/2 rounded-md bg-black/75 px-2.5 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 backdrop-blur-md border border-white/15 pointer-events-none whitespace-nowrap shadow-lg">
        {name}
      </span>

      {/* Open / Minimized Indicator */}
      {isOpen && (
        <div
          className={`absolute -bottom-1 sm:-bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${
            isMinimized ? 'bg-amber-300/90' : 'bg-white/90'
          }`}
        />
      )}
    </div>
  );
}
