'use client';

import { useState, useEffect, useRef } from 'react';
import { format } from 'date-fns';
import {
  Wifi,
  WifiOff,
  BatteryMedium,
  Search,
  Settings2,
  Volume2,
  VolumeX,
  Maximize2,
  Sun,
  Image as ImageIcon,
  LayoutTemplate,
  Mail,
} from 'lucide-react';
import { useOSStore, type WallpaperId } from '@/store/useOSStore';
import { toggleFullscreen, isFullscreenActive } from '@/utils/fullscreen';
import { playUiTap } from '@/utils/sound';

type MenuKey = 'apple' | 'File' | 'Edit' | 'View' | 'Go' | 'Window' | 'Help' | 'wifi' | 'battery' | 'control' | null;

type MenuItem = {
  label: string;
  shortcut?: string;
  action?: () => void;
  divider?: boolean;
};

const WALLPAPERS: { id: WallpaperId; label: string; swatch: string }[] = [
  { id: 'default', label: 'Studio', swatch: 'from-[#0a1128] via-[#1c336d] to-[#0a1128]' },
  { id: 'aurora', label: 'Aurora', swatch: 'from-[#0f2027] via-[#203a43] to-[#2c5364]' },
  { id: 'sunset', label: 'Ventura', swatch: 'from-[#ff5e62] via-[#ff9966] to-[#6a11cb]' },
  { id: 'midnight', label: 'Midnight', swatch: 'from-[#090d16] via-[#1e1b4b] to-[#312e81]' },
];

