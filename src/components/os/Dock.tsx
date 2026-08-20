'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { APPS } from '@/config/apps';
import { useOSStore } from '@/store/useOSStore';

export default function Dock() {
  const mouseX = useMotionValue(Infinity);
  const { windows, openApp, minimizeApp } = useOSStore();

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100]">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="mx-auto flex h-16 items-end gap-2 rounded-2xl bg-[var(--os-dock)]/40 border border-[var(--os-border)] px-4 pb-2 backdrop-blur-xl"
      >
        {APPS.map((app) => (
          <DockItem
            key={app.id}
            mouseX={mouseX}
            id={app.id}
            name={app.name}
            icon={app.icon}
            url={app.url}
            isOpen={!!windows[app.id]?.isOpen}
            isMinimized={!!windows[app.id]?.isMinimized}
            onClick={() => {
              if (app.url) {
                window.open(app.url, '_blank');
              } else {
                if (windows[app.id]?.isOpen && !windows[app.id]?.isMinimized) {
                  minimizeApp(app.id);
                } else {
                  openApp(app.id, app.name, { width: app.defaultWidth || 800, height: app.defaultHeight || 500 });
                }
              }
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}

function DockItem({
  mouseX,
  id,
  name,
  icon,
  url,
  isOpen,
  isMinimized,
  onClick,
}: {
  mouseX: any;
  id: string;
  name: string;
  icon: React.ReactNode;
  url?: string;
  isOpen: boolean;
  isMinimized: boolean;
  onClick: () => void;
}) {
  const ref: any = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [48, 80, 48]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <div className="relative group">
      <motion.button
        ref={ref}
        style={{ width, height: width }}
        onClick={onClick}
        className="relative flex items-center justify-center focus:outline-none origin-bottom"
      >
        <div className="w-[90%] h-[90%] flex items-center justify-center transition-all group-active:brightness-75">
          {icon}
        </div>
      </motion.button>

      {/* Tooltip */}
      <span className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-md bg-black/60 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 backdrop-blur-md border border-white/10 pointer-events-none whitespace-nowrap">
        {name}
      </span>

      {/* Open Indicator */}
      {isOpen && (
        <div className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white/80" />
      )}
    </div>
  );
}
