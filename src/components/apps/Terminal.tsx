'use client';

import { useState, useEffect, useRef, FormEvent } from 'react';
import { useOSStore } from '@/store/useOSStore';
import { resumeContent } from '@/content/resume';

const NEOFETCH_ASCII = `
       .           
      / \\          
     /   \\         
    /     \\        
   /       \\       
  /_________\\      
   |       |       
   |       |       
   |_______|       
`;

type HistoryItem = {
  id: string;
  type: 'command' | 'output' | 'component';
  content: React.ReactNode;
};

function renderNeofetch() {
  const resolution =
    typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : '1920x1080';

  return (
    <div className="flex flex-col sm:flex-row mt-2 mb-4">
      <div className="text-blue-400 font-bold whitespace-pre font-mono text-xs sm:text-sm mr-8">
        {NEOFETCH_ASCII}
      </div>
      <div className="flex flex-col font-mono text-sm mt-4 sm:mt-0">
        <div className="text-blue-400 font-bold mb-1">rajath@portfolio</div>
        <div className="text-gray-500 mb-2">----------------</div>
        <div>
          <span className="text-blue-400 font-bold">OS</span>: macOS Portfolio 2.0
        </div>
        <div>
          <span className="text-blue-400 font-bold">Host</span>: Next.js 16 App Router
        </div>
        <div>
          <span className="text-blue-400 font-bold">Kernel</span>: React 19
        </div>
        <div>
          <span className="text-blue-400 font-bold">Uptime</span>: <span className="text-green-400">up and running</span>
        </div>
        <div>
          <span className="text-blue-400 font-bold">Shell</span>: zsh
        </div>
        <div>
          <span className="text-blue-400 font-bold">Resolution</span>: {resolution}
        </div>
        <div>
          <span className="text-blue-400 font-bold">WM</span>: react-rnd
        </div>
        <div>
          <span className="text-blue-400 font-bold">Theme</span>: Deep Navy [Dark]
        </div>

        <div className="flex space-x-1 mt-4">
          <div className="w-4 h-4 bg-black" />
          <div className="w-4 h-4 bg-red-500" />
          <div className="w-4 h-4 bg-green-500" />
          <div className="w-4 h-4 bg-yellow-500" />
          <div className="w-4 h-4 bg-blue-500" />
          <div className="w-4 h-4 bg-purple-500" />
          <div className="w-4 h-4 bg-cyan-500" />
          <div className="w-4 h-4 bg-gray-200" />
        </div>
      </div>
    </div>
  );
}

