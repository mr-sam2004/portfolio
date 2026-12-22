import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { ProjectItem } from '../data/profile';
import { ProjectArtwork } from './ProjectArtwork';

interface CardProps {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  onSelect?: (project: ProjectItem) => void;
}

function StickyCard({
  project,
  index,
  progress,
  range,
  targetScale,
  onSelect,
}: CardProps) {
  const scale = useTransform(progress, range, [1, targetScale]);
  const overlayOpacity = useTransform(progress, range, [0, 0.34]);
  const rotateX = useTransform(progress, range, [0, 3.2]);

  return (
    <div
      style={{ perspective: 1400 }}
      className="sticky top-[88px] flex h-[calc(100vh-110px)] min-h-[520px] items-center justify-center sm:top-[104px]"
    >
      <motion.article
        style={{
          scale,
          rotateX,
          top: `calc(${index * 22}px)`,
        }}
        data-cursor={onSelect ? 'VIEW' : undefined}
        onClick={() => onSelect?.(project)}
        className="group relative grid w-full max-w-[1260px] origin-top overflow-hidden rounded-2xl border border-hairline bg-[#111113] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.85)] transition-colors hover:border-hairline-strong lg:grid-cols-[1.15fr_0.85fr]"
      >
        {/* Darkening depth scrim as subsequent cards stack over */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-[#0b0b0c]"
        />

        {/* Visual motif panel */}
        <div className="relative h-[240px] border-b border-hairline sm:h-[300px] lg:h-[520px] lg:border-b-0 lg:border-r">
          <ProjectArtwork project={project} />
        </div>

        {/* Details panel */}
        <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-11">
          <div>
            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em]">
              <span className="flex items-center gap-2.5 text-[#ebe9e1]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
                {project.index}
              </span>
              <span className="text-[#5e5d58]">
                {project.category.toUpperCase()} · {project.year}
              </span>
            </div>

            <h3 className="mt-6 text-3xl font-semibold leading-[1.02] tracking-[-0.035em] text-[#ebe9e1] sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-2.5 text-[15px] text-[#9a988f]">{project.subtitle}</p>

            <p className="mt-6 text-sm leading-relaxed text-[#9a988f]/90">
              {project.description}
            </p>

            {/* Stack tags */}
            <div className="mt-7 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-hairline bg-[#161618] px-3 py-1 font-mono text-[11px] text-[#b9b6ac]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-hairline pt-6">
            <div className="flex items-center gap-5 font-mono text-xs">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 text-[#9a988f] transition-colors hover:text-[#ebe9e1]"
                >
                  <Github className="h-3.5 w-3.5" />
                  CODE
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 text-[#ebe9e1] transition-colors hover:text-[#ff4d1c]"
                >
                  LIVE
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {onSelect && (
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#5e5d58] transition-colors group-hover:text-[#ff4d1c]">
                INSPECT →
              </span>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

interface StickyProjectDeckProps {
  projects: ProjectItem[];
  onSelect?: (project: ProjectItem) => void;
}

export function StickyProjectDeck({ projects, onSelect }: StickyProjectDeckProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={containerRef} className="relative flex flex-col gap-6 pb-20">
      {projects.map((project, index) => {
        const targetScale = 1 - (projects.length - index - 1) * 0.045;
        return (
          <StickyCard
            key={project.id}
            project={project}
            index={index}
            total={projects.length}
            progress={scrollYProgress}
            range={[index / projects.length, 1]}
            targetScale={targetScale}
            onSelect={onSelect}
          />
        );
      })}
    </div>
  );
}
