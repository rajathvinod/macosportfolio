'use client';

import { useState, useEffect } from 'react';
import { Trash2, Edit, Plus } from 'lucide-react';

type NoteItem = {
  id: string;
  title: string;
  content: string;
  isMessageComposer?: boolean;
};

const DEFAULT_NOTES: NoteItem[] = [
  {
    id: 'message',
    title: 'Send a Message',
    content: '',
    isMessageComposer: true,
  },
  {
    id: 'bio',
    title: 'About Rajath',
    content:
      'Full-stack software developer (IIT ISM Dhanbad, 2024) building scalable Next.js, TypeScript, React Native, and Node.js products.\n\nCurrently shipping features at Unlox across PrepFree (93K+ users), Job Portal (130+ companies), and Blu App.',
  },
  {
    id: 'stack',
    title: 'Core Stack',
    content:
      '• Frontend: React.js, Next.js, TypeScript, Tailwind CSS, Framer Motion\n• Mobile: React Native, Expo\n• Backend: Node.js, Express, MongoDB, REST APIs\n• Payments & Infra: Razorpay, Cashfree, PayU, Docker, AWS, Vercel',
  },
];

const STORAGE_KEY = 'macos-portfolio-notes-v1';

export default function Notes() {
  const [notes, setNotes] = useState<NoteItem[]>(() => {
    if (typeof window === 'undefined') return DEFAULT_NOTES;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as NoteItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_NOTES;
  });

  const [activeId, setActiveId] = useState<string>('message');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage errors
    }
  }, [notes]);

  const activeNote = notes.find((n) => n.id === activeId) || notes[0];

  const updateActiveContent = (value: string) => {
    setNotes((prev) =>
      prev.map((n) => {
        if (n.id !== activeNote.id) return n;
        const firstLine = value.split('\n')[0].trim();
        return {
          ...n,
          content: value,
          title: n.isMessageComposer ? n.title : firstLine || 'Untitled Note',
        };
      })
    );
  };

  const handleAddNote = () => {
    const newId = `note-${Date.now()}`;
    const newNote: NoteItem = {
      id: newId,
      title: 'New Note',
      content: '',
    };
    setNotes((prev) => [...prev, newNote]);
    setActiveId(newId);
  };

  const handleDeleteNote = () => {
    if (notes.length <= 1 || activeNote.isMessageComposer) return;
    const filtered = notes.filter((n) => n.id !== activeNote.id);
    setNotes(filtered);
    setActiveId(filtered[0].id);
  };

  const handleSend = () => {
    if (!activeNote.content.trim()) return;
    setStatus('sending');
    const subject = encodeURIComponent('New message from your macOS Portfolio');
    const body = encodeURIComponent(activeNote.content.trim());
    window.location.href = `mailto:rajathvinod122@gmail.com?subject=${subject}&body=${body}`;
    setStatus('success');
    updateActiveContent('');
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <div className="flex h-full w-full bg-[#f6f6f6] text-[#2c2c2c] font-sans">
      {/* Sidebar */}
      <div className="w-44 sm:w-52 bg-[#e9e9ea] border-r border-[#d1d1d1] flex flex-col shrink-0">
        <div className="p-3 text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center justify-between">
          <span>iCloud Notes</span>
          <button
            onClick={handleAddNote}
            className="p-1 rounded hover:bg-black/10 text-gray-600 cursor-pointer"
            title="New Note"
          >
            <Plus size={14} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1 px-2">
          {notes.map((note) => (
            <button
              key={note.id}
              onClick={() => setActiveId(note.id)}
              className={`w-full text-left px-2.5 py-2 rounded-md text-xs sm:text-sm transition-colors cursor-pointer ${
                activeNote.id === note.id
                  ? 'bg-[#f6d365]/60 text-black font-semibold'
                  : 'hover:bg-black/5 text-gray-700'
              }`}
            >
              <div className="truncate">{note.title}</div>
              <div className="text-[11px] text-gray-500 truncate mt-0.5">
                {note.isMessageComposer ? 'Email Rajath directly' : note.content || 'Empty note'}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col bg-white min-w-0">
        {/* Toolbar */}
        <div className="h-11 border-b border-[#d1d1d1] flex items-center justify-between px-4 shrink-0">
          <div className="flex space-x-3 text-gray-500">
            <button
              onClick={handleDeleteNote}
              disabled={activeNote.isMessageComposer || notes.length <= 1}
              className="hover:text-black cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              title="Delete Note"
            >
              <Trash2 size={16} />
            </button>
          </div>
          <div className="text-xs font-medium text-gray-400 truncate px-2">{activeNote.title}</div>
          <button
            onClick={handleAddNote}
            className="text-gray-500 hover:text-black cursor-pointer"
            title="New Note"
          >
            <Edit size={16} />
          </button>
        </div>

        {/* Editor */}
        <div className="flex-1 p-6 flex flex-col relative">
          <div className="text-gray-400 text-xs text-center mb-4 font-medium">
            {activeNote.isMessageComposer ? 'Direct Message to rajathvinod122@gmail.com' : 'Saved locally'}
          </div>

          <textarea
            value={activeNote.content}
            onChange={(e) => updateActiveContent(e.target.value)}
            placeholder={
              activeNote.isMessageComposer
                ? 'Write a message to Rajath...'
                : 'Start typing your note...'
            }
            className="flex-1 resize-none border-none outline-none text-base sm:text-lg bg-transparent font-sans placeholder:text-gray-300 leading-relaxed"
          />

          {activeNote.isMessageComposer && (
            <div className="absolute bottom-5 right-5 flex items-center space-x-3">
              {status === 'success' && <span className="text-xs text-green-600 font-medium">Mail draft opened!</span>}

              <button
                onClick={handleSend}
                disabled={status === 'sending' || !activeNote.content.trim()}
                className="bg-[#007AFF] text-white px-4 py-1.5 rounded-md shadow-sm text-sm font-medium hover:bg-[#0062cc] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {status === 'sending' ? 'Opening...' : 'Send Email'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
