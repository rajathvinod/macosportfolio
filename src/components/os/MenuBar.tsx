'use client';

import { useState, useEffect } from 'react';
import { useOSStore } from '@/store/useOSStore';
import { format } from 'date-fns';
import { Wifi, BatteryMedium, Search, Settings2 } from 'lucide-react';

export default function MenuBar() {
  const { activeApp } = useOSStore();
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-7 w-full bg-[var(--os-bg)]/50 backdrop-blur-md border-b border-[var(--os-border)] flex items-center justify-between px-4 text-xs font-medium text-white/90 z-50 select-none">
      {/* Left side */}
      <div className="flex items-center space-x-4">
        <div className="font-bold flex items-center justify-center text-[14px]">
          
        </div>
        <div className="font-bold cursor-default">{activeApp || 'Finder'}</div>
        <div className="hidden md:flex space-x-4 text-white/80">
          <span className="cursor-default hover:text-white">File</span>
          <span className="cursor-default hover:text-white">Edit</span>
          <span className="cursor-default hover:text-white">View</span>
          <span className="cursor-default hover:text-white">Go</span>
          <span className="cursor-default hover:text-white">Window</span>
          <span className="cursor-default hover:text-white">Help</span>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-3 text-white/90">
        <Wifi size={14} />
        <BatteryMedium size={16} className="rotate-90 md:rotate-0" />
        <Search size={14} className="hidden sm:block" />
        <Settings2 size={14} className="hidden sm:block" />
        <span className="tabular-nums">
          {time ? format(time, 'EEE MMM d  h:mm a') : '...'}
        </span>
      </div>
    </div>
  );
}
