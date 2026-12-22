import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Magnetic } from '../motion/Magnetic';
import { BrandLogo } from '../BrandLogo';
import { useLenisScroll } from '../../context/LenisContext';

export function Footer() {
  const [copied, setCopied] = useState(false);
  const { scrollToTop } = useLenisScroll();

  const scrollTop = () => scrollToTop(false);

  const copyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      ok = true;
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = PROFILE.email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-[#09090a]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-64 w-96 rounded-full bg-[#ff4d1c]/[0.055] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1380px] px-5 pb-8 pt-14 sm:px-8 lg:px-12 lg:pt-16">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <BrandLogo size={28} />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9a988f]">
                {PROFILE.fullName}
              </span>
            </div>
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a988f]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d1c]" />
              Have a project or role in mind?
            </p>
            <Link
              to="/contact"
              data-cursor="WRITE"
              className="group mt-3 inline-flex items-baseline gap-3.5 text-[clamp(2.6rem,6vw,5.2rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#ebe9e1] transition-colors hover:text-[#ff4d1c]"
            >
              <span>Let&apos;s talk</span>
              <span className="editorial-italic font-normal text-[#9a988f] transition-colors group-hover:text-[#ebe9e1]">
                work.
              </span>
              <ArrowUpRight className="h-[0.62em] w-[0.62em] translate-y-[-0.04em] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5" />
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                data-cursor="COPY"
                className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-[#111113] px-4 py-2 font-mono text-xs text-[#ebe9e1] transition-colors hover:border-[#ff4d1c] hover:text-[#ff4d1c]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#ff4d1c]" />
                    <span>COPIED EMAIL</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#9a988f]" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="rounded-full border border-hairline px-4 py-2 font-mono text-xs text-[#9a988f] transition-colors hover:border-[#ebe9e1]/30 hover:text-[#ebe9e1]"
              >
                {PROFILE.phone}
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#9a988f]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4d1c] opacity-65" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#ff4d1c]" />
              </span>
              <span>
                {PROFILE.location.toUpperCase()} · {PROFILE.timezoneLabel}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {PROFILE.resumeUrl && (
                <Magnetic strength={0.2}>
                  <a
                    href={PROFILE.resumeUrl}
                    download="Sam_Prakash_S_Resume.pdf"
                    data-cursor="GET"
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong px-4 py-2.5 font-mono text-[11px] tracking-[0.08em] text-[#ebe9e1] transition-colors hover:border-[#ff4d1c] hover:text-[#ff4d1c]"
                  >
                    RESUME
                    <Download className="h-3.5 w-3.5" />
                  </a>
                </Magnetic>
              )}

              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong px-4 py-2.5 font-mono text-[11px] tracking-[0.08em] text-[#ebe9e1] transition-colors hover:border-[#ff4d1c] hover:text-[#ff4d1c]"
                >
                  LINKEDIN
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong px-4 py-2.5 font-mono text-[11px] tracking-[0.08em] text-[#ebe9e1] transition-colors hover:border-[#ff4d1c] hover:text-[#ff4d1c]"
                >
                  GITHUB
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Magnetic>

              <Magnetic strength={0.28}>
                <button
                  type="button"
                  onClick={scrollTop}
                  aria-label="Scroll back to top"
                  data-cursor="TOP"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ebe9e1] text-[#0b0b0c] transition-colors hover:bg-[#ff4d1c]"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.1em] text-[#9a988f]"
          >
            <Link to="/" className="link-underline transition-colors hover:text-[#ebe9e1]">
              HOME
            </Link>
            <Link to="/projects" className="link-underline transition-colors hover:text-[#ebe9e1]">
              PROJECTS
            </Link>
            <Link to="/experience" className="link-underline transition-colors hover:text-[#ebe9e1]">
              EXPERIENCE
            </Link>
            <Link to="/about" className="link-underline transition-colors hover:text-[#ebe9e1]">
              ABOUT
            </Link>
            <Link to="/contact" className="link-underline transition-colors hover:text-[#ebe9e1]">
              CONTACT
            </Link>
          </nav>

          <p className="font-mono text-[11px] tracking-[0.08em] text-[#5e5d58]">
            © 2026 {PROFILE.fullName.toUpperCase()}
          </p>
        </div>
      </div>
    </footer>
  );
}
