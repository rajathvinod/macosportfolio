'use client';

import { useState } from 'react';
import { Share, Trash2, Edit } from 'lucide-react';

export default function Notes() {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSend = async () => {
    if (!message.trim()) return;
    
    setStatus('sending');
    try {
      const res = await fetch('/api/send-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      
      if (res.ok) {
        setStatus('success');
        setMessage('');
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="flex h-full w-full bg-[#f6f6f6] text-[#2c2c2c] font-sans">
      {/* Sidebar */}
      <div className="w-48 bg-[#e9e9ea] border-r border-[#d1d1d1] flex flex-col">
        <div className="p-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          iCloud
        </div>
        <div className="px-2 py-1 mx-2 bg-[#d1d1d1] rounded text-sm font-medium">
          Notes
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Toolbar */}
        <div className="h-12 border-b border-[#d1d1d1] flex items-center justify-between px-4">
          <div className="flex space-x-4 text-gray-500">
            <Trash2 size={18} className="hover:text-black cursor-pointer" />
            <Share size={18} className="hover:text-black cursor-pointer" />
          </div>
          <div className="flex space-x-4 text-gray-500">
            <Edit size={18} className="hover:text-black cursor-pointer" />
          </div>
        </div>

        {/* Editor */}
        <div className="flex-1 p-6 flex flex-col relative">
          <div className="text-gray-400 text-xs text-center mb-4 font-medium">
            {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} at {new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
          </div>
          
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a message to Rajath..."
            className="flex-1 resize-none border-none outline-none text-lg bg-transparent font-sans placeholder:text-gray-300"
          />
          
          <div className="absolute bottom-6 right-6 flex items-center space-x-3">
            {status === 'success' && <span className="text-sm text-green-500 font-medium">Message sent!</span>}
            {status === 'error' && <span className="text-sm text-red-500 font-medium">Failed to send.</span>}
            
            <button
              onClick={handleSend}
              disabled={status === 'sending' || !message.trim()}
              className="bg-[#007AFF] text-white px-4 py-1.5 rounded-md shadow-sm text-sm font-medium hover:bg-[#0062cc] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {status === 'sending' ? 'Sending...' : 'Send'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