export default function Terminal() {
  const [history, setHistory] = useState<HistoryItem[]>(() => [
    { id: 'init-cmd', type: 'command', content: 'neofetch' },
    { id: 'init-neo', type: 'component', content: renderNeofetch() },
  ]);
  const [cmdLog, setCmdLog] = useState<string[]>(['neofetch']);
  const [cmdIndex, setCmdIndex] = useState<number>(-1);
  const [input, setInput] = useState('');
  const { windows, openApp, setDevServerRunning } = useOSStore();
  const isOpen = windows['Terminal']?.isOpen;
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollTop = bottomRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus({ preventScroll: true });
    }
  }, [isOpen]);

  const handleCommand = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) {
      setHistory((prev) => [...prev, { id: Date.now().toString(), type: 'command', content: '' }]);
      return;
    }

    const cmd = input.trim();
    const args = cmd.split(/\s+/);
    const command = args[0].toLowerCase();

    setHistory((prev) => [...prev, { id: Date.now().toString(), type: 'command', content: cmd }]);
    setCmdLog((prev) => [...prev, cmd]);
    setCmdIndex(-1);
    setInput('');

    const newId = (Date.now() + 1).toString();

    switch (command) {
      case 'clear':
        setHistory([]);
        break;
      case 'help':
        setHistory((prev) => [
          ...prev,
          {
            id: newId,
            type: 'output',
            content: (
              <div className="text-gray-300 space-y-0.5">
                <div>Available commands:</div>
                <div>
                  <span className="text-blue-400">help</span>     - Show available commands
                </div>
                <div>
                  <span className="text-blue-400">ls</span>       - List files on Desktop
                </div>
                <div>
                  <span className="text-blue-400">pwd</span>      - Print working directory
                </div>
                <div>
                  <span className="text-blue-400">cat</span>      - Read a file (about.md, contact.md, README.md)
                </div>
                <div>
                  <span className="text-blue-400">open</span>     - Open an app or file (resume.pdf, safari, vscode, notes)
                </div>
                <div>
                  <span className="text-blue-400">code .</span>   - Launch VS Code
                </div>
                <div>
                  <span className="text-blue-400">neofetch</span> - Display system information
                </div>
                <div>
                  <span className="text-blue-400">whoami</span>   - Display current user
                </div>
                <div>
                  <span className="text-blue-400">date</span>     - Display current date
                </div>
                <div>
                  <span className="text-blue-400">clear</span>    - Clear terminal output
                </div>
              </div>
            ),
          },
        ]);
        break;
      case 'ls':
        setHistory((prev) => [
          ...prev,
          {
            id: newId,
            type: 'output',
            content: (
              <div className="flex flex-wrap gap-4 text-sky-300">
                <span>Projects/</span>
                <span className="text-white">Resume.pdf</span>
                <span className="text-white">README.md</span>
                <span className="text-white">about.md</span>
                <span className="text-white">contact.md</span>
                <span className="text-purple-300">portrait.jpg</span>
              </div>
            ),
          },
        ]);
        break;
      case 'pwd':
        setHistory((prev) => [...prev, { id: newId, type: 'output', content: '/Users/rajath/Desktop' }]);
        break;
      case 'uname':
        setHistory((prev) => [
          ...prev,
          { id: newId, type: 'output', content: 'Darwin Rajaths-MacBook-Pro.local 24.0.0 arm64' },
        ]);
        break;
      case 'cat': {
        const target = (args[1] || '').toLowerCase();
        if (target === 'about.md') {
          setHistory((prev) => [...prev, { id: newId, type: 'output', content: <pre className="whitespace-pre-wrap text-gray-300">{resumeContent.about}</pre> }]);
        } else if (target === 'contact.md') {
          setHistory((prev) => [...prev, { id: newId, type: 'output', content: <pre className="whitespace-pre-wrap text-gray-300">{resumeContent.contact}</pre> }]);
        } else if (target === 'readme.md') {
          setHistory((prev) => [...prev, { id: newId, type: 'output', content: 'Welcome to Rajath\'s macOS Portfolio! Type "open safari" or "code ." to explore.' }]);
        } else {
          setHistory((prev) => [...prev, { id: newId, type: 'output', content: <span className="text-red-400">cat: {args[1] || ''}: No such file (try about.md, contact.md, README.md)</span> }]);
        }
        break;
      }
      case 'open': {
        const target = (args[1] || '').toLowerCase();
        if (target === 'resume.pdf' || target === 'resume') {
          openApp('Safari', 'Safari', { width: 1000, height: 700 }, undefined, '/resume.pdf');
          setHistory((prev) => [...prev, { id: newId, type: 'output', content: 'Opening Resume.pdf in Safari...' }]);
        } else if (target === 'safari') {
          setDevServerRunning(true);
          openApp('Safari', 'Safari', { width: 1000, height: 700 });
          setHistory((prev) => [...prev, { id: newId, type: 'output', content: 'Launching Safari...' }]);
        } else if (target === 'vscode' || target === 'projects') {
          openApp('VSCode', 'VS Code', { width: 920, height: 600 });
          setHistory((prev) => [...prev, { id: newId, type: 'output', content: 'Launching VS Code...' }]);
        } else if (target === 'notes') {
          openApp('Notes', 'Notes', { width: 620, height: 480 });
          setHistory((prev) => [...prev, { id: newId, type: 'output', content: 'Launching Notes...' }]);
        } else if (target === 'finder') {
          openApp('Finder', 'Finder', { width: 740, height: 500 });
          setHistory((prev) => [...prev, { id: newId, type: 'output', content: 'Launching Finder...' }]);
        } else {
          setHistory((prev) => [...prev, { id: newId, type: 'output', content: 'Usage: open <resume.pdf | safari | vscode | notes | finder>' }]);
        }
        break;
      }
      case 'neofetch':
        setHistory((prev) => [...prev, { id: newId, type: 'component', content: renderNeofetch() }]);
        break;
      case 'whoami':
        setHistory((prev) => [...prev, { id: newId, type: 'output', content: 'rajath' }]);
        break;
      case 'date':
        setHistory((prev) => [...prev, { id: newId, type: 'output', content: new Date().toString() }]);
        break;
      case 'echo':
        setHistory((prev) => [...prev, { id: newId, type: 'output', content: args.slice(1).join(' ') }]);
        break;
      case 'code':
        if (args[1] === '.') {
          setHistory((prev) => [...prev, { id: newId, type: 'output', content: 'Opening VS Code...' }]);
          openApp('VSCode', 'VS Code', { width: 920, height: 600 });
        } else {
          setHistory((prev) => [...prev, { id: newId, type: 'output', content: 'Usage: code .' }]);
        }
        break;
      default:
        setHistory((prev) => [
          ...prev,
          {
            id: newId,
            type: 'output',
            content: <div className="text-red-400">zsh: command not found: {command}. Type &apos;help&apos; for commands.</div>,
          },
        ]);
        break;
    }
  };

  return (
    <div
      className="h-full w-full bg-[#1c1c1e]/95 p-4 overflow-y-auto font-mono text-[#f8f8f2] text-sm flex flex-col"
      ref={bottomRef}
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
    >
      {history.map((item) => (
        <div key={item.id} className="mb-1">
          {item.type === 'command' ? (
            <div className="flex text-white">
              <span className="text-green-400 mr-2">rajath@portfolio</span>
              <span className="text-pink-500 mr-2">~$</span>
              <span>{item.content}</span>
            </div>
          ) : (
            <div className="mt-1 mb-2">{item.content}</div>
          )}
        </div>
      ))}

      <form onSubmit={handleCommand} className="flex text-white mt-1">
        <span className="text-green-400 mr-2">rajath@portfolio</span>
        <span className="text-pink-500 mr-2">~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowUp' && cmdLog.length > 0) {
              e.preventDefault();
              const nextIdx = cmdIndex === -1 ? cmdLog.length - 1 : Math.max(0, cmdIndex - 1);
              setCmdIndex(nextIdx);
              setInput(cmdLog[nextIdx]);
            } else if (e.key === 'ArrowDown' && cmdIndex !== -1) {
              e.preventDefault();
              if (cmdIndex >= cmdLog.length - 1) {
                setCmdIndex(-1);
                setInput('');
              } else {
                const nextIdx = cmdIndex + 1;
                setCmdIndex(nextIdx);
                setInput(cmdLog[nextIdx]);
              }
            }
          }}
          className="flex-1 bg-transparent border-none outline-none text-white font-mono"
          spellCheck={false}
          autoComplete="off"
        />
      </form>
    </div>
  );
}
