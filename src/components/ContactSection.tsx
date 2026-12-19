import { FormEvent, useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }

    setError('');
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()}`
    )}&body=${encodeURIComponent(
      `${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`
    )}`;
    setPreparedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Direct Recruiter Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs tracking-wide text-[#A78BFA]">
                08 · Contact
              </p>
              <h2 className="mt-2.5 font-serif-heading text-3xl font-semibold tracking-[-0.02em] text-[#F5F5FA] sm:text-4xl [text-wrap:balance]">
                Get in Touch
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-[1.7] text-[#9E9DB8]">
                Open to software engineering, AI, and Data Science internships as well as engineering collaborations. Reach out directly by email or connect on GitHub and LinkedIn.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#0D1222] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5FA] hover:text-[#A78BFA] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  <Mail className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  <span className="break-all">{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#E4E2F0] hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t border-white/[0.08] pt-3.5 text-sm">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[#D8D7E8] hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  <Linkedin className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[#D8D7E8] hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  <Github className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Clean Email Composition Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.09] bg-[#0D1222] p-6 sm:p-8">
              {preparedMailto ? (
                <div className="py-6 space-y-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#A78BFA]/30 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif-heading text-2xl font-semibold text-[#F5F5FA]">
                    Email Draft Ready
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9E9DB8]">
                    Your email client has been opened with a pre-filled draft addressed to{' '}
                    <span className="text-[#F5F5FA]">{PROFILE.email}</span>.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={preparedMailto}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#8B5CF6] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#7C3AED] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setPreparedMailto(null);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="inline-flex min-h-[42px] items-center rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-[#E4E2F0] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-[#F5F5FA]">Send a Message</h3>
                    <p className="mt-1 text-xs text-[#9E9DB8]">
                      Prepares an email addressed directly to {PROFILE.email}.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-400/35 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-200"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#C4C2D6] mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        required
                        className="w-full min-h-[42px] rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2 text-sm text-[#F5F5FA] placeholder:text-[#9E9DB8]/45 focus:border-[#A78BFA] focus:outline-none focus:ring-2 focus:ring-[#A78BFA]/30"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#C4C2D6] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="w-full min-h-[42px] rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2 text-sm text-[#F5F5FA] placeholder:text-[#9E9DB8]/45 focus:border-[#A78BFA] focus:outline-none focus:ring-2 focus:ring-[#A78BFA]/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#C4C2D6] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Hello Bhavya, I would like to connect regarding..."
                      required
                      className="w-full rounded-lg border border-white/15 bg-[#070913] px-3.5 py-2.5 text-sm text-[#F5F5FA] placeholder:text-[#9E9DB8]/45 focus:border-[#A78BFA] focus:outline-none focus:ring-2 focus:ring-[#A78BFA]/30"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#8B5CF6] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7C3AED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Compose Email</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
