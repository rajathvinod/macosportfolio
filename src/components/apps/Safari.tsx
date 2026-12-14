'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, RotateCw, Shield, Search, Play, ExternalLink } from 'lucide-react';
import { experienceData, projectsData } from '@/content/resume';
import { useOSStore } from '@/store/useOSStore';
import RajathPixel from '../../../public/RajathPixel.png';

type ExperienceItem = (typeof experienceData)[number];
type ProjectItem = (typeof projectsData)[number];

export default function Safari() {
  const { windows, openApp, isDevServerRunning, setDevServerRunning } = useOSStore();
  const safariWindow = windows['Safari'];
  const url = safariWindow?.url;
  const isPdf = url?.endsWith('.pdf');
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const pdfSrc = url && url.startsWith('/') ? `${basePath}${url}` : url;

  const [activeProject, setActiveProject] = useState(0);
  const [startingServer, setStartingServer] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleStartServer = () => {
    if (startingServer) return;
    setStartingServer(true);
    setTimeout(() => {
      setDevServerRunning(true);
      setStartingServer(false);
    }, 650);
  };

  const navigateTo = (targetUrl?: string, hashId?: string) => {
    openApp('Safari', 'Safari', { width: 1000, height: 700 }, undefined, targetUrl);
    if (!targetUrl && hashId) {
      if (!isDevServerRunning) setDevServerRunning(true);
      setTimeout(() => {
        contentRef.current?.querySelector(`#${hashId}`)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-white text-gray-900 font-sans">
      {/* Safari Toolbar */}
      <div className="flex items-center px-4 py-2 bg-[#f6f6f6] border-b border-[#d1d1d1] select-none h-12 shrink-0">
        <div className="flex space-x-3 mr-4 text-gray-500">
          <button
            onClick={() => navigateTo(undefined)}
            className="hover:text-black cursor-pointer disabled:opacity-35"
            disabled={!isPdf}
            title="Back to Portfolio"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => navigateTo('/resume.pdf')}
            className="hover:text-black cursor-pointer disabled:opacity-35"
            disabled={Boolean(isPdf)}
            title="Open Resume.pdf"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex-1 flex justify-center">
          <div className="flex items-center bg-white border border-[#d1d1d1] rounded-md px-3 py-1 w-[70%] max-w-[540px] shadow-sm text-sm">
            <Shield size={13} className="text-gray-400 mr-2 shrink-0" />
            <span className="text-gray-800 w-full text-center font-mono text-xs truncate">
              {isPdf ? url : 'localhost:3000'}
            </span>
            <button
              onClick={() => {
                if (contentRef.current) contentRef.current.scrollTop = 0;
              }}
              className="text-gray-400 hover:text-black cursor-pointer ml-2 shrink-0"
              title="Reload"
            >
              <RotateCw size={13} />
            </button>
          </div>
        </div>

        <div className="w-12 flex justify-end">
          <Search size={16} className="text-gray-500" />
        </div>
      </div>

      {/* Bookmarks Bar */}
      <div className="flex items-center gap-4 px-4 py-1.5 bg-[#fbfbfb] border-b border-[#e5e5e5] text-xs text-gray-600 select-none overflow-x-auto shrink-0">
        <button onClick={() => navigateTo(undefined, 'hero')} className="hover:text-black font-medium cursor-pointer">
          Portfolio
        </button>
        <button onClick={() => navigateTo(undefined, 'about')} className="hover:text-black cursor-pointer">
          About
        </button>
        <button onClick={() => navigateTo(undefined, 'experience')} className="hover:text-black cursor-pointer">
          Experience
        </button>
        <button onClick={() => navigateTo(undefined, 'projects')} className="hover:text-black cursor-pointer">
          Projects
        </button>
        <button onClick={() => navigateTo(undefined, 'contact')} className="hover:text-black cursor-pointer">
          Contact
        </button>
        <button onClick={() => navigateTo('/resume.pdf')} className="hover:text-black text-red-600 font-medium cursor-pointer">
          Resume.pdf
        </button>
      </div>

      {/* Safari Content */}
      <div ref={contentRef} className="flex-1 overflow-auto bg-grid-paper text-gray-900 scroll-smooth relative">
        {isPdf ? (
          <iframe src={pdfSrc} className="w-full h-full border-none bg-white" title="PDF Viewer" />
        ) : !isDevServerRunning ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white">
            <h2 className="text-2xl font-semibold mb-3 text-gray-800">Safari Can&apos;t Connect to the Server</h2>
            <p className="text-gray-500 max-w-md text-sm">
              Safari can&apos;t open the page &quot;localhost:3000&quot; because the local portfolio dev server isn&apos;t running yet.
            </p>
            <button
              onClick={handleStartServer}
              disabled={startingServer}
              className="mt-6 inline-flex items-center gap-2 bg-[#007AFF] hover:bg-[#0062cc] text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-sm transition-colors cursor-pointer disabled:opacity-60"
            >
              <Play size={14} fill="currentColor" />
              {startingServer ? 'Starting localhost:3000…' : 'Start Dev Server & Load Site'}
            </button>
            <div className="mt-6 text-xs text-gray-400">
              Or open VS Code and run <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">npm run dev</code> in the terminal.
            </div>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto p-4 md:p-12 relative overflow-hidden">
            {/* --- HERO SECTION --- */}
            <section id="hero" className="min-h-[80vh] flex flex-col items-center justify-center relative my-10">
              <div className="absolute top-20 left-10 md:left-32 rotate-[-12deg] bg-[#DFF1E4] px-3 py-1 rounded shadow-sm text-sm font-hand border border-[#c4e3cd]">
                web tech
              </div>

              <div className="absolute top-16 right-10 md:right-40 rotate-[8deg] bg-[#FFF2CD] px-3 py-1 rounded shadow-sm text-sm font-hand border border-[#f0dfaa]">
                about the details
              </div>

              <div className="text-center relative">
                <div className="text-sm font-hand text-gray-500 mb-2 rotate-[-5deg]">hi, name is</div>
                <h1 className="text-7xl md:text-9xl font-pixel text-black mb-6 tracking-tighter">RAJATH</h1>

                <div className="absolute top-1/2 left-[-60px] hidden md:block">
                  <div className="bg-[#FFE45E] px-4 py-1 rotate-[-15deg] font-hand shadow-sm border border-[#ebd048]">
                    Full-Stack
                  </div>
                </div>

                <div className="absolute bottom-10 right-[-80px] hidden md:block">
                  <div className="bg-[#DFF1E4] px-4 py-1 rotate-[10deg] font-hand shadow-sm border border-[#c4e3cd]">
                    Developer
                  </div>
                </div>
              </div>

              <h2 className="text-2xl md:text-4xl font-semibold mt-4 text-center max-w-2xl px-4 text-[#1a202c]">
                I build software that <span className="text-[#3b82f6]">★</span>
                <br /> gets out of your way. <span className="text-[#ec4899]">✿</span>
              </h2>

              <a
                href="#contact"
                className="mt-12 bg-black text-white px-8 py-3 font-pixel text-sm hover:bg-gray-800 transition-colors cursor-pointer border-2 border-black"
              >
                CONTACT ME
              </a>
            </section>

            {/* --- ABOUT SECTION --- */}
            <section id="about" className="py-20 relative">
              <h2 className="text-5xl md:text-7xl font-pixel text-center mb-16">ABOUT</h2>

              <div className="absolute top-20 left-20 bg-[#FFF2CD] px-3 py-1 rotate-[-6deg] font-hand text-sm shadow-sm border border-[#f0dfaa]">
                what&apos;s up
              </div>

              <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12 relative">
                {/* Polaroid */}
                <div className="relative rotate-[-4deg] bg-white p-3 pb-12 shadow-md border border-gray-200 z-10 w-64 shrink-0">
                  <div className="tape"></div>
                  <div className="w-full h-56 bg-[#eef2ff] overflow-hidden border border-gray-100 flex items-center justify-center p-3">
                    <Image
                      src={RajathPixel}
                      alt="Rajath Pixel Portrait"
                      className="w-full h-full object-contain"
                      style={{ imageRendering: 'pixelated' }}
                    />
                  </div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-hand text-sm">me</div>
                </div>

                {/* Note Paper */}
                <div className="relative bg-[#FFFCF2] p-8 md:p-12 shadow-sm border border-gray-200 rotate-[2deg] flex-1">
                  <div className="tape" style={{ top: '-12px', left: '20%', transform: 'rotate(5deg)' }}></div>
                  <div className="font-hand text-xl md:text-2xl leading-relaxed text-gray-800">
                    Full-stack developer with 1.5+ years of professional experience building production applications using React.js, Next.js, TypeScript, and Node.js.
                    <br />
                    <br />
                    Experienced in RESTful APIs, backend microservices, MongoDB, authentication and authorization, payment integrations, and CI/CD, with production platforms serving 93K+ users and adopted by 130+ companies.
                  </div>

                  {/* Skill Badges */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <span className="bg-[#FFE45E] px-4 py-1 rotate-[-2deg] font-bold text-sm shadow-sm border border-[#ebd048]">
                      React.js
                    </span>
                    <span className="bg-[#DFF1E4] px-4 py-1 rotate-[3deg] font-bold text-sm shadow-sm border border-[#c4e3cd]">
                      Next.js
                    </span>
                    <span className="bg-[#FFD1DC] px-4 py-1 rotate-[-1deg] font-bold text-sm shadow-sm border border-[#e8bac5]">
                      TypeScript
                    </span>
                    <span className="bg-[#C4E0F9] px-4 py-1 rotate-[4deg] font-bold text-sm shadow-sm border border-[#adcbeb]">
                      Node.js
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* --- EXPERIENCE SECTION --- */}
            <section id="experience" className="py-24 relative border-t-2 border-dashed border-gray-300 mt-10">
              <h2 className="text-4xl md:text-6xl font-pixel text-center mb-20">EXPERIENCE</h2>

              <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
                {experienceData.map((exp: ExperienceItem, index: number) => (
                  <div
                    key={index}
                    className={`relative bg-white p-8 shadow-md border border-gray-200 ${
                      index % 2 === 0 ? 'rotate-[-2deg]' : 'rotate-[3deg]'
                    }`}
                  >
                    <div className="tape"></div>
                    <div className="flex justify-between items-start mb-4 border-b-2 border-black pb-4">
                      <div>
                        <h3 className="text-2xl font-bold font-sans uppercase">{exp.company}</h3>
                        <div className="font-hand text-xl text-gray-600 mt-1">{exp.role}</div>
                      </div>
                      <div className="bg-black text-white text-xs px-2 py-1 font-pixel">{exp.period}</div>
                    </div>
                    <ul className="space-y-3 font-hand text-lg text-gray-700 list-disc pl-5">
                      {exp.highlights.slice(0, 3).map((highlight: string, i: number) => (
                        <li key={i}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* --- PROJECTS SECTION --- */}
            <section id="projects" className="py-24 relative border-t-2 border-dashed border-gray-300 mt-10">
              <h2 className="text-4xl md:text-6xl font-pixel text-left mb-16 ml-4 md:ml-12">FEATURED WORKS</h2>

              <div className="max-w-5xl mx-auto mt-8 relative">
                {/* Tabs Area */}
                <div className="flex px-4 md:px-12 z-20 relative items-end">
                  {projectsData.map((project: ProjectItem, index: number) => {
                    const isActive = activeProject === index;
                    return (
                      <div
                        key={project.title}
                        onClick={() => setActiveProject(index)}
                        className={`
                          font-pixel text-xs md:text-sm px-6 py-4 cursor-pointer transition-all flex items-center relative
                          ${
                            isActive
                              ? 'bg-[#3b82f6] text-white z-20 h-12 rounded-t-lg'
                              : 'bg-[#111111] text-gray-400 z-10 h-10 hover:bg-[#222] rounded-t-lg shadow-[-4px_0_10px_rgba(0,0,0,0.2)]'
                          }
                        `}
                        style={index > 0 ? { marginLeft: '-12px' } : {}}
                      >
                        <span className={`mr-2 ${isActive ? 'text-white' : 'text-gray-500'}`}>◆</span> PROJECT 0{index + 1}
                      </div>
                    );
                  })}
                </div>

                {/* Active Project Content */}
                <div className="bg-[#111111] text-white p-8 md:p-12 rounded-b-lg rounded-tr-lg shadow-xl relative z-10 mx-4 md:mx-12 overflow-hidden flex flex-col md:flex-row gap-8 min-h-[380px]">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#3b82f6] to-transparent"></div>

                  <div className="flex-1 z-10 animate-fade-in">
                    <h3 className="text-3xl md:text-4xl font-sans font-bold mb-5">
                      {projectsData[activeProject].title}
                    </h3>
                    <p className="font-sans text-gray-300 leading-relaxed mb-8 max-w-md">
                      {projectsData[activeProject].description}
                    </p>

                    {projectsData[activeProject].link !== '#' ? (
                      <a
                        href={projectsData[activeProject].link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-b-2 border-[#FFE45E] text-xs font-pixel uppercase pb-1 hover:text-[#FFE45E] transition-colors"
                      >
                        VIEW PROJECT <ExternalLink size={12} />
                      </a>
                    ) : (
                      <button
                        onClick={() => openApp('VSCode', 'VS Code', { width: 920, height: 600 })}
                        className="inline-flex items-center gap-2 border-b-2 border-[#FFE45E] text-xs font-pixel uppercase pb-1 hover:text-[#FFE45E] transition-colors cursor-pointer"
                      >
                        INSPECT IN VS CODE
                      </button>
                    )}

                    <div className="mt-10 flex flex-wrap gap-2">
                      {projectsData[activeProject].tech.map((tech: string, i: number) => (
                        <span key={i} className="bg-white/10 px-3 py-1 font-mono text-xs uppercase tracking-wider rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Window Mockup */}
                  <div className="w-full md:w-1/2 relative min-h-[250px] bg-gradient-to-br from-[#1b2236] to-[#0f1422] border border-white/15 rounded-lg p-5 flex flex-col justify-between rotate-[1.5deg] shadow-2xl">
                    <div className="tape" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}></div>
                    <div className="flex items-center gap-1.5 pb-3 border-b border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                      <span className="ml-2 font-mono text-[11px] text-white/50 truncate">
                        {projectsData[activeProject].title.toLowerCase().replace(/\s+/g, '-')}
                      </span>
                    </div>

                    <div className="my-4 space-y-2.5 font-mono text-xs text-white/80">
                      <div className="text-blue-400">
                        $ stack --list
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {projectsData[activeProject].tech.map((t) => (
                          <span key={t} className="px-2 py-0.5 rounded bg-blue-500/20 border border-blue-400/30 text-blue-200">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="text-[11px] font-mono text-emerald-400/90 flex items-center justify-between pt-3 border-t border-white/10">
                      <span>● Build passing</span>
                      <span>v1.0.0</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* --- CONTACT SECTION --- */}
            <section id="contact" className="py-32 relative flex flex-col items-center border-t-2 border-dashed border-gray-300 mt-10">
              <div className="w-24 h-24 bg-[#FFE45E] rounded-full border-4 border-black flex items-center justify-center mb-8 relative">
                <div className="absolute top-7 left-6 w-3 h-4 bg-black rounded-full"></div>
                <div className="absolute top-7 right-6 w-3 h-4 bg-black rounded-full"></div>
                <div className="absolute bottom-6 w-10 h-4 border-b-4 border-black rounded-full"></div>
              </div>

              <h2 className="text-5xl md:text-7xl font-pixel mb-6">LET&apos;S TALK</h2>
              <p className="font-hand text-xl text-gray-600 max-w-md text-center mb-16">
                Got a project, a hard problem, or just want to say hi? Send me a message.
              </p>

              {/* Contact Card */}
              <div className="relative bg-[#FFF2CD] p-8 shadow-md border border-[#f0dfaa] rotate-[2deg] w-full max-w-md text-center">
                <div className="tape"></div>
                <div className="font-pixel text-2xl mb-6 uppercase">Contact</div>
                <div className="space-y-4 font-sans font-medium">
                  <a
                    href="mailto:rajathvinod122@gmail.com"
                    className="block p-4 border-2 border-black hover:bg-black hover:text-white transition-colors"
                  >
                    EMAIL ME
                  </a>
                  <a
                    href="https://linkedin.com/in/rajath-vinod"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 border-2 border-black hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] transition-colors"
                  >
                    LINKEDIN
                  </a>
                  <a
                    href="https://github.com/rajathvinod"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 border-2 border-black hover:bg-gray-800 hover:text-white transition-colors"
                  >
                    GITHUB
                  </a>
                </div>
              </div>
            </section>

            <footer className="text-center py-10 font-hand text-gray-400">
              designed &amp; built by rajath — inspired by robin
            </footer>
          </div>
        )}
      </div>
    </div>
  );
}
