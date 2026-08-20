'use client';

import { useState, useEffect, useRef } from 'react';
import { fileSystem } from '@/content/resume';
import { ChevronRight, ChevronDown, File, Terminal as TerminalIcon } from 'lucide-react';
import { codeToHtml } from 'shiki';
import { useOSStore } from '@/store/useOSStore';

type FileData = { name: string; language: string; content: string };

export default function VSCode() {
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    '01-about': true,
    '02-experience': true,
    '03-projects': true,
    '04-skills': true,
    '05-contact': true,
    '99-instructions': true,
  });
  
  // Find the instructions README to open by default
  const defaultFile = fileSystem.find(f => f.name === '99-instructions')?.files[0] || fileSystem[0].files[0];
  
  const [activeFile, setActiveFile] = useState<FileData>(defaultFile);
  const [openFiles, setOpenFiles] = useState<FileData[]>([defaultFile]);
  const [highlightedCode, setHighlightedCode] = useState('');
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const [terminalInput, setTerminalInput] = useState('');
  const { openApp, activeApp, setDevServerRunning } = useOSStore();
  const terminalContainerRef = useRef<HTMLDivElement>(null);
  const terminalInputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll terminal and focus input safely
  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [terminalOutput]);

  // Focus terminal input without scrolling the page on mount
  useEffect(() => {
    if (terminalInputRef.current) {
      // preventScroll: true is crucial here to stop the page from jumping
      terminalInputRef.current.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    async function highlight() {
      try {
        const html = await codeToHtml(activeFile.content, {
          lang: activeFile.language,
          theme: 'vitesse-dark',
        });
        if (isMounted) setHighlightedCode(html);
      } catch (e) {
        if (isMounted) setHighlightedCode(`<pre><code>${activeFile.content}</code></pre>`);
      }
    }
    highlight();
    return () => { isMounted = false; };
  }, [activeFile]);

  // Terminal execution
  const executeCommand = async (cmd: string) => {
    setTerminalOutput(prev => [...prev, `$ ${cmd}`]);
    setTerminalInput('');
    
    if (cmd.trim() === 'npm run dev') {
      await new Promise(r => setTimeout(r, 500));
      setTerminalOutput(prev => [...prev, '> macos-portfolio@0.1.0 dev', '> next dev']);
      await new Promise(r => setTimeout(r, 800));
      setTerminalOutput(prev => [...prev, 'ready - started server on 0.0.0.0:3000, url: http://localhost:3000']);
      await new Promise(r => setTimeout(r, 1000));
      setTerminalOutput(prev => [...prev, 'event - compiled client and server successfully']);
      
      await new Promise(r => setTimeout(r, 1500));
      setTerminalOutput(prev => [...prev, 'Opening browser...']);
      await new Promise(r => setTimeout(r, 800));
      
      setDevServerRunning(true);
      openApp('Safari', 'Safari', { width: 1000, height: 700 });
    } else if (cmd.trim() !== '') {
      setTerminalOutput(prev => [...prev, `bash: ${cmd}: command not found`]);
    }
  };

  const handleTerminalKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(terminalInput);
    }
  };

  const toggleFolder = (name: string) => {
    setExpandedFolders(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const openFile = (file: FileData) => {
    if (!openFiles.find(f => f.name === file.name)) {
      setOpenFiles([...openFiles, file]);
    }
    setActiveFile(file);
  };

  const closeFile = (e: React.MouseEvent, file: FileData) => {
    e.stopPropagation();
    const newOpenFiles = openFiles.filter(f => f.name !== file.name);
    setOpenFiles(newOpenFiles);
    if (activeFile.name === file.name && newOpenFiles.length > 0) {
      setActiveFile(newOpenFiles[newOpenFiles.length - 1]);
    } else if (newOpenFiles.length === 0) {
      // Allow empty state or keep the last one
    }
  };

  return (
    <div className="flex h-full w-full flex-col bg-[#1e1e1e] text-[#cccccc] font-sans">
      {/* VS Code Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-48 sm:w-60 flex-shrink-0 bg-[#252526] border-r border-[#3c3c3c] flex flex-col overflow-y-auto">
          <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#969696] select-none">
            Explorer
          </div>
          <div className="py-2">
            {fileSystem.map(folder => (
              <div key={folder.name}>
                <div 
                  className="flex items-center px-2 py-1 hover:bg-[#2a2d2e] cursor-pointer"
                  onClick={() => toggleFolder(folder.name)}
                >
                  {expandedFolders[folder.name] ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  <span className="ml-1 text-sm">{folder.name}</span>
                </div>
                {expandedFolders[folder.name] && folder.files.map(file => (
                  <div 
                    key={file.name}
                    className={`flex items-center pl-8 pr-2 py-1 cursor-pointer hover:bg-[#2a2d2e] ${activeFile?.name === file.name ? 'bg-[#37373d] text-white' : ''}`}
                    onClick={() => openFile(file)}
                  >
                    <File size={14} className={file.language === 'typescript' ? 'text-blue-400' : file.language === 'json' ? 'text-yellow-400' : 'text-blue-300'} />
                    <span className="ml-2 text-sm">{file.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Editor Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#1e1e1e]">
          {/* Tabs */}
          <div className="flex h-9 bg-[#252526] overflow-x-auto no-scrollbar border-b border-[#3c3c3c]">
            {openFiles.map(file => (
              <div 
                key={file.name}
                onClick={() => setActiveFile(file)}
                className={`flex items-center h-full px-3 min-w-fit cursor-pointer border-r border-[#3c3c3c] group ${activeFile?.name === file.name ? 'bg-[#1e1e1e] text-white border-t-2 border-t-blue-500' : 'text-[#969696] hover:bg-[#2d2d2d]'}`}
              >
                <File size={14} className={`mr-2 ${file.language === 'typescript' ? 'text-blue-400' : file.language === 'json' ? 'text-yellow-400' : 'text-blue-300'}`} />
                <span className="text-sm mr-2">{file.name}</span>
                <span 
                  onClick={(e) => closeFile(e, file)}
                  className={`w-5 h-5 rounded hover:bg-[#4d4d4d] flex items-center justify-center ${activeFile?.name === file.name ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                >
                  ✕
                </span>
              </div>
            ))}
          </div>

          {/* Code */}
          <div className="flex-1 overflow-auto p-4 bg-[#1e1e1e]">
            {activeFile ? (
              <div 
                className="font-mono text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: highlightedCode }}
              />
            ) : (
              <div className="flex h-full items-center justify-center text-[#969696]">
                <div className="text-center">
                  <div className="text-4xl mb-4 font-extrabold opacity-20 text-white">RAJATH.DEV</div>
                  <p>Select a file to view</p>
                </div>
              </div>
            )}
          </div>
          
          {/* Terminal */}
          <div className="h-48 border-t border-[#3c3c3c] bg-[#1e1e1e] flex flex-col">
            <div className="flex items-center px-4 py-2 border-b border-[#3c3c3c] text-xs uppercase tracking-wider text-[#969696]">
              <TerminalIcon size={14} className="mr-2" />
              Terminal
            </div>
            <div className="flex-1 p-3 overflow-y-auto font-mono text-sm text-[#cccccc] flex flex-col" ref={terminalContainerRef}>
              {terminalOutput.map((line, i) => (
                <div key={i} className={line.includes('error') ? 'text-red-400' : line.includes('ready') || line.includes('event') ? 'text-green-400' : ''}>
                  {line}
                </div>
              ))}
              <div className="flex items-center mt-1">
                <span className="text-[#cccccc] mr-2">$</span>
                <input
                  ref={terminalInputRef}
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  onKeyDown={handleTerminalKeyDown}
                  className="flex-1 bg-transparent border-none outline-none text-[#cccccc] font-mono text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="h-6 bg-[#007acc] text-white flex items-center px-2 text-xs">
        <span>main*</span>
        <div className="flex-1"></div>
        <span className="px-2">UTF-8</span>
        <span className="px-2">TypeScript React</span>
      </div>
    </div>
  );
}
