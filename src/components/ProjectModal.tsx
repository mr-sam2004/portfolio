import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/profile';
import { ProjectArtwork } from './ProjectArtwork';
import { useLenisScroll } from '../context/LenisContext';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { stopScroll, startScroll } = useLenisScroll();

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    stopScroll();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      startScroll();
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onPrev, onNext, stopScroll, startScroll]);

  useEffect(() => {
    if (project && scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050506]/84 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-[960px] flex-col overflow-hidden rounded-2xl border border-hairline-strong bg-[#111113] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-[#0b0b0c]/88 text-[#ebe9e1] backdrop-blur-sm transition-colors hover:border-[#ff4d1c] hover:text-[#ff4d1c]"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              ref={scrollRef}
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              className="max-h-[90vh] overflow-y-auto overscroll-contain"
            >
              <div className="h-[240px] border-b border-hairline sm:h-[320px]">
                <ProjectArtwork project={project} compactTopRight />
              </div>

              <div className="p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#9a988f]">
                  <span style={{ color: project.accent }}>CASE STUDY {project.index}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                  <span>·</span>
                  <span>{project.role}</span>
                </div>

                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#ebe9e1] sm:text-5xl">
                  {project.title}
                </h2>
                <p className="mt-3 text-base text-[#9a988f]">{project.subtitle}</p>

                <p className="mt-6 text-sm leading-relaxed text-[#b9b6ac] sm:text-[15px]">
                  {project.description}
                </p>

                <div className="mt-8 border-t border-hairline pt-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5e5d58]">
                    Key Engineering Highlights
                  </p>
                  <ul className="mt-4 space-y-3">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-[#d4d1c7]"
                      >
                        <span className="mt-0.5 font-mono text-[11px] text-[#ff4d1c]">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-7">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-hairline bg-[#161618] px-3 py-1 font-mono text-[11px] text-[#b9b6ac]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-4 py-2 font-mono text-xs text-[#ebe9e1] transition-colors hover:border-[#ebe9e1]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Source
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#ebe9e1] px-4 py-2 font-mono text-xs font-medium text-[#0b0b0c] transition-colors hover:bg-[#ff4d1c]"
                      >
                        Visit Live
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {(onPrev || onNext) && (
                  <div className="mt-8 flex items-center justify-between border-t border-hairline pt-6 font-mono text-[11px] tracking-[0.12em]">
                    <button
                      type="button"
                      onClick={onPrev}
                      className="inline-flex items-center gap-2 text-[#9a988f] transition-colors hover:text-[#ebe9e1]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      PREVIOUS
                    </button>
                    <span className="hidden text-[#5e5d58] sm:inline">USE ← / → KEYS</span>
                    <button
                      type="button"
                      onClick={onNext}
                      className="inline-flex items-center gap-2 text-[#ebe9e1] transition-colors hover:text-[#ff4d1c]"
                    >
                      NEXT
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
