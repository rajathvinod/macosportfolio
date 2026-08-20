import React from 'react';
import { Folder, FileCode, Compass, StickyNote, Terminal } from 'lucide-react';

export type AppConfig = {
  id: string;
  name: string;
  icon: React.ReactNode;
  url?: string;
  defaultWidth?: number;
  defaultHeight?: number;
};

const GithubIcon = () => (
  <svg viewBox="0 0 256 256" className="w-full h-full drop-shadow-md">
    <rect width="256" height="256" rx="60" fill="#181717" />
    <path fill="#ffffff" d="M128 32C75 32 32 75 32 128c0 42.4 27.5 78.4 65.6 91.2 4.8.9 6.6-2.1 6.6-4.6 0-2.3-.1-8.4-.1-16.4-26.7 5.8-32.3-12.9-32.3-12.9-4.4-11.1-10.7-14.1-10.7-14.1-8.7-6 1-5.9 1-5.9 9.6.7 14.7 9.9 14.7 9.9 8.6 14.7 22.5 10.4 28 8 1-6.2 3.4-10.4 6-12.8-21.3-2.4-43.7-10.7-43.7-47.4 0-10.5 3.7-19 9.8-25.7-1-2.4-4.3-12.2 1-25.4 0 0 8-2.6 26.2 9.8 7.6-2.1 15.8-3.2 24-3.2 8.2 0 16.4 1.1 24 3.2 18.2-12.3 26.2-9.8 26.2-9.8 5.3 13.2 2 23 1 25.4 6.1 6.7 9.8 15.3 9.8 25.7 0 36.9-22.5 44.9-43.9 47.3 3.5 3 6.6 9 6.6 18.1 0 13.1-.1 23.7-.1 26.9 0 2.6 1.8 5.6 6.7 4.6 38.1-12.8 65.6-48.8 65.6-91.2 0-53-43-96-96-96z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 256 256" className="w-full h-full drop-shadow-md">
    <rect width="256" height="256" rx="60" fill="#0A66C2" />
    <path fill="#ffffff" d="M78 206H45V97h33v109zM61.5 82.2c-10.5 0-19-8.5-19-19s8.5-19 19-19 19 8.5 19 19-8.5 19-19 19zM211 206h-33v-52.6c0-12.5-.2-28.7-17.5-28.7-17.5 0-20.2 13.7-20.2 27.8V206h-33V97h31.7v15h.5c4.4-8.4 15.2-17.2 31.3-17.2 33.5 0 39.7 22.1 39.7 50.7V206z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 256 256" className="w-full h-full drop-shadow-md">
    <defs>
      <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#feda75" />
        <stop offset="25%" stopColor="#fa7e1e" />
        <stop offset="50%" stopColor="#d62976" />
        <stop offset="75%" stopColor="#962fbf" />
        <stop offset="100%" stopColor="#4f5bd5" />
      </linearGradient>
    </defs>
    <rect width="256" height="256" rx="60" fill="url(#ig-grad)" />
    <path fill="none" stroke="#ffffff" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"
      d="M78 52h100c14.3 0 26 11.7 26 26v100c0 14.3-11.7 26-26 26H78c-14.3 0-26-11.7-26-26V78c0-14.3 11.7-26 26-26z" />
    <circle cx="128" cy="128" r="34" fill="none" stroke="#ffffff" strokeWidth="16" />
    <circle cx="178" cy="78" r="10" fill="#ffffff" />
  </svg>
);

const TerminalIcon = () => (
  <svg viewBox="0 0 256 256" className="w-full h-full drop-shadow-md">
    <rect width="256" height="256" rx="60" fill="#1C1C1E" />
    <path d="M60 80l55 48-55 48" fill="none" stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M125 180h60" fill="none" stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round" />
  </svg>
);

const NotesIcon = () => (
  <svg viewBox="0 0 256 256" className="w-full h-full drop-shadow-md">
    <rect width="256" height="256" rx="55" fill="#ffffff" />
    <path d="M0 55C0 24.624 24.624 0 55 0h146c30.376 0 55 24.624 55 55v41H0V55z" fill="#fbbf24" />
    <path d="M40 130h176M40 170h176M40 210h120" stroke="#f3f4f6" strokeWidth="10" strokeLinecap="round" />
  </svg>
);

export const APPS: AppConfig[] = [
  {
    id: 'Finder',
    name: 'Finder',
    icon: <img src="https://upload.wikimedia.org/wikipedia/commons/c/c9/Finder_Icon_macOS_Big_Sur.png" alt="Finder" className="w-full h-full drop-shadow-md object-contain" />,
    defaultWidth: 700,
    defaultHeight: 500,
  },
  {
    id: 'VSCode',
    name: 'VS Code',
    icon: <img src="https://raw.githubusercontent.com/walkxcode/dashboard-icons/main/png/vscode.png" alt="VS Code" className="w-full h-full drop-shadow-md object-contain" />,
    defaultWidth: 900,
    defaultHeight: 600,
  },
  {
    id: 'Safari',
    name: 'Safari',
    icon: <img src="https://raw.githubusercontent.com/walkxcode/dashboard-icons/main/png/safari.png" alt="Safari" className="w-full h-full drop-shadow-md object-contain" />,
    defaultWidth: 1000,
    defaultHeight: 700,
  },
  {
    id: 'Notes',
    name: 'Notes',
    icon: <NotesIcon />,
    defaultWidth: 400,
    defaultHeight: 500,
  },
  {
    id: 'Terminal',
    name: 'Terminal',
    icon: <TerminalIcon />,
    defaultWidth: 600,
    defaultHeight: 400,
  },
  {
    id: 'GitHub',
    name: 'GitHub',
    icon: <GithubIcon />,
    url: 'https://github.com',
  },
  {
    id: 'LinkedIn',
    name: 'LinkedIn',
    icon: <LinkedinIcon />,
    url: 'https://linkedin.com',
  },
  {
    id: 'Instagram',
    name: 'Instagram',
    icon: <InstagramIcon />,
    url: 'https://instagram.com',
  }
];
