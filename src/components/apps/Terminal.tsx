'use client';

import { useState, useEffect, useRef, FormEvent } from 'react';
import { useOSStore } from '@/store/useOSStore';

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

export default function Terminal() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [input, setInput] = useState('');
  const { windows, openApp } = useOSStore();
  const isOpen = windows['Terminal']?.isOpen;
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const initRef = useRef(false);

  const scrollToBottom = () => {
    if (bottomRef.current) {
      bottomRef.current.scrollTop = bottomRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus({ preventScroll: true });
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setHistory([]);
      initRef.current = false;
      return;
    }

    if (initRef.current) return;
    initRef.current = true;

    const runInit = async () => {
      setHistory([{ id: `init-cmd-${Date.now()}`, type: 'command', content: 'neofetch' }]);
      await new Promise(r => setTimeout(r, 200));
      
      const sysInfo = (
        <div className="flex flex-col sm:flex-row mt-2 mb-4">
          <div className="text-blue-400 font-bold whitespace-pre font-mono text-xs sm:text-sm mr-8">
            {NEOFETCH_ASCII}
          </div>
          <div className="flex flex-col font-mono text-sm mt-4 sm:mt-0">
            <div className="text-blue-400 font-bold mb-1">rajath@portfolio</div>
            <div className="text-gray-500 mb-2">----------------</div>
            <div><span className="text-blue-400 font-bold">OS</span>: macOS-web-portfolio 1.0</div>
            <div><span className="text-blue-400 font-bold">Host</span>: Next.js 14 App Router</div>
            <div><span className="text-blue-400 font-bold">Kernel</span>: React 18</div>
            <div><span className="text-blue-400 font-bold">Uptime</span>: <span className="text-green-400">up and running</span></div>
            <div><span className="text-blue-400 font-bold">Packages</span>: npm (364)</div>
            <div><span className="text-blue-400 font-bold">Shell</span>: zsh</div>
            <div><span className="text-blue-400 font-bold">Resolution</span>: 1920x1080</div>
            <div><span className="text-blue-400 font-bold">WM</span>: react-rnd</div>
            <div><span className="text-blue-400 font-bold">Theme</span>: Deep Navy [Dark]</div>
            <div><span className="text-blue-400 font-bold">Terminal</span>: Web-TTY</div>
            
            <div className="flex space-x-1 mt-4">
              <div className="w-4 h-4 bg-black"></div>
              <div className="w-4 h-4 bg-red-500"></div>
              <div className="w-4 h-4 bg-green-500"></div>
              <div className="w-4 h-4 bg-yellow-500"></div>
              <div className="w-4 h-4 bg-blue-500"></div>
              <div className="w-4 h-4 bg-purple-500"></div>
              <div className="w-4 h-4 bg-cyan-500"></div>
              <div className="w-4 h-4 bg-gray-200"></div>
            </div>
          </div>
        </div>
      );
      
      setHistory(prev => [...prev, { id: `init-neo-${Date.now()}-${Math.random()}`, type: 'component', content: sysInfo }]);
    };

    runInit();
  }, [isOpen]);

  const handleCommand = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) {
      setHistory(prev => [...prev, { id: Date.now().toString(), type: 'command', content: '' }]);
      return;
    }

    const cmd = input.trim();
    const args = cmd.split(' ');
    const command = args[0].toLowerCase();

    setHistory(prev => [...prev, { id: Date.now().toString(), type: 'command', content: cmd }]);
    setInput('');

    const newId = (Date.now() + 1).toString();

    switch (command) {
      case 'clear':
        setHistory([]);
        break;
      case 'help':
        setHistory(prev => [...prev, {
          id: newId,
          type: 'output',
          content: (
            <div className="text-gray-300">
              Available commands:<br/>
              <span className="text-blue-400">help</span>     - Show this message<br/>
              <span className="text-blue-400">clear</span>    - Clear terminal output<br/>
              <span className="text-blue-400">neofetch</span> - Display system information<br/>
              <span className="text-blue-400">whoami</span>   - Display current user<br/>
              <span className="text-blue-400">date</span>     - Display current date<br/>
              <span className="text-blue-400">echo</span>     - Print text to terminal
            </div>
          )
        }]);
        break;
      case 'neofetch':
        setHistory(prev => [...prev, {
          id: newId,
          type: 'component',
          content: (
            <div className="flex flex-col sm:flex-row mt-2 mb-4">
              <div className="text-blue-400 font-bold whitespace-pre font-mono text-xs sm:text-sm mr-8">{NEOFETCH_ASCII}</div>
              <div className="flex flex-col font-mono text-sm mt-4 sm:mt-0">
                <div className="text-blue-400 font-bold mb-1">rajath@portfolio</div>
                <div className="text-gray-500 mb-2">----------------</div>
                <div><span className="text-blue-400 font-bold">OS</span>: macOS-web-portfolio 1.0</div>
                <div><span className="text-blue-400 font-bold">Uptime</span>: <span className="text-green-400">up and running</span></div>
              </div>
            </div>
          )
        }]);
        break;
      case 'whoami':
        setHistory(prev => [...prev, { id: newId, type: 'output', content: 'rajath' }]);
        break;
      case 'date':
        setHistory(prev => [...prev, { id: newId, type: 'output', content: new Date().toString() }]);
        break;
      case 'echo':
        setHistory(prev => [...prev, { id: newId, type: 'output', content: args.slice(1).join(' ') }]);
        break;
      case 'code':
        if (args[1] === '.') {
          setHistory(prev => [...prev, { id: newId, type: 'output', content: 'Opening VS Code...' }]);
          openApp('VSCode', 'VS Code', { width: 900, height: 600 });
        } else {
          setHistory(prev => [...prev, { id: newId, type: 'output', content: 'Usage: code .' }]);
        }
        break;
      default:
        setHistory(prev => [...prev, {
          id: newId,
          type: 'output',
          content: <div className="text-red-400">zsh: command not found: {command}</div>
        }]);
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
          {item.type === 'command' && (
            <div className="flex text-white">
              <span className="text-green-400 mr-2">rajath@portfolio</span>
              <span className="text-pink-500 mr-2">~$</span>
              <span>{item.content}</span>
            </div>
          )}
          {item.type !== 'command' && (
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
          className="flex-1 bg-transparent border-none outline-none text-white font-mono"
          spellCheck={false}
          autoComplete="off"
        />
      </form>
    </div>
  );
}
