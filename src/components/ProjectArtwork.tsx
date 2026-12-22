import { useState } from 'react';
import { motion } from 'framer-motion';
import { ProjectItem } from '../data/profile';

interface ProjectArtworkProps {
  project: ProjectItem;
  className?: string;
  compactTopRight?: boolean;
}

/**
 * Obsidian Editorial framing for Sam's real project screenshots,
 * authentic Java CLI terminal output, and HealthCheckPro UI preview.
 */
export function ProjectArtwork({
  project,
  className = '',
  compactTopRight = false,
}: ProjectArtworkProps) {
  const accent = project.accent;
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.image && !imgFailed);

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#0e0e10] ${className}`}>
      {project.previewType === 'terminal' ? (
        <div className="relative flex h-full w-full items-center justify-center bg-[#0d0d0f] p-5 pb-12 pt-12 sm:p-7 sm:pb-12 sm:pt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(circle at 50% 52%, ${accent}38, transparent 68%)`,
            }}
          />
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#ebe9e1]/15 bg-[#09090b] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
            <div className="flex h-6 shrink-0 items-center justify-between border-b border-[#ebe9e1]/10 bg-[#141416] px-3">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d1c]/70" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#ebe9e1]/22" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#ebe9e1]/22" />
                <span className="ml-2 font-mono text-[9px] tracking-[0.06em] text-[#9a988f]">
                  bash — StudentManagementSystem.java
                </span>
              </div>
              <span className="hidden font-mono text-[8px] text-[#5e5d58] sm:inline">
                JAVA · OOP
              </span>
            </div>

            <div className="flex-1 overflow-hidden p-4 font-mono text-[10px] leading-[1.6] text-[#c7c5bc] sm:p-5 sm:text-[11px]">
              <p className="text-[#5e5d58]">$ javac Person.java Student.java StudentManagementSystem.java</p>
              <p className="text-[#ebe9e1]">$ java StudentManagementSystem</p>
              <p className="mt-2 font-semibold text-[#ff4d1c]">
                === Student Management System ===
              </p>
              <p>1. Add Student</p>
              <p>2. View All Students</p>
              <p>3. Search Student by ID</p>
              <p>4. Delete Student</p>
              <p>5. Exit</p>
              <p className="mt-1.5">
                <span className="text-[#9a988f]">Choose option: </span>
                <span className="text-[#ebe9e1]">2</span>
              </p>
              <p className="mt-1 text-[#7ea29e]">--- Student List ---</p>
              <p className="text-[#b9b6ac]">ID: 101 | Sam Prakash S | 21 | IT</p>
              <p className="text-[#b9b6ac]">ID: 102 | Aravind K | 20 | CSE</p>
              <p className="mt-1 flex items-center gap-1 text-[#5e5d58]">
                <span>Choose option:</span>
                <span className="inline-block h-3 w-1.5 animate-pulse bg-[#ff4d1c]" />
              </p>
            </div>
          </div>
        </div>
      ) : project.previewType === 'healthcheck' ? (
        <div className="relative flex h-full w-full items-center justify-center bg-[#0d0d0f] p-5 pb-12 pt-12 sm:p-7 sm:pb-12 sm:pt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-18"
            style={{
              background: 'radial-gradient(circle at 50% 52%, rgba(235,233,225,0.22), transparent 68%)',
            }}
          />
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#ebe9e1]/15 bg-[#f7f7f5] text-[#111113] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
            <div className="flex h-6 shrink-0 items-center justify-between border-b border-[#ebe9e1]/10 bg-[#141416] px-3">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ebe9e1]/22" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#ebe9e1]/22" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#ebe9e1]/22" />
                <span className="ml-2 font-mono text-[9px] tracking-[0.08em] text-[#5e5d58]">
                  healthcheckpro.app
                </span>
              </div>
              <span className="font-mono text-[8px] tracking-[0.08em] text-[#9a988f]">
                UI PREVIEW
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-black/10 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0f766e]" />
                  <span className="text-xs font-bold tracking-tight text-[#111113]">
                    HealthCheckPro
                  </span>
                </div>
                <span className="rounded-full bg-[#0f766e]/10 px-2 py-0.5 text-[9px] font-semibold text-[#0f766e]">
                  5 Pillars
                </span>
              </div>

              <div className="my-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {[
                  ['Mental Well-Being', '86%'],
                  ['Nutrition', '78%'],
                  ['Physical Fitness', '91%'],
                  ['Lifestyle', '82%'],
                  ['Biomarkers', '88%'],
                ].map(([label, score]) => (
                  <div
                    key={label}
                    className="rounded-lg border border-black/[0.08] bg-white p-2.5 shadow-sm"
                  >
                    <p className="truncate text-[9px] font-medium text-[#5e5d58]">{label}</p>
                    <p className="mt-0.5 text-sm font-bold text-[#111113]">{score}</p>
                    <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-black/[0.07]">
                      <div
                        style={{ width: score }}
                        className="h-full rounded-full bg-[#0f766e]"
                      />
                    </div>
                  </div>
                ))}

                <div className="rounded-lg border border-[#0f766e]/20 bg-[#0f766e]/[0.07] p-2.5">
                  <p className="text-[9px] font-semibold text-[#0f766e]">Leaderboard</p>
                  <p className="mt-1 text-[10px] font-medium text-[#111113]">#1 · Fitness</p>
                  <p className="text-[9px] text-[#5e5d58]">Personalized score</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-black/10 pt-2 text-[9px] text-[#5e5d58]">
                <span>Personalised Feedback Ready</span>
                <span className="font-semibold text-[#0f766e]">Overall: 85 / 100</span>
              </div>
            </div>
          </div>
        </div>
      ) : showImage ? (
        <div className="relative flex h-full w-full items-center justify-center bg-[#0d0d0f] p-5 pb-12 pt-12 sm:p-7 sm:pb-12 sm:pt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(circle at 50% 52%, ${accent}38, transparent 68%)`,
            }}
          />
          <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#ebe9e1]/15 bg-[#0b0b0c] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]">
            <div className="flex h-6 items-center gap-1.5 border-b border-[#ebe9e1]/10 bg-[#141416] px-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ebe9e1]/22" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#ebe9e1]/22" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#ebe9e1]/22" />
              <span className="ml-2 truncate font-mono text-[9px] tracking-[0.08em] text-[#5e5d58]">
                {project.title.toLowerCase().replace(/[^a-z0-9]+/g, '')}.app
              </span>
            </div>
            <img
              src={project.image}
              alt={`${project.title} live website screenshot`}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-[calc(100%-24px)] w-full object-cover object-top"
            />
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex h-full w-full items-center justify-center bg-[#101012] font-mono text-xs text-[#5e5d58]"
        >
          {project.title}
        </motion.div>
      )}

      <div
        className={`pointer-events-none absolute left-5 top-5 z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] ${
          showImage || project.previewType ? 'text-[#ebe9e1]/80' : 'text-[#5e5d58]'
        } ${compactTopRight ? 'right-16' : 'right-5'}`}
      >
        <span>
          PRJ.{project.index} / {project.year}
        </span>
        {!compactTopRight && <span className="uppercase">{project.category}</span>}
      </div>

      <div
        className={`pointer-events-none absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] ${
          showImage || project.previewType ? 'text-[#ebe9e1]/75' : 'text-[#5e5d58]'
        }`}
      >
        <span>FIG. 0{project.index}</span>
        <span style={{ color: accent }}>{project.role.toUpperCase()}</span>
      </div>
    </div>
  );
}
