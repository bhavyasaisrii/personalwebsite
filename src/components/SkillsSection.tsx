import { useState } from 'react';
import {
  Clock,
  Compass,
  Lightbulb,
  MessageSquare,
  Presentation,
  Puzzle,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  PROFESSIONAL_SKILLS,
  TECHNICAL_HIGHLIGHTS,
} from '../data/portfolioData';
import { SectionLayout } from './SectionLayout';

const SKILL_ICONS: Record<string, typeof MessageSquare> = {
  communication: MessageSquare,
  'team-collaboration': Users,
  'problem-solving': Puzzle,
  'critical-thinking': Compass,
  adaptability: Sparkles,
  'time-management': Clock,
  'presentation-skills': Presentation,
  'creative-thinking': Lightbulb,
};

export function SkillsSection() {
  const [selectedSkillId, setSelectedSkillId] = useState<string>(PROFESSIONAL_SKILLS[0].id);
  const selectedSkill =
    PROFESSIONAL_SKILLS.find((s) => s.id === selectedSkillId) ?? PROFESSIONAL_SKILLS[0];

  return (
    <SectionLayout id="skills" poseId="idea">
      <div>
        <p className="text-sm font-medium text-[#F472B6]">Strengths &amp; Capabilities</p>
        <h2 className="mt-2 font-serif-heading text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl [text-wrap:balance]">
          Skills &amp; Competencies
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#C4B5FD]/85">
          Core communication, collaboration, and problem-solving strengths paired with modern AI and full-stack development tools.
        </p>

        {/* 8 Animated Circular Professional Skill Cards (No fake percentage numbers) */}
        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {PROFESSIONAL_SKILLS.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.id] ?? Sparkles;
            const isSelected = selectedSkillId === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => setSelectedSkillId(skill.id)}
                aria-pressed={isSelected}
                className={`group flex flex-col items-center justify-center rounded-2xl border p-3.5 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] ${
                  isSelected
                    ? 'border-[#F472B6]/70 bg-[#13113A]/85 shadow-[0_0_24px_rgba(244,114,182,0.16)]'
                    : 'border-white/10 bg-[#0B0E26]/65 backdrop-blur-md hover:border-[#C4B5FD]/40 hover:bg-[#101334]/80'
                }`}
              >
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <svg
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                    className={`h-full w-full ${
                      isSelected ? 'animate-orbit-slow' : 'group-hover:animate-orbit-slow'
                    }`}
                  >
                    <defs>
                      <linearGradient
                        id={`skillRing-${skill.id}`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#A78BFA" />
                        <stop offset="55%" stopColor="#F472B6" />
                        <stop offset="100%" stopColor="#6366F1" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="50"
                      cy="50"
                      r="44"
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="44"
                      fill="none"
                      stroke={`url(#skillRing-${skill.id})`}
                      strokeWidth={isSelected ? '2.5' : '1.75'}
                      strokeDasharray="190 90"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="50"
                      cy="6"
                      r="3"
                      fill={idx % 2 === 0 ? '#F472B6' : '#C4B5FD'}
                    />
                  </svg>

                  <div
                    className={`absolute inset-2.5 flex items-center justify-center rounded-full border transition-colors duration-200 ${
                      isSelected
                        ? 'border-[#F472B6]/45 bg-gradient-to-br from-[#7C3AED]/30 to-[#EC4899]/25 text-white'
                        : 'border-white/10 bg-[#07091A]/85 text-[#DDD6FE] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>

                <span className="mt-2.5 text-xs font-semibold text-[#F5F3FF] leading-tight">
                  {skill.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Selected Skill Detail */}
        <div className="mt-5 rounded-xl border border-white/10 bg-[#0B0E26]/75 backdrop-blur-md px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-[#F472B6]">{selectedSkill.name}</p>
            <p className="mt-0.5 text-sm text-[#E9D5FF]">{selectedSkill.description}</p>
          </div>
          <span className="font-mono text-xs text-[#C4B5FD]/65 whitespace-nowrap shrink-0 tabular-nums">
            {PROFESSIONAL_SKILLS.findIndex((s) => s.id === selectedSkill.id) + 1} /{' '}
            {PROFESSIONAL_SKILLS.length}
          </span>
        </div>

        {/* Technical Stack & Platforms */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="text-xs font-medium text-[#A78BFA]">
            Technical Stack &amp; Platforms
          </p>
          <p className="mt-1.5 font-mono text-xs sm:text-sm text-[#DDD6FE]/85 leading-relaxed">
            {TECHNICAL_HIGHLIGHTS.join(' · ')}
          </p>
        </div>
      </div>
    </SectionLayout>
  );
}
