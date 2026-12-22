import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Download } from 'lucide-react';
import { PROFILE, EXPERIENCE, EDUCATION, CERTIFICATIONS, ACHIEVEMENTS } from '../data/profile';
import { TextReveal, FadeUp } from '../components/motion/TextReveal';
import { SpotlightCard } from '../components/motion/SpotlightCard';
import { PageTransition } from '../components/motion/PageTransition';

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1380px] px-5 pb-28 pt-32 sm:px-8 lg:px-12 lg:pt-40">
        {/* Header */}
        <div className="border-b border-hairline pb-10">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#ff4d1c]">
            02 / JOURNEY
          </p>
          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="text-[clamp(2.8rem,7vw,6.2rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#ebe9e1]">
              <TextReveal immediate>Experience</TextReveal>
              <TextReveal immediate delay={0.1}>
                <span className="editorial-italic font-normal text-[#9a988f]">
                  &amp; education.
                </span>
              </TextReveal>
            </h1>

            <FadeUp immediate delay={0.2}>
              <p className="max-w-[42ch] text-sm leading-relaxed text-[#9a988f]">
                From short-term internships and Infosys Springboard leadership to a
                full-time Software Engineer role at Telliant Systems.
              </p>
            </FadeUp>
          </div>
        </div>

        {/* Scroll-linked vertical timeline */}
        <div ref={timelineRef} className="relative mt-16 pl-7 sm:pl-12">
          {/* Background track */}
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-[#ebe9e1]/10 sm:left-[15px]" />
          {/* Active signal fill line */}
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-[#ff4d1c] sm:left-[15px]"
          />

          <div className="space-y-16">
            {EXPERIENCE.map((item, idx) => (
              <FadeUp
                key={item.id}
                delay={idx * 0.08}
                className="relative grid grid-cols-1 gap-6 border-b border-hairline pb-14 lg:grid-cols-12"
              >
                {/* Node dot */}
                <span className="absolute -left-[25px] top-2 flex h-3 w-3 items-center justify-center rounded-full border border-[#ff4d1c] bg-[#0b0b0c] sm:-left-[37px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d1c]" />
                </span>

                {/* Period & location */}
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs tracking-[0.14em] text-[#ff4d1c]">
                    {item.period}
                  </p>
                  <p className="mt-2 text-sm text-[#9a988f]">{item.company}</p>
                  <p className="mt-1 font-mono text-[11px] text-[#5e5d58]">
                    {item.location} · {item.type}
                  </p>
                </div>

                {/* Role & details */}
                <div className="lg:col-span-8">
                  <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#ebe9e1] sm:text-3xl">
                    {item.role}
                  </h2>
                  <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[#b9b6ac] sm:text-[15px]">
                    {item.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {item.impact.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-[#9a988f]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#ebe9e1]/40" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-hairline bg-[#141416] px-3 py-1 font-mono text-[11px] text-[#b9b6ac]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Education section */}
        <div className="mt-24">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#ff4d1c]">
            03 / ACADEMIC FOUNDATION
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6">
            {EDUCATION.map((edu, idx) => (
              <FadeUp key={idx}>
                <SpotlightCard className="p-8">
                  <p className="font-mono text-xs tracking-[0.14em] text-[#5e5d58]">
                    {edu.period}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[#ebe9e1]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#ff4d1c]">{edu.institution}</p>
                  <p className="mt-1 font-mono text-[11px] text-[#5e5d58]">
                    {edu.location}
                  </p>
                  <p className="mt-5 max-w-[70ch] border-t border-hairline pt-5 text-sm leading-relaxed text-[#9a988f]">
                    {edu.detail}
                  </p>
                </SpotlightCard>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-24">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#ff4d1c]">
            04 / HIGHLIGHTS &amp; ACHIEVEMENTS
          </p>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ACHIEVEMENTS.map((ach, idx) => (
              <FadeUp key={ach.index} delay={idx * 0.08}>
                <SpotlightCard className="flex h-full flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em]">
                      <span className="text-[#ff4d1c]">{ach.index}</span>
                      <span className="text-[#5e5d58]">{ach.tag}</span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold tracking-[-0.025em] text-[#ebe9e1]">
                      {ach.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9a988f]">
                      {ach.detail}
                    </p>
                  </div>
                </SpotlightCard>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#ff4d1c]">
              05 / CERTIFICATIONS
            </p>
            {PROFILE.resumeUrl && (
              <a
                href={PROFILE.resumeUrl}
                download="Sam_Prakash_S_Resume.pdf"
                data-cursor="GET"
                className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-4 py-2 font-mono text-[11px] tracking-[0.1em] text-[#ebe9e1] transition-colors hover:border-[#ff4d1c] hover:text-[#ff4d1c]"
              >
                <Download className="h-3.5 w-3.5" />
                DOWNLOAD FULL RESUME
              </a>
            )}
          </div>
          <div className="mt-6 divide-y divide-hairline border-y border-hairline">
            {CERTIFICATIONS.map((cert, idx) => (
              <FadeUp key={cert.title} delay={idx * 0.04}>
                <div className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                  <span className="text-base font-medium text-[#ebe9e1]">
                    {cert.title}
                  </span>
                  <span className="font-mono text-xs tracking-[0.08em] text-[#9a988f]">
                    {cert.issuer}
                  </span>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
