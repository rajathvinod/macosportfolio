'use client';

import Image from 'next/image';
import { Mail, FileText, ExternalLink, Monitor, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';
import { profileInfo, experienceData, projectsData, skillsData } from '@/content/resume';
import RajathPixel from '../../public/RajathPixel.png';

export default function StandardPortfolio() {
  const { setViewMode } = useOSStore();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  return (
    <div className="h-full w-full overflow-y-auto bg-[#070B19] text-slate-100 select-text scroll-smooth">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#070B19]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-5xl mx-auto px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Image
              src={RajathPixel}
              alt="Rajath Vinod"
              width={32}
              height={32}
              className="rounded-lg bg-white/10 p-0.5 object-contain"
              style={{ imageRendering: 'pixelated' }}
            />
            <div>
              <div className="font-semibold text-sm text-white leading-tight">{profileInfo.name}</div>
              <div className="text-xs text-slate-400">{profileInfo.role}</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <a
              href={`mailto:${profileInfo.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium bg-[#007AFF] hover:bg-[#0062cc] text-white px-3.5 py-2 rounded-lg transition-colors"
            >
              <Mail size={14} />
              <span>Email Me</span>
            </a>
            <a
              href={`${basePath}/resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/10 hover:bg-white/15 text-white px-3.5 py-2 rounded-lg border border-white/15 transition-colors"
            >
              <FileText size={14} />
              <span>Resume PDF</span>
            </a>
            <button
              onClick={() => setViewMode('os')}
              className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 px-3.5 py-2 rounded-lg border border-emerald-400/25 transition-colors cursor-pointer"
            >
              <Monitor size={14} />
              <span>macOS View</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 py-12 space-y-16">
        {/* Hero */}
        <section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-300 bg-blue-500/10 border border-blue-400/20 px-3 py-1 rounded-full">
              <span>Available for Software Engineering Roles</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
              {profileInfo.name}
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">{profileInfo.summary}</p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-blue-400" /> {profileInfo.location}
              </span>
              <a href={`mailto:${profileInfo.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
                <Mail size={14} className="text-blue-400" /> {profileInfo.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone size={14} className="text-blue-400" /> {profileInfo.phone}
              </span>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={profileInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/10 hover:bg-white/15 px-3.5 py-2 rounded-lg border border-white/10"
              >
                GitHub <ArrowUpRight size={13} />
              </a>
              <a
                href={profileInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/10 hover:bg-white/15 px-3.5 py-2 rounded-lg border border-white/10"
              >
                LinkedIn <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-white/15 p-4 shrink-0 flex items-center justify-center">
            <Image
              src={RajathPixel}
              alt="Rajath Vinod"
              width={136}
              height={136}
              className="object-contain"
              style={{ imageRendering: 'pixelated' }}
              priority
            />
          </div>
        </section>

        {/* Top 3 Projects */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Featured Projects</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {projectsData.map((project) => (
              <div
                key={project.title}
                className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:border-blue-400/40 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                      <p className="text-xs text-blue-300">{project.subtitle}</p>
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white"
                      aria-label={`Open ${project.title} on GitHub`}
                    >
                      <ExternalLink size={15} />
                    </a>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed mt-3 mb-4">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono bg-white/10 text-slate-200 px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Work Experience</h2>
          <div className="space-y-5">
            {experienceData.map((exp) => (
              <div key={exp.company} className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {exp.role} — <span className="text-blue-400">{exp.company}</span>
                    </h3>
                    <div className="text-xs text-slate-400">{exp.location}</div>
                  </div>
                  <span className="text-xs font-mono bg-white/10 px-3 py-1 rounded-full text-slate-200">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills & Education */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Technical Skills</h2>
            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Primary</div>
                <div className="flex flex-wrap gap-1.5">
                  {skillsData.primary.map((s) => (
                    <span key={s} className="text-xs bg-blue-500/15 border border-blue-400/25 text-blue-200 px-2.5 py-1 rounded-md">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Familiar &amp; AI</div>
                <div className="flex flex-wrap gap-1.5">
                  {[...skillsData.familiar, ...skillsData.ai].map((s) => (
                    <span key={s} className="text-xs bg-white/10 text-slate-300 px-2.5 py-1 rounded-md">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Education</h2>
              <h3 className="text-base font-semibold text-white">{profileInfo.education.school}</h3>
              <p className="text-sm text-slate-300 mt-1">{profileInfo.education.degree}</p>
              <p className="text-xs text-slate-400 mt-1">{profileInfo.education.period}</p>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10">
              <div className="text-sm font-semibold text-white mb-2">Get in touch</div>
              <a
                href={`mailto:${profileInfo.email}`}
                className="inline-flex items-center gap-2 bg-[#007AFF] hover:bg-[#0062cc] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
              >
                <Mail size={15} />
                <span>{profileInfo.email}</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
