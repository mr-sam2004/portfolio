import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Magnetic } from '../motion/Magnetic';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [time, setTime] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('--:--');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.div
        style={{ scaleX: progressScale }}
        className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-[#ff4d1c]"
      />

      <header
        className={`fixed left-0 right-0 top-0 z-[70] transition-all duration-300 ${
          scrolled
            ? 'border-b border-hairline bg-[#0b0b0c]/82 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Magnetic strength={0.2}>
            <Link
              to="/"
              className="group flex items-center gap-2.5 text-[#ebe9e1]"
              aria-label="Sam Prakash S home"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline-strong font-mono text-[11px] font-medium tracking-wider transition-colors group-hover:border-[#ff4d1c] group-hover:bg-[#ff4d1c] group-hover:text-[#0b0b0c]">
                {PROFILE.monogram}
              </span>
              <span className="hidden text-sm font-medium tracking-[-0.01em] sm:inline">
                {PROFILE.fullName}
              </span>
            </Link>
          </Magnetic>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-hairline bg-[#111113]/85 p-1 backdrop-blur-md md:flex"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.to === '/' ? pathname === '/' : pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                    active ? 'text-[#0b0b0c]' : 'text-[#9a988f] hover:text-[#ebe9e1]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#ebe9e1]"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right recruiter-friendly Resume + IST clock */}
          <div className="hidden items-center gap-3 md:flex">
            <span className="hidden items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#9a988f] lg:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4d1c] opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#ff4d1c]" />
              </span>
              {time} {PROFILE.timezoneLabel}
            </span>

            {PROFILE.resumeUrl && (
              <Magnetic strength={0.22}>
                <a
                  href={PROFILE.resumeUrl}
                  download="Sam_Prakash_S_Resume.pdf"
                  data-cursor="GET"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#ebe9e1] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-[#0b0b0c] transition-colors hover:bg-[#ff4d1c]"
                >
                  <Download className="h-3.5 w-3.5" />
                  RESUME
                </a>
              </Magnetic>
            )}

            <Magnetic strength={0.22}>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="flex items-center gap-1 rounded-full border border-hairline px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#ebe9e1] transition-colors hover:border-[#ff4d1c] hover:text-[#ff4d1c]"
              >
                LINKEDIN
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-[#ebe9e1] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[65] flex flex-col justify-between bg-[#0b0b0c] px-6 pb-10 pt-28 md:hidden"
          >
            <nav className="flex flex-col border-t border-hairline">
              {NAV_LINKS.map((link, i) => {
                const active =
                  link.to === '/' ? pathname === '/' : pathname.startsWith(link.to);
                return (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.35 }}
                  >
                    <Link
                      to={link.to}
                      className="flex items-baseline justify-between border-b border-hairline py-5"
                    >
                      <span
                        className={`text-4xl font-semibold tracking-[-0.03em] ${
                          active ? 'text-[#ff4d1c]' : 'text-[#ebe9e1]'
                        }`}
                      >
                        {link.label}
                      </span>
                      <span className="font-mono text-xs text-[#5e5d58]">0{i + 1}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="flex items-center justify-between font-mono text-xs text-[#9a988f]">
              <a
                href={PROFILE.resumeUrl}
                download="Sam_Prakash_S_Resume.pdf"
                className="inline-flex items-center gap-1.5 text-[#ff4d1c]"
              >
                <Download className="h-3.5 w-3.5" /> Resume PDF
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-[#ebe9e1]"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
