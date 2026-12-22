import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  EXPERIENCE,
  ACHIEVEMENTS,
  MARQUEE_ITEMS,
  ORBIT_SKILLS,
  ProjectItem,
} from '../data/profile';
import { InteractiveField } from '../components/motion/InteractiveField';
import { TextReveal, FadeUp } from '../components/motion/TextReveal';
import { Magnetic } from '../components/motion/Magnetic';
import { VelocityMarquee } from '../components/motion/VelocityMarquee';
import { SkillConstellation } from '../components/motion/SkillConstellation';
import { SpotlightCard } from '../components/motion/SpotlightCard';
import { HeroVoicePortrait } from '../components/HeroVoicePortrait';
import { StickyProjectDeck } from '../components/StickyProjectDeck';
import { ProjectModal } from '../components/ProjectModal';
import { PageTransition } from '../components/motion/PageTransition';

export function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(heroProgress, [0, 1], [0, -22]);
  const portraitScale = useTransform(heroProgress, [0, 1], [1, 1.04]);
  const headlineY = useTransform(heroProgress, [0, 1], [0, -28]);

  const featuredProjects = PROJECTS.slice(0, 3);
  const selectOffset = (delta: number) => {
    if (!selectedProject) return;
    const idx = featuredProjects.findIndex((p) => p.id === selectedProject.id);
    if (idx === -1) return;
    setSelectedProject(
      featuredProjects[(idx + delta + featuredProjects.length) % featuredProjects.length],
    );
  };

  return (
    <PageTransition>
      {/* ===================== HERO ===================== */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen flex-col justify-between overflow-hidden px-5 pb-6 pt-22 sm:px-8 lg:px-12"
      >
        <InteractiveField />

        {/* Subtle editorial top meta row */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4 font-mono text-[11px] tracking-[0.14em] text-[#9a988f]">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d1c]" />
            <span>{PROFILE.availability.toUpperCase()}</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline">{PROFILE.role.toUpperCase()}</span>
            <span>{PROFILE.location.toUpperCase()}</span>
          </div>
        </div>

        {/* Center Monumental Typography + Seamless Right Portrait */}
        <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-8 py-4 pb-6 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Typography & CTAs */}
          <motion.div style={{ y: headlineY }} className="lg:col-span-7 xl:col-span-7">
            <p className="mb-4 font-mono text-xs tracking-[0.22em] text-[#ff4d1c]">
              00 / {PROFILE.fullName.toUpperCase()}
            </p>

            <h1 className="text-[clamp(2.85rem,5.4vw,5.25rem)] font-semibold leading-[0.99] tracking-[-0.045em] text-[#ebe9e1]">
              <TextReveal immediate delay={0.05}>
                {PROFILE.headlineTop}
              </TextReveal>
              <TextReveal immediate delay={0.14}>
                <span className="flex flex-wrap items-baseline gap-x-3.5">
                  <span className="editorial-italic font-normal text-[#ebe9e1]">
                    {PROFILE.headlineAccent}
                  </span>
                  <span className="text-[#ff4d1c]">*</span>
                </span>
              </TextReveal>
              <TextReveal immediate delay={0.23}>
                <span className="text-[#ebe9e1] sm:whitespace-nowrap">
                  {PROFILE.headlineBottom}
                </span>
              </TextReveal>
            </h1>

            <FadeUp immediate delay={0.34} className="mt-7">
              <p className="max-w-[50ch] text-base leading-relaxed text-[#9a988f] sm:text-[17px]">
                {PROFILE.introShort}
              </p>
            </FadeUp>

            <FadeUp
              immediate
              delay={0.44}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic strength={0.22}>
                <Link
                  to="/projects"
                  data-cursor="OPEN"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#ebe9e1] px-6 py-3.5 text-sm font-medium tracking-[-0.01em] text-[#0b0b0c] transition-colors hover:bg-[#ff4d1c]"
                >
                  <span>Selected Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnetic>

              <Magnetic strength={0.22}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-[#0b0b0c]/60 px-6 py-3.5 text-sm font-medium text-[#ebe9e1] backdrop-blur-sm transition-colors hover:border-[#ebe9e1]"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Magnetic>

              {PROFILE.resumeUrl && (
                <Magnetic strength={0.2}>
                  <a
                    href={PROFILE.resumeUrl}
                    download="Sam_Prakash_S_Resume.pdf"
                    data-cursor="GET"
                    className="inline-flex items-center gap-2 px-3 py-3 font-mono text-xs tracking-[0.1em] text-[#9a988f] transition-colors hover:text-[#ff4d1c]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>RESUME</span>
                  </a>
                </Magnetic>
              )}
            </FadeUp>
          </motion.div>

          {/* Right column: Seamless Portrait with integrated neural voice intro */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: portraitY }}
            className="lg:col-span-5 will-change-transform"
          >
            <HeroVoicePortrait portraitScale={portraitScale} />
          </motion.div>
        </div>

        {/* Bottom strip metrics + scroll cue */}
        <div className="relative z-20 mx-auto mt-4 flex w-full max-w-[1380px] flex-wrap items-end justify-between gap-6 border-t border-hairline bg-[#0b0b0c] pt-5">
          <div className="grid grid-cols-2 gap-x-10 gap-y-2 sm:flex sm:items-center sm:gap-12">
            {PROFILE.metrics.map((m) => (
              <div key={m.label}>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5d58]">
                  {m.label}
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#ebe9e1]">{m.value}</p>
              </div>
            ))}
          </div>

          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#5e5d58] sm:flex"
          >
            <span>SCROLL</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.div>
        </div>
      </section>

      {/* ===================== VELOCITY MARQUEE ===================== */}
      <VelocityMarquee items={MARQUEE_ITEMS} baseVelocity={-1.9} />

      {/* ===================== PRINCIPLES + INTERACTIVE SPHERE ===================== */}
      <section className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <FadeUp>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#ff4d1c]">
                01 / APPROACH
              </p>
            </FadeUp>
            <h2 className="mt-4 text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[#ebe9e1]">
              <TextReveal>Built like a tool,</TextReveal>
              <TextReveal delay={0.08}>
                <span className="editorial-italic font-normal text-[#9a988f]">
                  not a template.
                </span>
              </TextReveal>
            </h2>

            <div className="mt-10 divide-y divide-hairline border-y border-hairline">
              {PROFILE.principles.map((item, idx) => (
                <FadeUp key={item.index} delay={idx * 0.08} className="py-6">
                  <div className="flex items-start gap-5">
                    <span className="mt-1 font-mono text-[11px] text-[#ff4d1c]">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="text-lg font-medium tracking-[-0.02em] text-[#ebe9e1]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#9a988f]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="link-underline inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#ebe9e1] transition-colors hover:text-[#ff4d1c]"
              >
                READ FULL PROFILE <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pt-12">
            <FadeUp delay={0.12}>
              <SkillConstellation skills={ORBIT_SKILLS} />
            </FadeUp>
            <p className="mt-3 font-mono text-[11px] tracking-[0.08em] text-[#5e5d58]">
              Move your pointer or drag to orbit the stack.
            </p>
          </div>
        </div>
      </section>

      {/* ===================== STICKY PROJECT DECK PREVIEW ===================== */}
      <section className="mx-auto max-w-[1380px] px-5 pb-16 pt-8 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#ff4d1c]">
              02 / SELECTED WORK
            </p>
            <h2 className="mt-3 text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[#ebe9e1]">
              <TextReveal>Featured</TextReveal>
              <TextReveal delay={0.08}>
                <span className="editorial-italic font-normal text-[#9a988f]">
                  case studies.
                </span>
              </TextReveal>
            </h2>
          </div>

          <Link
            to="/projects"
            className="link-underline inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#ebe9e1] transition-colors hover:text-[#ff4d1c]"
          >
            VIEW ALL ({PROJECTS.length}) <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <StickyProjectDeck
          projects={featuredProjects}
          onSelect={(p) => setSelectedProject(p)}
        />
      </section>

      {/* ===================== CAREER & RECOGNITION SNAPSHOT ===================== */}
      <section className="mx-auto max-w-[1380px] px-5 pb-24 pt-6 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-hairline pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#ff4d1c]">
              03 / SNAPSHOT
            </p>
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1] tracking-[-0.035em] text-[#ebe9e1]">
              <TextReveal>Experience &amp;</TextReveal>
              <TextReveal delay={0.07}>
                <span className="editorial-italic font-normal text-[#9a988f]">
                  recognition.
                </span>
              </TextReveal>
            </h2>
          </div>

          <Link
            to="/experience"
            className="link-underline inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-mono text-xs tracking-[0.14em] text-[#ebe9e1] transition-colors hover:text-[#ff4d1c]"
          >
            <span>FULL JOURNEY</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <FadeUp delay={0.05}>
            <SpotlightCard className="h-full p-7">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#ff4d1c]">
                {EXPERIENCE[0].period}
              </p>
              <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-[#ebe9e1]">
                {EXPERIENCE[0].role}
              </h3>
              <p className="mt-1 text-sm text-[#9a988f]">{EXPERIENCE[0].company}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#9a988f]/90">
                {EXPERIENCE[0].summary}
              </p>
            </SpotlightCard>
          </FadeUp>

          {ACHIEVEMENTS.slice(0, 2).map((ach, idx) => (
            <FadeUp key={ach.index} delay={(idx + 1) * 0.08}>
              <SpotlightCard className="h-full p-7">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#ff4d1c]">
                  {ach.tag}
                </p>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-[#ebe9e1]">
                  {ach.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#9a988f]/90">
                  {ach.detail}
                </p>
              </SpotlightCard>
            </FadeUp>
          ))}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={() => selectOffset(-1)}
        onNext={() => selectOffset(1)}
      />
    </PageTransition>
  );
}
