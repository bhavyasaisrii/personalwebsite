import { FormEvent, useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticWrapper } from './MagneticButton';
import { SectionLayout } from './SectionLayout';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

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
      setError('Please complete your name, email, and a short message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <SectionLayout id="contact" poseId="wave">
      <div className="space-y-6">
        <div>
          <p className="text-sm font-medium text-[#F472B6]">Get in Touch</p>
          <h2 className="mt-2 font-serif-heading text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl [text-wrap:balance]">
            Let&apos;s build something meaningful together.
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#C4B5FD]/85">
            Open to internships, collaborative projects, and technical conversations.
          </p>
        </div>

        {/* Direct Contact Details & Social Links */}
        <div className="rounded-2xl border border-white/10 bg-[#0B0E26]/70 backdrop-blur-md p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F3FF] hover:text-[#F472B6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] rounded"
            >
              <Mail className="w-4 h-4 text-[#F472B6]" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-[#E9D5FF] hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#F472B6]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-3 text-sm">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[#C4B5FD] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] rounded"
            >
              <Github className="w-4 h-4 text-[#A78BFA]" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[#C4B5FD] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] rounded"
            >
              <Linkedin className="w-4 h-4 text-[#F472B6]" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Interactive Contact Form */}
        <div className="rounded-2xl border border-white/10 bg-[#0B0E26]/75 backdrop-blur-md p-6">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white">
                <Check className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif-heading text-2xl font-bold text-[#F5F3FF]">
                Message prepared for Bhavya
              </h3>
              <p className="mx-auto max-w-md text-sm text-[#C4B5FD]/85">
                Thank you, {name}. You can launch your email app directly with this note or send another message.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `Portfolio Inquiry from ${name}`
                  )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)}`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="inline-flex min-h-[42px] items-center rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-[#E9D5FF] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                >
                  Send Another Note
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-[#F5F3FF]">Send a Message</h3>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#F472B6]/40 bg-[#F472B6]/10 px-4 py-3 text-xs font-medium text-[#F9A8D4]"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#DDD6FE] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    required
                    className="w-full min-h-[42px] rounded-xl border border-white/15 bg-[#060818]/85 px-3.5 py-2 text-sm text-[#F5F3FF] placeholder:text-[#C4B5FD]/40 focus:border-[#F472B6] focus:outline-none focus:ring-2 focus:ring-[#F472B6]/40"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#DDD6FE] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    required
                    className="w-full min-h-[42px] rounded-xl border border-white/15 bg-[#060818]/85 px-3.5 py-2 text-sm text-[#F5F3FF] placeholder:text-[#C4B5FD]/40 focus:border-[#F472B6] focus:outline-none focus:ring-2 focus:ring-[#F472B6]/40"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#DDD6FE] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Bhavya, I'd love to connect regarding..."
                  required
                  className="w-full rounded-xl border border-white/15 bg-[#060818]/85 px-3.5 py-2.5 text-sm text-[#F5F3FF] placeholder:text-[#C4B5FD]/40 focus:border-[#F472B6] focus:outline-none focus:ring-2 focus:ring-[#F472B6]/40"
                />
              </div>

              <MagneticWrapper>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-transform duration-150 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Inquiry</span>
                </button>
              </MagneticWrapper>
            </form>
          )}
        </div>
      </div>
    </SectionLayout>
  );
}
