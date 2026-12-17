import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticWrapper } from './MagneticButton';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', drawerLabel: 'Home' },
  { id: 'about', label: 'About', drawerLabel: 'About' },
  { id: 'challenge-bhavya', label: 'Play a Game', drawerLabel: 'Play a Game 🎮' },
  { id: 'skills', label: 'Skills', drawerLabel: 'Skills' },
  { id: 'projects', label: 'Projects', drawerLabel: 'Projects' },
  { id: 'experience', label: 'Experience', drawerLabel: 'Experience' },
  { id: 'education', label: 'Education', drawerLabel: 'Education' },
  { id: 'certifications', label: 'Certifications', drawerLabel: 'Certifications' },
  { id: 'activities', label: 'Activities', drawerLabel: 'Activities' },
  { id: 'lets-build', label: "Let's Build", drawerLabel: "Let's Build" },
  { id: 'contact', label: 'Contact', drawerLabel: 'Contact' },
  { id: 'buy-me-a-drink', label: 'Coffee', drawerLabel: 'Buy Me a Drink ☕' },
];

export function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060818]/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 xl:gap-5 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-serif-heading text-lg font-bold tracking-tight text-[#F5F3FF] whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-2.5 2xl:gap-3.5 text-[12.5px] 2xl:text-[13px] font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] rounded ${
                  isActive ? 'text-[#F5F3FF]' : 'text-[#C4B5FD]/75 hover:text-[#F5F3FF]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#A78BFA] to-[#F472B6] shadow-[0_0_8px_rgba(244,114,182,0.55)] transition-all duration-200 ${
                    isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticWrapper>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060818]"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </button>
          </MagneticWrapper>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#E9D5FF] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="xl:hidden border-t border-white/10 bg-[#080B20]/95 backdrop-blur-xl px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-[#E9D5FF] hover:bg-white/5 hover:text-white'
                }`}
              >
                <span>{link.drawerLabel}</span>
                <span className="text-xs text-[#F472B6]" aria-hidden="true">→</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
