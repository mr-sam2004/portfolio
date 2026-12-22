import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, LayoutGrid, Layers } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/profile';
import { TextReveal, FadeUp } from '../components/motion/TextReveal';
import { StickyProjectDeck } from '../components/StickyProjectDeck';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { ProjectModal } from '../components/ProjectModal';
import { TiltStage } from '../components/motion/TiltStage';
import { PageTransition } from '../components/motion/PageTransition';

const CATEGORIES = ['All', 'Full-Stack', 'AI & Full-Stack', 'Frontend', 'Systems'] as const;

export function Projects() {
  const [filter, setFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'deck' | 'index'>('deck');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const selectOffset = (delta: number) => {
    if (!selected || filtered.length === 0) return;
    const idx = filtered.findIndex((p) => p.id === selected.id);
    if (idx === -1) return;
    setSelected(filtered[(idx + delta + filtered.length) % filtered.length]);
  };

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1380px] px-5 pb-28 pt-32 sm:px-8 lg:px-12 lg:pt-40">
        {/* Header */}
        <div className="border-b border-hairline pb-10">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#ff4d1c]">
            01 / ARCHIVE
          </p>
          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="text-[clamp(2.8rem,7vw,6.2rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#ebe9e1]">
              <TextReveal immediate>Selected</TextReveal>
              <TextReveal immediate delay={0.1}>
                <span className="editorial-italic font-normal text-[#9a988f]">
                  engineering work.
                </span>
              </TextReveal>
            </h1>

            <FadeUp immediate delay={0.2}>
              <p className="max-w-[40ch] text-sm leading-relaxed text-[#9a988f]">
                Scroll through the stacked deck for full case-study cards, or switch to
                compact index view to scan everything at once.
              </p>
            </FadeUp>
          </div>
        </div>

        {/* Filter & View Switcher */}
        <div className="sticky top-[72px] z-30 flex flex-wrap items-center justify-between gap-4 border-b border-hairline bg-[#0b0b0c]/88 py-4 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] transition-colors ${
                    active ? 'text-[#0b0b0c]' : 'text-[#9a988f] hover:text-[#ebe9e1]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#ebe9e1]"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 rounded-full border border-hairline bg-[#111113] p-1">
            <button
              type="button"
              onClick={() => setViewMode('deck')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                viewMode === 'deck'
                  ? 'bg-[#ff4d1c] text-[#0b0b0c]'
                  : 'text-[#9a988f] hover:text-[#ebe9e1]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              DECK
            </button>
            <button
              type="button"
              onClick={() => setViewMode('index')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                viewMode === 'index'
                  ? 'bg-[#ff4d1c] text-[#0b0b0c]'
                  : 'text-[#9a988f] hover:text-[#ebe9e1]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              GRID
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            {viewMode === 'deck' ? (
              <motion.div
                key={`deck-${filter}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <StickyProjectDeck projects={filtered} onSelect={(p) => setSelected(p)} />
              </motion.div>
            ) : (
              <motion.div
                key={`grid-${filter}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="grid grid-cols-1 gap-6 md:grid-cols-2"
              >
                {filtered.map((project, idx) => (
                  <FadeUp key={project.id} delay={idx * 0.06}>
                    <TiltStage maxTilt={3.5} className="h-full">
                      <article
                        data-cursor="VIEW"
                        onClick={() => setSelected(project)}
                        className="group h-full overflow-hidden rounded-2xl border border-hairline bg-[#111113] transition-colors hover:border-hairline-strong"
                      >
                        <div className="h-[320px] border-b border-hairline sm:h-[360px]">
                          <ProjectArtwork project={project} />
                        </div>
                        <div className="p-6 sm:p-8">
                          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[#5e5d58]">
                            <span style={{ color: project.accent }}>{project.index}</span>
                            <span>{project.year}</span>
                          </div>
                          <h2 className="mt-3 flex items-center justify-between text-2xl font-semibold tracking-[-0.03em] text-[#ebe9e1]">
                            {project.title}
                            <ArrowUpRight className="h-5 w-5 text-[#5e5d58] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff4d1c]" />
                          </h2>
                          <p className="mt-2 text-sm text-[#9a988f]">{project.subtitle}</p>
                          <div className="mt-5 flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] text-[#9a988f]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </article>
                    </TiltStage>
                  </FadeUp>
                ))}

                {filter === 'All' && (
                  <FadeUp delay={filtered.length * 0.06}>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="OPEN"
                      className="group flex h-full min-h-[360px] flex-col justify-between rounded-2xl border border-dashed border-hairline-strong bg-[#0e0e10] p-8 transition-colors hover:border-[#ff4d1c]/60 sm:p-10"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-[#5e5d58]">
                        <span>ARCHIVE / +{PROFILE.publicReposCount - 4} MORE</span>
                        <Github className="h-4 w-4 text-[#9a988f] transition-colors group-hover:text-[#ff4d1c]" />
                      </div>

                      <div>
                        <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#ebe9e1] sm:text-4xl">
                          Explore more on{' '}
                          <span className="editorial-italic font-normal text-[#9a988f] transition-colors group-hover:text-[#ebe9e1]">
                            GitHub.
                          </span>
                        </h2>
                        <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-[#9a988f]">
                          Browse all {PROFILE.publicReposCount} public repositories including{' '}
                          <span className="text-[#ebe9e1]">ExpenseTracker</span>,{' '}
                          <span className="text-[#ebe9e1]">project_1</span>, and internship
                          builds.
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-hairline pt-6 font-mono text-xs tracking-[0.1em]">
                        <span className="text-[#9a988f]">@{PROFILE.githubHandle}</span>
                        <span className="inline-flex items-center gap-1.5 text-[#ebe9e1] transition-colors group-hover:text-[#ff4d1c]">
                          OPEN GITHUB <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </a>
                  </FadeUp>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
        onPrev={() => selectOffset(-1)}
        onNext={() => selectOffset(1)}
      />
    </PageTransition>
  );
}
