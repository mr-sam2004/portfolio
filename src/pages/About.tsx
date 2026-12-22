import { useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE, SKILL_GROUPS, ORBIT_SKILLS, ACHIEVEMENTS } from '../data/profile';
import { TextReveal, FadeUp } from '../components/motion/TextReveal';
import { SkillConstellation } from '../components/motion/SkillConstellation';
import { SpotlightCard } from '../components/motion/SpotlightCard';
import { TiltStage } from '../components/motion/TiltStage';
import { PageTransition } from '../components/motion/PageTransition';

export function About() {
  const [hasPhoto, setHasPhoto] = useState(true);

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1380px] px-5 pb-28 pt-32 sm:px-8 lg:px-12 lg:pt-40">
        {/* Header */}
        <div className="border-b border-hairline pb-10">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#ff4d1c]">
            03 / PROFILE
          </p>
          <h1 className="mt-4 text-[clamp(2.8rem,7vw,6.2rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#ebe9e1]">
            <TextReveal immediate>A bit about</TextReveal>
            <TextReveal immediate delay={0.1}>
              <span className="editorial-italic font-normal text-[#9a988f]">
                {PROFILE.firstName} {PROFILE.lastName}.
              </span>
            </TextReveal>
          </h1>
        </div>

        {/* Bio split + Large Editorial Portrait */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-7">
            {PROFILE.bioParagraphs.map((para, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <p
                  className={
                    i === 0
                      ? 'text-2xl leading-[1.28] tracking-[-0.02em] text-[#ebe9e1] sm:text-[28px]'
                      : 'max-w-[60ch] text-[15px] leading-relaxed text-[#9a988f]'
                  }
                >
                  {para}
                </p>
              </FadeUp>
            ))}

            <FadeUp delay={0.24} className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
              {ACHIEVEMENTS.map((item) => (
                <SpotlightCard key={item.index} className="p-5">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#ff4d1c]">
                    {item.index}
                  </p>
                  <p className="mt-2.5 text-sm font-medium leading-snug text-[#ebe9e1]">
                    {item.title}
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-[#5e5d58]">{item.tag}</p>
                </SpotlightCard>
              ))}
            </FadeUp>

            <FadeUp delay={0.3} className="flex flex-wrap gap-3 pt-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 rounded-full bg-[#ebe9e1] px-5 py-2.5 font-mono text-xs font-medium tracking-[0.08em] text-[#0b0b0c] transition-colors hover:bg-[#ff4d1c]"
              >
                LINKEDIN <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-5 py-2.5 font-mono text-xs tracking-[0.08em] text-[#ebe9e1] transition-colors hover:border-[#ff4d1c] hover:text-[#ff4d1c]"
              >
                GITHUB ({PROFILE.publicReposCount}) <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              {PROFILE.resumeUrl && (
                <a
                  href={PROFILE.resumeUrl}
                  download="Sam_Prakash_S_Resume.pdf"
                  data-cursor="GET"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 font-mono text-xs tracking-[0.08em] text-[#9a988f] transition-colors hover:border-[#ebe9e1] hover:text-[#ebe9e1]"
                >
                  <Download className="h-3.5 w-3.5" />
                  RESUME PDF
                </a>
              )}
            </FadeUp>
          </div>

          {/* Large seamless editorial portrait showcase */}
          <div className="lg:col-span-5">
            <FadeUp delay={0.12}>
              <div className="group relative mx-auto max-w-[440px] lg:ml-auto lg:mr-0">
                {/* Subtle warm ambient rim glow matching site accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 top-1/4 h-72 w-72 rounded-full bg-[#ff4d1c]/[0.1] blur-[95px]"
                />

                <TiltStage maxTilt={6}>
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-hairline bg-[#0b0b0c]">
                    {hasPhoto ? (
                      <img
                        src="/photo.jpg"
                        alt={PROFILE.fullName}
                        onError={() => setHasPhoto(false)}
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-mono text-4xl font-medium tracking-wider text-[#ebe9e1]">
                        {PROFILE.monogram}
                      </div>
                    )}

                    {/* Seamless obsidian edge fades into #0b0b0c */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/60 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0b0b0c]/65 to-transparent" />

                    {/* Corner drafting metadata */}
                    <div className="pointer-events-none absolute left-5 right-5 top-4 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#ebe9e1]/65">
                      <span>FIG. 00</span>
                      <span>{PROFILE.location.toUpperCase()}</span>
                    </div>

                    {/* Bottom identity strip */}
                    <div className="pointer-events-none absolute bottom-5 left-5 right-5">
                      <p className="text-xl font-semibold tracking-[-0.025em] text-[#ebe9e1]">
                        {PROFILE.fullName}
                      </p>
                      <p className="mt-1 flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[#ff4d1c]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d1c]" />
                        {PROFILE.availability}
                      </p>
                    </div>
                  </div>
                </TiltStage>
              </div>
            </FadeUp>
          </div>
        </div>

        {/* Technical Capabilities Grid + Interactive Skill Sphere */}
        <div className="mt-24 border-t border-hairline pt-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#ff4d1c]">
                04 / CAPABILITIES
              </p>
              <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1] tracking-[-0.035em] text-[#ebe9e1]">
                <TextReveal>Tools &amp; disciplines</TextReveal>
              </h2>
              <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#9a988f]">
                Full-stack delivery anchored in .NET, React, SQL Server, and Microsoft
                Azure — plus hands-on Spring Boot, Python, and Figma design craft.
              </p>
            </div>
            <div className="lg:col-span-6">
              <FadeUp delay={0.12}>
                <SkillConstellation skills={ORBIT_SKILLS} />
              </FadeUp>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SKILL_GROUPS.map((group, idx) => (
              <FadeUp key={group.index} delay={idx * 0.07}>
                <SpotlightCard className="group h-full p-7 sm:p-9">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-xl font-semibold tracking-[-0.025em] text-[#ebe9e1] transition-colors group-hover:text-[#ff4d1c]">
                      {group.title}
                    </h3>
                    <span className="font-mono text-xs text-[#5e5d58]">
                      {group.index}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9a988f]">
                    {group.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-hairline bg-[#161618] px-3 py-1 font-mono text-[11px] text-[#d4d1c7]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
