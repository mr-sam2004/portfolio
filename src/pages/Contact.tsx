import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, Check, Copy, Loader2, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { TextReveal, FadeUp } from '../components/motion/TextReveal';
import { Magnetic } from '../components/motion/Magnetic';
import { SpotlightCard } from '../components/motion/SpotlightCard';
import { PageTransition } from '../components/motion/PageTransition';

const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() || '';
const FORMSPREE_URL = (import.meta.env.VITE_FORMSPREE_URL as string | undefined)?.trim() || '';
const HAS_DIRECT_API = Boolean(WEB3FORMS_KEY || FORMSPREE_URL);

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mailto' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '', botcheck: false });
  const [lastMailto, setLastMailto] = useState('');

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Hi Sam,\n\n${form.message.trim()}\n\n—\n${form.name.trim()}\n${form.email.trim()}`,
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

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
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.botcheck) return;

    setErrorMsg('');

    // Option 1: Direct delivery via Web3Forms (client-side POST)
    if (WEB3FORMS_KEY) {
      setStatus('sending');
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `Portfolio inquiry from ${form.name.trim()}`,
            from_name: form.name.trim(),
            replyto: form.email.trim(),
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
            botcheck: false,
          }),
        });
        const data = await res.json();
        if (res.ok && data?.success) {
          setStatus('sent');
          return;
        }
        setErrorMsg(data?.message || 'Could not send message. Please try again.');
        setStatus('error');
        return;
      } catch {
        setErrorMsg('Network error while sending. Please check your connection and retry.');
        setStatus('error');
        return;
      }
    }

    // Option 2: Direct delivery via Formspree endpoint
    if (FORMSPREE_URL) {
      setStatus('sending');
      try {
        const res = await fetch(FORMSPREE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
          }),
        });
        if (res.ok) {
          setStatus('sent');
          return;
        }
        setErrorMsg('Could not send message via Formspree. Please try again.');
        setStatus('error');
        return;
      } catch {
        setErrorMsg('Network error while sending. Please check your connection and retry.');
        setStatus('error');
        return;
      }
    }

    // No direct API key configured yet — open pre-filled email cleanly (never fake-fail)
    const mailto = buildMailtoUrl();
    setLastMailto(mailto);
    setStatus('mailto');
    window.location.href = mailto;
  };

  return (
    <PageTransition>
      <section className="mx-auto max-w-[1380px] px-5 pb-28 pt-32 sm:px-8 lg:px-12 lg:pt-40">
        <div className="border-b border-hairline pb-10">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#ff4d1c]">
            04 / CONTACT
          </p>
          <h1 className="mt-4 text-[clamp(2.8rem,7vw,6.2rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#ebe9e1]">
            <TextReveal immediate>Start a</TextReveal>
            <TextReveal immediate delay={0.1}>
              <span className="editorial-italic font-normal text-[#9a988f]">
                conversation.
              </span>
            </TextReveal>
          </h1>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Direct channels */}
          <div className="space-y-8 lg:col-span-5">
            <FadeUp>
              <p className="max-w-[42ch] text-base leading-relaxed text-[#9a988f]">
                Open to full-time software engineering roles, ambitious freelance
                interfaces, and sharp product collaborations. Fastest response via
                LinkedIn or email.
              </p>
            </FadeUp>

            <FadeUp delay={0.1} className="divide-y divide-hairline border-y border-hairline">
              <div className="flex items-center justify-between py-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5d58]">
                    Email
                  </p>
                  <p className="mt-1 text-base text-[#ebe9e1]">{PROFILE.email}</p>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="COPY"
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong px-3.5 py-1.5 font-mono text-[11px] text-[#ebe9e1] transition-colors hover:border-[#ff4d1c] hover:text-[#ff4d1c]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> COPIED
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> COPY
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="group flex items-center justify-between py-5 transition-colors hover:text-[#ff4d1c]"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5d58]">
                    LinkedIn
                  </p>
                  <p className="mt-1 text-base text-[#ebe9e1] group-hover:text-[#ff4d1c]">
                    /in/samprakash02
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#5e5d58] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff4d1c]" />
              </a>

              <div className="py-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5d58]">
                  Phone
                </p>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="mt-1 inline-block text-base text-[#ebe9e1] transition-colors hover:text-[#ff4d1c]"
                >
                  {PROFILE.phone}
                </a>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="group flex items-center justify-between py-5 transition-colors hover:text-[#ff4d1c]"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5d58]">
                    GitHub
                  </p>
                  <p className="mt-1 text-base text-[#ebe9e1] group-hover:text-[#ff4d1c]">
                    @{PROFILE.githubHandle}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#5e5d58] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff4d1c]" />
              </a>

              <div className="py-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5d58]">
                  Location
                </p>
                <p className="mt-1 text-base text-[#ebe9e1]">
                  {PROFILE.location} · {PROFILE.timezoneLabel}
                </p>
              </div>
            </FadeUp>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <FadeUp delay={0.14}>
              <SpotlightCard className="p-7 sm:p-10">
                {status === 'sent' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-12 text-center"
                  >
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ff4d1c]/15 text-[#ff4d1c]">
                      <Check className="h-5 w-5" />
                    </span>
                    <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-[#ebe9e1]">
                      Message delivered.
                    </h2>
                    <p className="mx-auto mt-2 max-w-[42ch] text-sm text-[#9a988f]">
                      Thanks, {form.name.trim()}. Your note has been sent straight to{' '}
                      {PROFILE.email}. I&apos;ll get back to you soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setForm({ name: '', email: '', message: '', botcheck: false });
                      }}
                      className="mt-7 font-mono text-xs text-[#ebe9e1] underline underline-offset-4 hover:text-[#ff4d1c]"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : status === 'mailto' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-10 text-center"
                  >
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ff4d1c]/15 text-[#ff4d1c]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-[#ebe9e1]">
                      Almost ready — one click to send.
                    </h2>
                    <p className="mx-auto mt-2 max-w-[44ch] text-sm text-[#9a988f]">
                      Add a free <code className="font-mono text-[#ebe9e1]">VITE_WEB3FORMS_KEY</code>{' '}
                      or <code className="font-mono text-[#ebe9e1]">VITE_FORMSPREE_URL</code> for
                      direct silent sending. For now, your email app is pre-filled for{' '}
                      <span className="text-[#ebe9e1]">{PROFILE.email}</span>.
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={lastMailto}
                        className="inline-flex items-center gap-2 rounded-full bg-[#ebe9e1] px-5 py-2.5 text-sm font-medium text-[#0b0b0c] transition-colors hover:bg-[#ff4d1c]"
                      >
                        <Mail className="h-4 w-4" />
                        Open email app
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setStatus('idle');
                          setForm({ name: '', email: '', message: '', botcheck: false });
                        }}
                        className="font-mono text-xs text-[#9a988f] underline underline-offset-4 hover:text-[#ebe9e1]"
                      >
                        Write another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Honeypot spam protection */}
                    <input
                      type="checkbox"
                      name="botcheck"
                      checked={form.botcheck}
                      onChange={(e) => setForm({ ...form, botcheck: e.target.checked })}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5d58]"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          className="mt-2 w-full border-b border-hairline-strong bg-transparent pb-3 text-sm text-[#ebe9e1] placeholder-[#5e5d58] outline-none transition-colors focus:border-[#ff4d1c]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5d58]"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@company.com"
                          className="mt-2 w-full border-b border-hairline-strong bg-transparent pb-3 text-sm text-[#ebe9e1] placeholder-[#5e5d58] outline-none transition-colors focus:border-[#ff4d1c]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5e5d58]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell me about the role, project, or idea..."
                        className="mt-2 w-full resize-none border-b border-hairline-strong bg-transparent pb-3 text-sm text-[#ebe9e1] placeholder-[#5e5d58] outline-none transition-colors focus:border-[#ff4d1c]"
                      />
                    </div>

                    {status === 'error' && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-[#ff4d1c]/40 bg-[#ff4d1c]/[0.06] px-4 py-3 text-xs text-[#ebe9e1]">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4d1c]" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <Magnetic strength={0.18}>
                        <button
                          type="submit"
                          disabled={status === 'sending'}
                          data-cursor="SEND"
                          className="inline-flex items-center gap-2.5 rounded-full bg-[#ebe9e1] px-7 py-3.5 text-sm font-medium text-[#0b0b0c] transition-colors hover:bg-[#ff4d1c] disabled:opacity-60"
                        >
                          {status === 'sending' ? (
                            <>
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              <span>Sending…</span>
                            </>
                          ) : (
                            <>
                              <span>Send message</span>
                              <Send className="h-3.5 w-3.5" />
                            </>
                          )}
                        </button>
                      </Magnetic>

                      <span className="font-mono text-[10px] tracking-[0.12em] text-[#5e5d58]">
                        {HAS_DIRECT_API ? 'DIRECT INBOX DELIVERY' : 'NEEDS WEB3FORMS / FORMSPREE KEY'}
                      </span>
                    </div>
                  </form>
                )}
              </SpotlightCard>
            </FadeUp>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