export default function MenuBar() {
  const {
    activeApp,
    windows,
    openApp,
    closeApp,
    minimizeApp,
    maximizeApp,
    snapWindow,
    minimizeAllWindows,
    closeAllWindows,
    toggleSpotlight,
    setAboutMacOpen,
    setIsLocked,
    triggerRestart,
    wallpaper,
    setWallpaper,
    brightness,
    setBrightness,
    soundEnabled,
    toggleSound,
    wifiEnabled,
    toggleWifi,
    setViewMode,
  } = useOSStore();

  const [time, setTime] = useState<Date | null>(null);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const init = setTimeout(() => setTime(new Date()), 0);
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => {
      clearTimeout(init);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const hasActiveWindow = Boolean(activeApp && windows[activeApp]?.isOpen);

  const toggleMenu = (key: MenuKey) => {
    playUiTap(soundEnabled);
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const runAction = (fn?: () => void) => {
    playUiTap(soundEnabled);
    setOpenMenu(null);
    fn?.();
  };

  const menus: Record<Exclude<MenuKey, null | 'wifi' | 'battery' | 'control'>, MenuItem[]> = {
    apple: [
      { label: 'About This Mac', action: () => setAboutMacOpen(true) },
      { label: 'divider-1', divider: true },
      { label: 'System Settings…', action: () => setOpenMenu('control') },
      { label: 'Lock Screen', shortcut: '⌃⌘Q', action: () => setIsLocked(true) },
      { label: 'divider-2', divider: true },
      { label: 'Restart…', action: () => triggerRestart() },
    ],
    File: [
      { label: 'New Note', action: () => openApp('Notes', 'Notes', { width: 620, height: 480 }) },
      { label: 'Open Resume.pdf', action: () => openApp('Safari', 'Safari', { width: 1000, height: 700 }, undefined, '/resume.pdf') },
      { label: 'Open Projects in VS Code', action: () => openApp('VSCode', 'VS Code', { width: 920, height: 600 }) },
      { label: 'divider-1', divider: true },
      {
        label: hasActiveWindow ? `Close ${activeApp}` : 'Close Window',
        shortcut: '⌘W',
        action: () => {
          if (hasActiveWindow) closeApp(activeApp);
        },
      },
    ],
    Edit: [
      { label: 'Spotlight Search', shortcut: '⌘Space', action: () => toggleSpotlight() },
      { label: 'Copy Portfolio Email', action: () => navigator.clipboard?.writeText('rajathvinod122@gmail.com') },
    ],
    View: [
      { label: 'View as Standard Site', action: () => setViewMode('standard') },
      {
        label: isFullscreenActive() ? 'Exit Full Screen' : 'Enter Full Screen',
        shortcut: 'F11',
        action: () => toggleFullscreen(),
      },
      { label: 'divider-1', divider: true },
      ...WALLPAPERS.map((wp) => ({
        label: `${wallpaper === wp.id ? '✓ ' : '   '}${wp.label} Wallpaper`,
        action: () => setWallpaper(wp.id),
      })),
    ],
    Go: [
      { label: 'Finder', action: () => openApp('Finder', 'Finder', { width: 740, height: 500 }) },
      { label: 'Safari', action: () => openApp('Safari', 'Safari', { width: 1000, height: 700 }) },
      { label: 'VS Code', action: () => openApp('VSCode', 'VS Code', { width: 920, height: 600 }) },
      { label: 'Terminal', action: () => openApp('Terminal', 'Terminal', { width: 650, height: 420 }) },
      { label: 'Notes', action: () => openApp('Notes', 'Notes', { width: 620, height: 480 }) },
    ],
    Window: [
      {
        label: 'Minimize',
        shortcut: '⌘M',
        action: () => {
          if (hasActiveWindow) minimizeApp(activeApp);
        },
      },
      {
        label: 'Zoom / Maximize',
        action: () => {
          if (hasActiveWindow) maximizeApp(activeApp);
        },
      },
      { label: 'divider-1', divider: true },
      {
        label: 'Tile Window to Left',
        action: () => {
          if (hasActiveWindow) snapWindow(activeApp, 'left');
        },
      },
      {
        label: 'Tile Window to Right',
        action: () => {
          if (hasActiveWindow) snapWindow(activeApp, 'right');
        },
      },
      { label: 'divider-2', divider: true },
      { label: 'Minimize All', action: () => minimizeAllWindows() },
      { label: 'Close All Windows', action: () => closeAllWindows() },
    ],
    Help: [
      { label: 'Portfolio Guide (README.md)', action: () => openApp('TextEdit', 'TextEdit', { width: 600, height: 500 }) },
      { label: 'View GitHub Repo', action: () => window.open('https://github.com/rajathvinod/macosportfolio', '_blank') },
    ],
  };

  const renderDropdown = (key: keyof typeof menus) => {
    if (openMenu !== key) return null;
    return (
      <div className="absolute top-full left-0 mt-1 min-w-[210px] rounded-xl bg-[#1a1f2e]/95 backdrop-blur-2xl border border-white/15 shadow-2xl py-1.5 z-[400] text-xs">
        {menus[key].map((item) =>
          item.divider ? (
            <div key={item.label} className="my-1 border-t border-white/10" />
          ) : (
            <button
              key={item.label}
              onClick={() => {
                if (item.label === 'System Settings…') {
                  playUiTap(soundEnabled);
                  item.action?.();
                } else {
                  runAction(item.action);
                }
              }}
              className="w-full px-3.5 py-1.5 text-left flex items-center justify-between text-white/90 hover:bg-[#007AFF] hover:text-white transition-colors"
            >
              <span>{item.label}</span>
              {item.shortcut && <span className="text-[11px] text-white/45 ml-4">{item.shortcut}</span>}
            </button>
          )
        )}
      </div>
    );
  };

  return (
    <div
      ref={menuRef}
      className="h-7 w-full bg-[var(--os-bg)]/60 backdrop-blur-md border-b border-[var(--os-border)] flex items-center justify-between px-3 text-xs font-medium text-white/90 z-[350] select-none relative"
    >
      {/* Left side */}
      <div className="flex items-center space-x-1">
        <div className="relative">
          <button
            onClick={() => toggleMenu('apple')}
            className={`px-2 py-0.5 rounded transition-colors font-bold text-[14px] leading-none ${
              openMenu === 'apple' ? 'bg-white/20' : 'hover:bg-white/10'
            }`}
            aria-label="Apple Menu"
          >
            
          </button>
          {renderDropdown('apple')}
        </div>

        <div className="font-bold px-2 py-0.5 cursor-default">{activeApp || 'Finder'}</div>

        <div className="hidden md:flex items-center space-x-0.5 text-white/85">
          {(['File', 'Edit', 'View', 'Go', 'Window', 'Help'] as const).map((name) => (
            <div key={name} className="relative">
              <button
                onClick={() => toggleMenu(name)}
                onMouseEnter={() => {
                  if (openMenu && openMenu !== 'wifi' && openMenu !== 'battery' && openMenu !== 'control') {
                    setOpenMenu(name);
                  }
                }}
                className={`px-2 py-0.5 rounded transition-colors ${
                  openMenu === name ? 'bg-white/20 text-white' : 'hover:bg-white/10 hover:text-white'
                }`}
              >
                {name}
              </button>
              {renderDropdown(name)}
            </div>
          ))}
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-1 text-white/90">
        <button
          onClick={() => {
            playUiTap(soundEnabled);
            setViewMode('standard');
          }}
          className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 mr-1 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-medium transition-colors cursor-pointer"
          title="Switch to Standard Recruiter Site"
        >
          <LayoutTemplate size={12} />
          <span>Standard Site</span>
        </button>

        <a
          href="mailto:rajathvinod122@gmail.com"
          className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 mr-1 rounded-md hover:bg-white/10 text-[11px] text-white/85 transition-colors"
          title="Email rajathvinod122@gmail.com"
        >
          <Mail size={12} />
          <span>Contact</span>
        </a>

        {/* Wi-Fi */}
        <div className="relative">
          <button
            onClick={() => toggleMenu('wifi')}
            className={`p-1 rounded transition-colors ${openMenu === 'wifi' ? 'bg-white/20' : 'hover:bg-white/10'}`}
            aria-label="Wi-Fi Status"
          >
            {wifiEnabled ? <Wifi size={14} /> : <WifiOff size={14} className="text-white/50" />}
          </button>
          {openMenu === 'wifi' && (
            <div className="absolute top-full right-0 mt-1 w-56 rounded-xl bg-[#1a1f2e]/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-3 z-[400]">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">Wi-Fi</span>
                <button
                  onClick={() => {
                    playUiTap(soundEnabled);
                    toggleWifi();
                  }}
                  className={`w-9 h-5 rounded-full transition-colors p-0.5 ${
                    wifiEnabled ? 'bg-[#007AFF]' : 'bg-white/20'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      wifiEnabled ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
              <div className="text-[11px] text-white/60">
                {wifiEnabled ? 'Connected to Rajath-5G' : 'Wi-Fi is turned off'}
              </div>
            </div>
          )}
        </div>

        {/* Battery */}
        <div className="relative">
          <button
            onClick={() => toggleMenu('battery')}
            className={`p-1 rounded transition-colors ${openMenu === 'battery' ? 'bg-white/20' : 'hover:bg-white/10'}`}
            aria-label="Battery Status"
          >
            <BatteryMedium size={16} className="rotate-90 md:rotate-0" />
          </button>
          {openMenu === 'battery' && (
            <div className="absolute top-full right-0 mt-1 w-56 rounded-xl bg-[#1a1f2e]/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-3 z-[400]">
              <div className="flex items-center justify-between font-semibold mb-1">
                <span>Battery</span>
                <span className="text-green-400">100%</span>
              </div>
              <div className="text-[11px] text-white/60">Power Source: Power Adapter</div>
            </div>
          )}
        </div>

        {/* Spotlight Search */}
        <button
          onClick={() => {
            playUiTap(soundEnabled);
            setOpenMenu(null);
            toggleSpotlight();
          }}
          className="hidden sm:flex p-1 rounded hover:bg-white/10 transition-colors"
          aria-label="Spotlight Search"
          title="Spotlight Search (Ctrl/Cmd + Space)"
        >
          <Search size={14} />
        </button>

        {/* Control Center */}
        <div className="relative">
          <button
            onClick={() => toggleMenu('control')}
            className={`hidden sm:flex p-1 rounded transition-colors ${
              openMenu === 'control' ? 'bg-white/20' : 'hover:bg-white/10'
            }`}
            aria-label="Control Center"
          >
            <Settings2 size={14} />
          </button>

          {openMenu === 'control' && (
            <div className="absolute top-full right-0 mt-1 w-72 rounded-2xl bg-[#1a1f2e]/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-3.5 z-[400] space-y-3">
              {/* Quick Toggles */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => {
                    playUiTap(soundEnabled);
                    toggleWifi();
                  }}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-xl border transition-colors ${
                    wifiEnabled
                      ? 'bg-[#007AFF]/90 border-blue-400/40 text-white'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {wifiEnabled ? <Wifi size={16} /> : <WifiOff size={16} />}
                  <span className="text-[11px] mt-1">Wi-Fi</span>
                </button>

                <button
                  onClick={() => {
                    toggleSound();
                    playUiTap(!soundEnabled);
                  }}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-xl border transition-colors ${
                    soundEnabled
                      ? 'bg-[#007AFF]/90 border-blue-400/40 text-white'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                  <span className="text-[11px] mt-1">Sound</span>
                </button>

                <button
                  onClick={() => {
                    playUiTap(soundEnabled);
                    toggleFullscreen();
                  }}
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl border bg-white/5 hover:bg-white/10 border-white/10 text-white/90 transition-colors"
                >
                  <Maximize2 size={16} />
                  <span className="text-[11px] mt-1">Full</span>
                </button>
              </div>

              {/* Display Brightness */}
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/10">
                <div className="flex items-center justify-between text-[11px] text-white/70 mb-1.5">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Sun size={13} /> Display
                  </span>
                  <span>{brightness}%</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="w-full accent-[#007AFF] cursor-pointer"
                />
              </div>

              {/* Wallpaper Picker */}
              <div className="bg-white/5 rounded-xl p-2.5 border border-white/10">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-white/70 mb-2">
                  <ImageIcon size={13} /> Wallpaper
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {WALLPAPERS.map((wp) => (
                    <button
                      key={wp.id}
                      onClick={() => {
                        playUiTap(soundEnabled);
                        setWallpaper(wp.id);
                      }}
                      className={`h-8 rounded-lg bg-gradient-to-br ${wp.swatch} border transition-all ${
                        wallpaper === wp.id
                          ? 'border-white ring-2 ring-[#007AFF]'
                          : 'border-white/20 opacity-80 hover:opacity-100'
                      }`}
                      title={wp.label}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <span className="tabular-nums pl-1.5 pr-1">
          {time ? format(time, 'EEE MMM d  h:mm a') : '...'}
        </span>
      </div>
    </div>
  );
}
