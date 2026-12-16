'use client';

import { Mail, FileText, ExternalLink, LayoutTemplate, Terminal } from 'lucide-react';
import { profileInfo, projectsData } from '@/content/resume';
import { useOSStore } from '@/store/useOSStore';

export default function TextEdit() {
  const { openApp, setViewMode } = useOSStore();

  return (
    <div className="flex flex-col h-full w-full bg-white text-[#2c2c2c] font-sans">
      <div className="h-10 border-b border-[#e5e5e5] flex items-center justify-between px-4 bg-[#f6f6f6] shrink-0">
        <div className="text-xs font-semibold text-gray-500">README.md</div>
        <button
          onClick={() => setViewMode('standard')}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium bg-black text-white hover:bg-gray-800 px-2.5 py-1 rounded-md transition-colors cursor-pointer"
        >
          <LayoutTemplate size={12} />
          <span>View as standard site</span>
        </button>
      </div>

      <div className="flex-1 p-5 sm:p-7 overflow-y-auto text-sm leading-relaxed space-y-6">
        {/* Header: Name & Role */}
        <div>
          <h1 className="text-2xl font-bold text-black">{profileInfo.name} 👋</h1>
          <p className="text-sm font-semibold text-[#007AFF] mt-0.5">{profileInfo.role}</p>
          <p className="mt-2.5 text-gray-700 text-xs sm:text-sm leading-relaxed">{profileInfo.summary}</p>
        </div>

        {/* Quick Actions: Email, Resume, VS Code */}
        <div className="flex flex-wrap gap-2">
          <a
            href={`mailto:${profileInfo.email}`}
            className="inline-flex items-center gap-1.5 bg-[#007AFF] hover:bg-[#0062cc] text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
          >
            <Mail size={13} />
            <span>{profileInfo.email}</span>
          </a>
          <button
            onClick={() => openApp('Safari', 'Safari', { width: 1000, height: 700 }, undefined, '/resume.pdf')}
            className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <FileText size={13} />
            <span>Resume.pdf</span>
          </button>
          <button
            onClick={() => openApp('VSCode', 'VS Code', { width: 920, height: 600 })}
            className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-200 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <Terminal size={13} />
            <span>Open VS Code</span>
          </button>
        </div>

        {/* Top 3 Projects */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">Top 3 Projects</h2>
          <div className="space-y-2.5">
            {projectsData.slice(0, 3).map((project) => (
              <div
                key={project.title}
                className="p-3 rounded-xl border border-gray-200 bg-[#fafafa] hover:border-blue-300 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-gray-900 text-sm">{project.title}</span>
                    <span className="text-xs text-gray-500 ml-2">— {project.subtitle}</span>
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#007AFF] hover:underline shrink-0"
                  >
                    GitHub <ExternalLink size={11} />
                  </a>
                </div>
                <p className="text-xs text-gray-600 mt-1">{project.description}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {project.tech.slice(0, 5).map((t) => (
                    <span key={t} className="text-[10px] font-mono bg-gray-200/80 text-gray-700 px-1.5 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* OS Tips */}
        <div className="pt-2 border-t border-gray-200 text-xs text-gray-500">
          <strong className="text-gray-700">Tip:</strong> Try <span className="font-mono bg-gray-100 px-1 rounded">Cmd/Ctrl + Space</span> for Spotlight, double-click desktop files, or switch to <strong className="text-gray-700">Standard Site</strong> above anytime.
        </div>
      </div>
    </div>
  );
}
