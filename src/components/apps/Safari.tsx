'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Shield, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { experienceData, projectsData } from '@/content/resume';
import { useOSStore } from '@/store/useOSStore';

export default function Safari() {
  const { windows, isDevServerRunning } = useOSStore();
  const safariWindow = windows['Safari'];
  const url = safariWindow?.url;
  const isPdf = url?.endsWith('.pdf');
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const pdfSrc = url && url.startsWith('/') ? `${basePath}${url}` : url;
  const [activeProject, setActiveProject] = useState(0);

  return (
    <div className="flex flex-col h-full w-full bg-white text-gray-900 font-sans">
      {/* Safari Toolbar */}
      <div className="flex items-center px-4 py-2 bg-[#f6f6f6] border-b border-[#d1d1d1] select-none h-14 shrink-0">
        <div className="flex space-x-4 mr-6 text-gray-500">
          <ChevronLeft size={20} className="hover:text-black cursor-pointer" />
          <ChevronRight size={20} className="hover:text-black cursor-pointer opacity-50" />
        </div>

        <div className="flex-1 flex justify-center">
          <div className="flex items-center bg-white border border-[#d1d1d1] rounded-md px-4 py-1.5 w-[60%] max-w-[600px] shadow-sm text-sm">
            <Shield size={14} className="text-gray-400 mr-2" />
            <span className="text-gray-800 w-full text-center pr-4 font-mono text-xs">{url || (isPdf ? url : 'localhost:3000')}</span>
            <RotateCw size={14} className="text-gray-400 hover:text-black cursor-pointer" />
          </div>
        </div>

        <div className="w-16 flex justify-end">
          <Search size={18} className="text-gray-500 hover:text-black cursor-pointer" />
        </div>
      </div>

      {/* Safari Content */}
      <div className="flex-1 overflow-auto bg-grid-paper text-gray-900 scroll-smooth relative">
        {isPdf ? (
          <iframe src={pdfSrc} className="w-full h-full border-none bg-white" title="PDF Viewer" />
        ) : !isDevServerRunning ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Safari Can't Connect to the Server</h2>
            <p className="text-gray-500 max-w-md">
              Safari can't open the page "localhost:3000" because Safari can't connect to the server "localhost".
            </p>
            <div className="mt-8 text-sm text-gray-400">
              Hint: Open VS Code from the desktop and run <code className="bg-gray-100 px-1 py-0.5 rounded text-gray-600">npm run dev</code>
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
                  <div className="bg-[#FFE45E] px-4 py-1 rotate-[-15deg] font-hand shadow-sm border border-[#ebd048]">Full-Stack</div>
                </div>

                <div className="absolute bottom-10 right-[-80px] hidden md:block">
                  <div className="bg-[#DFF1E4] px-4 py-1 rotate-[10deg] font-hand shadow-sm border border-[#c4e3cd]">Developer</div>
                </div>
              </div>

              <h2 className="text-2xl md:text-4xl font-semibold mt-4 text-center max-w-2xl px-4 text-[#1a202c]">
                I build software that <span className="text-[#3b82f6]">★</span><br /> gets out of your way. <span className="text-[#ec4899]">✿</span>
              </h2>

              <a href="#contact" className="mt-12 bg-black text-white px-8 py-3 font-pixel text-sm hover:bg-gray-800 transition-colors cursor-pointer border-2 border-black">
                CONTACT ME
              </a>
            </section>

            {/* --- ABOUT SECTION --- */}
            <section id="about" className="py-20 relative">
              <h2 className="text-5xl md:text-7xl font-pixel text-center mb-16">ABOUT</h2>

              <div className="absolute top-20 left-20 bg-[#FFF2CD] px-3 py-1 rotate-[-6deg] font-hand text-sm shadow-sm border border-[#f0dfaa]">
                what's up
              </div>

              <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12 relative">

                {/* Polaroid */}
                <div className="relative rotate-[-4deg] bg-white p-3 pb-12 shadow-md border border-gray-200 z-10 w-64 shrink-0">
                  <div className="tape"></div>
                  <div className="w-full h-56 bg-gray-200 overflow-hidden border border-gray-100 flex items-center justify-center">
                    <span className="font-hand text-gray-400">Photo placeholder</span>
                  </div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-hand text-sm">me</div>
                </div>

                {/* Note Paper */}
                <div className="relative bg-[#FFFCF2] p-8 md:p-12 shadow-sm border border-gray-200 rotate-[2deg] flex-1">
                  <div className="tape" style={{ top: '-12px', left: '20%', transform: 'rotate(5deg)' }}></div>
                  <div className="font-hand text-xl md:text-2xl leading-relaxed text-gray-800">
                    Full-stack developer with 1.5+ years of professional experience building production applications using React.js, Next.js, TypeScript, and Node.js.
                    <br /><br />
                    Experienced in RESTful APIs, backend microservices, MongoDB, authentication and authorization, payment integrations, and CI/CD, with production platforms serving 93K+ users and adopted by 130+ companies.
                  </div>

                  {/* Skill Badges */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <span className="bg-[#FFE45E] px-4 py-1 rotate-[-2deg] font-bold text-sm shadow-sm border border-[#ebd048]">React.js</span>
                    <span className="bg-[#DFF1E4] px-4 py-1 rotate-[3deg] font-bold text-sm shadow-sm border border-[#c4e3cd]">Next.js</span>
                    <span className="bg-[#FFD1DC] px-4 py-1 rotate-[-1deg] font-bold text-sm shadow-sm border border-[#e8bac5]">TypeScript</span>
                    <span className="bg-[#C4E0F9] px-4 py-1 rotate-[4deg] font-bold text-sm shadow-sm border border-[#adcbeb]">Node.js</span>
                  </div>
                </div>
              </div>
            </section>

            {/* --- EXPERIENCE SECTION --- */}
            <section id="experience" className="py-24 relative border-t-2 border-dashed border-gray-300 mt-10">
              <h2 className="text-4xl md:text-6xl font-pixel text-center mb-20">EXPERIENCE</h2>

              <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
                {experienceData.map((exp: any, index: number) => (
                  <div key={index} className={`relative bg-white p-8 shadow-md border border-gray-200 ${index % 2 === 0 ? 'rotate-[-2deg]' : 'rotate-[3deg]'}`}>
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
                  {projectsData.map((project: any, index: number) => {
                    const isActive = activeProject === index;
                    return (
                      <div
                        key={index}
                        onClick={() => setActiveProject(index)}
                        className={`
                          font-pixel text-xs md:text-sm px-6 py-4 cursor-pointer transition-all flex items-center relative
                          ${isActive
                            ? 'bg-[#3b82f6] text-white z-20 h-12 rounded-t-lg'
                            : 'bg-[#111111] text-gray-400 z-10 h-10 hover:bg-[#222] rounded-t-lg shadow-[-4px_0_10px_rgba(0,0,0,0.2)]'}
                        `}
                        style={index > 0 ? { marginLeft: '-12px' } : {}}
                      >
                        <span className={`mr-2 ${isActive ? 'text-white' : 'text-gray-500'}`}>◆</span> PROJECT 0{index + 1}
                      </div>
                    );
                  })}
                </div>

                {/* Active Project Content */}
                <div className="bg-[#111111] text-white p-8 md:p-12 rounded-b-lg rounded-tr-lg shadow-xl relative z-10 mx-4 md:mx-12 overflow-hidden flex flex-col md:flex-row gap-8 min-h-[400px]">

                  {/* Decorative Fold/Cut Corner effect (simulated) */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#3b82f6] to-transparent"></div>

                  <div className="flex-1 z-10 animate-fade-in">
                    <h3 className="text-4xl md:text-5xl font-sans font-bold mb-6">{projectsData[activeProject].title.split(' ')[0]}</h3>
                    <p className="font-sans text-gray-300 leading-relaxed mb-8 max-w-md">
                      {projectsData[activeProject].description}
                    </p>

                    <a href={projectsData[activeProject].link} target="_blank" rel="noopener noreferrer" className="inline-block border-b-2 border-[#FFE45E] text-xs font-pixel uppercase pb-1 hover:text-[#FFE45E] transition-colors">
                      VIEW PROJECT
                    </a>

                    <div className="mt-12 flex flex-wrap gap-2">
                      {projectsData[activeProject].tech.slice(0, 4).map((tech: string, i: number) => (
                        <span key={i} className="bg-white/10 px-3 py-1 font-mono text-xs uppercase tracking-wider">{tech}</span>
                      ))}
                    </div>
                  </div>

                  {/* Taped Mockup Image Placeholder */}
                  <div className="w-full md:w-1/2 relative min-h-[250px] bg-white/5 border border-white/10 rounded flex items-center justify-center rotate-[2deg] animate-fade-in">
                    <div className="tape" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}></div>
                    <span className="font-pixel text-white/30 text-sm">Mockup Placeholder</span>
                  </div>
                </div>
              </div>
            </section>

            {/* --- CONTACT SECTION --- */}
            <section id="contact" className="py-32 relative flex flex-col items-center border-t-2 border-dashed border-gray-300 mt-10">

              <div className="w-24 h-24 bg-[#FFE45E] rounded-full border-4 border-black flex items-center justify-center mb-8 relative">
                {/* Smiley Face */}
                <div className="absolute top-7 left-6 w-3 h-4 bg-black rounded-full"></div>
                <div className="absolute top-7 right-6 w-3 h-4 bg-black rounded-full"></div>
                <div className="absolute bottom-6 w-10 h-4 border-b-4 border-black rounded-full"></div>
              </div>

              <h2 className="text-5xl md:text-7xl font-pixel mb-6">LET'S TALK</h2>
              <p className="font-hand text-xl text-gray-600 max-w-md text-center mb-16">
                Got a project, a hard problem, or just want to say hi? Send me a message.
              </p>

              {/* Contact Card */}
              <div className="relative bg-[#FFF2CD] p-8 shadow-md border border-[#f0dfaa] rotate-[2deg] w-full max-w-md text-center">
                <div className="tape"></div>
                <div className="font-pixel text-2xl mb-6 uppercase">Contact</div>
                <div className="space-y-4 font-sans font-medium">
                  <a href="mailto:rajathvinod122@gmail.com" className="block p-4 border-2 border-black hover:bg-black hover:text-white transition-colors">
                    EMAIL ME
                  </a>
                  <a href="https://linkedin.com/in/rajath-vinod" target="_blank" rel="noopener noreferrer" className="block p-4 border-2 border-black hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] transition-colors">
                    LINKEDIN
                  </a>
                  <a href="https://github.com/rajathvinod" target="_blank" rel="noopener noreferrer" className="block p-4 border-2 border-black hover:bg-gray-800 hover:text-white transition-colors">
                    GITHUB
                  </a>
                </div>
              </div>
            </section>

            <footer className="text-center py-10 font-hand text-gray-400">
              designed & built by rajath — inspired by robin
            </footer>
          </div>
        )}
      </div>
    </div>
  );
}
